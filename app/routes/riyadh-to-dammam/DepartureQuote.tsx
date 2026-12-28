'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { EAST_DROPS, RIYADH_PICKUPS, TRIP_TYPES } from './options';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';
// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: '', label: 'Suggest one for me', seats: 0 },
    { value: 'Toyota Camry', label: 'Sedan — Toyota Camry (up to 4)', seats: 4 },
    { value: 'GMC Yukon', label: 'SUV — GMC Yukon (up to 7)', seats: 7 },
    { value: 'Hyundai Staria', label: 'Van — Hyundai Staria (up to 7)', seats: 7 },
    { value: 'Toyota Hiace', label: 'Group van — Toyota Hiace (up to 11)', seats: 11 },
];

// Extra driving beyond central Dammam, in minutes (rough guide).
const EXTRA: Record<string, number> = { 'Al Khobar': 20, Dhahran: 15, 'King Fahd International Airport (DMM)': 30, Jubail: 75, Qatif: 20 };

const lbl = 'block text-[12px] font-bold uppercase tracking-[0.14em] text-[#0E4A3A] mb-1.5';
const fld = 'w-full h-12 rounded-lg bg-white border border-gray-300 px-3 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-[#0E4A3A] focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));
const clock = (mins: number) => {
    const m = ((mins % 1440) + 1440) % 1440;
    const h = Math.floor(m / 60), mm = m % 60;
    return `${((h + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
};

export default function DepartureQuote() {
    const id = useId();
    const [pickup, setPickup] = useState(RIYADH_PICKUPS[0]);
    const [dropoff, setDropoff] = useState(EAST_DROPS[0]);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('1');
    const [bags, setBags] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [trip, setTrip] = useState(TRIP_TYPES[0]);
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const seats = VEHICLES.find(v => v.value === vehicle)?.seats ?? 0;

    // Arrival estimate: about 4 hours of driving + one short stop, plus extra beyond Dammam.
    const eta = useMemo(() => {
        const m = time.match(/^(\d{2}):(\d{2})$/);
        if (!m) return null;
        const start = +m[1] * 60 + +m[2];
        const extra = EXTRA[dropoff] ?? 0;
        return { from: clock(start + 240 + extra), to: clock(start + 285 + extra) };
    }, [time, dropoff]);

    useEffect(() => {
        const apply = () => {
            const h = window.location.hash;
            const d = h.match(/^#drop-(\d)$/);
            const t = h.match(/^#trip-(\d)$/);
            if (d && EAST_DROPS[+d[1]]) setDropoff(EAST_DROPS[+d[1]]);
            else if (t && TRIP_TYPES[+t[1]]) setTrip(TRIP_TYPES[+t[1]]);
            else return;
            document.getElementById('plan')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const message = [
        'Hello Haram Taxi Service, I would like a quote for a private taxi from Riyadh to Dammam.',
        `Pickup: ${pickup || '___'}`,
        `Drop-off: ${dropoff || '___'}`,
        `Date: ${date || '___'}${time ? ` at ${time}` : ''}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        `Trip: ${trip}`,
        notes && `Notes: ${notes}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', /riyadh|ruh/i.test(pickup) ? pickup : `${pickup}, Riyadh`);
    if (dropoff) qs.set('dropoff', dropoff);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', ['Riyadh to Dammam', time && `Pickup ${time}`, trip, notes, `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-gray-900">Your Riyadh → Dammam details are ready</h3>
                <p className="mt-2 text-gray-700">Press send in WhatsApp. We reply with a price for the whole car — nothing is booked until you accept it.</p>
                <div className="mt-5 flex flex-col gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">WhatsApp didn’t open? Try again</a>
                    <button type="button" onClick={() => setSent(false)} className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-gray-300 px-6 font-semibold hover:border-[#0E4A3A]">Edit details</button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Riyadh to Dammam quote request"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup in Riyadh.';
                if (!dropoff.trim()) next.dropoff = 'Add a drop-off.';
                if (!date) next.date = 'Choose a travel date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
            className="space-y-3"
        >
            <datalist id={`${id}-ruh`}>{RIYADH_PICKUPS.map(p => <option key={p} value={p} />)}</datalist>
            <datalist id={`${id}-east`}>{EAST_DROPS.map(p => <option key={p} value={p} />)}</datalist>

            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>From — Riyadh</label>
                    <input id={`${id}-pickup`} list={`${id}-ruh`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} autoComplete="off" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-dropoff`} className={lbl}>To — Eastern Province</label>
                    <input id={`${id}-dropoff`} list={`${id}-east`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)} autoComplete="off" {...errProps('dropoff')} />
                    {errText('dropoff')}
                </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Date</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-time`} className={lbl}>Leave Riyadh at</label>
                    <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
            </div>

            <p aria-live="polite" className="rounded-lg bg-[#E7F1EC] px-4 py-3 text-sm text-[#0E4A3A]">
                {eta ? (
                    <>Estimated arrival in {dropoff || 'Dammam'}: <strong>{eta.from} – {eta.to}</strong>. Traffic and stops can change this.</>
                ) : (
                    <>Add a pickup time to see an estimated arrival. The drive is about 4 hours.</>
                )}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                    <label htmlFor={`${id}-pax`} className={lbl}>Passengers</label>
                    <select id={`${id}-pax`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>{range(1, 11).map(v => <option key={v}>{v}</option>)}</select>
                </div>
                <div>
                    <label htmlFor={`${id}-bags`} className={lbl}>Bags</label>
                    <select id={`${id}-bags`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>{range(0, 15).map(v => <option key={v}>{v}</option>)}</select>
                </div>
                <div className="col-span-2 sm:col-span-1">
                    <label htmlFor={`${id}-trip`} className={lbl}>Trip</label>
                    <select id={`${id}-trip`} className={fld} value={trip} onChange={e => setTrip(e.target.value)}>{TRIP_TYPES.map(t => <option key={t}>{t}</option>)}</select>
                </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-veh`} className={lbl}>Vehicle</label>
                    <select id={`${id}-veh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-notes`} className={lbl}>Notes</label>
                    <input id={`${id}-notes`} className={fld} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Flight, company, child seat…" />
                </div>
            </div>
            {seats > 0 && (parseInt(pax) || 1) > seats && (
                <p role="note" className="rounded-lg bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">{pax} passengers is more than a {vehicle} usually seats ({seats}). We’ll suggest a larger vehicle.</p>
            )}

            <div className="pt-1 grid gap-2 sm:grid-cols-[1.3fr_1fr]">
                <button type="submit" className="min-h-[52px] rounded-lg bg-[#1FAF54] hover:bg-[#1a9a49] px-6 text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get my WhatsApp quote
                </button>
                <Link href={`/booking?${qs.toString()}`} className="flex min-h-[52px] items-center justify-center rounded-lg border-2 border-[#0E4A3A] px-6 text-[#0E4A3A] font-bold hover:bg-[#0E4A3A] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Booking form
                </Link>
            </div>
            <p className="text-xs text-gray-600">A quote request, not a booking. Child seats are subject to availability.</p>
        </form>
    );
}
