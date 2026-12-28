'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { JEDDAH_TRIPS } from './options';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';
// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: '', label: 'Suggest one for me', seats: 0 },
    { value: 'Toyota Camry', label: 'Sedan — Toyota Camry (up to 4)', seats: 4 },
    { value: 'GMC Yukon', label: 'SUV — GMC Yukon (up to 7)', seats: 7 },
    { value: 'Hyundai Staria', label: 'Van — Hyundai Staria (up to 7)', seats: 7 },
    { value: 'Toyota Hiace', label: 'Group van — Toyota Hiace (up to 11)', seats: 11 },
    { value: 'Toyota Coaster', label: 'Minibus — Toyota Coaster (up to 17)', seats: 17 },
];

const lbl = 'block text-[12px] font-bold uppercase tracking-[0.14em] text-gray-600 mb-1.5';
const fld = 'w-full h-12 rounded-xl bg-gray-50 border border-gray-200 px-3 text-[15px] font-medium text-gray-900 placeholder:text-gray-400 outline-none focus-visible:bg-white focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));
const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;

export default function JeddahQuote() {
    const id = useId();
    const [t, setT] = useState(0);
    const trip = JEDDAH_TRIPS[t];
    const hourly = trip.label.startsWith('Car with driver');
    const [pickup, setPickup] = useState<string>(trip.pickup);
    const [dropoff, setDropoff] = useState<string>(trip.dropoff);
    const [hours, setHours] = useState('4');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [flight, setFlight] = useState('');
    const [pax, setPax] = useState('2');
    const [bags, setBags] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const seats = VEHICLES.find(v => v.value === vehicle)?.seats ?? 0;
    const fromAirport = /airport/i.test(pickup);

    const choose = (i: number) => {
        setT(i);
        setPickup(JEDDAH_TRIPS[i].pickup);
        setDropoff(JEDDAH_TRIPS[i].dropoff);
        setErrors({});
    };

    useEffect(() => {
        const apply = () => {
            const m = window.location.hash.match(/^#trip-(\d)$/);
            const i = m ? +m[1] : -1;
            if (!JEDDAH_TRIPS[i]) return;
            setT(i);
            setPickup(JEDDAH_TRIPS[i].pickup);
            setDropoff(JEDDAH_TRIPS[i].dropoff);
            document.getElementById('quote')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const price = (() => {
        if (vehicle === 'Toyota Camry' && trip.sedan) return `${sar(trip.sedan)}${hourly ? ' per hour' : ''}`;
        if (vehicle === 'GMC Yukon' && trip.gmc) return `${sar(trip.gmc)}${hourly ? ' per hour' : ''}`;
        if (!vehicle && (trip.sedan || trip.gmc)) return `from ${sar((trip.sedan ?? trip.gmc)!)}${hourly ? ' per hour' : ''}`;
        return null;
    })();

    const message = [
        'Hello Haram Taxi Service, I would like a quote in Jeddah.',
        `Trip: ${trip.label}`,
        `Pickup: ${pickup || '___'}`,
        hourly ? `Duration: ${hours} hours` : `Drop-off: ${dropoff || '___'}`,
        `Date: ${date || '___'}${time ? ` at ${time}` : ''}`,
        flight && `Flight: ${flight}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    qs.set('dropoff', hourly ? `${pickup} (hourly, ${hours} hours)` : dropoff);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', [trip.label, time && `Pickup ${time}`, flight && `Flight ${flight}`, `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-2 text-2xl font-black text-gray-900">Your Jeddah trip details are ready</h3>
                <p className="mt-2 text-gray-700">Press send in WhatsApp. We reply with a price for the whole vehicle — nothing is booked until you accept it.</p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">WhatsApp didn’t open? Try again</a>
                    <button type="button" onClick={() => setSent(false)} className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-gray-300 px-6 font-semibold hover:border-brand-navy">Edit details</button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Jeddah taxi quote request"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup.';
                if (!hourly && !dropoff.trim()) next.dropoff = 'Add a drop-off.';
                if (!date) next.date = 'Choose a date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
            className="space-y-3"
        >
            <div>
                <label htmlFor={`${id}-trip`} className={lbl}>Trip</label>
                <select id={`${id}-trip`} className={fld} value={t} onChange={e => choose(+e.target.value)}>
                    {JEDDAH_TRIPS.map((x, i) => <option key={x.label} value={i}>{x.label}</option>)}
                </select>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup</label>
                    <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Airport, hotel or address" autoComplete="off" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                {hourly ? (
                    <div>
                        <label htmlFor={`${id}-hours`} className={lbl}>Duration</label>
                        <select id={`${id}-hours`} className={fld} value={hours} onChange={e => setHours(e.target.value)}>
                            {['3', '4', '5', '6', '8', '10', '12'].map(h => <option key={h} value={h}>{h} hours</option>)}
                        </select>
                    </div>
                ) : (
                    <div>
                        <label htmlFor={`${id}-dropoff`} className={lbl}>Drop-off</label>
                        <input id={`${id}-dropoff`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)} placeholder="Hotel name or address" autoComplete="off" {...errProps('dropoff')} />
                        {errText('dropoff')}
                    </div>
                )}
            </div>
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Date</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-time`} className={lbl}>{fromAirport ? 'Landing time' : 'Pickup time'}</label>
                    <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
            </div>
            {fromAirport && (
                <div>
                    <label htmlFor={`${id}-flight`} className={lbl}>Flight number <span className="normal-case tracking-normal font-normal">(helps us plan the pickup)</span></label>
                    <input id={`${id}-flight`} className={fld} value={flight} onChange={e => setFlight(e.target.value.toUpperCase())} placeholder="e.g. SV 123" autoComplete="off" />
                </div>
            )}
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

            <p aria-live="polite" className="rounded-xl bg-gray-900 px-4 py-3 text-sm text-white">
                {price ? <>Starting price: <strong className="text-brand-gold">{price}</strong> · confirmed on WhatsApp</> : <>Price on request — we reply with a quote for the whole vehicle.</>}
            </p>

            <div className="grid gap-2 sm:grid-cols-[1.3fr_1fr]">
                <button type="submit" className="min-h-[52px] rounded-xl bg-[#1FAF54] hover:bg-[#1a9a49] px-6 text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get my WhatsApp quote
                </button>
                <Link href={`/booking?${qs.toString()}`} className="flex min-h-[52px] items-center justify-center rounded-xl bg-brand-gold hover:bg-brand-gold-light px-6 text-brand-navy font-black transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy">
                    Booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">A quote request, not a booking. Child seats are subject to availability.</p>
        </form>
    );
}
