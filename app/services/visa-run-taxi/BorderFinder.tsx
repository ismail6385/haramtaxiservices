'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { STARTS, TRIP_TYPES } from './options';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';
// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: '', label: 'Suggest one for me' },
    { value: 'Toyota Camry', label: 'Sedan — Toyota Camry (up to 4)' },
    { value: 'Hyundai Staria', label: 'Van — Hyundai Staria (up to 7)' },
    { value: 'GMC Yukon', label: 'SUV — GMC Yukon (up to 7)' },
    { value: 'Toyota Hiace', label: 'Group van — Toyota Hiace (up to 11)' },
];

const lbl = 'block text-[12px] font-bold uppercase tracking-[0.14em] text-gray-600 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-[#D9CFC4] px-3 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-[#5C1A2B] focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function BorderFinder() {
    const id = useId();
    const [s, setS] = useState(0);
    const start = STARTS[s];
    const [c, setC] = useState(0);
    const crossing = start.crossings[c] ?? start.crossings[0];
    const [type, setType] = useState(TRIP_TYPES[0]);
    const [pickup, setPickup] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [back, setBack] = useState('');
    const [pax, setPax] = useState('1');
    const [nationality, setNationality] = useState('');
    const [vehicle, setVehicle] = useState('');
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const later = type === TRIP_TYPES[2];
    const airport = !!start.fly && c === 0;

    const choose = (i: number) => { setS(i); setC(0); setErrors({}); };

    useEffect(() => {
        const apply = () => {
            const key = window.location.hash.replace(/^#from-/, '');
            const i = STARTS.findIndex(x => x.key === key);
            if (i < 0) return;
            setS(i);
            setC(0);
            document.getElementById('finder')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const message = [
        `Hello Haram Taxi Service, I would like a quote for a ${airport ? 'transfer to Jeddah Airport for a flight out' : 'visa run by road'}.`,
        `From: ${start.city}${pickup ? ` — ${pickup}` : ''}`,
        `To: ${crossing.to} (${crossing.via})`,
        !airport && `Trip: ${type}`,
        `Date: ${date || '___'}${time ? ` at ${time}` : ''}`,
        later && `Return date: ${back || '___'}`,
        `Passengers: ${pax}`,
        nationality && `Nationality: ${nationality}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        notes && `Notes: ${notes}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    qs.set('pickup', pickup ? `${pickup}, ${start.pickup}` : start.pickup);
    qs.set('dropoff', crossing.to);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', [airport ? 'Airport transfer' : 'Visa run', !airport && type, time && `Pickup ${time}`, later && back && `Return ${back}`, `Passengers ${pax}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-2 text-2xl font-bold text-gray-900">Your trip details are ready to send</h3>
                <p className="mt-2 text-gray-700">Press send in WhatsApp. We reply with a price for the whole vehicle — nothing is booked until you accept it. Please check your visa rules before you travel.</p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">WhatsApp didn’t open? Try again</a>
                    <button type="button" onClick={() => setSent(false)} className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-gray-300 px-6 font-semibold hover:border-[#5C1A2B]">Edit details</button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Visa run taxi quote request"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add your pickup address or hotel.';
                if (!date) next.date = 'Choose a date.';
                if (later && !airport && !back) next.back = 'Choose the return date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
            className="space-y-6"
        >
            <fieldset>
                <legend className={lbl}>1 · Where are you now?</legend>
                <div className="flex flex-wrap gap-2">
                    {STARTS.map((x, i) => (
                        <label key={x.key} className={`cursor-pointer inline-flex min-h-[44px] items-center rounded-full border px-4 text-sm font-semibold focus-within:ring-2 focus-within:ring-brand-gold ${s === i ? 'border-[#5C1A2B] bg-[#5C1A2B] text-white' : 'border-[#D9CFC4] bg-white hover:border-[#5C1A2B]'}`}>
                            <input type="radio" name={`${id}-start`} className="sr-only" checked={s === i} onChange={() => choose(i)} />
                            {x.short}
                        </label>
                    ))}
                </div>
                <p className="mt-3 text-sm text-gray-700" aria-live="polite">{start.lead}</p>
            </fieldset>

            <fieldset>
                <legend className={lbl}>2 · {start.fly ? 'Your options' : 'Nearest crossings'}</legend>
                <div className="grid sm:grid-cols-2 gap-3">
                    {start.crossings.map((x, i) => (
                        <label key={x.to} className={`relative cursor-pointer rounded-md border-2 border-dashed p-4 focus-within:ring-2 focus-within:ring-brand-gold ${c === i ? 'border-[#5C1A2B] bg-[#FBEFF1]' : 'border-[#D9CFC4] bg-white hover:border-[#5C1A2B]'}`}>
                            <input type="radio" name={`${id}-cross`} className="sr-only" checked={c === i} onChange={() => setC(i)} />
                            <span className="block font-bold text-gray-900">{x.to}</span>
                            <span className="block text-sm text-gray-600">{x.via}</span>
                            <span className="mt-2 block text-sm text-gray-800">{x.km} · {x.time}</span>
                            <span className="mt-1 block text-sm font-semibold text-[#5C1A2B]">{x.price ?? 'Quoted per vehicle'}</span>
                        </label>
                    ))}
                </div>
                <Link href={crossing.href} className="mt-2 inline-flex min-h-[44px] items-center text-sm font-semibold text-[#5C1A2B] underline decoration-brand-gold decoration-2 underline-offset-4">More about {crossing.to}</Link>
            </fieldset>

            <div className="space-y-3">
                <p className={lbl}>3 · Your trip</p>
                {!airport && (
                    <div>
                        <label htmlFor={`${id}-type`} className={lbl}>Trip type</label>
                        <select id={`${id}-type`} className={fld} value={type} onChange={e => setType(e.target.value)}>
                            {TRIP_TYPES.map(t => <option key={t}>{t}</option>)}
                        </select>
                    </div>
                )}
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup address or hotel</label>
                    <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder={`District, hotel or map pin in ${start.pickup}`} autoComplete="off" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div className={`grid gap-3 ${later && !airport ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'}`}>
                    <div>
                        <label htmlFor={`${id}-date`} className={lbl}>Date</label>
                        <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                        {errText('date')}
                    </div>
                    <div>
                        <label htmlFor={`${id}-time`} className={lbl}>Pickup time</label>
                        <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                    </div>
                    {later && !airport && (
                        <div className="col-span-2 sm:col-span-1">
                            <label htmlFor={`${id}-back`} className={lbl}>Return date</label>
                            <input id={`${id}-back`} type="date" min={date || today} className={fld} value={back} onChange={e => setBack(e.target.value)} {...errProps('back')} />
                            {errText('back')}
                        </div>
                    )}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div>
                        <label htmlFor={`${id}-pax`} className={lbl}>Passengers</label>
                        <select id={`${id}-pax`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>{range(1, 11).map(v => <option key={v}>{v}</option>)}</select>
                    </div>
                    <div>
                        <label htmlFor={`${id}-nat`} className={lbl}>Nationality</label>
                        <input id={`${id}-nat`} className={fld} value={nationality} onChange={e => setNationality(e.target.value)} placeholder="Optional" autoComplete="off" />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                        <label htmlFor={`${id}-veh`} className={lbl}>Vehicle</label>
                        <select id={`${id}-veh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                            {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                        </select>
                    </div>
                </div>
                <div>
                    <label htmlFor={`${id}-notes`} className={lbl}>Notes <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                    <input id={`${id}-notes`} className={fld} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Hotel across the border, how long you stay, flight time…" autoComplete="off" />
                </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-[1.3fr_1fr]">
                <button type="submit" className="min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] px-6 text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get my WhatsApp quote
                </button>
                <Link href={`/booking?${qs.toString()}`} className="flex min-h-[52px] items-center justify-center rounded-md border-2 border-[#5C1A2B] px-6 text-[#5C1A2B] font-bold hover:bg-[#5C1A2B] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">A quote request, not a booking. We provide the car and driver only — visas and border decisions are up to the authorities.</p>
        </form>
    );
}
