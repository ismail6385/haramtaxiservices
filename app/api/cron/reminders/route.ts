import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase-admin';
import { isEmail, sendEmail } from '@/lib/email/core';
import { customerReminder, type BookingRow } from '@/lib/email/templates';

export const dynamic = 'force-dynamic';

// Runs every hour (Cloudflare cron → custom-worker.ts). Emails a reminder to
// customers with a CONFIRMED booking whose pickup is 2–24 hours away, once.
const WINDOW_MIN_H = 2;
const WINDOW_MAX_H = 24;
const MAX_PER_RUN = 40;

const riyadhDate = (d: Date) => new Date(d.getTime() + 3 * 3600_000).toISOString().slice(0, 10);

export async function GET(request: Request) {
    const secret = process.env.CRON_SECRET;
    if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const now = new Date();
    const from = riyadhDate(now);
    const to = riyadhDate(new Date(now.getTime() + 48 * 3600_000));

    const { data, error } = await supabaseAdmin
        .from('bookings')
        .select('*')
        .eq('status', 'confirmed')
        .is('reminder_sent_at', null)
        .gte('pickup_date', from)
        .lte('pickup_date', to)
        .limit(200);

    if (error) {
        console.error('Reminder query failed:', error.message);
        return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    }

    const due = (data as BookingRow[]).filter(b => {
        if (!isEmail(b.customer_email)) return false;
        const at = Date.parse(`${b.pickup_date}T${String(b.pickup_time).slice(0, 5)}:00+03:00`);
        if (Number.isNaN(at)) return false;
        const hours = (at - now.getTime()) / 3600_000;
        return hours >= WINDOW_MIN_H && hours <= WINDOW_MAX_H;
    }).slice(0, MAX_PER_RUN);

    let sent = 0;
    let failed = 0;
    for (const b of due) {
        // Claim first so overlapping runs never double-send.
        const { data: claimed, error: claimError } = await supabaseAdmin
            .from('bookings')
            .update({ reminder_sent_at: new Date().toISOString() })
            .eq('id', b.id)
            .is('reminder_sent_at', null)
            .select('id');
        if (claimError || !claimed?.length) continue;
        try {
            await sendEmail({ to: b.customer_email!.trim(), ...customerReminder(b) });
            sent++;
        } catch (e) {
            failed++;
            console.error(`Reminder for ${b.id} failed:`, e);
            // Release the claim so the next run can retry.
            await supabaseAdmin.from('bookings').update({ reminder_sent_at: null }).eq('id', b.id);
        }
    }

    return NextResponse.json({ ok: true, checked: data?.length ?? 0, due: due.length, sent, failed, at: now.toISOString() });
}
