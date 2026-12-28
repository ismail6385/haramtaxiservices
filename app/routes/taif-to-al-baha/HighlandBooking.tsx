'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

// Vehicle values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: 'Toyota Camry', label: 'Toyota Camry · 4 pax · 3 bags' },
    { value: 'GMC Yukon', label: 'GMC Yukon XL · 7 pax · 6 bags' },
    { value: 'Hyundai Staria', label: 'Hyundai Staria · 7 pax · 7 bags' },
];

const lbl = 'block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function HighlandBooking() {
    const id = useId();
    const [pickup, setPickup] = useState('Taif');
    const [dest, setDest] = useState('Al Baha');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('');
    const [bags, setBags] = useState('');
    const [vehicle, setVehicle] = useState('');
    const [ret, setRet] = useState(false);
    const [retDate, setRetDate] = useState('');
    const [retTime, setRetTime] = useState('');
    const [flight, setFlight] = useState('');
    const [child, setChild] = useState(false);
    const [stop, setStop] = useState('');
    const [name, setName] = useState('');
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const isAirport = /airport|tif/i.test(pickup);
    const vLabel = VEHICLES.find(v => v.value === vehicle)?.label.split(' · ')[0];

    const message = useMemo(() => [
        'Hello Haram Taxi Service, I would like a quote for a private taxi from Taif to Al Baha.',
        name && `Name: ${name}`,
        `Pickup: ${pickup}`,
        `Drop-off: ${dest}`,
        date && `Date: ${date}`,
        time && `Pickup time: ${time}`,
        flight && `Flight number: ${flight}`,
        pax && `Passengers: ${pax}`,
        bags && `Large bags: ${bags}`,
        vLabel && `Vehicle preference: ${vLabel}`,
        ret ? `Return journey: yes${retDate ? ` — ${retDate}` : ''}${retTime ? ` at ${retTime}` : ''} (please quote separately)` : 'Return journey: no',
        child && 'Child seat: requested — please confirm availability',
        stop && `Requested stop: ${stop}`,
        notes && `Notes: ${notes}`,
    ].filter(Boolean).join('\n'), [name, pickup, dest, date, time, flight, pax, bags, vLabel, ret, retDate, retTime, child, stop, notes]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams({ pickup, dropoff: dest });
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', [
        'Taif to Al Baha transfer',
        time && `Pickup ${time}`,
        flight && `Flight ${flight}`,
        bags && `Bags: ${bags}`,
        ret && `Return${retDate ? ` ${retDate}` : ''}${retTime ? ` ${retTime}` : ''}`,
        child && 'Child seat requested',
        stop && `Stop: ${stop}`,
        notes,
    ].filter(Boolean).join(' · '));

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h2 className="mt-3 font-serif text-2xl font-bold">Your journey details are ready to send</h2>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We reply with availability and a confirmed quote{ret ? ' — the return journey is quoted separately' : ''}.
                    Nothing is booked until you accept it.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-md bg-[#1FAF54] text-white font-bold hover:bg-[#1a9a49]">
                        WhatsApp didn’t open? Try again
                    </a>
                    <button type="button" onClick={() => setSent(false)}
                        className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-md border border-gray-300 font-semibold hover:border-brand-navy">
                        Edit details
                    </button>
                </div>
            </div>
        );
    }

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    return (
        <form
            aria-labelledby={`${id}-h`}
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup location.';
                if (!dest.trim()) next.dest = 'Add a drop-off location.';
                if (!date) next.date = 'Choose a travel date.';
                if (ret && retDate && date && retDate < date) next.retDate = 'Return date must be after the outbound date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <h2 id={`${id}-h`} className="font-serif text-2xl font-bold leading-tight">Book this route</h2>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup *</label>
                    <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-dest`} className={lbl}>Drop-off *</label>
                    <input id={`${id}-dest`} className={fld} value={dest} onChange={e => setDest(e.target.value)} {...errProps('dest')} />
                    {errText('dest')}
                </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
                {['Taif International Airport (TIF)', 'Taif hotel'].map(p => (
                    <button key={p} type="button" onClick={() => setPickup(p)}
                        className={cn('px-3 min-h-[36px] rounded-full border text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                            pickup === p ? 'bg-brand-navy text-white border-brand-navy' : 'border-gray-300 hover:border-brand-navy')}>
                        Pickup: {p}
                    </button>
                ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Date *</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-tm`} className={lbl}>Pickup time</label>
                    <input id={`${id}-tm`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
                {isAirport && (
                    <div className="col-span-2">
                        <label htmlFor={`${id}-fl`} className={lbl}>Flight number</label>
                        <input id={`${id}-fl`} className={fld} value={flight} onChange={e => setFlight(e.target.value)} placeholder="e.g. SV 1234" />
                    </div>
                )}
                <div>
                    <label htmlFor={`${id}-px`} className={lbl}>Passengers</label>
                    <select id={`${id}-px`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>
                        <option value="">Select</option>
                        {['1', '2', '3', '4', '5', '6', '7', '8+'].map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-bg`} className={lbl}>Large bags</label>
                    <select id={`${id}-bg`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>
                        <option value="">Select</option>
                        {['None', '1–2', '3', '4–6', '7', 'More than 7'].map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                </div>
                <div className="col-span-2">
                    <label htmlFor={`${id}-vh`} className={lbl}>Vehicle</label>
                    <select id={`${id}-vh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        <option value="">Suggest one for us</option>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
            </div>

            <fieldset className="mt-5">
                <legend className={lbl}>Journey</legend>
                <div className="grid grid-cols-2 rounded-md border border-gray-300 overflow-hidden">
                    {[['One-way', false], ['Return', true]].map(([l, v]) => (
                        <label key={String(l)} className={cn('min-h-[46px] flex items-center justify-center text-sm font-semibold cursor-pointer focus-within:ring-2 focus-within:ring-inset focus-within:ring-brand-gold',
                            ret === v ? 'bg-brand-navy text-white' : 'bg-white hover:bg-gray-50')}>
                            <input type="radio" name={`${id}-ret`} checked={ret === v} onChange={() => setRet(v as boolean)} className="sr-only" />
                            {l as string}
                        </label>
                    ))}
                </div>
            </fieldset>
            {ret && (
                <div className="mt-4 grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`${id}-retDate`} className={lbl}>Return date</label>
                        <input id={`${id}-retDate`} type="date" min={date || today} className={fld} value={retDate} onChange={e => setRetDate(e.target.value)} {...errProps('retDate')} />
                        {errText('retDate')}
                    </div>
                    <div>
                        <label htmlFor={`${id}-rt`} className={lbl}>Return pickup time</label>
                        <input id={`${id}-rt`} type="time" className={fld} value={retTime} onChange={e => setRetTime(e.target.value)} />
                    </div>
                    <p className="col-span-2 -mt-1 text-xs text-gray-500">The return is quoted separately. Driver waiting in Al Baha is only arranged if agreed.</p>
                </div>
            )}

            <details className="mt-4 group">
                <summary className="cursor-pointer select-none text-sm font-semibold min-h-[36px] flex items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    <span aria-hidden className="motion-safe:transition-transform group-open:rotate-90">›</span> Child seat, stops, name and notes
                </summary>
                <div className="mt-3 space-y-4">
                    <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[36px]">
                        <input type="checkbox" checked={child} onChange={e => setChild(e.target.checked)} className="w-4 h-4 accent-brand-navy" />
                        Child seat needed (subject to availability)
                    </label>
                    <div>
                        <label htmlFor={`${id}-st`} className={lbl}>Requested stop</label>
                        <input id={`${id}-st`} className={fld} value={stop} onChange={e => setStop(e.target.value)} placeholder="e.g. prayer or coffee stop" />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor={`${id}-nm`} className={lbl}>Your name</label>
                            <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                        </div>
                        <div>
                            <label htmlFor={`${id}-nt`} className={lbl}>Instructions</label>
                            <input id={`${id}-nt`} className={fld} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Exact address, landmarks…" />
                        </div>
                    </div>
                </div>
            </details>

            <div className="mt-6 flex flex-col gap-3">
                <button type="submit"
                    className="min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get a WhatsApp Quote
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[48px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form (email &amp; phone)
                </Link>
            </div>
        </form>
    );
}
