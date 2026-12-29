import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_INBOX, esc, sendEmail, type Attachment } from '@/lib/email/core';

export const dynamic = 'force-dynamic';

// Resend webhook (event: email.received) for mail sent TO @haramtaxiservice.com
// (booking@, support@ …). That mail only lands in Resend "Receiving", so this
// forwards it to the owner's inbox, with Reply-To set to the original sender.
//
// Security: the webhook body is only used for the email id. The email itself is
// fetched from the Resend API with our own key, so a forged call can at most
// re-forward a real, recent email to our own inbox.

const OWN_DOMAIN = 'haramtaxiservice.com';
const MAX_AGE_MS = 24 * 60 * 60 * 1000;
const MAX_ATTACH_BYTES = 15 * 1024 * 1024;
const ID_RE = /^[0-9a-f-]{20,64}$/i;

type Received = {
    id: string;
    from?: string;
    to?: string[];
    cc?: string[];
    reply_to?: string[];
    subject?: string;
    created_at?: string;
    html?: string | null;
    text?: string | null;
    attachments?: { id: string; filename?: string; content_type?: string; size?: number; download_url?: string }[];
};

const addr = (v?: string) => (v?.match(/<([^>]+)>/)?.[1] ?? v ?? '').trim().toLowerCase();

async function resend(path: string) {
    const res = await fetch(`https://api.resend.com${path}`, {
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` },
    });
    if (!res.ok) throw new Error(`Resend ${path} → ${res.status}`);
    return res.json();
}

async function collectAttachments(e: Received): Promise<{ files: Attachment[]; skipped: string[] }> {
    const files: Attachment[] = [];
    const skipped: string[] = [];
    let total = 0;
    for (const a of e.attachments ?? []) {
        const name = a.filename || 'attachment';
        try {
            let url = a.download_url;
            if (!url) {
                const meta = await resend(`/emails/receiving/${e.id}/attachments/${a.id}`);
                url = meta.download_url;
            }
            if (!url) { skipped.push(name); continue; }
            const res = await fetch(url);
            if (!res.ok) { skipped.push(name); continue; }
            const buf = Buffer.from(await res.arrayBuffer());
            if (total + buf.length > MAX_ATTACH_BYTES) { skipped.push(name); continue; }
            total += buf.length;
            files.push({ filename: name, content: buf.toString('base64') });
        } catch {
            skipped.push(name);
        }
    }
    return { files, skipped };
}

export async function POST(request: NextRequest) {
    if (!process.env.RESEND_API_KEY) return NextResponse.json({ error: 'Not configured' }, { status: 503 });

    let payload: { type?: string; data?: { email_id?: string; id?: string } };
    try {
        payload = await request.json();
    } catch {
        return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
    }
    if (payload.type !== 'email.received') return NextResponse.json({ ignored: true });

    const id = payload.data?.email_id ?? payload.data?.id;
    if (typeof id !== 'string' || !ID_RE.test(id)) return NextResponse.json({ error: 'Bad id' }, { status: 400 });

    let e: Received;
    try {
        e = await resend(`/emails/receiving/${id}`);
    } catch (err) {
        console.error('Inbound fetch failed:', err);
        return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const from = addr(e.from);
    const to = (e.to ?? []).map(addr);
    const age = e.created_at ? Date.now() - new Date(e.created_at).getTime() : 0;

    // Only real, recent mail to our domain; never our own outgoing alerts (loop guard).
    if (!to.some(t => t.endsWith(`@${OWN_DOMAIN}`))) return NextResponse.json({ ignored: 'not for us' });
    if (from.endsWith(`@${OWN_DOMAIN}`) || from.endsWith(`.${OWN_DOMAIN}`)) return NextResponse.json({ ignored: 'own mail' });
    if (age > MAX_AGE_MS) return NextResponse.json({ ignored: 'too old' });

    const targets = ADMIN_INBOX.filter(t => !t.toLowerCase().endsWith(`@${OWN_DOMAIN}`));
    if (!targets.length) return NextResponse.json({ ignored: 'no forward target' });

    const { files, skipped } = await collectAttachments(e);
    const replyTo = addr(e.reply_to?.[0]) || from;
    const when = e.created_at ? new Date(e.created_at).toLocaleString('en-GB', { timeZone: 'Asia/Riyadh' }) + ' (Riyadh)' : '';

    const header = `
<div style="font-family:Arial,sans-serif;font-size:13px;color:#555;background:#FAFAF7;border:1px solid #EEE;border-radius:8px;padding:12px 14px;margin-bottom:16px;">
  <strong style="color:#1A1A1A;">Forwarded from ${esc(to.join(', '))}</strong><br>
  From: ${esc(e.from || from)}<br>
  ${when ? `Received: ${esc(when)}<br>` : ''}
  ${e.cc?.length ? `Cc: ${esc(e.cc.join(', '))}<br>` : ''}
  ${skipped.length ? `<span style="color:#B45309;">Not attached (too large or unavailable): ${esc(skipped.join(', '))} — open it in Resend → Receiving.</span><br>` : ''}
  <span style="color:#888;">Press Reply to answer the customer directly.</span>
</div>`;

    const body = e.html
        ? header + e.html
        : header + `<pre style="font-family:Arial,sans-serif;white-space:pre-wrap;font-size:14px;">${esc(e.text || '(no text)')}</pre>`;

    try {
        await sendEmail({
            to: targets,
            subject: `Fwd: ${e.subject || '(no subject)'}`,
            html: body,
            text: `Forwarded from ${to.join(', ')}\nFrom: ${e.from || from}\n${when}\n\n${e.text || ''}`,
            replyTo,
            attachments: files,
        });
    } catch (err) {
        console.error('Inbound forward failed:', err);
        return NextResponse.json({ error: 'Forward failed' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
}
