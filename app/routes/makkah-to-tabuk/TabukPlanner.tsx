'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { ROADS, TABUK_DROPS } from './options';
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
const STAYS = ['No overnight stop', 'Overnight in Madinah', 'Overnight somewhere else'];
const BREAKS: [number, number] = [1.5, 2.5]; // prayer, food and rest stops

const lbl = 'block text-[12px] font-bold uppercase tracking-[0.14em] text-[#4B5A3A] mb-1.5';
const fld = 'w-full h-12 rounded-lg bg-white border border-[#CFD5C3] px-3 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-[#2E3B24] focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

function addHours(time: string, h: number) {
    const [hh, mm] = time.split(':').map(Number);
    const total = hh * 60 + mm + Math.round(h * 60);
    const day = Math.floor(total / 1440);
    const m = total % 1440;
    const clock = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
    return { clock, day };
}

export default function TabukPlanner() {
    const id = useId();
    const [road, setRoad] = useState<'inland' | 'coastal'>('inland');
    const [stay, setStay] = useState(STAYS[0]);
    const [pickup, setPickup] = useState('');
    const [drop, setDrop] = useState(TABUK_DROPS[0]);
    const [address, setAddress] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('06:00');
    const [pax, setPax] = useState('2');
    const [bags, setBags] = useState('3');
    const [vehicle, setVehicle] = useState('');
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const r = ROADS.find(x => x.key === road)!;
    const seats = VEHICLES.find(v => v.value === vehicle)?.seats ?? 0;
    const overnight = stay !== STAYS[0];

    useEffect(() => {
        const apply = () => {
            const h = window.location.hash;
            if (h === '#road-inland') setRoad('inland');
            else if (h === '#road-coastal') setRoad('coastal');
            else if (h === '#stay-madinah') { setStay(STAYS[1]); setRoad('inland'); }
            else return;
            document.getElementById('plan')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const eta = (() => {
        if (!time || overnight) return null;
        const a = addHours(time, r.drive[0] + BREAKS[0]);
        const b = addHours(time, r.drive[1] + BREAKS[1]);
        const d = (n: number) => (n === 0 ? 'same day' : n === 1 ? 'next day' : `day ${n + 1}`);
        return a.day === b.day ? `${a.clock}–${b.clock}, ${d(a.day)}` : `${a.clock} (${d(a.day)}) – ${b.clock} (${d(b.day)})`;
    })();

    const dropText = address ? `${drop} — ${address}` : drop;
    const message = [
        'Hello Haram Taxi Service, I would like a quote for a private taxi from Makkah to Tabuk.',
        `Road: ${r.name}`,
        `Overnight: ${stay}`,
        `Pickup in Makkah: ${pickup || '___'}`,
        `Drop-off: ${dropText}`,
        `Date: ${date || '___'}${time ? `, leaving ${time}` : ''}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        notes && `Notes: ${notes}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', `${pickup}, Makkah`);
    qs.set('dropoff', `${dropText}, Tabuk`);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', ['Makkah to Tabuk', r.name, stay, time && `Leaving ${time}`, `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-2 text-2xl font-bold text-gray-900">Your Makkah → Tabuk plan is ready to send</h3>
                <p className="mt-2 text-gray-700">Press send in WhatsApp. We reply with a price for the whole vehicle — nothing is booked until you accept it.</p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">WhatsApp didn’t open? Try again</a>
                    <button type="button" onClick={() => setSent(false)} className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-gray-300 px-6 font-semibold hover:border-[#2E3B24]">Edit details</button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Makkah to Tabuk trip planner"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add your hotel or address in Makkah.';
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
                <legend className={lbl}>Which road?</legend>
                <div className="grid sm:grid-cols-2 gap-3">
                    {ROADS.map(x => (
                        <label key={x.key} className={`cursor-pointer rounded-lg border-2 p-4 min-h-[48px] focus-within:ring-2 focus-within:ring-brand-gold ${road === x.key ? 'border-[#2E3B24] bg-[#2E3B24] text-white' : 'border-[#CFD5C3] bg-white hover:border-[#2E3B24]'}`}>
                            <input type="radio" name={`${id}-road`} className="sr-only" checked={road === x.key} onChange={() => { setRoad(x.key); if (x.key === 'coastal' && stay === STAYS[1]) setStay(STAYS[2]); }} />
                            <span className="block font-bold">{x.name}</span>
                            <span className={`mt-1 block text-sm ${road === x.key ? 'text-white/75' : 'text-gray-600'}`}>{x.km} · {x.drive[0]}–{x.drive[1]} h driving</span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup in Makkah</label>
                    <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Hotel name or address" autoComplete="off" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-drop`} className={lbl}>Going to</label>
                    <select id={`${id}-drop`} className={fld} value={drop} onChange={e => setDrop(e.target.value)}>
                        {TABUK_DROPS.map(d => <option key={d}>{d}</option>)}
                    </select>
                </div>
            </div>
            <div>
                <label htmlFor={`${id}-addr`} className={lbl}>Drop-off address <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                <input id={`${id}-addr`} className={fld} value={address} onChange={e => setAddress(e.target.value)} placeholder="District, hotel or map pin" autoComplete="off" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Date</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-time`} className={lbl}>Leaving at</label>
                    <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
                <div className="col-span-2 sm:col-span-1">
                    <label htmlFor={`${id}-stay`} className={lbl}>Overnight stop</label>
                    <select id={`${id}-stay`} className={fld} value={stay} onChange={e => { setStay(e.target.value); if (e.target.value === STAYS[1]) setRoad('inland'); }}>
                        {STAYS.map(s => <option key={s}>{s}</option>)}
                    </select>
                </div>
            </div>

            <div aria-live="polite" className="rounded-lg border border-dashed border-[#9AA68A] bg-[#F3F5EE] px-4 py-3 text-sm text-gray-800">
                {stay === STAYS[1]
                    ? <>Two-day trip: day one is about 4.5 hours to Madinah; day two about 6.5–7.5 hours on to Tabuk. Tell us when you want to leave on day two.</>
                    : overnight
                    ? <>Two-day trip: about {Math.round(r.drive[0] / 2)}–{Math.round(r.drive[1] / 2)} hours of driving each day. Tell us where you want to stop and when you want to leave on day two.</>
                    : eta
                        ? <>Estimated arrival in Tabuk: <strong>{eta}</strong>. Based on {r.drive[0]}–{r.drive[1]} h driving plus {BREAKS[0]}–{BREAKS[1]} h of breaks.</>
                        : <>Add a departure time to see an arrival estimate.</>}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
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
            <div>
                <label htmlFor={`${id}-notes`} className={lbl}>Notes <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                <input id={`${id}-notes`} className={fld} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Stop for Ziyarat in Madinah, elderly passenger, child seat…" autoComplete="off" />
            </div>

            <div className="grid gap-2 sm:grid-cols-[1.3fr_1fr]">
                <button type="submit" className="min-h-[52px] rounded-lg bg-[#1FAF54] hover:bg-[#1a9a49] px-6 text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get my WhatsApp quote
                </button>
                <Link href={`/booking?${qs.toString()}`} className="flex min-h-[52px] items-center justify-center rounded-lg bg-brand-gold hover:bg-brand-gold-light px-6 text-gray-900 font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E3B24]">
                    Booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">A quote request, not a booking. Price is per vehicle and confirmed on WhatsApp. Child seats are subject to availability.</p>
        </form>
    );
}
