// POST /api/integrations/resend — Resend delivery events (Svix-signed).
// Needs RESEND_WEBHOOK_SECRET (the "whsec_..." signing secret of this project's Resend webhook).
// Records email.delivered / bounced / complained / failed / delivery_delayed against the email log and the
// outreach tracker. "Delivered" means the receiving server accepted it — not that anyone read it.
import crypto from 'node:crypto';
import { send } from '../http.js';
import { rawBody } from '../raw.js';
import { rpc } from '../db.js';
import { sendEmail, layoutEmail, dashboardUrl } from '../notify.js';

const TOLERANCE_S = 300;

export function verifySvix(raw, headers, secret) {
  const id = headers['svix-id'], ts = headers['svix-timestamp'], sigs = String(headers['svix-signature'] || '');
  if (!id || !ts || !sigs || !secret) return false;
  if (Math.abs(Date.now() / 1000 - Number(ts)) > TOLERANCE_S) return false;
  const key = Buffer.from(String(secret).replace(/^whsec_/, ''), 'base64');
  const expected = crypto.createHmac('sha256', key).update(`${id}.${ts}.${raw}`).digest('base64');
  return sigs.split(' ').some((part) => {
    const [ver, sig] = part.split(',');
    if (ver !== 'v1' || !sig) return false;
    const a = Buffer.from(sig), b = Buffer.from(expected);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  });
}

export default async function resendWebhook(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'method_not_allowed' });
  if (!process.env.RESEND_WEBHOOK_SECRET) return send(res, 503, { error: 'not_configured' });
  let raw;
  try { raw = await rawBody(req); } catch { return send(res, 413, { error: 'too_large' }); }
  if (!verifySvix(raw, req.headers, process.env.RESEND_WEBHOOK_SECRET)) return send(res, 401, { error: 'bad_signature' });
  let evt; try { evt = JSON.parse(raw); } catch { return send(res, 400, { error: 'bad_json' }); }
  const type = String(evt.type || ''), providerId = evt.data?.email_id || null;
  const fresh = await rpc('mrs_email_event', { p_event_id: String(req.headers['svix-id']), p_type: type, p_provider_id: providerId, p_data: { to: evt.data?.to, subject: evt.data?.subject, created_at: evt.created_at, bounce: evt.data?.bounce || null } }).catch((e) => { console.error('resend webhook db', e.message); return null; });
  if (fresh === null) return send(res, 500, { error: 'db' }); // Resend retries
  // Tell the owner about hard problems (once per event) — never about our own alert emails, to avoid loops.
  const isAlert = (evt.data?.tags || []).some?.((t) => t.name === 'kind' && t.value === 'delivery_problem');
  if (fresh && !isAlert && ['email.bounced', 'email.complained', 'email.failed'].includes(type)) {
    const to = [].concat(evt.data?.to || []).join(', ');
    await sendEmail({ dedupKey: `deliv:${req.headers['svix-id']}`, kind: 'delivery_problem', ref: 'outreach',
      subject: `Email ${type.replace('email.', '')}: ${to}`,
      html: layoutEmail(`Email ${type.replace('email.', '')}`, [['Recipient', to], ['Subject', evt.data?.subject], ['Detail', evt.data?.bounce?.message || evt.data?.failed?.reason || '']], { intro: 'Resend reported a delivery problem. The outreach tracker has been updated.', cta: { label: 'Open outreach tracker', url: dashboardUrl('outreach') } }),
      text: `Resend reported ${type} for ${to}.` }).catch(() => {});
  }
  return send(res, 200, { ok: true, duplicate: !fresh });
}
