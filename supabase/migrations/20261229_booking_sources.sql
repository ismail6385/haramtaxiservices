-- Where each booking / lead came from, for the admin "Sources" report.
-- Run once in the Supabase SQL editor. Safe to run again.

-- 1) Bookings made on the website booking form
ALTER TABLE public.bookings
    ADD COLUMN IF NOT EXISTS source_page  TEXT,   -- page the visitor was on just before booking
    ADD COLUMN IF NOT EXISTS landing_page TEXT,   -- first page of the visit
    ADD COLUMN IF NOT EXISTS referrer     TEXT,   -- external site they came from (host only), e.g. google.com
    ADD COLUMN IF NOT EXISTS utm          TEXT;   -- utm_source / medium / campaign, or "gclid" for Google Ads

-- 2) WhatsApp clicks and quote forms (they go to WhatsApp, not the bookings table)
CREATE TABLE IF NOT EXISTS public.site_events (
    id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
    kind         TEXT NOT NULL CHECK (kind IN ('whatsapp_click', 'quote_form', 'call_click')),
    page         TEXT NOT NULL,
    landing_page TEXT,
    referrer     TEXT,
    utm          TEXT
);
CREATE INDEX IF NOT EXISTS site_events_created_idx ON public.site_events (created_at DESC);

-- Only the server (service role) writes and reads this table; no public access.
ALTER TABLE public.site_events ENABLE ROW LEVEL SECURITY;
