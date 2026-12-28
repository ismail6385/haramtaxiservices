'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { HAIL_DROPS, RIYADH_PICKUPS, TRIP_TYPES } from './options';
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

const lbl = 'block text-[12px] font-bold uppercase tracking-[0.14em] text-[#6B2D17] mb-1.5';
const fld = 'w-full h-12 rounded-sm bg-white border border-[#D9C6A8] px-3 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-[#6B2D17] focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function NorthboundQuote() {
    const id = useId();
    const [pickup, setPickup] = useState(RIYADH_PICKUPS[0]);
    const [dropoff, setDropoff] = useState(HAIL_DROPS[0]);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('1');
    const [bags, setBags] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [trip, setTrip] = useState(TRIP_TYPES[0]);
    const [details, setDetails] = useState('');
    const [name, setName] = useState('');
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
            const d = h.match(/^#drop-(\d)$/);
            const t = h.match(/^#trip-(\d)$/);
            if (d && HAIL_DROPS[+d[1]]) setDropoff(HAIL_DROPS[+d[1]]);
            else if (t && TRIP_TYPES[+t[1]]) setTrip(TRIP_TYPES[+t[1]]);
            else return;
            document.getElementById('book')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const message = [
        'Hello Haram Taxi Service, I would like a quote for a private taxi from Riyadh to Hail.',
        `Pickup: ${pickup || '___'}`,
        `Drop-off: ${dropoff || '___'}`,
        `Date: ${date || '___'}${time ? ` at ${time}` : ''}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        `Trip: ${trip}`,
        details && `Details: ${details}`,
        name && `Name: ${name}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', /riyadh|ruh/i.test(pickup) ? pickup : `${pickup}, Riyadh`);
    if (dropoff) qs.set('dropoff', /hail|has\)|jubbah/i.test(dropoff) ? dropoff : `${dropoff}, Hail`);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', ['Riyadh to Hail', time && `Pickup ${time}`, trip, details, `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-gray-900">Your Riyadh → Hail details are ready</h3>
                <p className="mt-2 text-gray-700">Press send in WhatsApp. We reply with a price for the whole car — nothing is booked until you accept it.</p>
                <div className="mt-5 flex flex-col gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">WhatsApp didn’t open? Try again</a>
                    <button type="button" onClick={() => setSent(false)} className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-[#D9C6A8] px-6 font-semibold hover:border-[#6B2D17]">Edit details</button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Riyadh to Hail quote request"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup in Riyadh.';
                if (!dropoff.trim()) next.dropoff = 'Add a drop-off in Hail.';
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
            <datalist id={`${id}-hail`}>{HAIL_DROPS.map(p => <option key={p} value={p} />)}</datalist>

            <div>
                <label htmlFor={`${id}-pickup`} className={lbl}>From — Riyadh</label>
                <input id={`${id}-pickup`} list={`${id}-ruh`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} autoComplete="off" {...errProps('pickup')} />
                {errText('pickup')}
            </div>
            <div>
                <label htmlFor={`${id}-dropoff`} className={lbl}>To — Hail</label>
                <input id={`${id}-dropoff`} list={`${id}-hail`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)} autoComplete="off" {...errProps('dropoff')} />
                {errText('dropoff')}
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
                    <p role="note" className="mt-2 rounded-sm bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">{pax} passengers is more than a {vehicle} usually seats ({seats}). We’ll suggest a larger vehicle.</p>
                )}
            </div>
            <div>
                <label htmlFor={`${id}-trip`} className={lbl}>Trip</label>
                <select id={`${id}-trip`} className={fld} value={trip} onChange={e => setTrip(e.target.value)}>{TRIP_TYPES.map(t => <option key={t}>{t}</option>)}</select>
            </div>
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-nm`} className={lbl}>Name <span className="normal-case tracking-normal font-normal text-gray-500">(optional)</span></label>
                    <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                </div>
                <div>
                    <label htmlFor={`${id}-det`} className={lbl}>Notes</label>
                    <input id={`${id}-det`} className={fld} value={details} onChange={e => setDetails(e.target.value)} placeholder="Flight, stops, child seat…" />
                </div>
            </div>

            <button type="submit" className="mt-2 w-full min-h-[52px] rounded-sm bg-[#1FAF54] hover:bg-[#1a9a49] px-6 text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                Get my WhatsApp quote
            </button>
            <Link href={`/booking?${qs.toString()}`} className="flex min-h-[48px] w-full items-center justify-center rounded-sm border border-[#6B2D17] px-6 text-[#6B2D17] font-semibold hover:bg-[#6B2D17] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                Or use the full booking form
            </Link>
            <p className="text-xs text-gray-600 text-center">This is a quote request, not a booking. Child seats are subject to availability.</p>
        </form>
    );
}
