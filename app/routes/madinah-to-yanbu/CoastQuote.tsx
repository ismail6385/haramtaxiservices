'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { MADINAH_PICKUPS, TRIP_TYPES, YANBU_ZONES } from './options';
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

const lbl = 'block text-[12px] font-bold uppercase tracking-[0.14em] text-[#0A3D62] mb-1.5';
const fld = 'w-full h-12 rounded-lg bg-white border border-[#CFDCE6] px-3 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-[#0A3D62] focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function CoastQuote() {
    const id = useId();
    const [pickup, setPickup] = useState(MADINAH_PICKUPS[0]);
    const [zone, setZone] = useState(0);
    const [address, setAddress] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('2');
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
    const z = YANBU_ZONES[zone];

    useEffect(() => {
        const apply = () => {
            const h = window.location.hash;
            const zm = h.match(/^#zone-(\d)$/);
            const tm = h.match(/^#trip-(\d)$/);
            if (zm && YANBU_ZONES[+zm[1]]) setZone(+zm[1]);
            else if (tm && TRIP_TYPES[+tm[1]]) setTrip(TRIP_TYPES[+tm[1]]);
            else return;
            document.getElementById('quote')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const dropoff = address.trim() ? `${address.trim()}, ${z.short}` : z.name;
    const message = [
        'Hello Haram Taxi Service, I would like a quote for a private taxi from Madinah to Yanbu.',
        `Pickup: ${pickup || '___'}`,
        `Drop-off: ${dropoff}`,
        `Date: ${date || '___'}${time ? ` at ${time}` : ''}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        `Trip: ${trip}`,
        notes && `Notes: ${notes}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', /madinah|med\)/i.test(pickup) ? pickup : `${pickup}, Madinah`);
    qs.set('dropoff', dropoff);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', ['Madinah to Yanbu', time && `Pickup ${time}`, trip, notes, `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-gray-900">Your Madinah → Yanbu details are ready</h3>
                <p className="mt-2 text-gray-700">Press send in WhatsApp. We reply with a price for the whole vehicle — nothing is booked until you accept it.</p>
                <div className="mt-5 flex flex-col gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">WhatsApp didn’t open? Try again</a>
                    <button type="button" onClick={() => setSent(false)} className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-gray-300 px-6 font-semibold hover:border-[#0A3D62]">Edit details</button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Madinah to Yanbu quote request"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup in Madinah.';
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
            <datalist id={`${id}-med`}>{MADINAH_PICKUPS.map(p => <option key={p} value={p} />)}</datalist>

            <div>
                <label htmlFor={`${id}-pickup`} className={lbl}>From — Madinah</label>
                <input id={`${id}-pickup`} list={`${id}-med`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} autoComplete="off" {...errProps('pickup')} />
                {errText('pickup')}
            </div>

            <fieldset>
                <legend className={lbl}>To — which part of Yanbu?</legend>
                <div className="grid grid-cols-2 gap-2">
                    {YANBU_ZONES.map((x, i) => (
                        <label key={x.name} className={`flex min-h-[48px] cursor-pointer items-center rounded-lg border px-3 py-2 text-sm font-semibold leading-tight transition-colors focus-within:ring-2 focus-within:ring-brand-gold ${zone === i ? 'border-[#0A3D62] bg-[#0A3D62] text-white' : 'border-[#CFDCE6] bg-white text-gray-800 hover:border-[#0A3D62]'}`}>
                            <input type="radio" name={`${id}-zone`} value={i} checked={zone === i} onChange={() => setZone(i)} className="sr-only" />
                            {x.short}
                        </label>
                    ))}
                </div>
            </fieldset>
            <div>
                <label htmlFor={`${id}-addr`} className={lbl}>Hotel, company or address <span className="normal-case tracking-normal font-normal text-gray-500">(optional)</span></label>
                <input id={`${id}-addr`} className={fld} value={address} onChange={e => setAddress(e.target.value)} placeholder="Helps us quote the exact distance" autoComplete="off" />
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Date</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-time`} className={lbl}>Pickup time</label>
                    <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
            </div>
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
                    <p role="note" className="mt-2 rounded-lg bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">{pax} passengers is more than a {vehicle} usually seats ({seats}). We’ll suggest a larger vehicle.</p>
                )}
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-trip`} className={lbl}>Trip</label>
                    <select id={`${id}-trip`} className={fld} value={trip} onChange={e => setTrip(e.target.value)}>{TRIP_TYPES.map(t => <option key={t}>{t}</option>)}</select>
                </div>
                <div>
                    <label htmlFor={`${id}-notes`} className={lbl}>Notes</label>
                    <input id={`${id}-notes`} className={fld} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Flight, child seat…" />
                </div>
            </div>

            <button type="submit" className="mt-1 w-full min-h-[52px] rounded-lg bg-[#1FAF54] hover:bg-[#1a9a49] px-6 text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                Get my WhatsApp quote
            </button>
            <Link href={`/booking?${qs.toString()}`} className="flex min-h-[48px] w-full items-center justify-center rounded-lg border-2 border-[#0A3D62] px-6 text-[#0A3D62] font-bold hover:bg-[#0A3D62] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                Or use the booking form
            </Link>
            <p className="text-xs text-gray-600 text-center">A quote request, not a booking. Child seats are subject to availability.</p>
        </form>
    );
}
