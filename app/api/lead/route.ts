import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_RECIPIENTS, sendEmail } from '@/lib/email/core';
import { adminNewLead } from '@/lib/email/templates';

export const dynamic = 'force-dynamic';

// Backup copy of a quote form, sent by lib/reportLead.ts just before the
// visitor is handed to WhatsApp. It only ever emails the site's own admin
// inbox, never an address supplied by the visitor.
const ALLOWED_HOSTS = new Set(['haramtaxiservice.com', 'www.haramtaxiservice.com', 'localhost']);

function sameSite(request: NextRequest) {
    const origin = request.headers.get('origin') || request.headers.get('referer');
    if (!origin) return false;
    try {
        const host = new URL(origin).hostname;
        return ALLOWED_HOSTS.has(host) || host.endsWith('.workers.dev');
    } catch {
        return false;
    }
}

export async function POST(request: NextRequest) {
    if (!sameSite(request)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    let body: { page?: unknown; message?: unknown; hp?: unknown };
    try {
        body = JSON.parse(await request.text());
    } catch {
        return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
    }

    const page = typeof body.page === 'string' ? body.page.slice(0, 200) : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    // Silent drops for bots: honeypot filled, odd page, links, or nonsense length.
    if (body.hp) return NextResponse.json({ ok: true });
    if (!page.startsWith('/') || message.length < 20 || message.length > 3000 || /https?:\/\/|www\./i.test(message)) {
        return NextResponse.json({ ok: true });
    }

    try {
        await sendEmail({ to: ADMIN_RECIPIENTS, ...adminNewLead({ page, message }) });
        return NextResponse.json({ ok: true });
    } catch (e) {
        console.error('Lead email failed:', e);
        return NextResponse.json({ ok: false }, { status: 502 });
    }
}
