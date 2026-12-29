"use client";

import { useEffect, useId, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { supabase, vehicles } from '@/lib/supabase';
import { countryCodes } from '@/data/countryCodes';
import { getAttribution } from '@/lib/attribution';
import { cn } from '@/lib/utils';

const WHATSAPP = '966575806733';
const SUGGEST = 'To be suggested';

const QUICK_ROUTES = [
    { id: 'jed-mak', from: 'Jeddah Airport (JED)', to: 'Makkah hotel', label: 'Jeddah Airport → Makkah' },
    { id: 'mak-mad', from: 'Makkah hotel', to: 'Madinah hotel', label: 'Makkah → Madinah' },
    { id: 'mad-mak', from: 'Madinah hotel', to: 'Makkah hotel', label: 'Madinah → Makkah' },
    { id: 'mak-mad-badr', from: 'Makkah hotel', to: 'Madinah hotel (via Badr Ziyarat)', label: 'Makkah → Madinah via Badr' },
    { id: 'mak-jed', from: 'Makkah hotel', to: 'Jeddah Airport (JED)', label: 'Makkah → Jeddah Airport' },
    { id: 'mad-med', from: 'Madinah hotel', to: 'Madinah Airport (MED)', label: 'Madinah hotel → Madinah Airport' },
    { id: 'mad-jed', from: 'Madinah hotel', to: 'Jeddah Airport (JED)', label: 'Madinah hotel → Jeddah Airport' },
    { id: 'mak-zy', from: 'Makkah hotel', to: 'Makkah Ziyarat tour', label: 'Makkah Ziyarat tour' },
    { id: 'mad-zy', from: 'Madinah hotel', to: 'Madinah Ziyarat tour', label: 'Madinah Ziyarat tour' },
    { id: 'mak-train', from: 'Makkah hotel', to: 'Haramain Train Station Makkah', label: 'Makkah hotel → Train station' },
    { id: 'mad-train', from: 'Madinah hotel', to: 'Haramain Train Station Madinah', label: 'Madinah hotel → Train station' },
];

const lbl = 'block text-sm font-semibold text-gray-800 mb-1.5';
const hint = 'font-normal text-gray-500';
const fld = 'w-full h-12 rounded-xl bg-white border border-gray-300 px-3.5 text-base text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

// crypto.randomUUID is missing on older iOS Safari (before 15.4).
function makeId(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
    const b = new Uint8Array(16);
    crypto.getRandomValues(b);
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    const h = Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}

// Accepts "0575…", "575…", "+92 300…", "00966…". A typed + or 00 prefix wins over the dropdown.
function fullPhone(code: string, raw: string): string {
    const t = raw.trim();
    if (t.startsWith('+')) return '+' + t.replace(/\D/g, '');
    if (t.startsWith('00')) return '+' + t.replace(/\D/g, '').slice(2);
    return code + t.replace(/\D/g, '').replace(/^0+/, '');
}

// "yyyy-mm-dd" shown without timezone shifts.
function prettyDate(d: string): string {
    const [y, m, day] = d.split('-').map(Number);
    if (!y || !m || !day) return d;
    return new Date(y, m - 1, day).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

interface BookingFormProps {
    variant?: 'default' | 'hero';
}

export default function BookingForm(_props: BookingFormProps) {
    const id = useId();
    const searchParams = useSearchParams();
    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);

    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [passengers, setPassengers] = useState('2');
    const [luggage, setLuggage] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [roundTrip, setRoundTrip] = useState(false);
    const [returnDate, setReturnDate] = useState('');
    const [returnTime, setReturnTime] = useState('');
    const [notes, setNotes] = useState('');
    const [service, setService] = useState('');
    const [name, setName] = useState('');
    const [code, setCode] = useState('+966');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const [failed, setFailed] = useState(false);
    const [ref, setRef] = useState('');

    // Prefill from links: ?pickup=&dropoff=&date=&vehicle=&service=
    useEffect(() => {
        const p = searchParams.get('pickup');
        const d = searchParams.get('dropoff');
        const dt = searchParams.get('date');
        const v = searchParams.get('vehicle');
        const s = searchParams.get('service');
        if (p) setPickup(p);
        if (d) setDropoff(d);
        if (dt && /^\d{4}-\d{2}-\d{2}$/.test(dt)) setDate(dt);
        if (v && vehicles.some(x => x.name === v)) setVehicle(v);
        if (s) setService(s);
    }, [searchParams]);

    const seats = vehicles.find(v => v.name === vehicle)?.passengers ?? 0;
    const pax = parseInt(passengers) || 1;

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-sm font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    const focusFirst = (next: Record<string, string>) => {
        const first = Object.keys(next)[0];
        if (first) document.getElementById(`${id}-${first}`)?.focus();
        return !first;
    };

    const validateTrip = () => {
        const next: Record<string, string> = {};
        if (!pickup.trim()) next.pickup = 'Please enter a pickup location.';
        if (!dropoff.trim()) next.dropoff = 'Please enter a drop-off location.';
        if (!date) next.date = 'Please choose a pickup date.';
        else if (date < today) next.date = 'The date can’t be in the past.';
        if (!time) next.time = 'Please choose a pickup time.';
        if (roundTrip && returnDate && date && returnDate < date) next.returnDate = 'Return date can’t be before the pickup date.';
        setErrors(next);
        return focusFirst(next);
    };

    const validateContact = () => {
        const next: Record<string, string> = {};
        if (!name.trim()) next.name = 'Please enter your name.';
        const digits = fullPhone(code, phone).replace(/\D/g, '');
        if (!phone.trim()) next.phone = 'Please enter your WhatsApp number.';
        else if (digits.length < 8 || digits.length > 15) next.phone = 'Please check the number — it looks too short or too long.';
        if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please check the email address, or leave it empty.';
        setErrors(next);
        return focusFirst(next);
    };

    const requestLines = () => [
        service && `Service: ${service}`,
        `Luggage: ${luggage} bag(s)`,
        !vehicle && 'Vehicle: please suggest',
        notes.trim() && `Notes: ${notes.trim()}`,
    ].filter(Boolean).join('. ');

    const waText = (reference?: string) => [
        reference ? `Hello Haram Taxi Service, I just sent booking request #${reference}.` : 'Hello Haram Taxi Service, I would like to book a taxi.',
        `Pickup: ${pickup || '___'}`,
        `Drop-off: ${dropoff || '___'}`,
        date && `Date: ${prettyDate(date)}${time ? ` at ${time}` : ''}`,
        roundTrip && `Return: ${returnDate ? prettyDate(returnDate) : 'yes'}${returnTime ? ` at ${returnTime}` : ''}`,
        `Passengers: ${passengers} · Luggage: ${luggage}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        notes.trim() && `Notes: ${notes.trim()}`,
        name && `Name: ${name}`,
    ].filter(Boolean).join('\n');
    const waHref = (reference?: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(waText(reference))}`;

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (step === 1) {
            if (validateTrip()) { setStep(2); window.scrollTo({ top: (document.getElementById(`${id}-top`)?.getBoundingClientRect().top ?? 0) + window.scrollY - 120, behavior: 'smooth' }); }
            return;
        }
        if (!validateContact()) return;

        setLoading(true);
        setFailed(false);
        const bookingId = makeId();
        const booking = {
            id: bookingId,
            customer_name: name.trim(),
            customer_email: email.trim(),
            customer_phone: fullPhone(code, phone),
            pickup_location: pickup.trim(),
            destination: dropoff.trim(),
            pickup_date: date,
            pickup_time: time,
            vehicle_type: vehicle || SUGGEST,
            passengers: pax,
            luggage: parseInt(luggage) || 0,
            special_requests: requestLines(),
            status: 'pending',
            is_round_trip: roundTrip,
            ...(roundTrip && returnDate ? { return_date: returnDate, return_time: returnTime || null } : {}),
        };

        try {
            // No .select(): visitors may insert but not read bookings (RLS).
            let { error } = await supabase.from('bookings').insert([{ ...booking, ...getAttribution() }]);
            // Source columns not added yet (migration 20261229_booking_sources.sql) → save without them.
            if (error && (error.code === 'PGRST204' || error.code === '42703')) {
                ({ error } = await supabase.from('bookings').insert([booking]));
            }
            if (error) throw error;
            fetch('/api/send-booking-emails', {
                method: 'POST',
                keepalive: true,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ bookingId }),
            }).catch(err => console.error('Booking saved; email failed:', err));
            setRef(bookingId.slice(0, 8).toUpperCase());
            setStep(3);
        } catch (err) {
            console.error('Booking insert failed:', err);
            setFailed(true);
        } finally {
            setLoading(false);
        }
    };

    /* ---------------------------------------------------------------- done */
    if (step === 3) {
        return (
            <div role="status" aria-live="polite" className="text-center py-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#1FAF54] text-white"><Check className="h-8 w-8" aria-hidden="true" /></div>
                <h3 className="mt-5 text-2xl font-bold text-gray-900">Request received</h3>
                <p className="mt-1 text-sm font-semibold text-gray-500">Reference #{ref}</p>
                <p className="mt-4 text-gray-600 leading-relaxed max-w-md mx-auto">
                    We’ll check availability and send your price on WhatsApp to <strong dir="ltr">{fullPhone(code, phone)}</strong>.
                    Your booking is confirmed once you accept the quote.
                    {email.trim() && <> A copy of your request is also sent to <strong className="break-all">{email.trim()}</strong>.</>}
                </p>
                <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
                    <a href={waHref(ref)} target="_blank" rel="noopener noreferrer"
                        className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">
                        <MessageCircle className="h-5 w-5" aria-hidden="true" /> Message us on WhatsApp
                    </a>
                    <button type="button" onClick={() => { setStep(1); setRef(''); setErrors({}); }}
                        className="inline-flex min-h-[50px] items-center justify-center rounded-xl border border-gray-300 px-6 font-semibold hover:border-brand-navy">
                        Book another trip
                    </button>
                </div>
            </div>
        );
    }

    /* ---------------------------------------------------------------- form */
    return (
        <form onSubmit={submit} noValidate aria-label="Taxi booking request" className="text-left">
            <div id={`${id}-top`} />
            {/* Progress */}
            <ol className="mb-6 grid grid-cols-2 gap-2 text-sm font-semibold" aria-label="Booking steps">
                {['Your trip', 'Your contact'].map((t, i) => {
                    const n = i + 1;
                    const active = step === n;
                    const done = step > n;
                    return (
                        <li key={t} aria-current={active ? 'step' : undefined}
                            className={cn('flex items-center gap-2 rounded-xl border px-3 py-2.5', active ? 'border-brand-navy bg-brand-navy text-white' : done ? 'border-brand-navy text-brand-navy' : 'border-gray-200 text-gray-500')}>
                            <span className={cn('flex h-6 w-6 flex-none items-center justify-center rounded-full text-xs', active ? 'bg-brand-gold text-brand-navy' : done ? 'bg-brand-navy text-white' : 'bg-gray-200')}>
                                {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : n}
                            </span>
                            {t}
                        </li>
                    );
                })}
            </ol>

            {step === 1 && (
                <div className="space-y-4">
                    <div>
                        <label htmlFor={`${id}-quick`} className={lbl}>Popular route <span className={hint}>(optional)</span></label>
                        <select id={`${id}-quick`} className={fld} defaultValue=""
                            onChange={e => {
                                const r = QUICK_ROUTES.find(x => x.id === e.target.value);
                                if (r) { setPickup(r.from); setDropoff(r.to); setErrors({}); }
                            }}>
                            <option value="">Choose a route, or type below</option>
                            {QUICK_ROUTES.map(r => <option key={r.id} value={r.id}>{r.label}</option>)}
                        </select>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor={`${id}-pickup`} className={lbl}>Pickup location *</label>
                            <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Airport, hotel or address" autoComplete="off" {...errProps('pickup')} />
                            {errText('pickup')}
                        </div>
                        <div>
                            <label htmlFor={`${id}-dropoff`} className={lbl}>Drop-off location *</label>
                            <input id={`${id}-dropoff`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)} placeholder="Hotel, address or city" autoComplete="off" {...errProps('dropoff')} />
                            {errText('dropoff')}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor={`${id}-date`} className={lbl}>Pickup date *</label>
                            <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                            {errText('date')}
                        </div>
                        <div>
                            <label htmlFor={`${id}-time`} className={lbl}>Pickup time *</label>
                            <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} {...errProps('time')} />
                            {errText('time')}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor={`${id}-pax`} className={lbl}>Passengers *</label>
                            <select id={`${id}-pax`} className={fld} value={passengers} onChange={e => setPassengers(e.target.value)}>
                                {range(1, 30).map(n => <option key={n}>{n}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor={`${id}-bags`} className={lbl}>Luggage</label>
                            <select id={`${id}-bags`} className={fld} value={luggage} onChange={e => setLuggage(e.target.value)}>
                                {range(0, 30).map(n => <option key={n} value={n}>{n} {n === '1' ? 'bag' : 'bags'}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor={`${id}-veh`} className={lbl}>Vehicle</label>
                        <select id={`${id}-veh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                            <option value="">Not sure — suggest one for me</option>
                            {vehicles.map(v => <option key={v.name} value={v.name}>{v.name} — up to {v.passengers} passengers</option>)}
                        </select>
                        {seats > 0 && pax > seats && (
                            <p role="note" className="mt-2 rounded-lg bg-brand-gold-pale px-3 py-2 text-sm text-gray-800">
                                {pax} passengers is more than a {vehicle} usually seats ({seats}). Choose a larger vehicle or let us suggest one.
                            </p>
                        )}
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                        <label className="flex items-center gap-3 cursor-pointer min-h-[32px]">
                            <input type="checkbox" checked={roundTrip} onChange={e => setRoundTrip(e.target.checked)} className="h-5 w-5 accent-brand-navy" />
                            <span className="text-sm font-semibold text-gray-800">I also need a return trip</span>
                        </label>
                        {roundTrip && (
                            <div className="mt-3 grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor={`${id}-returnDate`} className={lbl}>Return date</label>
                                    <input id={`${id}-returnDate`} type="date" min={date || today} className={fld} value={returnDate} onChange={e => setReturnDate(e.target.value)} {...errProps('returnDate')} />
                                    {errText('returnDate')}
                                </div>
                                <div>
                                    <label htmlFor={`${id}-rt`} className={lbl}>Return time</label>
                                    <input id={`${id}-rt`} type="time" className={fld} value={returnTime} onChange={e => setReturnTime(e.target.value)} />
                                </div>
                            </div>
                        )}
                    </div>

                    <div>
                        <label htmlFor={`${id}-notes`} className={lbl}>Notes <span className={hint}>(optional)</span></label>
                        <textarea id={`${id}-notes`} rows={3} value={notes} onChange={e => setNotes(e.target.value)}
                            placeholder="Flight number, children’s ages, child seat, wheelchair, extra stops…"
                            className="w-full rounded-xl bg-white border border-gray-300 px-3.5 py-3 text-base text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold" />
                        <p className="mt-1 text-xs text-gray-500">Child seats are subject to availability.</p>
                    </div>

                    <button type="submit"
                        className="w-full min-h-[54px] rounded-xl bg-brand-navy text-white font-bold text-base inline-flex items-center justify-center gap-2 hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                        Continue <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                </div>
            )}

            {step === 2 && (
                <div className="space-y-4">
                    <div>
                        <label htmlFor={`${id}-name`} className={lbl}>Full name *</label>
                        <input id={`${id}-name`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" {...errProps('name')} />
                        {errText('name')}
                    </div>

                    <div>
                        <label htmlFor={`${id}-phone`} className={lbl}>WhatsApp number *</label>
                        <div className="flex gap-2">
                            <label htmlFor={`${id}-code`} className="sr-only">Country code</label>
                            <select id={`${id}-code`} className={cn(fld, 'w-[132px] flex-none px-2 text-sm')} value={code} onChange={e => setCode(e.target.value)}>
                                {countryCodes.map(c => <option key={c.country} value={c.code}>{c.flag} {c.code} {c.country}</option>)}
                            </select>
                            <input id={`${id}-phone`} type="tel" inputMode="tel" autoComplete="tel-national" className={fld} value={phone}
                                onChange={e => setPhone(e.target.value)} placeholder="5X XXX XXXX" {...errProps('phone')} />
                        </div>
                        {errText('phone') || <p className="mt-1 text-xs text-gray-500">We send your price here. You can also type the full number with + and country code.</p>}
                    </div>

                    <div>
                        <label htmlFor={`${id}-email`} className={lbl}>Email <span className={hint}>(optional)</span></label>
                        <input id={`${id}-email`} type="email" inputMode="email" autoComplete="email" className={fld} value={email} onChange={e => setEmail(e.target.value)} {...errProps('email')} />
                        {errText('email')}
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm">
                        <p className="font-bold text-gray-900">Your trip</p>
                        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-gray-700">
                            <dt className="text-gray-500">From</dt><dd className="font-semibold break-words">{pickup}</dd>
                            <dt className="text-gray-500">To</dt><dd className="font-semibold break-words">{dropoff}</dd>
                            <dt className="text-gray-500">When</dt><dd className="font-semibold">{prettyDate(date)} at {time}</dd>
                            {roundTrip && <><dt className="text-gray-500">Return</dt><dd className="font-semibold">{returnDate ? prettyDate(returnDate) : 'Yes'}{returnTime ? ` at ${returnTime}` : ''}</dd></>}
                            <dt className="text-gray-500">Group</dt><dd className="font-semibold">{passengers} passenger(s), {luggage} bag(s)</dd>
                            <dt className="text-gray-500">Vehicle</dt><dd className="font-semibold">{vehicle || 'We’ll suggest one'}</dd>
                        </dl>
                        <p className="mt-3 text-gray-600">Price: we send it on WhatsApp after checking availability.</p>
                    </div>

                    {failed && (
                        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm">
                            <p className="font-bold text-red-800">We couldn’t send your request.</p>
                            <p className="mt-1 text-red-800">Please try again, or send the same details to us on WhatsApp — nothing is lost.</p>
                            <a href={waHref()} target="_blank" rel="noopener noreferrer"
                                className="mt-3 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#1FAF54] px-5 font-bold text-white hover:bg-[#1a9a49]">
                                <MessageCircle className="h-5 w-5" aria-hidden="true" /> Send on WhatsApp instead
                            </a>
                        </div>
                    )}

                    <div className="grid grid-cols-[auto_1fr] gap-3">
                        <button type="button" onClick={() => { setStep(1); setErrors({}); }} disabled={loading}
                            className="min-h-[54px] px-5 rounded-xl border border-gray-300 font-semibold inline-flex items-center gap-2 hover:border-brand-navy disabled:opacity-50">
                            <ArrowLeft className="h-5 w-5" aria-hidden="true" /> Back
                        </button>
                        <button type="submit" disabled={loading}
                            className="min-h-[54px] rounded-xl bg-brand-gold text-brand-navy font-black text-base inline-flex items-center justify-center gap-2 hover:bg-brand-gold-light disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2">
                            {loading ? 'Sending…' : 'Send booking request'} {!loading && <Check className="h-5 w-5" aria-hidden="true" />}
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 text-center">This sends a request, not a payment. Nothing is charged now.</p>
                </div>
            )}
        </form>
    );
}
