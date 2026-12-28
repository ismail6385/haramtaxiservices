'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { BREAKS, DRIVE, DROPS, SPLITS, addHours } from './options';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';
// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: '', label: 'Suggest one for me', seats: 0 },
    { value: 'Toyota Camry', label: 'Sedan — Toyota Camry (up to 4)', seats: 4 },
    { value: 'Hyundai Staria', label: 'Van — Hyundai Staria (up to 7)', seats: 7 },
    { value: 'GMC Yukon', label: 'SUV — GMC Yukon (up to 7)', seats: 7 },
    { value: 'Toyota Hiace', label: 'Group van — Toyota Hiace (up to 11)', seats: 11 },
];
const PICKUPS = ['Madinah hotel (central area)', 'Madinah Airport (MED)', 'Home or address in Madinah'];

const lbl = 'block text-[12px] font-bold uppercase tracking-[0.14em] text-gray-600 mb-1.5';
const fld = 'w-full h-12 rounded-lg bg-white border border-[#DCD2E0] px-3 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-[#3D2347] focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function HomewardPlanner() {
    const id = useId();
    const [split, setSplit] = useState(0);
    const [time, setTime] = useState('06:00');
    const [pickupType, setPickupType] = useState(PICKUPS[0]);
    const [hotel, setHotel] = useState('');
    const [drop, setDrop] = useState(DROPS[0]);
    const [address, setAddress] = useState('');
    const [date, setDate] = useState('');
    const [pax, setPax] = useState('3');
    const [bags, setBags] = useState('4');
    const [vehicle, setVehicle] = useState('');
    const [ziyarat, setZiyarat] = useState(false);
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const s = SPLITS[split];
    const seats = VEHICLES.find(v => v.value === vehicle)?.seats ?? 0;
    const extra = drop.startsWith('Jubail') ? 1 : 0;

    useEffect(() => {
        const apply = () => {
            const h = window.location.hash;
            const i = SPLITS.findIndex(x => `#split-${x.key}` === h);
            if (i >= 0) setSplit(i);
            else if (h === '#add-ziyarat') setZiyarat(true);
            else return;
            document.getElementById('plan')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const eta = (() => {
        if (!time || s.key !== 'oneday' || ziyarat) return null;
        const a = addHours(time, DRIVE[0] + BREAKS[0] + extra);
        const b = addHours(time, DRIVE[1] + BREAKS[1] + extra);
        const label = (n: number) => (n === 0 ? 'same day' : 'next day');
        return `${a.clock}–${b.clock} (${a.day === b.day ? label(a.day) : `${label(a.day)} / ${label(b.day)}`})`;
    })();

    const pickupText = hotel ? `${pickupType} — ${hotel}` : pickupType;
    const dropText = address ? `${drop} — ${address}` : drop;
    const message = [
        'Hello Haram Taxi Service, I would like a quote for a private taxi from Madinah to the Eastern Province.',
        `Pickup: ${pickupText}`,
        `Drop-off: ${dropText}`,
        `Date: ${date || '___'}${time ? `, leaving ${time}` : ''}`,
        `Plan: ${s.label}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        ziyarat && 'Add: Madinah Ziyarat tour before we leave',
        notes && `Notes: ${notes}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    qs.set('pickup', `${pickupText}, Madinah`);
    qs.set('dropoff', dropText);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', ['Madinah to Dammam', s.label, time && `Leaving ${time}`, ziyarat && '+ Madinah Ziyarat', `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-gray-900">Your trip home is ready to send</h3>
                <p className="mt-2 text-gray-700">Press send in WhatsApp. We reply with a price for the whole vehicle — nothing is booked until you accept it.</p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">WhatsApp didn’t open? Try again</a>
                    <button type="button" onClick={() => setSent(false)} className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-gray-300 px-6 font-semibold hover:border-[#3D2347]">Edit details</button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Madinah to Dammam trip planner"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!date) next.date = 'Choose a date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
            className="space-y-5"
        >
            <fieldset>
                <legend className={lbl}>How do you want to do the drive?</legend>
                <div className="grid grid-cols-1 sm:grid-cols-3 rounded-lg border border-[#DCD2E0] overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[#DCD2E0]">
                    {SPLITS.map((x, i) => (
                        <label key={x.key} className={`cursor-pointer px-4 py-3 min-h-[48px] focus-within:ring-2 focus-within:ring-inset focus-within:ring-brand-gold ${split === i ? 'bg-[#3D2347] text-white' : 'bg-white hover:bg-[#F6F2F7]'}`}>
                            <input type="radio" name={`${id}-split`} className="sr-only" checked={split === i} onChange={() => setSplit(i)} />
                            <span className="block font-bold">{x.label}</span>
                            <span className={`block text-xs ${split === i ? 'text-white/70' : 'text-gray-500'}`}>{x.day2 ? `Day 1 ${x.day1}` : x.day1}</span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className="grid gap-3 sm:grid-cols-[10rem_1fr] items-end">
                <div>
                    <label htmlFor={`${id}-time`} className={lbl}>Leaving at</label>
                    <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
                <p aria-live="polite" className="rounded-lg bg-[#F6F2F7] px-4 py-3 text-sm text-gray-800 min-h-[48px] flex items-center">
                    {s.day2
                        ? <span>Day 1: {s.day1}. Day 2: {s.day2}{extra ? ', plus about an hour to Jubail' : ''}.</span>
                        : ziyarat
                            ? <span>With a Ziyarat tour first, we plan the departure time together on WhatsApp.</span>
                            : eta
                                ? <span>Estimated arrival: <strong className="text-[#3D2347]">{eta}</strong>. Includes {BREAKS[0]}–{BREAKS[1]} h of prayer and rest stops.</span>
                                : <span>Add a departure time to see an arrival estimate.</span>}
                </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-ptype`} className={lbl}>Pickup in Madinah</label>
                    <select id={`${id}-ptype`} className={fld} value={pickupType} onChange={e => setPickupType(e.target.value)}>
                        {PICKUPS.map(p => <option key={p}>{p}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-hotel`} className={lbl}>{pickupType.includes('Airport') ? 'Flight number' : 'Hotel or address'}</label>
                    <input id={`${id}-hotel`} className={fld} value={hotel} onChange={e => setHotel(e.target.value)} placeholder={pickupType.includes('Airport') ? 'e.g. SV 1501' : 'Hotel name'} autoComplete="off" />
                </div>
                <div>
                    <label htmlFor={`${id}-drop`} className={lbl}>Going to</label>
                    <select id={`${id}-drop`} className={fld} value={drop} onChange={e => setDrop(e.target.value)}>
                        {DROPS.map(p => <option key={p}>{p}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-addr`} className={lbl}>District or address</label>
                    <input id={`${id}-addr`} className={fld} value={address} onChange={e => setAddress(e.target.value)} placeholder="e.g. Al Faisaliyah, compound name" autoComplete="off" />
                </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="col-span-2 sm:col-span-1">
                    <label htmlFor={`${id}-date`} className={lbl}>Date</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-pax`} className={lbl}>Passengers</label>
                    <select id={`${id}-pax`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>{range(1, 11).map(v => <option key={v}>{v}</option>)}</select>
                </div>
                <div>
                    <label htmlFor={`${id}-bags`} className={lbl}>Bags</label>
                    <select id={`${id}-bags`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>{range(0, 15).map(v => <option key={v}>{v}</option>)}</select>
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

            <label className="flex items-start gap-3 rounded-lg border border-[#DCD2E0] bg-white p-3 min-h-[48px] cursor-pointer focus-within:ring-2 focus-within:ring-brand-gold">
                <input type="checkbox" checked={ziyarat} onChange={e => setZiyarat(e.target.checked)} className="mt-0.5 h-5 w-5 accent-[#3D2347]" />
                <span className="text-sm text-gray-800"><strong className="block">Visit the Ziyarat sites before we leave</strong>Quba, Uhud and more on the morning of departure — included in your quote.</span>
            </label>
            <div>
                <label htmlFor={`${id}-notes`} className={lbl}>Notes <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                <input id={`${id}-notes`} className={fld} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Elderly passenger, child seat, extra stop…" autoComplete="off" />
            </div>

            <div className="grid gap-2 sm:grid-cols-[1.3fr_1fr]">
                <button type="submit" className="min-h-[52px] rounded-lg bg-[#1FAF54] hover:bg-[#1a9a49] px-6 text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get my WhatsApp quote
                </button>
                <Link href={`/booking?${qs.toString()}`} className="flex min-h-[52px] items-center justify-center rounded-lg bg-brand-gold hover:bg-brand-gold-light px-6 text-gray-900 font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3D2347]">
                    Booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">A quote request, not a booking. Price is per vehicle and confirmed on WhatsApp. Child seats are subject to availability.</p>
        </form>
    );
}
