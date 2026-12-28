-- Hourly hire jobs live in the same bookings table so quotations, invoices,
-- receipts, reminders and status emails all work for them too.
ALTER TABLE public.bookings
    ADD COLUMN IF NOT EXISTS booking_type TEXT NOT NULL DEFAULT 'transfer',
    ADD COLUMN IF NOT EXISTS hours NUMERIC(5,1),
    ADD COLUMN IF NOT EXISTS hourly_rate NUMERIC(10,2);

DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'bookings_booking_type_check') THEN
        ALTER TABLE public.bookings
            ADD CONSTRAINT bookings_booking_type_check CHECK (booking_type IN ('transfer', 'hourly'));
    END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_bookings_booking_type ON public.bookings (booking_type, pickup_date);
