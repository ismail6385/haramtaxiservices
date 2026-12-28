'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { DAMMAM_TRIPS, sar } from './options';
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
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-[#23285E] focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function DammamQuote() {
    const id = useId();
    const [t, setT] = useState(0);
    const trip = DAMMAM_TRIPS[t];
    const [pickup, setPickup] = useState(trip.pickup);
    const [dropoff, setDropoff] = useState(trip.dropoff);
    const [hours, setHours] = useState('4');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [flight, setFlight] = useState('');
    const [pax, setPax] = useState('2');
    const [bags, setBags] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [docs, setDocs] = useState(false);
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const seats = VEHICLES.find(v => v.value === vehicle)?.seats ?? 0;

    const choose = (i: number) => {
        setT(i);
        setPickup(DAMMAM_TRIPS[i].pickup);
        setDropoff(DAMMAM_TRIPS[i].dropoff);
        setErrors({});
    };

    useEffect(() => {
        const apply = () => {
            const key = window.location.hash.replace(/^#trip-/, '');
            const i = DAMMAM_TRIPS.findIndex(x => x.key === key);
            if (i < 0) return;
            setT(i);
            setPickup(DAMMAM_TRIPS[i].pickup);
            setDropoff(DAMMAM_TRIPS[i].dropoff);
            setErrors({});
            document.getElementById('quote')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const price = (() => {
        if (vehicle === 'Toyota Camry' && trip.sedan) return sar(trip.sedan);
        if (vehicle === 'GMC Yukon' && trip.gmc) return sar(trip.gmc);
        if (!vehicle && trip.sedan) return `from ${sar(trip.sedan)}`;
        return null;
    })();

    const message = [
        'Hello Haram Taxi Service, I would like a quote in Dammam / Eastern Province.',
        `Trip: ${trip.label}`,
        `Pickup: ${pickup || '___'}`,
        trip.hourly ? `Duration: ${hours} hours` : `Drop-off: ${dropoff || '___'}`,
        `Date: ${date || '___'}${time ? ` at ${time}` : ''}`,
        flight && `Flight: ${flight}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        trip.border && `Passports / Bahrain visa checked: ${docs ? 'yes' : 'not yet'}`,
        notes && `Notes: ${notes}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    qs.set('dropoff', trip.hourly ? `${pickup} (hourly, ${hours} hours)` : dropoff);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', [trip.label, time && `Pickup ${time}`, flight && `Flight ${flight}`, `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-2 text-2xl font-bold text-gray-900">Your Eastern Province trip is ready to send</h3>
                <p className="mt-2 text-gray-700">Press send in WhatsApp. We reply with a price for the whole vehicle — nothing is booked until you accept it.</p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">WhatsApp didn’t open? Try again</a>
                    <button type="button" onClick={() => setSent(false)} className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-gray-300 px-6 font-semibold hover:border-[#23285E]">Edit details</button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Dammam taxi quote request"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup.';
                if (!trip.hourly && !dropoff.trim()) next.dropoff = 'Add a drop-off.';
                if (!date) next.date = 'Choose a date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
            className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
        >
            <fieldset>
                <legend className={lbl}>1 · What kind of trip?</legend>
                <div className="mt-1 divide-y divide-gray-200 border-y border-gray-200">
                    {DAMMAM_TRIPS.map((x, i) => (
                        <label key={x.key} className={`flex cursor-pointer items-center gap-3 px-2 py-3 min-h-[48px] focus-within:ring-2 focus-within:ring-brand-gold ${t === i ? 'bg-[#23285E] text-white' : 'hover:bg-gray-50'}`}>
                            <input type="radio" name={`${id}-trip`} className="sr-only" checked={t === i} onChange={() => choose(i)} />
                            <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-full border-2 ${t === i ? 'border-brand-gold bg-brand-gold' : 'border-gray-400'}`} />
                            <span className="text-[15px] font-semibold leading-snug">{x.label}</span>
                        </label>
                    ))}
                </div>
                <p className="mt-3 text-sm text-gray-600" aria-live="polite">{trip.note}</p>
            </fieldset>

            <div className="space-y-3">
                <p className={lbl}>2 · Your details</p>
                <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                        <label htmlFor={`${id}-pickup`} className={lbl}>Pickup</label>
                        <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Hotel, compound or address" autoComplete="off" {...errProps('pickup')} />
                        {errText('pickup')}
                    </div>
                    {trip.hourly ? (
                        <div>
                            <label htmlFor={`${id}-hours`} className={lbl}>Duration</label>
                            <select id={`${id}-hours`} className={fld} value={hours} onChange={e => setHours(e.target.value)}>
                                {['3', '4', '5', '6', '8', '10', '12'].map(h => <option key={h} value={h}>{h} hours</option>)}
                            </select>
                        </div>
                    ) : (
                        <div>
                            <label htmlFor={`${id}-dropoff`} className={lbl}>Drop-off</label>
                            <input id={`${id}-dropoff`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)} placeholder="Hotel, site gate or address" autoComplete="off" {...errProps('dropoff')} />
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
                        <label htmlFor={`${id}-time`} className={lbl}>{trip.airport ? 'Landing time' : 'Pickup time'}</label>
                        <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                    </div>
                </div>
                {trip.airport && (
                    <div>
                        <label htmlFor={`${id}-flight`} className={lbl}>Flight number <span className="normal-case tracking-normal font-normal">(helps us plan the pickup)</span></label>
                        <input id={`${id}-flight`} className={fld} value={flight} onChange={e => setFlight(e.target.value.toUpperCase())} placeholder="e.g. SV 1023" autoComplete="off" />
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
                    <p role="note" className="rounded-md bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">{pax} passengers is more than a {vehicle} usually seats ({seats}). We’ll suggest a larger vehicle.</p>
                )}
                {trip.border && (
                    <label className="flex items-start gap-3 rounded-md border border-gray-300 bg-white p-3 text-sm text-gray-800 min-h-[48px] cursor-pointer focus-within:ring-2 focus-within:ring-brand-gold">
                        <input type="checkbox" checked={docs} onChange={e => setDocs(e.target.checked)} className="mt-0.5 h-5 w-5 accent-[#23285E]" />
                        <span>Every passenger has a valid passport or GCC ID, and a Bahrain visa if their nationality needs one.</span>
                    </label>
                )}
                <div>
                    <label htmlFor={`${id}-notes`} className={lbl}>Notes <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                    <input id={`${id}-notes`} className={fld} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Compound gate, return trip, child seat…" autoComplete="off" />
                </div>

                <p aria-live="polite" className="rounded-md bg-[#23285E] px-4 py-3 text-sm text-white">
                    {price ? <>Starting price: <strong className="text-brand-gold">{price}</strong> per vehicle · confirmed on WhatsApp</> : <>Quoted per vehicle — we reply on WhatsApp with the full price.</>}
                </p>

                <div className="grid gap-2 sm:grid-cols-[1.3fr_1fr]">
                    <button type="submit" className="min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] px-6 text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                        Get my WhatsApp quote
                    </button>
                    <Link href={`/booking?${qs.toString()}`} className="flex min-h-[52px] items-center justify-center rounded-md border-2 border-[#23285E] px-6 text-[#23285E] font-bold hover:bg-[#23285E] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                        Booking form
                    </Link>
                </div>
                <p className="text-xs text-gray-500">A quote request, not a booking. Child seats are subject to availability.</p>
            </div>
        </form>
    );
}
