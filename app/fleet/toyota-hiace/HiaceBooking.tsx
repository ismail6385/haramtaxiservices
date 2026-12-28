'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { BAG_TYPES, PREFILL_EVENT, type PrefillDetail } from './FitCheck';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: 'Toyota Hiace', label: 'Toyota Hiace · up to 11 passengers' },
    { value: 'Toyota Coaster', label: 'Toyota Coaster · up to 17 passengers' },
    { value: 'Hyundai Staria', label: 'Hyundai Staria · up to 7 passengers' },
    { value: 'GMC Yukon', label: 'GMC Yukon XL · up to 7 passengers' },
];

export const PURPOSES: Record<string, string> = {
    tours: 'Group tour',
    family: 'Family trip',
    umrah: 'Umrah journey',
    airport: 'Airport transfer',
    corporate: 'Corporate / team travel',
    intercity: 'Intercity journey',
};

const PICKUPS = ['King Abdulaziz Airport, Jeddah (JED)', 'Madinah Airport (MED)', 'Makkah hotel', 'Madinah hotel'];

const lbl = 'block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function HiaceBooking() {
    const id = useId();
    const [purpose, setPurpose] = useState('');
    const [pickup, setPickup] = useState('');
    const [dest, setDest] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [adults, setAdults] = useState('');
    const [children, setChildren] = useState('');
    const [bags, setBags] = useState('');
    const [bagType, setBagType] = useState('');
    const [vehicle, setVehicle] = useState('Toyota Hiace');
    const [ret, setRet] = useState(false);
    const [retDate, setRetDate] = useState('');
    const [retTime, setRetTime] = useState('');
    const [flight, setFlight] = useState('');
    const [stops, setStops] = useState('');
    const [child, setChild] = useState(false);
    const [wheelchair, setWheelchair] = useState(false);
    const [name, setName] = useState('');
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);
    const [prefilled, setPrefilled] = useState(false);

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const isAirport = /airport|\b(jed|med|ruh|dmm)\b/i.test(pickup) || purpose === 'airport';
    const total = (parseInt(adults) || 0) + (parseInt(children) || 0);
    const vLabel = VEHICLES.find(v => v.value === vehicle)?.label.split(' · ')[0];

    // Hash presets from the use-case cards (#book-umrah, #book-airport …) and prefill from the fit check
    useEffect(() => {
        const fromHash = () => {
            const m = window.location.hash.match(/^#book-([a-z]+)$/);
            if (m && PURPOSES[m[1]]) {
                setPurpose(m[1]);
                setSent(false);
                document.getElementById('book')?.scrollIntoView({ block: 'start' });
            }
        };
        const fromFit = (e: Event) => {
            const d = (e as CustomEvent<PrefillDetail>).detail;
            if (d.adults !== undefined) setAdults(String(d.adults));
            if (d.children !== undefined) setChildren(String(d.children));
            if (d.bags !== undefined) setBags(String(d.bags));
            if (d.bagType) setBagType(d.bagType);
            setSent(false);
            setPrefilled(true);
        };
        fromHash();
        window.addEventListener('hashchange', fromHash);
        window.addEventListener(PREFILL_EVENT, fromFit);
        return () => {
            window.removeEventListener('hashchange', fromHash);
            window.removeEventListener(PREFILL_EVENT, fromFit);
        };
    }, []);

    const message = useMemo(() => [
        `Hello Haram Taxi Service, I would like to check availability for a ${vLabel || 'Toyota Hiace'} with driver.`,
        purpose && `Trip type: ${PURPOSES[purpose]}`,
        name && `Name: ${name}`,
        `Pickup: ${pickup}`,
        `Drop-off: ${dest}`,
        date && `Date: ${date}`,
        time && `Pickup time: ${time}`,
        flight && `Flight number: ${flight}`,
        adults && `Adults: ${adults}`,
        children && children !== '0' && `Children: ${children}`,
        bags && `Bags: ${bags}`,
        bagType && `Bag size: ${bagType}`,
        ret ? `Return journey: yes${retDate ? ` — ${retDate}` : ''}${retTime ? ` at ${retTime}` : ''} (please quote separately)` : 'Return journey: no',
        stops && `Stops: ${stops}`,
        child && 'Child seat: requested — please confirm availability',
        wheelchair && 'Wheelchair: a passenger uses a wheelchair — please confirm space',
        notes && `Notes: ${notes}`,
    ].filter(Boolean).join('\n'), [vLabel, purpose, name, pickup, dest, date, time, flight, adults, children, bags, bagType, ret, retDate, retTime, stops, child, wheelchair, notes]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    if (dest) qs.set('dropoff', dest);
    if (date) qs.set('date', date);
    qs.set('vehicle', vehicle);
    qs.set('service', [
        purpose ? PURPOSES[purpose] : 'Toyota Hiace with driver',
        time && `Pickup ${time}`,
        flight && `Flight ${flight}`,
        adults && `Adults ${adults}`,
        children && children !== '0' && `Children ${children}`,
        bags && `Bags ${bags}${bagType ? ` (${bagType})` : ''}`,
        ret && `Return${retDate ? ` ${retDate}` : ''}${retTime ? ` ${retTime}` : ''}`,
        stops && `Stops: ${stops}`,
        child && 'Child seat requested',
        wheelchair && 'Wheelchair user',
        notes,
    ].filter(Boolean).join(' · '));

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold">Your group details are ready to send</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We reply with Hiace availability and a quote{ret ? ' — the return journey is quoted separately' : ''}.
                    This is a request, not a confirmed booking — nothing is booked until you accept the quote.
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

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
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
                if (!adults) next.adults = 'How many adults are travelling?';
                if (ret && retDate && date && retDate < date) next.retDate = 'Return date must be after the outbound date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <h3 id={`${id}-h`} className="font-serif text-2xl font-bold leading-tight">Check Hiace availability</h3>
            {prefilled && <p className="mt-2 text-sm text-gray-600">Group size and bags added from the fit check.</p>}

            <fieldset className="mt-5">
                <legend className={lbl}>Trip type</legend>
                <div className="flex flex-wrap gap-2">
                    {Object.entries(PURPOSES).map(([k, l]) => (
                        <label key={k} className={cn('px-3 min-h-[38px] inline-flex items-center rounded-full border text-xs font-semibold cursor-pointer focus-within:ring-2 focus-within:ring-brand-gold',
                            purpose === k ? 'bg-brand-navy text-white border-brand-navy' : 'border-gray-300 hover:border-brand-navy')}>
                            <input type="radio" name={`${id}-purpose`} className="sr-only" checked={purpose === k} onChange={() => setPurpose(k)} />
                            {l}
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup *</label>
                    <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Airport, hotel or address" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-dest`} className={lbl}>Drop-off *</label>
                    <input id={`${id}-dest`} className={fld} value={dest} onChange={e => setDest(e.target.value)} placeholder="City, hotel or address" {...errProps('dest')} />
                    {errText('dest')}
                </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
                {PICKUPS.map(p => (
                    <button key={p} type="button" onClick={() => setPickup(p)}
                        className={cn('px-3 min-h-[36px] rounded-full border text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                            pickup === p ? 'bg-brand-navy text-white border-brand-navy' : 'border-gray-300 hover:border-brand-navy')}>
                        {p}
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
                    <label htmlFor={`${id}-adults`} className={lbl}>Adults *</label>
                    <select id={`${id}-adults`} className={fld} value={adults} onChange={e => setAdults(e.target.value)} {...errProps('adults')}>
                        <option value="">Select</option>
                        {Array.from({ length: 20 }, (_, i) => String(i + 1)).map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                    {errText('adults')}
                </div>
                <div>
                    <label htmlFor={`${id}-ch`} className={lbl}>Children</label>
                    <select id={`${id}-ch`} className={fld} value={children} onChange={e => setChildren(e.target.value)}>
                        <option value="">None</option>
                        {Array.from({ length: 10 }, (_, i) => String(i + 1)).map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-bg`} className={lbl}>Bags</label>
                    <select id={`${id}-bg`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>
                        <option value="">Select</option>
                        {Array.from({ length: 31 }, (_, i) => String(i)).map(v => <option key={v} value={v}>{v === '0' ? 'None' : v}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-bt`} className={lbl}>Bag size</label>
                    <select id={`${id}-bt`} className={fld} value={bagType} onChange={e => setBagType(e.target.value)}>
                        <option value="">Select</option>
                        {BAG_TYPES.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                </div>
                {total > 11 && vehicle === 'Toyota Hiace' && (
                    <p role="note" className="col-span-2 rounded-md bg-brand-gold-pale px-3 py-2 text-sm text-gray-800">
                        {total} passengers is more than one Hiace seats (11). Choose the Toyota Coaster or ask us for two vehicles.
                    </p>
                )}
                <div className="col-span-2">
                    <label htmlFor={`${id}-vh`} className={lbl}>Vehicle</label>
                    <select id={`${id}-vh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
            </div>

            <fieldset className="mt-5">
                <legend className={lbl}>Journey</legend>
                <div className="grid grid-cols-2 rounded-md border border-gray-300 overflow-hidden">
                    {([['One-way', false], ['Return', true]] as const).map(([l, v]) => (
                        <label key={l} className={cn('min-h-[46px] flex items-center justify-center text-sm font-semibold cursor-pointer focus-within:ring-2 focus-within:ring-inset focus-within:ring-brand-gold',
                            ret === v ? 'bg-brand-navy text-white' : 'bg-white hover:bg-gray-50')}>
                            <input type="radio" name={`${id}-ret`} checked={ret === v} onChange={() => setRet(v)} className="sr-only" />
                            {l}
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
                    <p className="col-span-2 -mt-1 text-xs text-gray-500">The return is quoted separately. Driver waiting time is only included if agreed in the quote.</p>
                </div>
            )}

            <details className="mt-4 group">
                <summary className="cursor-pointer select-none text-sm font-semibold min-h-[36px] flex items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    <span aria-hidden className="motion-safe:transition-transform group-open:rotate-90">›</span> Stops, child seat, wheelchair, name and notes
                </summary>
                <div className="mt-3 space-y-4">
                    <div>
                        <label htmlFor={`${id}-st`} className={lbl}>Stops on the way</label>
                        <input id={`${id}-st`} className={fld} value={stops} onChange={e => setStops(e.target.value)} placeholder="e.g. second hotel, Miqat, rest stop" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[36px]">
                            <input type="checkbox" checked={child} onChange={e => setChild(e.target.checked)} className="w-4 h-4 accent-brand-navy" />
                            Child seat needed (subject to availability)
                        </label>
                        <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[36px]">
                            <input type="checkbox" checked={wheelchair} onChange={e => setWheelchair(e.target.checked)} className="w-4 h-4 accent-brand-navy" />
                            A passenger uses a wheelchair (we confirm space first)
                        </label>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor={`${id}-nm`} className={lbl}>Your name</label>
                            <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                        </div>
                        <div>
                            <label htmlFor={`${id}-nt`} className={lbl}>Notes</label>
                            <input id={`${id}-nt`} className={fld} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Hotel names, timings, requests…" />
                        </div>
                    </div>
                </div>
            </details>

            <div className="mt-6 flex flex-col gap-3">
                <button type="submit"
                    className="min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Check availability on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[48px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form (email &amp; phone)
                </Link>
                <p className="text-xs text-gray-500 text-center">A request, not a confirmed booking. We reply with availability and a quote.</p>
            </div>
        </form>
    );
}
