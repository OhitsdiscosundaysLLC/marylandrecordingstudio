// Backlink outreach: approval workflow, controlled sending via Resend, follow-ups and backlink verification.
// Outreach is kept separate from automatic notifications: its own kind ('outreach'), never sent to the admin
// inbox, only to approved prospects with a real published address, and at most 5 per send request.
import { rpc } from './db.js';
import { sendEmail } from './notify.js';
import { senderReady, replyTo, adminEmail } from './email-config.js';
import fs from 'node:fs';
import path from 'node:path';

export const STATUSES = ['Researched', 'Ready for approval', 'Approved', 'Sending', 'Sent', 'Delivered', 'Replied', 'Follow-up required', 'Interested', 'Link published', 'Verified', 'Declined', 'Invalid contact', 'Rejected'];
const BATCH_MAX = 5;
const SITE_HOST = 'marylandrecordingstudio.com';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Outreach is a personal note, so it is sent as plain, lightly formatted text — not a marketing template.
const htmlBody = (text) => `<div style="font:15px/1.6 -apple-system,Segoe UI,Arial,sans-serif;color:#111;max-width:620px">${esc(text).replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1">$1</a>').split(/\n{2,}/).map((p) => `<p style="margin:0 0 14px">${p.replace(/\n/g, '<br>')}</p>`).join('')}</div>`;

// First load: seed the tracker from content/outreach-seed.json (built by scripts/outreach-seed.mjs).
// Insert-only (on conflict do nothing), so edits and statuses are never overwritten.
export async function list() {
  let rows = await rpc('mrs_outreach_list');
  if (!rows.length) {
    const seed = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content/outreach-seed.json'), 'utf8'));
    await rpc('mrs_outreach_seed', { p: seed });
    rows = await rpc('mrs_outreach_list');
  }
  return rows;
}

export async function update(id, patch, actor = 'admin') {
  const allowed = ['subject', 'body', 'email', 'contact_name', 'status', 'reply_status', 'follow_up_date', 'followup_pending', 'backlink_status', 'backlink_url', 'notes'];
  const p = Object.fromEntries(Object.entries(patch || {}).filter(([k]) => allowed.includes(k)));
  if (p.status && !STATUSES.includes(p.status)) throw new Error('bad status');
  if (p.email && !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(p.email)) throw new Error('bad email');
  if (p.email && adminEmail() && p.email.toLowerCase() === adminEmail().toLowerCase()) throw new Error('The admin notification inbox cannot be an outreach recipient.');
  if (p.status === 'Replied') p.reply_status = p.reply_status || 'replied';
  return rpc('mrs_outreach_update', { p_id: id, p, p_actor: actor });
}

// Send approved rows. Each is claimed atomically in the database (approved, valid address, no unfilled
// [placeholders], never emailed before at that address, max one follow-up) before anything is sent.
export async function sendApproved(ids) {
  if (!senderReady()) return { error: 'sender_not_verified', message: 'The sending domain is not verified in Resend yet, so outreach cannot be sent. Add the DNS records, then set EMAIL_FROM.' };
  const out = [];
  for (const id of [...new Set(ids || [])].slice(0, BATCH_MAX)) {
    const row = await rpc('mrs_outreach_claim', { p_id: id });
    if (row.error) { out.push({ id, status: row.error }); continue; }
    if (adminEmail() && row.email.toLowerCase() === adminEmail().toLowerCase()) { await rpc('mrs_outreach_sent', { p_id: id, p_ok: false, p_provider_id: null, p_error: 'admin inbox' }); out.push({ id, status: 'refused_admin_inbox' }); continue; }
    const isFollowup = Boolean(row.date_sent);
    const subject = isFollowup && !/^re:/i.test(row.subject) ? `Re: ${row.subject}` : row.subject;
    const r = await sendEmail({ dedupKey: `outreach:${row.email.toLowerCase()}:${isFollowup ? 'f1' : 'm1'}`, kind: 'outreach', to: row.email, subject, text: row.body, html: htmlBody(row.body), replyTo: replyTo(), ref: 'outreach', tags: [{ name: 'outreach_id', value: id }] });
    const ok = r.status === 'sent';
    await rpc('mrs_outreach_sent', { p_id: id, p_ok: ok, p_provider_id: r.id || null, p_error: ok ? null : (r.error || r.status) });
    out.push({ id, org: row.org, status: r.status, error: r.error });
  }
  return { results: out, limit: BATCH_MAX };
}

// Draft (not send) one polite follow-up for rows sent 8+ days ago with no reply.
export function followupText(row) {
  const name = row.contact_name && !/team|editor|staff/i.test(row.contact_name) ? row.contact_name.split(' ')[0] : 'there';
  return `Hi ${name},\n\nJust following up on my note below about ${row.opportunity ? row.opportunity.toLowerCase() : 'a possible collaboration'}. No pressure at all; if it is not a fit right now, a quick "not now" is completely fine.\n\nThanks,\nMaryland Recording Studio by Disco Sundays\nHanover, MD · +1 (833) 559-7876 · https://www.marylandrecordingstudio.com\n\n---\n${row.body || ''}`;
}

// Fetch the live page and confirm it links to this site. Only a real, found link is "Verified".
export async function verifyBacklink(id, pageUrl) {
  let u; try { u = new URL(pageUrl); } catch { throw new Error('bad url'); }
  if (!/^https?:$/.test(u.protocol) || /^(localhost|127\.|10\.|192\.168\.|169\.254\.)/.test(u.hostname)) throw new Error('bad url');
  let html = '', status = 0;
  try {
    const r = await fetch(u, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (compatible; MRS-LinkCheck/1.0; +https://www.marylandrecordingstudio.com)' }, signal: AbortSignal.timeout(12000) });
    status = r.status; html = (await r.text()).slice(0, 3_000_000);
  } catch (e) { return update(id, { backlink_url: pageUrl, notes: `Link check failed ${new Date().toISOString().slice(0, 10)}: ${e.message}` }, 'linkcheck'); }
  const anchors = [...html.matchAll(/<a\b[^>]*href\s*=\s*["']?([^"'\s>]+)[^>]*>/gi)].filter((m) => { try { return new URL(m[1], u).hostname.replace(/^www\./, '') === SITE_HOST; } catch { return false; } });
  const found = status < 400 && anchors.length > 0;
  const rel = found ? ((anchors[0][0].match(/\brel\s*=\s*["']([^"']*)["']/i) || [])[1] || 'dofollow (no rel)') : null;
  const patch = found
    ? { backlink_url: pageUrl, backlink_status: 'Verified', status: 'Verified', notes: `Verified ${new Date().toISOString().slice(0, 10)}: ${anchors.length} link(s) to ${SITE_HOST}, rel=${rel}` }
    : { backlink_url: pageUrl, backlink_status: 'Not found', notes: `Checked ${new Date().toISOString().slice(0, 10)}: HTTP ${status}, no link to ${SITE_HOST} found on the page` };
  const row = await rpc('mrs_outreach_update', { p_id: id, p: { ...patch, ...(found ? { link_attribute: rel, verified_at: new Date().toISOString() } : {}) }, p_actor: 'linkcheck' });
  return { found, rel, httpStatus: status, row };
}
