import { Resend } from 'resend';

// Shared email plumbing: one client, one sender, one branded layout.
// Server-only — never import from a 'use client' file.

export const SITE = 'https://haramtaxiservice.com';
export const FROM = 'Haram Taxi Service <bookings@haramtaxiservice.com>';
export const REPLY_TO = 'booking@haramtaxiservice.com';
export const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'booking@haramtaxiservice.com';
/**
 * Mail sent to @haramtaxiservice.com lands in Resend "Receiving", not a normal
 * inbox — so admin alerts also go to the business Gmail the owner reads.
 * Override with ADMIN_INBOX (comma-separated) if needed.
 */
export const ADMIN_INBOX = (process.env.ADMIN_INBOX || 'haramtaxiservice@gmail.com')
    .split(',').map(s => s.trim()).filter(Boolean);
export const ADMIN_RECIPIENTS = Array.from(new Set([ADMIN_EMAIL, ...ADMIN_INBOX].map(s => s.toLowerCase())));
export const WHATSAPP_URL = 'https://wa.me/966575806733';
export const PHONE_DISPLAY = '+966 57 580 6733';

const apiKey = process.env.RESEND_API_KEY;
const resend = apiKey ? new Resend(apiKey) : null;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const isEmail = (v: unknown): v is string => typeof v === 'string' && EMAIL_RE.test(v.trim());

export function esc(v: unknown): string {
    if (v === null || v === undefined) return '';
    return String(v)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

export const ref = (id: string | undefined | null) => (id ? `#${String(id).slice(0, 8).toUpperCase()}` : '');

/** Two-column details table. Rows with an empty value are skipped. */
export function details(rows: [string, unknown][]) {
    const body = rows
        .filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== '')
        .map(([k, v]) => `
            <tr>
                <td style="padding:10px 0;border-bottom:1px solid #EEEEEE;color:#6B6B6B;font-size:14px;width:38%;vertical-align:top;">${esc(k)}</td>
                <td style="padding:10px 0;border-bottom:1px solid #EEEEEE;color:#1A1A1A;font-size:14px;font-weight:600;vertical-align:top;white-space:pre-line;">${esc(v)}</td>
            </tr>`)
        .join('');
    return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:16px 0;">${body}</table>`;
}

export function button(href: string, label: string, color = '#1FAF54', text = '#FFFFFF') {
    return `<a href="${esc(href)}" style="display:inline-block;background:${color};color:${text};padding:13px 26px;border-radius:10px;font-weight:700;font-size:15px;text-decoration:none;margin:6px 8px 6px 0;">${esc(label)}</a>`;
}

export const p = (html: string) => `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#333333;">${html}</p>`;

/** Branded wrapper. `body` is trusted HTML built from esc()'d values. */
export function layout({ title, preheader, body }: { title: string; preheader?: string; body: string }) {
    return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:#F4F4F2;font-family:Arial,Helvetica,sans-serif;">
${preheader ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>` : ''}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F4F2;padding:24px 12px;">
<tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border-radius:14px;overflow:hidden;">
        <tr><td style="background:#1A1A1A;padding:22px 28px;">
            <span style="color:#FFCC00;font-size:18px;font-weight:800;letter-spacing:0.5px;">HARAM TAXI SERVICE</span>
        </td></tr>
        <tr><td style="padding:28px;">
            <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#1A1A1A;">${esc(title)}</h1>
            ${body}
        </td></tr>
        <tr><td style="background:#FAFAF7;padding:18px 28px;border-top:1px solid #EEEEEE;font-size:12px;line-height:1.6;color:#777777;">
            Haram Taxi Service · WhatsApp <a href="${WHATSAPP_URL}" style="color:#777777;">${PHONE_DISPLAY}</a> ·
            <a href="mailto:${REPLY_TO}" style="color:#777777;">${REPLY_TO}</a><br>
            <a href="${SITE}" style="color:#777777;">haramtaxiservice.com</a>
        </td></tr>
    </table>
</td></tr>
</table>
</body>
</html>`;
}

export type Attachment = { filename: string; content: string /* base64 */ };
type SendArgs = { to: string | string[]; subject: string; html: string; text?: string; replyTo?: string; attachments?: Attachment[] };

/** Sends one email. Throws if the email service is not configured or Resend rejects it. */
export async function sendEmail({ to, subject, html, text, replyTo, attachments }: SendArgs) {
    if (!resend) throw new Error('Email service not configured (RESEND_API_KEY missing)');
    const { data, error } = await resend.emails.send({
        from: FROM,
        to: Array.isArray(to) ? to : [to],
        subject,
        html,
        ...(text ? { text } : {}),
        replyTo: replyTo || REPLY_TO,
        ...(attachments?.length ? { attachments } : {}),
    });
    if (error) throw new Error(`Resend: ${error.message}`);
    return data;
}
