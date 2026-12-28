-- Email automation: track which automatic emails a booking has already had,
-- so nothing is sent twice. Safe to run more than once.
-- Run in Supabase → SQL Editor.

ALTER TABLE public.bookings
    ADD COLUMN IF NOT EXISTS request_emails_sent_at TIMESTAMPTZ,  -- "we received your request" + admin notice
    ADD COLUMN IF NOT EXISTS reminder_sent_at       TIMESTAMPTZ;  -- pickup reminder (cron, 2–24 h before)

-- The hourly reminder job looks for confirmed bookings by pickup date.
CREATE INDEX IF NOT EXISTS idx_bookings_reminder_due
    ON public.bookings (pickup_date)
    WHERE status = 'confirmed' AND reminder_sent_at IS NULL;
