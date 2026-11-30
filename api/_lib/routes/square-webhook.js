// POST /api/integrations/square — Square webhook (bookings + payments) → one admin notification per event.
// Needs SQUARE_WEBHOOK_SIGNATURE_KEY (from the Square Developer Dashboard webhook subscription) and
// SQUARE_WEBHOOK_URL = the exact notification URL registered in Square (used in the signature).
// SQUARE_ACCESS_TOKEN (optional) lets us add the customer name and service name.
// Payment status is reported exactly as Square sends it: COMPLETED is the only "paid" state.
import crypto from 'node:crypto';
import { send } from '../http.js';
import { rawBody } from '../raw.js';
import { squareFetch, squareConfigured } from '../square.js';
import { sendEmail, layoutEmail, dashboardUrl } from '../notify.js';

export function verifySquare(raw, signature, key, url) {
  if (!signature || !key || !url) return false;
  const expected = crypto.createHmac('sha256', key).update(url + raw).digest('base64');
  const a = Buffer.from(String(signature)), b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const money = (m) => (m && typeof m.amount === 'number' ? `$${(m.amount / 100).toFixed(2)} ${m.currency || ''}`.trim() : '');
const et = (iso) => (iso ? new Date(iso).toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'medium', timeStyle: 'short' }) + ' ET' : '');

async function lookupCustomer(id) {
  if (!id || !squareConfigured()) return {};
  const c = (await squareFetch(`/v2/customers/${encodeURIComponent(id)}`).catch(() => ({}))).customer || {};
  return { name: [c.given_name, c.family_name].filter(Boolean).join(' '), email: c.email_address || '', phone: c.phone_number || '' };
}
async function lookupServices(segments = []) {
  if (!segments.length || !squareConfigured()) return '';
  const ids = segments.map((s) => s.service_variation_id).filter(Boolean);
  const r = await squareFetch('/v2/catalog/batch-retrieve', { object_ids: ids, include_related_objects: true }).catch(() => ({}));
  const items = new Map((r.related_objects || []).filter((o) => o.type === 'ITEM').map((o) => [o.id, o.item_data?.name]));
  return (r.objects || []).map((v) => [items.get(v.item_variation_data?.item_id), v.item_variation_data?.name].filter(Boolean).join(' – ')).join(', ');
}

export default async function squareWebhook(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'method_not_allowed' });
  const key = process.env.SQUARE_WEBHOOK_SIGNATURE_KEY, url = process.env.SQUARE_WEBHOOK_URL;
  if (!key || !url) return send(res, 503, { error: 'not_configured' });
  let raw; try { raw = await rawBody(req); } catch { return send(res, 413, { error: 'too_large' }); }
  if (!verifySquare(raw, req.headers['x-square-hmacsha256-signature'], key, url)) return send(res, 401, { error: 'bad_signature' });
  let evt; try { evt = JSON.parse(raw); } catch { return send(res, 400, { error: 'bad_json' }); }
  const type = String(evt.type || ''), eventId = String(evt.event_id || ''), obj = evt.data?.object || {};
  let subject = '', rows = [], intro = '';
  if (type.startsWith('booking.')) {
    const b = obj.booking || {}; const c = await lookupCustomer(b.customer_id); const svc = await lookupServices(b.appointment_segments);
    const verb = type === 'booking.created' ? 'New booking' : `Booking ${String(b.status || 'updated').toLowerCase().replace(/_/g, ' ')}`;
    subject = `${verb}: ${svc || 'session'} · ${et(b.start_at)}`;
    rows = [['Status (from Square)', b.status], ['Service', svc], ['Start', et(b.start_at)], ['Customer', c.name], ['Email', c.email], ['Phone', c.phone], ['Note', b.customer_note], ['Square booking ID', b.id]];
    intro = 'Square reported a booking change. Details are exactly as Square sent them.';
  } else if (type.startsWith('payment.')) {
    const p = obj.payment || {}; const c = await lookupCustomer(p.customer_id);
    const paid = p.status === 'COMPLETED';
    subject = `${paid ? 'Payment received' : `Payment ${String(p.status || '').toLowerCase()}`}: ${money(p.total_money || p.amount_money)}${c.name ? ` · ${c.name}` : ''}`;
    rows = [['Payment status (from Square)', p.status], ['Amount', money(p.total_money || p.amount_money)], ['Customer', c.name], ['Email', c.email || p.buyer_email_address], ['Note', p.note], ['Receipt', p.receipt_url], ['Square payment ID', p.id]];
    intro = paid ? 'Square marked this payment COMPLETED.' : 'This payment is NOT completed yet. Do not treat it as paid.';
    if (!paid && type === 'payment.created' && p.status === 'APPROVED') intro = 'Approved but not yet completed (captured). Not paid yet.';
  } else return send(res, 200, { ok: true, ignored: type });
  await sendEmail({ dedupKey: `sq:${eventId || crypto.createHash('sha256').update(raw).digest('hex')}`, kind: 'square_event', ref: 'leads', subject,
    html: layoutEmail(subject, rows.filter(([, v]) => v), { intro, cta: { label: 'Open dashboard', url: dashboardUrl('leads') } }),
    text: `${subject}\n\n${rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n')}` });
  return send(res, 200, { ok: true });
}
