'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { JUBAIL_AREAS, RIYADH_DROPS, TRIP_TYPES } from './options';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';
// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: '', label: 'Suggest one', seats: 0 },
    { value: 'Toyota Camry', label: 'Sedan — Camry (4)', seats: 4 },
    { value: 'GMC Yukon', label: 'SUV — GMC Yukon (7)', seats: 7 },
    { value: 'Hyundai Staria', label: 'Van — Staria (7)', seats: 7 },
    { value: 'Toyota Hiace', label: 'Group van — Hiace (11)', seats: 11 },
];

const lbl = 'block text-[12px] font-bold uppercase tracking-[0.12em] text-gray-600 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-[#22313A] focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function RotationQuote() {
    const id = useId();
    const [pickup, setPickup] = useState(JUBAIL_AREAS[0]);
    const [dropoff, setDropoff] = useState(RIYADH_DROPS[0]);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('1');
    const [bags, setBags] = useState('1');
    const [vehicle, setVehicle] = useState('');
    const [trip, setTrip] = useState(TRIP_TYPES[0]);
    const [details, setDetails] = useState('');
    const [name, setName] = useState('');
    const [company, setCompany] = useState('');
    const [more, setMore] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const seats = VEHICLES.find(v => v.value === vehicle)?.seats ?? 0;

    useEffect(() => {
        const apply = () => {
            const h = window.location.hash;
            const a = h.match(/^#area-(\d)$/);
            const t = h.match(/^#trip-(\d)$/);
            if (a && JUBAIL_AREAS[+a[1]]) setPickup(JUBAIL_AREAS[+a[1]]);
            else if (t && TRIP_TYPES[+t[1]]) { setTrip(TRIP_TYPES[+t[1]]); setMore(true); }
            else return;
            document.getElementById('book')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const message = [
        'Hello Haram Taxi Service, I would like a quote for a private taxi from Jubail to Riyadh.',
        `Pickup: ${pickup || '___'}`,
        `Drop-off: ${dropoff || '___'}`,
        `Date: ${date || '___'}${time ? ` at ${time}` : ''}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        `Trip: ${trip}`,
        details && `Details: ${details}`,
        name && `Name: ${name}`,
        company && `Company: ${company}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', /jubail|ras al khair/i.test(pickup) ? pickup : `${pickup}, Jubail`);
    if (dropoff) qs.set('dropoff', dropoff);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', ['Jubail to Riyadh', time && `Pickup ${time}`, trip, details, company && `Company ${company}`, `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-gray-900">Your trip details are ready to send</h3>
                <p className="mt-2 text-gray-600">Press send in WhatsApp. We reply with a price — nothing is booked until you accept it.</p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">WhatsApp didn’t open? Try again</a>
                    <button type="button" onClick={() => setSent(false)} className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-gray-300 px-6 font-semibold hover:border-gray-900">Edit details</button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Jubail to Riyadh quote request"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup area.';
                if (!dropoff.trim()) next.dropoff = 'Add a drop-off.';
                if (!date) next.date = 'Choose a date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <datalist id={`${id}-jub`}>{JUBAIL_AREAS.map(p => <option key={p} value={p} />)}</datalist>
            <datalist id={`${id}-ruh`}>{RIYADH_DROPS.map(p => <option key={p} value={p} />)}</datalist>

            {/* Row 1 — the essentials, inline on desktop */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_1fr_0.8fr_0.7fr_1.1fr]">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>From (Jubail)</label>
                    <input id={`${id}-pickup`} list={`${id}-jub`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} autoComplete="off" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-dropoff`} className={lbl}>To (Riyadh)</label>
                    <input id={`${id}-dropoff`} list={`${id}-ruh`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)} autoComplete="off" {...errProps('dropoff')} />
                    {errText('dropoff')}
                </div>
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Date</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-time`} className={lbl}>Time</label>
                    <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
                <div>
                    <label htmlFor={`${id}-pax`} className={lbl}>People</label>
                    <select id={`${id}-pax`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>{range(1, 11).map(v => <option key={v}>{v}</option>)}</select>
                </div>
                <div>
                    <label htmlFor={`${id}-veh`} className={lbl}>Vehicle</label>
                    <select id={`${id}-veh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
            </div>
            {seats > 0 && (parseInt(pax) || 1) > seats && (
                <p role="note" className="mt-3 rounded-md bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">{pax} passengers is more than a {vehicle} usually seats ({seats}). We’ll suggest a larger vehicle.</p>
            )}

            <button type="button" aria-expanded={more} aria-controls={`${id}-more`} onClick={() => setMore(m => !m)}
                className="mt-4 inline-flex min-h-[40px] items-center gap-2 text-sm font-bold text-[#22313A] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                <span aria-hidden="true">{more ? '−' : '+'}</span> Bags, trip type, company and name
            </button>

            {more && (
                <div id={`${id}-more`} className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <label htmlFor={`${id}-bags`} className={lbl}>Bags</label>
                        <select id={`${id}-bags`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>{range(0, 15).map(v => <option key={v}>{v}</option>)}</select>
                    </div>
                    <div>
                        <label htmlFor={`${id}-trip`} className={lbl}>Trip type</label>
                        <select id={`${id}-trip`} className={fld} value={trip} onChange={e => setTrip(e.target.value)}>{TRIP_TYPES.map(t => <option key={t}>{t}</option>)}</select>
                    </div>
                    <div>
                        <label htmlFor={`${id}-nm`} className={lbl}>Your name</label>
                        <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                    </div>
                    <div>
                        <label htmlFor={`${id}-co`} className={lbl}>Company <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                        <input id={`${id}-co`} className={fld} value={company} onChange={e => setCompany(e.target.value)} autoComplete="organization" />
                    </div>
                    <div className="sm:col-span-2 lg:col-span-4">
                        <label htmlFor={`${id}-det`} className={lbl}>Anything else <span className="normal-case tracking-normal font-normal">(return date, flight, rotation schedule…)</span></label>
                        <input id={`${id}-det`} className={fld} value={details} onChange={e => setDetails(e.target.value)} />
                    </div>
                </div>
            )}

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3">
                <button type="submit" className="min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] px-8 text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get a WhatsApp Quote
                </button>
                <Link href={`/booking?${qs.toString()}`} className="min-h-[52px] rounded-md border border-[#22313A] px-6 text-[#22313A] font-semibold inline-flex items-center justify-center hover:bg-[#22313A] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
                <p className="text-xs text-gray-500 sm:ml-2">A quote request, not a booking. Price confirmed on WhatsApp.</p>
            </div>
        </form>
    );
}
