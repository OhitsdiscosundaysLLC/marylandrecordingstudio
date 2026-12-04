// One place for every email setting. Change the destination or sender here (via Vercel env), nowhere else.
//   RESEND_API_KEY           this project's dedicated Resend key (server-side only)
//   ADMIN_NOTIFICATION_EMAIL the one inbox that receives every website notification and every outreach reply
//   EMAIL_FROM               verified sender, e.g. "Maryland Recording Studio <hello@marylandrecordingstudio.com>".
//                            Set it ONLY after the domain shows "verified" in Resend.
//   EMAIL_REPLY_TO           optional; defaults to ADMIN_NOTIFICATION_EMAIL
// Legacy names (CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL) are still read so older configs keep working.
export const RESEND_TEST_SENDER = 'Maryland Recording Studio <onboarding@resend.dev>';

export const apiKeySet = () => Boolean(process.env.RESEND_API_KEY);
export const adminEmail = () => (process.env.ADMIN_NOTIFICATION_EMAIL || process.env.CONTACT_TO_EMAIL || '').trim();
export const fromAddress = () => (process.env.EMAIL_FROM || process.env.CONTACT_FROM_EMAIL || '').trim();
export const replyTo = () => (process.env.EMAIL_REPLY_TO || adminEmail()).trim();
// A verified sender is required before emailing anyone other than the Resend account owner.
export const senderReady = () => Boolean(apiKeySet() && fromAddress());
export const adminReady = () => Boolean(apiKeySet() && adminEmail());

export function emailStatus() {
  return {
    apiKey: apiKeySet(),
    adminEmail: adminEmail() ? maskEmail(adminEmail()) : null,
    sender: fromAddress() || null,
    senderReady: senderReady(),
    replyTo: replyTo() ? maskEmail(replyTo()) : null,
    webhookSecret: Boolean(process.env.RESEND_WEBHOOK_SECRET),
  };
}
export function maskEmail(e) { const [u, d] = String(e).split('@'); return d ? `${u.slice(0, 2)}…@${d}` : '…'; }
