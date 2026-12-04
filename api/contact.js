// POST /api/contact: validates an enquiry and emails it to the studio via Resend.
// Email settings live in api/_lib/email-config.js (RESEND_API_KEY, ADMIN_NOTIFICATION_EMAIL, EMAIL_FROM).
// If email isn't configured it returns 503, and the form tells the visitor to email or call instead.
// It never pretends a message was sent.
import { send, readJSONBody } from './_lib/http.js';
import crypto from 'node:crypto';
import { rpc, dbConfigured } from './_lib/db.js';
import { layoutEmail, leadAlert, sendEmail } from './_lib/notify.js';
import { senderReady, adminReady } from './_lib/email-config.js';

const hits = new Map(); // best-effort per-instance rate limit
const WINDOW = 10 * 60 * 1000, MAX = 5;

const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
const escHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { ok: false, error: 'method_not_allowed' }, { Allow: 'POST' });

  // Reject cross-site posts.
  const origin = req.headers.origin;
  if (origin) {
    try { if (new URL(origin).host !== req.headers.host) return send(res, 403, { ok: false, error: 'forbidden' }); } catch { return send(res, 403, { ok: false, error: 'forbidden' }); }
  }

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) return send(res, 429, { ok: false, error: 'rate_limited' });

  let body;
  try { body = await readJSONBody(req); } catch (e) { return send(res, e.status || 400, { ok: false, error: 'bad_request' }); }

  // Spam traps: hidden honeypot field and a minimum fill time. Bots get a quiet 200 so they move on.
  const started = Number(body.startedAt);
  if (body.website || (started && now - started < 2500)) return send(res, 200, { ok: true });

  const data = {
    name: clean(body.name, 100),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    service: clean(body.service, 160),
    preferredDate: clean(body.preferredDate, 20),
    message: clean(body.message, 4000),
  };
  const fields = {};
  if (data.name.length < 2) fields.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) fields.email = 'Please enter a valid email address.';
  if (data.message.length < 10) fields.message = 'Please write a message of at least 10 characters.';
  if (data.preferredDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.preferredDate)) fields.preferredDate = 'Please choose a valid date.';
  if (Object.keys(fields).length) return send(res, 400, { ok: false, error: 'validation', fields });

  // Every enquiry is saved to the private dashboard (Leads), so nothing is lost even without email.
  let saved = false;
  if (dbConfigured()) {
    try {
      const svc = data.service.toLowerCase();
      const service = /member/.test(svc) ? 'membership' : /mix/.test(svc) ? 'mixing' : /master/.test(svc) ? 'mastering' : /record|session/.test(svc) ? 'recording' : /podcast/.test(svc) ? 'podcast' : /voice/.test(svc) ? 'voice-over' : 'other';
      await rpc('mrs_lead', { p: { name: data.name, email: data.email, phone: data.phone, service, project: `${data.service ? data.service + ': ' : ''}${data.message}`, preferred_date: data.preferredDate, stage: 'new', priority: data.phone ? 'medium' : 'normal', consent_contact: true, consent_marketing: false, source: 'contact_form' } });
      await rpc('mrs_track', { p: { type: 'contact_submit', path: '/contact', label: service, visitor_id: String(body.visitor_id || '').slice(0, 64) } });
      saved = true;
    } catch (e) { console.error('[api/contact] db', e.message); }
  }
  recent.push(now);
  hits.set(ip, recent);
  // Instant alert to the studio (deduplicated, logged in the dashboard under Alerts).
  let alert = { status: 'not_configured' };
  try {
    alert = await leadAlert({ type: 'Contact form enquiry', dedupKey: `contact:${data.email}:${crypto.createHash('sha256').update(data.message).digest('hex').slice(0, 16)}`, name: data.name, email: data.email, phone: data.phone, service: data.service, details: data.message, extra: [['Preferred date', data.preferredDate]] });
  } catch (err) { console.error('[api/contact] alert', err.message); }
  // Confirmation to the customer: only states that the message was received (never a booking or payment).
  if ((saved || alert.status === 'sent') && senderReady()) {
    const first = data.name.split(' ')[0];
    await sendEmail({ dedupKey: `contact-confirm:${data.email}:${crypto.createHash('sha256').update(data.message).digest('hex').slice(0, 16)}`, kind: 'customer_confirmation', to: data.email, ref: 'contact',
      subject: 'We got your message: Maryland Recording Studio',
      html: layoutEmail(`Thanks, ${first}. We got your message.`, [['Your message', data.message], ['Service', data.service], ['Preferred date', data.preferredDate]].filter(([, v]) => v), { intro: 'Thanks for reaching out to Maryland Recording Studio by Disco Sundays. This confirms we received your message. It is not a booking. The team will reply to this email address soon.', cta: { label: 'See services and book online', url: 'https://www.marylandrecordingstudio.com/services' } }),
      text: `Thanks, ${first}. We received your message (this is not a booking). The team will reply soon.\n\nYour message:\n${data.message}\n\nServices and online booking: https://www.marylandrecordingstudio.com/services` }).catch((e) => console.error('[api/contact] confirm', e.message));
  }
  if (saved || alert.status === 'sent') return send(res, 200, { ok: true });
  if (!adminReady()) return send(res, 503, { ok: false, error: 'not_configured' });
  return send(res, 502, { ok: false, error: 'send_failed' });
}
