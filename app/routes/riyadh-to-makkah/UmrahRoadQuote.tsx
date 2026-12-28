'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

const PLACES = [
    'Riyadh city',
    'King Khalid International Airport (RUH)',
    'Makkah hotel near the Haram',
    'Aziziyah, Makkah',
    'Ajyad, Makkah',
    'Makkah train station',
];
export const DEPARTURES = ['Overnight — leave after Isha', 'Early morning — before sunrise', 'Daytime', 'A specific time'];
// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: '', label: 'Suggest one for us', seats: 0 },
    { value: 'Toyota Camry', label: 'Sedan — Toyota Camry, up to 4', seats: 4 },
    { value: 'Hyundai Staria', label: 'Family van — Hyundai Staria, up to 7', seats: 7 },
    { value: 'GMC Yukon', label: 'SUV — GMC Yukon, up to 7', seats: 7 },
    { value: 'Toyota Hiace', label: 'Group van — Toyota Hiace, up to 11', seats: 11 },
    { value: 'Toyota Coaster', label: 'Minibus — Toyota Coaster, up to 17', seats: 17 },
];

const lbl = 'block text-[13px] font-semibold text-gray-800 mb-1.5';
const fld = 'w-full h-12 rounded-lg bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-[#1B2150] focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function UmrahRoadQuote() {
    const id = useId();
    const [dir, setDir] = useState<'to' | 'from'>('to');
    const [pickup, setPickup] = useState('Riyadh city');
    const [dropoff, setDropoff] = useState('Makkah hotel near the Haram');
    const [date, setDate] = useState('');
    const [depart, setDepart] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('2');
    const [bags, setBags] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [miqat, setMiqat] = useState(true);
    const [ret, setRet] = useState(false);
    const [retDate, setRetDate] = useState('');
    const [name, setName] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const seats = VEHICLES.find(v => v.value === vehicle)?.seats ?? 0;
    const label = dir === 'to' ? 'Riyadh to Makkah' : 'Makkah to Riyadh';

    const flip = (d: 'to' | 'from') => {
        if (d === dir) return;
        setDir(d);
        setPickup(dropoff);
        setDropoff(pickup);
        setErrors({});
    };

    // Page links use #depart-<n> to preselect a departure plan
    useEffect(() => {
        const apply = () => {
            const m = window.location.hash.match(/^#depart-(\d)$/);
            if (!m || !DEPARTURES[+m[1]]) return;
            setDepart(DEPARTURES[+m[1]]);
            document.getElementById('book')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const when = depart === 'A specific time' ? (time ? `at ${time}` : 'time to confirm') : depart;
    const message = [
        `Hello Haram Taxi Service, I would like a quote for a private taxi ${label}.`,
        `Pickup: ${pickup || '___'}`,
        `Drop-off: ${dropoff || '___'}`,
        `Date: ${date || '___'}${when ? ` — ${when}` : ''}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        dir === 'to' && miqat && 'Please stop at the Miqat for ihram',
        ret ? `Return trip: yes${retDate ? ` — ${retDate}` : ''}` : null,
        name && `Name: ${name}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    if (dropoff) qs.set('dropoff', dropoff);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', [label, when && `Departure: ${when}`, dir === 'to' && miqat && 'Miqat stop for ihram', ret && `Return${retDate ? ` ${retDate}` : ''}`, `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold text-gray-900">Your journey details are ready to send</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We check availability and reply with a price and a suggested departure time.
                    Nothing is booked until you accept the quote.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">
                        WhatsApp didn’t open? Try again
                    </a>
                    <button type="button" onClick={() => setSent(false)}
                        className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-gray-300 px-6 font-semibold hover:border-[#1B2150]">
                        Edit details
                    </button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Riyadh to Makkah quote request"
            noValidate
            className="space-y-4"
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup location.';
                if (!dropoff.trim()) next.dropoff = 'Add a drop-off location.';
                if (!date) next.date = 'Choose a travel date.';
                if (ret && retDate && date && retDate < date) next.retDate = 'Return date can’t be before the travel date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <div role="group" aria-label="Direction" className="grid grid-cols-2 rounded-lg bg-gray-100 p-1">
                {([['to', 'Riyadh → Makkah'], ['from', 'Makkah → Riyadh']] as const).map(([k, l]) => (
                    <button key={k} type="button" aria-pressed={dir === k} onClick={() => flip(k)}
                        className={cn('min-h-[42px] rounded-md text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                            dir === k ? 'bg-white text-[#1B2150] shadow-sm' : 'text-gray-600 hover:text-[#1B2150]')}>
                        {l}
                    </button>
                ))}
            </div>

            <datalist id={`${id}-places`}>{PLACES.map(p => <option key={p} value={p} />)}</datalist>

            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup *</label>
                    <input id={`${id}-pickup`} list={`${id}-places`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} autoComplete="off" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-dropoff`} className={lbl}>Drop-off *</label>
                    <input id={`${id}-dropoff`} list={`${id}-places`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)} placeholder="Hotel name or area" autoComplete="off" {...errProps('dropoff')} />
                    {errText('dropoff')}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Travel date *</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-dep`} className={lbl}>Departure</label>
                    <select id={`${id}-dep`} className={fld} value={depart} onChange={e => setDepart(e.target.value)}>
                        <option value="">Not sure yet</option>
                        {DEPARTURES.map(d => <option key={d}>{d}</option>)}
                    </select>
                </div>
            </div>
            {depart === 'A specific time' && (
                <div>
                    <label htmlFor={`${id}-time`} className={lbl}>Pickup time</label>
                    <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
            )}

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-pax`} className={lbl}>Passengers</label>
                    <select id={`${id}-pax`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>{range(1, 17).map(v => <option key={v}>{v}</option>)}</select>
                </div>
                <div>
                    <label htmlFor={`${id}-bags`} className={lbl}>Bags</label>
                    <select id={`${id}-bags`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>{range(0, 20).map(v => <option key={v}>{v}</option>)}</select>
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

            {dir === 'to' && (
                <label className="flex items-start gap-3 cursor-pointer rounded-lg bg-[#F3F1EA] p-3 text-sm text-gray-800">
                    <input type="checkbox" checked={miqat} onChange={e => setMiqat(e.target.checked)} className="mt-0.5 h-5 w-5 flex-none accent-[#1B2150]" />
                    <span><strong>Stop at the Miqat for ihram</strong><br /><span className="text-gray-600">For pilgrims doing Umrah on arrival.</span></span>
                </label>
            )}

            <label className="flex items-center gap-3 min-h-[40px] cursor-pointer text-sm font-semibold text-gray-800">
                <input type="checkbox" checked={ret} onChange={e => setRet(e.target.checked)} className="h-5 w-5 accent-[#1B2150]" />
                Book the return journey too
            </label>
            {ret && (
                <div>
                    <label htmlFor={`${id}-retDate`} className={lbl}>Return date</label>
                    <input id={`${id}-retDate`} type="date" min={date || today} className={fld} value={retDate} onChange={e => setRetDate(e.target.value)} {...errProps('retDate')} />
                    {errText('retDate')}
                </div>
            )}

            <div>
                <label htmlFor={`${id}-nm`} className={lbl}>Your name</label>
                <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <button type="submit"
                    className="min-h-[52px] rounded-lg bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get a WhatsApp Quote
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[52px] rounded-lg border border-[#1B2150] text-[#1B2150] font-semibold inline-flex items-center justify-center hover:bg-[#1B2150] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">A quote request, not a booking. We confirm the price and departure time on WhatsApp.</p>
        </form>
    );
}
