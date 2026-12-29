import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';

export const dynamic = 'force-dynamic';

// Counts WhatsApp clicks / quote forms / call clicks per page for the admin
// Sources report. Stores no personal data: only page paths, referrer host and UTM tags.
const ALLOWED_HOSTS = new Set(['haramtaxiservice.com', 'www.haramtaxiservice.com', 'localhost']);
const KINDS = new Set(['whatsapp_click', 'quote_form', 'call_click']);
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse/i;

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

const path = (v: unknown) => (typeof v === 'string' && v.startsWith('/') ? v.slice(0, 200) : null);
const text = (v: unknown, max: number) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : null);

export async function POST(request: NextRequest) {
    if (!sameSite(request) || BOT.test(request.headers.get('user-agent') || '')) return NextResponse.json({ ok: true });

    let body: Record<string, unknown>;
    try {
        body = JSON.parse(await request.text());
    } catch {
        return NextResponse.json({ ok: true });
    }

    const page = path(body.page);
    const kind = typeof body.kind === 'string' && KINDS.has(body.kind) ? body.kind : null;
    if (!page || !kind || page.startsWith('/admin')) return NextResponse.json({ ok: true });

    const { error } = await supabaseAdmin.from('site_events').insert({
        kind,
        page,
        landing_page: path(body.landing_page),
        referrer: text(body.referrer, 120)?.replace(/[^a-z0-9.\-]/gi, '') || null,
        utm: text(body.utm, 120),
    });
    if (error) console.error('[track] insert failed:', error.message);
    return NextResponse.json({ ok: true });
}
