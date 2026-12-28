'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { BREAKS, DEPARTURES, DRIVE, ZIYARAT, addHours, sar } from './options';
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
const PICKUPS = ['Home or hotel in Riyadh', 'King Khalid International Airport (RUH)', 'Riyadh train station'];
const DROPS = ['Madinah hotel (central area)', 'Madinah Airport (MED)', 'Home or address in Madinah'];

const lbl = 'block text-[12px] font-bold uppercase tracking-[0.14em] text-white/60 mb-1.5';
const fld = 'w-full h-12 rounded-lg bg-white/10 border border-white/20 px-3 text-[15px] text-white placeholder:text-white/40 outline-none focus-visible:border-brand-gold focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-400 [&>option]:text-gray-900 [color-scheme:dark]';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function NightPlanner() {
    const id = useId();
    const [dep, setDep] = useState(0);
    const [custom, setCustom] = useState('');
    const [pickupType, setPickupType] = useState(PICKUPS[0]);
    const [pickup, setPickup] = useState('');
    const [drop, setDrop] = useState(DROPS[0]);
    const [hotel, setHotel] = useState('');
    const [date, setDate] = useState('');
    const [pax, setPax] = useState('3');
    const [bags, setBags] = useState('3');
    const [vehicle, setVehicle] = useState('');
    const [qassim, setQassim] = useState(false);
    const [ziyarat, setZiyarat] = useState(false);
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const d = DEPARTURES[dep];
    const time = d.key === 'custom' ? custom : d.time;
    const seats = VEHICLES.find(v => v.value === vehicle)?.seats ?? 0;

    useEffect(() => {
        const apply = () => {
            const h = window.location.hash;
            const i = DEPARTURES.findIndex(x => `#leave-${x.key}` === h);
            if (i >= 0) setDep(i);
            else if (h === '#add-ziyarat') setZiyarat(true);
            else if (h === '#from-airport') setPickupType(PICKUPS[1]);
            else return;
            document.getElementById('plan')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const eta = (() => {
        if (!time || qassim) return null;
        const a = addHours(time, DRIVE[0] + BREAKS[0]);
        const b = addHours(time, DRIVE[1] + BREAKS[1]);
        const label = (n: number) => (n === 0 ? 'same day' : 'next day');
        return { text: `${a.clock}–${b.clock}`, day: a.day === b.day ? label(a.day) : `${label(a.day)} / ${label(b.day)}` };
    })();

    const ziyaratPrice = vehicle === 'GMC Yukon' ? sar(ZIYARAT.gmc) : vehicle === 'Toyota Camry' ? sar(ZIYARAT.sedan) : `${sar(ZIYARAT.sedan)} (Camry) / ${sar(ZIYARAT.gmc)} (GMC)`;

    const pickupText = pickup ? `${pickupType} — ${pickup}` : pickupType;
    const dropText = hotel ? `${drop} — ${hotel}` : drop;
    const message = [
        'Hello Haram Taxi Service, I would like a quote for a private taxi from Riyadh to Madinah.',
        `Pickup: ${pickupText}`,
        `Drop-off: ${dropText}`,
        `Date: ${date || '___'}${time ? `, leaving ${time}` : ''}`,
        `Overnight stop in Qassim: ${qassim ? 'yes' : 'no'}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        ziyarat && 'Add: Madinah Ziyarat tour',
        notes && `Notes: ${notes}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    qs.set('pickup', `${pickupText}, Riyadh`);
    qs.set('dropoff', `${dropText}, Madinah`);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', ['Riyadh to Madinah', time && `Leaving ${time}`, qassim && 'Overnight in Qassim', ziyarat && '+ Madinah Ziyarat', `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-300">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#5BE38D]">WhatsApp opened</p>
                <h3 className="mt-2 font-serif text-2xl font-bold">Your Riyadh → Madinah plan is ready to send</h3>
                <p className="mt-2 text-white/75">Press send in WhatsApp. We reply with a price for the whole vehicle — nothing is booked until you accept it.</p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">WhatsApp didn’t open? Try again</a>
                    <button type="button" onClick={() => setSent(false)} className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/30 px-6 font-semibold hover:border-brand-gold">Edit details</button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Riyadh to Madinah trip planner"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!date) next.date = 'Choose a date.';
                if (d.key === 'custom' && !custom) next.custom = 'Choose a departure time.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
            className="space-y-5 text-white"
        >
            <fieldset>
                <legend className={lbl}>When do you want to leave Riyadh?</legend>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                    {DEPARTURES.map((x, i) => (
                        <label key={x.key} className={`cursor-pointer rounded-lg border px-3 py-3 min-h-[48px] focus-within:ring-2 focus-within:ring-brand-gold ${dep === i ? 'border-brand-gold bg-brand-gold text-gray-900' : 'border-white/20 hover:border-white/50'}`}>
                            <input type="radio" name={`${id}-dep`} className="sr-only" checked={dep === i} onChange={() => setDep(i)} />
                            <span className="block font-bold">{x.label}</span>
                            <span className={`block text-sm ${dep === i ? 'text-gray-800' : 'text-white/60'}`}>{x.time || 'Choose'}</span>
                        </label>
                    ))}
                </div>
                <p className="mt-2 text-sm text-white/70">{d.note}</p>
                {d.key === 'custom' && (
                    <div className="mt-3 max-w-[12rem]">
                        <label htmlFor={`${id}-custom`} className={lbl}>Departure time</label>
                        <input id={`${id}-custom`} type="time" className={fld} value={custom} onChange={e => setCustom(e.target.value)} {...errProps('custom')} />
                        {errText('custom')}
                    </div>
                )}
            </fieldset>

            <div aria-live="polite" className="rounded-lg border border-brand-gold/40 bg-black/20 px-4 py-4">
                {qassim
                    ? <p className="text-sm text-white/85">Two-day trip: about 3–3.5 hours to Buraidah on day one, then 5–5.5 hours to Madinah the next day.</p>
                    : eta
                        ? <p className="text-sm text-white/85">Estimated arrival in Madinah: <strong className="font-serif text-2xl text-brand-gold">{eta.text}</strong> <span className="text-white/60">({eta.day})</span><br /><span className="text-white/60">{DRIVE[0]}–{DRIVE[1]} h driving plus {BREAKS[0]}–{BREAKS[1]} h for prayer and rest stops. Check the local Fajr time if you want to arrive before it.</span></p>
                        : <p className="text-sm text-white/70">Choose a departure time to see when you arrive.</p>}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-ptype`} className={lbl}>Pickup in Riyadh</label>
                    <select id={`${id}-ptype`} className={fld} value={pickupType} onChange={e => setPickupType(e.target.value)}>
                        {PICKUPS.map(p => <option key={p}>{p}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>{pickupType.includes('Airport') ? 'Flight number' : 'District or address'}</label>
                    <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder={pickupType.includes('Airport') ? 'e.g. SV 1234' : 'e.g. Al Malqa, near…'} autoComplete="off" />
                </div>
                <div>
                    <label htmlFor={`${id}-drop`} className={lbl}>Drop-off in Madinah</label>
                    <select id={`${id}-drop`} className={fld} value={drop} onChange={e => setDrop(e.target.value)}>
                        {DROPS.map(p => <option key={p}>{p}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-hotel`} className={lbl}>Hotel or address</label>
                    <input id={`${id}-hotel`} className={fld} value={hotel} onChange={e => setHotel(e.target.value)} placeholder="Hotel name" autoComplete="off" />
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
                <p role="note" className="rounded-lg bg-brand-gold-pale px-3 py-2 text-xs text-gray-900">{pax} passengers is more than a {vehicle} usually seats ({seats}). We’ll suggest a larger vehicle.</p>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex items-start gap-3 rounded-lg border border-white/20 p-3 min-h-[48px] cursor-pointer focus-within:ring-2 focus-within:ring-brand-gold">
                    <input type="checkbox" checked={qassim} onChange={e => setQassim(e.target.checked)} className="mt-0.5 h-5 w-5 accent-[#FFCC00]" />
                    <span className="text-sm"><strong className="block">Stay a night in Qassim</strong><span className="text-white/65">Split the drive at Buraidah.</span></span>
                </label>
                <label className="flex items-start gap-3 rounded-lg border border-white/20 p-3 min-h-[48px] cursor-pointer focus-within:ring-2 focus-within:ring-brand-gold">
                    <input type="checkbox" checked={ziyarat} onChange={e => setZiyarat(e.target.checked)} className="mt-0.5 h-5 w-5 accent-[#FFCC00]" />
                    <span className="text-sm"><strong className="block">Add a Madinah Ziyarat tour</strong><span className="text-white/65">Quba, Uhud and more — {ziyaratPrice}</span></span>
                </label>
            </div>
            <div>
                <label htmlFor={`${id}-notes`} className={lbl}>Notes <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                <input id={`${id}-notes`} className={fld} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Elderly passenger, child seat, return date…" autoComplete="off" />
            </div>

            <div className="grid gap-2 sm:grid-cols-[1.3fr_1fr]">
                <button type="submit" className="min-h-[52px] rounded-lg bg-[#1FAF54] hover:bg-[#1a9a49] px-6 text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1A2B]">
                    Get my WhatsApp quote
                </button>
                <Link href={`/booking?${qs.toString()}`} className="flex min-h-[52px] items-center justify-center rounded-lg bg-brand-gold hover:bg-brand-gold-light px-6 text-gray-900 font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                    Booking form
                </Link>
            </div>
            <p className="text-xs text-white/55">A quote request, not a booking. The Riyadh–Madinah price is per vehicle and confirmed on WhatsApp. Child seats are subject to availability.</p>
        </form>
    );
}
