'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { EAST, RIYADH, TRIP_TYPES } from './options';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: '', label: 'Suggest one for us', seats: 0 },
    { value: 'Toyota Camry', label: 'Sedan — Toyota Camry, up to 4', seats: 4 },
    { value: 'GMC Yukon', label: 'SUV — GMC Yukon, up to 7', seats: 7 },
    { value: 'Hyundai Staria', label: 'Family van — Hyundai Staria, up to 7', seats: 7 },
    { value: 'Toyota Hiace', label: 'Group van — Toyota Hiace, up to 11', seats: 11 },
];

const lbl = 'block text-[13px] font-semibold text-gray-800 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-gray-900 focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function CorridorQuote() {
    const id = useId();
    const [dir, setDir] = useState<'to' | 'from'>('to');
    const [pickup, setPickup] = useState('Dammam city');
    const [dropoff, setDropoff] = useState('Riyadh city');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [trip, setTrip] = useState(TRIP_TYPES[0]);
    const [retDate, setRetDate] = useState('');
    const [pax, setPax] = useState('1');
    const [bags, setBags] = useState('1');
    const [vehicle, setVehicle] = useState('');
    const [flight, setFlight] = useState('');
    const [name, setName] = useState('');
    const [company, setCompany] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const seats = VEHICLES.find(v => v.value === vehicle)?.seats ?? 0;
    const label = dir === 'to' ? 'Dammam to Riyadh' : 'Riyadh to Dammam';
    const airport = /airport|DMM|RUH/i.test(`${pickup} ${dropoff}`);

    const flip = (d: 'to' | 'from') => {
        if (d === dir) return;
        setDir(d);
        setPickup(dropoff);
        setDropoff(pickup);
        setErrors({});
    };

    // Page links use #from-<n> (pickup) and #trip-<n> (trip type)
    useEffect(() => {
        const apply = () => {
            const h = window.location.hash;
            const p = h.match(/^#from-(\d)$/);
            const t = h.match(/^#trip-(\d)$/);
            if (p && EAST[+p[1]]) { setDir('to'); setPickup(EAST[+p[1]]); setDropoff(d => (RIYADH.includes(d) ? d : 'Riyadh city')); }
            else if (t && TRIP_TYPES[+t[1]]) setTrip(TRIP_TYPES[+t[1]]);
            else return;
            document.getElementById('book')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const message = [
        `Hello Haram Taxi Service, I would like a quote for a private taxi ${label}.`,
        `Pickup: ${pickup || '___'}`,
        `Drop-off: ${dropoff || '___'}`,
        `Date: ${date || '___'}${time ? ` at ${time}` : ''}`,
        `Trip: ${trip}${trip === TRIP_TYPES[2] && retDate ? ` — return ${retDate}` : ''}`,
        airport && flight && `Flight: ${flight}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        name && `Name: ${name}`,
        company && `Company: ${company}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    if (dropoff) qs.set('dropoff', dropoff);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', [label, time && `Pickup ${time}`, trip, trip === TRIP_TYPES[2] && retDate && `Return ${retDate}`, company && `Company ${company}`, `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold text-gray-900">Your trip details are ready to send</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We check availability and reply with a price. Nothing is booked until you accept the quote.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">
                        WhatsApp didn’t open? Try again
                    </a>
                    <button type="button" onClick={() => setSent(false)}
                        className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-gray-300 px-6 font-semibold hover:border-gray-900">
                        Edit details
                    </button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Dammam to Riyadh quote request"
            noValidate
            className="space-y-4"
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup location.';
                if (!dropoff.trim()) next.dropoff = 'Add a drop-off location.';
                if (!date) next.date = 'Choose a travel date.';
                if (trip === TRIP_TYPES[2] && retDate && date && retDate < date) next.retDate = 'Return date can’t be before the travel date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <div role="group" aria-label="Direction" className="grid grid-cols-2 rounded-md bg-gray-100 p-1">
                {([['to', 'Dammam → Riyadh'], ['from', 'Riyadh → Dammam']] as const).map(([k, l]) => (
                    <button key={k} type="button" aria-pressed={dir === k} onClick={() => flip(k)}
                        className={cn('min-h-[42px] rounded text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                            dir === k ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900')}>
                        {l}
                    </button>
                ))}
            </div>

            <datalist id={`${id}-places`}>{[...EAST, ...RIYADH].map(p => <option key={p} value={p} />)}</datalist>

            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup *</label>
                    <input id={`${id}-pickup`} list={`${id}-places`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} autoComplete="off" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-dropoff`} className={lbl}>Drop-off *</label>
                    <input id={`${id}-dropoff`} list={`${id}-places`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)} autoComplete="off" {...errProps('dropoff')} />
                    {errText('dropoff')}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Date *</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-time`} className={lbl}>Pickup time</label>
                    <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
            </div>

            <div>
                <label htmlFor={`${id}-trip`} className={lbl}>Trip type</label>
                <select id={`${id}-trip`} className={fld} value={trip} onChange={e => setTrip(e.target.value)}>
                    {TRIP_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
            </div>
            {trip === TRIP_TYPES[2] && (
                <div>
                    <label htmlFor={`${id}-retDate`} className={lbl}>Return date</label>
                    <input id={`${id}-retDate`} type="date" min={date || today} className={fld} value={retDate} onChange={e => setRetDate(e.target.value)} {...errProps('retDate')} />
                    {errText('retDate')}
                </div>
            )}

            {airport && (
                <div>
                    <label htmlFor={`${id}-fl`} className={lbl}>Flight number <span className="font-normal text-gray-500">(optional)</span></label>
                    <input id={`${id}-fl`} className={`${fld} uppercase placeholder:normal-case`} value={flight} onChange={e => setFlight(e.target.value)} placeholder="e.g. SV 1234" />
                </div>
            )}

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-pax`} className={lbl}>Passengers</label>
                    <select id={`${id}-pax`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>{range(1, 11).map(v => <option key={v}>{v}</option>)}</select>
                </div>
                <div>
                    <label htmlFor={`${id}-bags`} className={lbl}>Bags</label>
                    <select id={`${id}-bags`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>{range(0, 15).map(v => <option key={v}>{v}</option>)}</select>
                </div>
            </div>

            <div>
                <label htmlFor={`${id}-veh`} className={lbl}>Vehicle</label>
                <select id={`${id}-veh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                    {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                </select>
                {seats > 0 && (parseInt(pax) || 1) > seats && (
                    <p role="note" className="mt-2 rounded-md bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">{pax} passengers is more than a {vehicle} usually seats ({seats}). We’ll suggest a larger vehicle.</p>
                )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-nm`} className={lbl}>Your name</label>
                    <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                </div>
                <div>
                    <label htmlFor={`${id}-co`} className={lbl}>Company <span className="font-normal text-gray-500">(optional)</span></label>
                    <input id={`${id}-co`} className={fld} value={company} onChange={e => setCompany(e.target.value)} autoComplete="organization" />
                </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <button type="submit"
                    className="min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get a WhatsApp Quote
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[52px] rounded-md border border-gray-900 text-gray-900 font-semibold inline-flex items-center justify-center hover:bg-gray-900 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">A quote request, not a booking. We confirm the price on WhatsApp before you book.</p>
        </form>
    );
}
