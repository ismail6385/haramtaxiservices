import { METHOD_LABELS, VAT_RATE, summarize, type PaymentEntry } from '../payments';
import { ADMIN_EMAIL, PHONE_DISPLAY, SITE, WHATSAPP_URL, button, details, esc, layout, p, ref } from './core';

// Booking row as stored in Supabase (only the fields the emails use).
export type BookingRow = {
    id: string;
    customer_name: string;
    customer_email?: string | null;
    customer_phone: string;
    pickup_location: string;
    destination: string;
    pickup_date: string;
    pickup_time: string;
    vehicle_type?: string | null;
    passengers?: number | null;
    luggage?: number | null;
    special_requests?: string | null;
    status?: string | null;
    is_round_trip?: boolean | null;
    return_date?: string | null;
    return_time?: string | null;
    created_at?: string | null;
    total_price?: number | null;
    amount_paid?: number | null;
    payment_status?: string | null;
    payment_method?: string | null;
    booking_type?: string | null;
    hours?: number | null;
    hourly_rate?: number | null;
    payments?: PaymentEntry[] | null;
};

type Email = { subject: string; html: string; text: string };

const time = (t?: string | null) => (t ? String(t).slice(0, 5) : '');

function prettyDate(d?: string | null) {
    if (!d) return '';
    const dt = new Date(`${d}T12:00:00+03:00`);
    if (Number.isNaN(dt.getTime())) return String(d);
    return dt.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Riyadh' });
}

function tripRows(b: BookingRow): [string, unknown][] {
    if (b.booking_type === 'hourly') {
        return [
            ['Reference', ref(b.id)],
            ['Service', 'Hourly hire — car with driver'],
            ['Start location', b.pickup_location],
            ['Plan / area', b.destination],
            ['Date', prettyDate(b.pickup_date)],
            ['Start time', time(b.pickup_time)],
            ['Hours', b.hours ? `${b.hours}` : ''],
            ['Vehicle', b.vehicle_type],
            ['Passengers', b.passengers],
        ];
    }
    return [
        ['Reference', ref(b.id)],
        ['Pickup', b.pickup_location],
        ['Drop-off', b.destination],
        ['Date', prettyDate(b.pickup_date)],
        ['Time', time(b.pickup_time)],
        ['Return', b.is_round_trip ? `${prettyDate(b.return_date)} ${time(b.return_time)}`.trim() || 'Yes — date to confirm' : ''],
        ['Vehicle', b.vehicle_type],
        ['Passengers', b.passengers],
        ['Bags', b.luggage],
    ];
}

const waDigits = (phone: string) => {
    const d = String(phone || '').replace(/\D/g, '');
    if (d.startsWith('00')) return d.slice(2);
    if (d.startsWith('0')) return `966${d.slice(1)}`;
    return d;
};

/* ------------------------------------------------------------ admin: new booking */

export function adminNewBooking(b: BookingRow): Email {
    const wa = waDigits(b.customer_phone);
    const subject = `New booking ${ref(b.id)} — ${b.customer_name} · ${b.pickup_date}`;
    const html = layout({
        title: 'New booking request',
        preheader: `${b.pickup_location} → ${b.destination} on ${b.pickup_date}`,
        body:
            p(`A new request came in through the website booking form. It is <strong>pending</strong> until you confirm a price with the customer.`) +
            details([
                ['Customer', b.customer_name],
                ['Phone', b.customer_phone],
                ['Email', b.customer_email || '—'],
                ...tripRows(b),
                ['Notes', b.special_requests],
            ]) +
            (wa ? button(`https://wa.me/${wa}`, 'WhatsApp the customer') : '') +
            button(`${SITE}/admin/bookings`, 'Open admin', '#1A1A1A'),
    });
    const text = `New booking ${ref(b.id)}\n${b.customer_name} · ${b.customer_phone} · ${b.customer_email || '-'}\n${b.pickup_location} → ${b.destination}\n${b.pickup_date} ${time(b.pickup_time)}\nVehicle: ${b.vehicle_type || '-'} · Passengers: ${b.passengers ?? '-'} · Bags: ${b.luggage ?? '-'}\n${b.special_requests || ''}`;
    return { subject, html, text };
}

/* ---------------------------------------------------- customer: request received */

export function customerRequestReceived(b: BookingRow): Email {
    const subject = `We received your request ${ref(b.id)} — Haram Taxi Service`;
    const html = layout({
        title: `Thank you, ${b.customer_name.split(' ')[0]} — we have your request`,
        preheader: 'We will reply on WhatsApp with the price for your vehicle.',
        body:
            p(`Thank you for booking with Haram Taxi Service. Here are the details you sent us.`) +
            details(tripRows(b)) +
            p(`<strong>What happens next:</strong> we check the trip and reply on WhatsApp or by phone with the price for the whole vehicle. Nothing is booked until you accept that price.`) +
            p(`Need to change something? Reply to this email or message us on WhatsApp.`) +
            button(`${WHATSAPP_URL}?text=${encodeURIComponent(`Hello Haram Taxi Service, about my booking ${ref(b.id)}`)}`, `WhatsApp ${PHONE_DISPLAY}`),
    });
    const text = `Thank you for your request ${ref(b.id)}.\n${b.pickup_location} → ${b.destination}\n${b.pickup_date} ${time(b.pickup_time)}\nWe will reply on WhatsApp with the price for the vehicle. Nothing is booked until you accept it.\nWhatsApp: ${PHONE_DISPLAY}`;
    return { subject, html, text };
}

/* ---------------------------------------------------------- admin: new quote lead */

export function adminNewLead({ page, message }: { page: string; message: string }): Email {
    const firstLine = message.split('\n').find(l => /^(Pickup|From|Route|Trip):/i.test(l)) || message.split('\n')[0];
    const subject = `Quote lead — ${firstLine.slice(0, 80)}`;
    const html = layout({
        title: 'New quote request from the website',
        preheader: firstLine,
        body:
            p(`A visitor filled in a quote form and was sent to WhatsApp. If no WhatsApp message arrives, the details are below.`) +
            details([['Page', `${SITE}${page}`], ['Received', new Date().toLocaleString('en-GB', { timeZone: 'Asia/Riyadh' }) + ' (Riyadh)']]) +
            `<div style="background:#FAFAF7;border:1px solid #EEEEEE;border-radius:10px;padding:16px;font-size:14px;line-height:1.6;color:#1A1A1A;white-space:pre-line;">${esc(message)}</div>` +
            p(`<span style="font-size:13px;color:#777777;">The form does not ask for a phone number — the customer contacts you on WhatsApp. This email is a backup copy of what they were about to send.</span>`),
    });
    return { subject, html, text: `Page: ${SITE}${page}\n\n${message}` };
}

/* -------------------------------------------------------- customer: pickup reminder */

export function customerReminder(b: BookingRow): Email {
    const subject = `Reminder: your pickup ${prettyDate(b.pickup_date)} at ${time(b.pickup_time)} ${ref(b.id)}`;
    const html = layout({
        title: 'Your ride is coming up',
        preheader: `${b.pickup_location} at ${time(b.pickup_time)}`,
        body:
            p(`Dear ${esc(b.customer_name)}, this is a reminder of your confirmed trip with Haram Taxi Service.`) +
            details(tripRows(b)) +
            p(`Please be ready at the pickup point a few minutes early. If your flight, hotel or plans have changed, tell us on WhatsApp as soon as you can.`) +
            button(`${WHATSAPP_URL}?text=${encodeURIComponent(`Hello Haram Taxi Service, about my booking ${ref(b.id)}`)}`, 'Message us on WhatsApp'),
    });
    const text = `Reminder ${ref(b.id)}: ${b.pickup_location} → ${b.destination} on ${b.pickup_date} at ${time(b.pickup_time)}. Changes? WhatsApp ${PHONE_DISPLAY}.`;
    return { subject, html, text };
}

/* ------------------------------------------------------- customer: status updates */

export function customerConfirmed(b: BookingRow): Email {
    const subject = `Booking confirmed ${ref(b.id)} — Haram Taxi Service`;
    const html = layout({
        title: 'Your booking is confirmed',
        preheader: `${b.pickup_location} → ${b.destination}`,
        body:
            p(`Dear ${esc(b.customer_name)}, your booking has been confirmed by our team.`) +
            details(tripRows(b)) +
            p(`We will send a reminder before your pickup. If anything changes, message us on WhatsApp.`) +
            button(`${WHATSAPP_URL}?text=${encodeURIComponent(`Hello Haram Taxi Service, about my booking ${ref(b.id)}`)}`, 'Message us on WhatsApp'),
    });
    return { subject, html, text: `Booking confirmed ${ref(b.id)}: ${b.pickup_location} → ${b.destination} on ${b.pickup_date} at ${time(b.pickup_time)}.` };
}

export function customerCancelled(b: BookingRow): Email {
    const subject = `Booking cancelled ${ref(b.id)} — Haram Taxi Service`;
    const html = layout({
        title: 'Your booking has been cancelled',
        body:
            p(`Dear ${esc(b.customer_name)}, booking ${ref(b.id)} (${esc(b.pickup_location)} → ${esc(b.destination)}) has been cancelled.`) +
            p(`If this is a mistake or you would like to book again, reply to this email or message us on WhatsApp.`) +
            button(`${SITE}/booking`, 'Book again', '#1A1A1A') +
            button(WHATSAPP_URL, 'WhatsApp us'),
    });
    return { subject, html, text: `Booking ${ref(b.id)} has been cancelled. To rebook: ${SITE}/booking or WhatsApp ${PHONE_DISPLAY}.` };
}

export function customerThankYou(b: BookingRow): Email {
    const subject = `Thank you for travelling with Haram Taxi Service`;
    const html = layout({
        title: `Thank you, ${b.customer_name.split(' ')[0]}`,
        preheader: 'We hope your journey went well.',
        body:
            p(`Thank you for travelling with us from ${esc(b.pickup_location)} to ${esc(b.destination)}. We hope the journey went well — and if it was for Umrah or Ziyarat, may Allah accept it.`) +
            p(`If anything was not right, please reply to this email and tell us. We read every message.`) +
            p(`Next trip — airport, Ziyarat or city to city — book again in a minute:`) +
            button(`${SITE}/booking`, 'Book another trip', '#1A1A1A') +
            button(WHATSAPP_URL, 'WhatsApp us'),
    });
    return { subject, html, text: `Thank you for travelling with Haram Taxi Service. Book your next trip: ${SITE}/booking · WhatsApp ${PHONE_DISPLAY}` };
}

/* ------------------------------------------- customer: quotation / confirmation PDF */

const sar = (n?: number | null) => (n ? `SAR ${Number(n).toLocaleString('en-US')}` : '');

export function customerQuotation(b: BookingRow): Email {
    const accept = `${WHATSAPP_URL}?text=${encodeURIComponent(`Hello Haram Taxi Service, I accept quotation ${ref(b.id)} (${sar(b.total_price)}).`)}`;
    const subject = `Your quotation ${ref(b.id)} — ${sar(b.total_price)} · Haram Taxi Service`;
    const html = layout({
        title: 'Your price is ready',
        preheader: `${b.pickup_location} → ${b.destination} · ${sar(b.total_price)} for the vehicle`,
        body:
            p(`Dear ${esc(b.customer_name)}, thank you for your request. Here is our price for your trip — the full quotation is attached as a PDF.`) +
            details([...tripRows(b), ['Price', `${sar(b.total_price)} for the vehicle`]]) +
            p(`<strong>To accept:</strong> tap the button below or reply to this email. Nothing is booked until you accept and we confirm.`) +
            p(`Cash or bank transfer: <strong>${sar(b.total_price)}</strong>. Card, online or POS: ${vatPct} VAT is added (<strong>${sar(Math.round(Number(b.total_price) * (1 + VAT_RATE) * 100) / 100)}</strong>).`) +
            p(`If the date, time, route or vehicle changes, the price may change — just tell us and we will send a new quotation.`) +
            button(accept, 'Accept on WhatsApp') +
            button(`mailto:booking@haramtaxiservice.com?subject=${encodeURIComponent(`Accept quotation ${ref(b.id)}`)}`, 'Accept by email', '#1A1A1A'),
    });
    const text = `Quotation ${ref(b.id)}: ${b.pickup_location} → ${b.destination} on ${b.pickup_date} at ${time(b.pickup_time)} — ${sar(b.total_price)} for the vehicle. To accept, reply to this email or WhatsApp ${PHONE_DISPLAY}. PDF attached.`;
    return { subject, html, text };
}

export function customerBookingDocument(b: BookingRow, revised: boolean): Email {
    const subject = revised
        ? `Updated booking ${ref(b.id)} — new time ${prettyDate(b.pickup_date)} ${time(b.pickup_time)}`
        : `Booking confirmation ${ref(b.id)} — Haram Taxi Service`;
    const html = layout({
        title: revised ? 'Your booking has been updated' : 'Your booking confirmation',
        preheader: `${prettyDate(b.pickup_date)} at ${time(b.pickup_time)} · ${b.pickup_location}`,
        body:
            p(revised
                ? `Dear ${esc(b.customer_name)}, we have updated your booking as requested. The new details are below and in the attached PDF, which replaces any earlier confirmation.`
                : `Dear ${esc(b.customer_name)}, your booking is confirmed. Your confirmation is attached as a PDF — keep it handy on your phone.`) +
            details([...tripRows(b), ['Price', b.total_price ? `${sar(b.total_price)} for the vehicle` : '']]) +
            p(`Please check the date and time. If anything is wrong, reply to this email or message us on WhatsApp.`) +
            button(`${WHATSAPP_URL}?text=${encodeURIComponent(`Hello Haram Taxi Service, about my booking ${ref(b.id)}`)}`, 'Message us on WhatsApp'),
    });
    const text = `${revised ? 'Updated booking' : 'Booking confirmation'} ${ref(b.id)}: ${b.pickup_location} → ${b.destination} on ${b.pickup_date} at ${time(b.pickup_time)}. PDF attached. Changes? WhatsApp ${PHONE_DISPLAY}.`;
    return { subject, html, text };
}

const received = (b: BookingRow) => summarize(b).received;
const vatPct = `${Math.round(VAT_RATE * 100)}%`;

export function customerInvoice(b: BookingRow): Email {
    const s = summarize(b);
    const total = s.fare;
    const paid = s.received;
    const due = s.balance;
    const subject = `Invoice ${ref(b.id)} — ${sar(total)} · Haram Taxi Service`;
    const html = layout({
        title: 'Your invoice',
        preheader: due ? `Balance due ${sar(due)}` : 'Paid in full — thank you',
        body:
            p(`Dear ${esc(b.customer_name)}, please find your invoice attached as a PDF.`) +
            details([
                ...tripRows(b),
                ['Fare', sar(total)],
                ['VAT (card / POS)', s.vat ? sar(s.vat) : ''],
                ['Paid', paid ? sar(paid) : 'SAR 0'],
                ['Balance due', due ? sar(due) : 'SAR 0 — paid in full'],
            ]) +
            p(due ? `Please quote reference <strong>${ref(b.id)}</strong> with your payment. Cash or bank transfer: <strong>${sar(due)}</strong>. Card, online or POS: ${vatPct} VAT is added — <strong>${sar(s.balanceWithVat)}</strong>.` : `This invoice is paid in full. Thank you!`) +
            button(`${WHATSAPP_URL}?text=${encodeURIComponent(`Hello Haram Taxi Service, about invoice ${ref(b.id)}`)}`, 'Message us on WhatsApp'),
    });
    return { subject, html, text: `Invoice ${ref(b.id)}: total ${sar(total)}, paid ${sar(paid)}, balance ${sar(due)}. PDF attached.` };
}

export function customerReceipt(b: BookingRow): Email {
    const s = summarize(b);
    const total = s.fare;
    const paid = s.received;
    const left = s.balance;
    const last = s.entries[s.entries.length - 1];
    const subject = `Payment receipt ${ref(b.id)} — ${sar(paid)} received`;
    const html = layout({
        title: 'Payment received — thank you',
        preheader: `${sar(paid)} received for booking ${ref(b.id)}`,
        body:
            p(`Dear ${esc(b.customer_name)}, we have received your payment. Your receipt is attached as a PDF.`) +
            details([
                ['Reference', ref(b.id)],
                ['Latest payment', last ? `${sar(last.amount + last.vat)} · ${METHOD_LABELS[last.method]}${last.vat ? ` (incl. VAT ${sar(last.vat)})` : ''}` : ''],
                ['Total received', sar(paid)],
                ['Fare', total ? sar(total) : ''],
                ['Balance remaining', total ? sar(left) : ''],
            ]) +
            p(`Questions about this payment? Reply to this email or message us on WhatsApp.`),
    });
    return { subject, html, text: `Receipt ${ref(b.id)}: ${sar(paid)} received. Balance ${sar(left)}. PDF attached.` };
}

export const amountReceived = received;

export { ADMIN_EMAIL };
