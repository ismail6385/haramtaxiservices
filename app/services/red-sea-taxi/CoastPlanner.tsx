'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { STOPS, TRIP_TYPES, distance } from './options';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';
// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: '', label: 'Suggest one for me', seats: 0 },
    { value: 'Toyota Camry', label: 'Sedan — Toyota Camry (up to 4)', seats: 4 },
    { value: 'Hyundai Staria', label: 'Van — Hyundai Staria (up to 7)', seats: 7 },
    { value: 'GMC Yukon', label: 'SUV — GMC Yukon (up to 7)', seats: 7 },
    { value: 'Toyota Hiace', label: 'Group van — Toyota Hiace (up to 11)', seats: 11 },
    { value: 'Toyota Coaster', label: 'Minibus — Toyota Coaster (up to 17)', seats: 17 },
];

const lbl = 'block text-[12px] font-bold uppercase tracking-[0.14em] text-gray-600 mb-1.5';
const fld = 'w-full h-12 rounded-lg bg-white border border-[#CFE0DF] px-3 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-[#0F6E73] focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function CoastPlanner() {
    const id = useId();
    const [from, setFrom] = useState('jeddah');
    const [to, setTo] = useState('yanbu');
    const [type, setType] = useState(TRIP_TYPES[0]);
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [flight, setFlight] = useState('');
    const [pax, setPax] = useState('2');
    const [bags, setBags] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const a = STOPS.find(s => s.key === from)!;
    const b = STOPS.find(s => s.key === to)!;
    const km = distance(a, b);
    const airport = type === TRIP_TYPES[1] || a.key === 'rsi';
    const seats = VEHICLES.find(v => v.value === vehicle)?.seats ?? 0;

    useEffect(() => {
        const apply = () => {
            const m = window.location.hash.match(/^#to-([a-z]+)$/);
            if (!m) return;
            const key = m[1];
            if (!STOPS.some(s => s.key === key)) return;
            setTo(key);
            setFrom(prev => (prev === key ? (key === 'jeddah' ? 'yanbu' : 'jeddah') : prev));
            document.getElementById('plan')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const swap = () => { setFrom(to); setTo(from); };

    const message = [
        'Hello Haram Taxi Service, I would like a quote for a Red Sea coast taxi.',
        `Trip: ${type}`,
        `From: ${a.name}${pickup ? ` — ${pickup}` : ''}`,
        `To: ${b.name}${dropoff ? ` — ${dropoff}` : ''}`,
        `Date: ${date || '___'}${time ? ` at ${time}` : ''}`,
        flight && `Flight: ${flight}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        notes && `Notes: ${notes}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    qs.set('pickup', pickup ? `${pickup}, ${a.name}` : a.name);
    qs.set('dropoff', dropoff ? `${dropoff}, ${b.name}` : b.name);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', ['Red Sea coast', type, time && `Pickup ${time}`, flight && `Flight ${flight}`, `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-2 text-2xl font-bold text-gray-900">Your coast trip is ready to send</h3>
                <p className="mt-2 text-gray-700">Press send in WhatsApp. We reply with a price for the whole vehicle — nothing is booked until you accept it.</p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">WhatsApp didn’t open? Try again</a>
                    <button type="button" onClick={() => setSent(false)} className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-gray-300 px-6 font-semibold hover:border-[#0F6E73]">Edit details</button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Red Sea coast taxi quote request"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (from === to) next.to = 'Choose a different destination.';
                if (!date) next.date = 'Choose a date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
            className="space-y-4"
        >
            <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2">
                <div>
                    <label htmlFor={`${id}-from`} className={lbl}>From</label>
                    <select id={`${id}-from`} className={fld} value={from} onChange={e => setFrom(e.target.value)}>
                        {STOPS.map(s => <option key={s.key} value={s.key}>{s.name}</option>)}
                    </select>
                </div>
                <button type="button" onClick={swap} aria-label="Swap from and to" className="mb-0.5 grid h-11 w-11 place-items-center rounded-full border border-[#CFE0DF] bg-white text-lg hover:border-[#0F6E73] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">⇄</button>
                <div>
                    <label htmlFor={`${id}-to`} className={lbl}>To</label>
                    <select id={`${id}-to`} className={fld} value={to} onChange={e => setTo(e.target.value)} {...errProps('to')}>
                        {STOPS.map(s => <option key={s.key} value={s.key}>{s.name}</option>)}
                    </select>
                </div>
            </div>
            {errText('to')}
            <p aria-live="polite" className="rounded-lg bg-[#E6F2F1] px-4 py-3 text-sm text-gray-800">
                {from === to
                    ? 'Pick two different places on the coast.'
                    : km !== null
                        ? <>About <strong className="text-[#0F6E73]">{km.toLocaleString('en-US')} km</strong> along the coast road between {a.name} and {b.name}. Price on quote, per vehicle.</>
                        : <>We confirm the distance and price for {a.name} → {b.name} on WhatsApp.</>}
            </p>

            <div>
                <label htmlFor={`${id}-type`} className={lbl}>Trip type</label>
                <select id={`${id}-type`} className={fld} value={type} onChange={e => setType(e.target.value)}>
                    {TRIP_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup address</label>
                    <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Hotel, airport or address" autoComplete="off" />
                </div>
                <div>
                    <label htmlFor={`${id}-dropoff`} className={lbl}>Drop-off address</label>
                    <input id={`${id}-dropoff`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)} placeholder="Resort, hotel or address" autoComplete="off" />
                </div>
            </div>
            <div className={`grid gap-3 ${airport ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'}`}>
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Date</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-time`} className={lbl}>{airport ? 'Landing time' : 'Pickup time'}</label>
                    <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
                {airport && (
                    <div className="col-span-2 sm:col-span-1">
                        <label htmlFor={`${id}-flight`} className={lbl}>Flight number</label>
                        <input id={`${id}-flight`} className={fld} value={flight} onChange={e => setFlight(e.target.value.toUpperCase())} placeholder="e.g. SV 1781" autoComplete="off" />
                    </div>
                )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                    <label htmlFor={`${id}-pax`} className={lbl}>Passengers</label>
                    <select id={`${id}-pax`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>{range(1, 17).map(v => <option key={v}>{v}</option>)}</select>
                </div>
                <div>
                    <label htmlFor={`${id}-bags`} className={lbl}>Bags</label>
                    <select id={`${id}-bags`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>{range(0, 20).map(v => <option key={v}>{v}</option>)}</select>
                </div>
                <div className="col-span-2 sm:col-span-1">
                    <label htmlFor={`${id}-veh`} className={lbl}>Vehicle</label>
                    <select id={`${id}-veh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
            </div>
            {seats > 0 && (parseInt(pax) || 1) > seats && (
                <p role="note" className="rounded-lg bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">{pax} passengers is more than a {vehicle} usually seats ({seats}). We’ll suggest a larger vehicle.</p>
            )}
            <div>
                <label htmlFor={`${id}-notes`} className={lbl}>Notes <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                <input id={`${id}-notes`} className={fld} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Stops on the way, diving gear, return date…" autoComplete="off" />
            </div>

            <div className="grid gap-2 sm:grid-cols-[1.3fr_1fr] pt-1">
                <button type="submit" className="min-h-[52px] rounded-lg bg-[#1FAF54] hover:bg-[#1a9a49] px-6 text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get my WhatsApp quote
                </button>
                <Link href={`/booking?${qs.toString()}`} className="flex min-h-[52px] items-center justify-center rounded-lg border-2 border-[#0F6E73] px-6 text-[#0F6E73] font-bold hover:bg-[#0F6E73] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">A quote request, not a booking. Prices are per vehicle and confirmed on WhatsApp. Child seats are subject to availability.</p>
        </form>
    );
}
