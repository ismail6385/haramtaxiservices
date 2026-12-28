-- Several payments per booking (cash, bank transfer, online, POS), each with
-- its own VAT. amount_paid / payment_status / payment_method stay as summaries.
ALTER TABLE public.bookings
    ADD COLUMN IF NOT EXISTS payments JSONB NOT NULL DEFAULT '[]'::jsonb;
