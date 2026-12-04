// Email delivery through Resend with duplicate prevention, retries and a delivery log (mrs.notifications).
// All addresses come from ./email-config.js (ADMIN_NOTIFICATION_EMAIL, EMAIL_FROM, EMAIL_REPLY_TO).
import { rpc, dbConfigured } from './db.js';
import { adminEmail, fromAddress, replyTo as defaultReplyTo, adminReady, RESEND_TEST_SENDER } from './email-config.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function emailConfigured() { return adminReady(); }
export const siteBase = () => process.env.PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://www.marylandrecordingstudio.com');
export const dashboardUrl = (tab = '') => (process.env.ADMIN_PATH ? `${siteBase()}/${process.env.ADMIN_PATH}${tab ? '#' + tab : ''}` : siteBase());

const LOGO = 'https://www.marylandrecordingstudio.com/assets/brand/logo.png';
const when = () => new Date().toLocaleString('en-US', { timeZone: 'America/New_York', weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' ET';

// Reusable branded, mobile-friendly email. rows: [[label, value], ...]; value is escaped.
export function layoutEmail(title, rows, { intro = '', cta, footer = '' } = {}) {
  const table = rows.length ? `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;margin:8px 0 0">${rows.map(([k, v]) => `<tr><td style="padding:10px 0;border-bottom:1px solid #eee;font:600 12px/1.4 -apple-system,Segoe UI,Arial,sans-serif;color:#777;text-transform:uppercase;letter-spacing:.04em">${esc(k)}</td></tr><tr><td style="padding:2px 0 12px;font:15px/1.5 -apple-system,Segoe UI,Arial,sans-serif;color:#111;white-space:pre-wrap;word-break:break-word">${esc(v || '-')}</td></tr>`).join('')}</table>` : '';
  return `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"></head><body style="margin:0;background:#f4f4f5">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5"><tr><td align="center" style="padding:16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:14px;overflow:hidden">
<tr><td style="background:#0a0a0b;padding:18px 22px"><img src="${LOGO}" width="120" alt="Maryland Recording Studio" style="display:block;border:0;max-width:120px;height:auto"></td></tr>
<tr><td style="padding:22px">
<h1 style="margin:0 0 6px;font:700 20px/1.3 -apple-system,Segoe UI,Arial,sans-serif;color:#111">${esc(title)}</h1>
<p style="margin:0 0 14px;font:13px/1.4 -apple-system,Segoe UI,Arial,sans-serif;color:#888">${when()}</p>
${intro ? `<p style="margin:0 0 10px;font:15px/1.55 -apple-system,Segoe UI,Arial,sans-serif;color:#222">${intro}</p>` : ''}${table}
${cta ? `<p style="margin:22px 0 4px"><a href="${esc(cta.url)}" style="display:inline-block;background:#ffa630;color:#111;padding:12px 20px;border-radius:999px;text-decoration:none;font:700 15px -apple-system,Segoe UI,Arial,sans-serif">${esc(cta.label)}</a></p>` : ''}
</td></tr>
<tr><td style="padding:16px 22px;background:#fafafa;font:12px/1.5 -apple-system,Segoe UI,Arial,sans-serif;color:#888">${footer || 'Maryland Recording Studio by Disco Sundays · Hanover, MD · +1 (833) 559-7876 · <a href="https://www.marylandrecordingstudio.com" style="color:#888">marylandrecordingstudio.com</a>'}</td></tr>
</table></td></tr></table></body></html>`;
}

async function resend(payload) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    const r = await fetch('https://api.resend.com/emails', { method: 'POST', headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': payload.idem }, body: JSON.stringify(payload.body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) return { ok: true, id: j.id };
    if (r.status < 500 && r.status !== 429) return { ok: false, error: `Resend ${r.status}: ${j.message || ''}` };
    await new Promise((res) => setTimeout(res, 600 * attempt));
  }
  return { ok: false, error: 'Resend unavailable after retries' };
}

// Send one email at most once per dedupKey. Returns {status, id}.
// Before the sender domain is verified (EMAIL_FROM unset), only the admin inbox can receive mail, via
// Resend's test sender, and only if that inbox is the Resend account owner's address.
export async function sendEmail({ dedupKey, kind, to, subject, html, text, replyTo, ref, tags = [] }) {
  const recipient = (to || adminEmail() || '').trim();
  let id = null;
  if (dbConfigured()) {
    try { id = await rpc('mrs_notify_claim', { p_key: dedupKey, p_kind: kind, p_recipient: recipient, p_subject: subject, p_ref: ref || null }); }
    catch (e) { console.error('notify claim', e.message); }
    if (!id) return { status: 'duplicate' };
  }
  const mark = (status, error = null, providerId = null) => id && rpc('mrs_notify_status', { p_id: id, p_status: status, p_error: error, p_provider_id: providerId }).catch(() => {});
  if (!process.env.RESEND_API_KEY || !recipient) { await mark('not_configured', 'RESEND_API_KEY / ADMIN_NOTIFICATION_EMAIL not set'); return { status: 'not_configured' }; }
  const toAdmin = recipient.toLowerCase() === adminEmail().toLowerCase();
  if (!fromAddress() && !toAdmin) { await mark('not_configured', 'EMAIL_FROM (verified sender) not set'); return { status: 'not_configured' }; }
  const body = { from: fromAddress() || RESEND_TEST_SENDER, to: recipient.split(',').map((s) => s.trim()), reply_to: replyTo || defaultReplyTo() || undefined, subject, html, text,
    tags: [{ name: 'kind', value: String(kind).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 256) }, ...tags] };
  let out = await resend({ idem: dedupKey.slice(0, 250), body });
  // Domain not verified yet: admin alerts fall back to Resend's test sender.
  if (!out.ok && toAdmin && fromAddress() && /403|not verified|domain/i.test(out.error || '')) out = await resend({ idem: `t:${dedupKey}`.slice(0, 250), body: { ...body, from: RESEND_TEST_SENDER } });
  await mark(out.ok ? 'sent' : 'failed', out.error || null, out.id || null);
  if (!out.ok) console.error('email', kind, out.error);
  return { status: out.ok ? 'sent' : 'failed', error: out.error, id: out.id };
}

// Instant lead alert to the studio.
export async function leadAlert({ type, dedupKey, name, email, phone, service, details, extra = [], tab = 'leads' }) {
  const rows = [['Type', type], ['Name', name], ['Email', email], ['Phone', phone], ['Service', service], ...extra, ['Details', details]].filter(([, v]) => v);
  const subject = `New ${type.toLowerCase()}: ${name || email || phone || 'website visitor'}${service ? ` (${service})` : ''}`;
  return sendEmail({ dedupKey, kind: 'lead_alert', subject, replyTo: email || undefined, ref: tab,
    html: layoutEmail(subject, rows, { intro: 'A new enquiry just came in on the website. Reply to this email to answer them directly.', cta: { label: 'Open in dashboard', url: dashboardUrl(tab) } }),
    text: `${subject}\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nDashboard: ${dashboardUrl(tab)}` });
}

// Backwards-compatible helper used by older code paths.
export async function notify(subject, rows, replyTo) {
  return sendEmail({ dedupKey: `legacy:${subject}:${Date.now()}`, kind: 'lead_alert', subject, replyTo, html: layoutEmail(subject, rows), text: rows.map(([k, v]) => `${k}: ${v}`).join('\n') });
}
