'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: 'GMC Yukon', label: 'GMC Yukon · up to 7 passengers' },
    { value: 'Toyota Camry', label: 'Toyota Camry · up to 4 passengers' },
    { value: 'Hyundai Staria', label: 'Hyundai Staria · up to 7 passengers' },
    { value: 'Toyota Hiace', label: 'Toyota Hiace · up to 11 passengers' },
];

const PURPOSES: Record<string, string> = {
    airport: 'Airport transfer',
    executive: 'Executive / business travel',
    family: 'Family trip',
    delegation: 'Corporate delegation',
    umrah: 'Umrah transfer',
    tour: 'Private tour',
    event: 'Event or occasion',
};

const BAG_SIZES = ['Cabin bags only', 'Mixed sizes', 'Mostly large suitcases', 'Bulky items (stroller, golf bag, boxes)'];
const PICKUPS = ['King Abdulaziz Airport, Jeddah (JED)', 'Madinah Airport (MED)', 'Makkah hotel', 'Madinah hotel'];

const lbl = 'block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';
const legend = 'flex items-center gap-3 font-serif text-lg font-bold text-brand-navy';
const num = 'grid place-items-center w-7 h-7 rounded-full bg-brand-navy text-brand-gold text-xs font-bold';

export default function YukonBooking() {
    const id = useId();
    const [purpose, setPurpose] = useState('');
    const [pickup, setPickup] = useState('');
    const [dest, setDest] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [adults, setAdults] = useState('');
    const [children, setChildren] = useState('');
    const [bags, setBags] = useState('');
    const [bagSize, setBagSize] = useState('');
    const [vehicle, setVehicle] = useState('GMC Yukon');
    const [preferXL, setPreferXL] = useState(false);
    const [ret, setRet] = useState(false);
    const [retDate, setRetDate] = useState('');
    const [retTime, setRetTime] = useState('');
    const [flight, setFlight] = useState('');
    const [child, setChild] = useState(false);
    const [stops, setStops] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const isAirport = /airport|\b(jed|med|ruh|dmm)\b/i.test(pickup) || purpose === 'airport';
    const total = (parseInt(adults) || 0) + (parseInt(children) || 0);
    const vName = vehicle === 'GMC Yukon' ? 'GMC Yukon' : VEHICLES.find(v => v.value === vehicle)?.label.split(' · ')[0];

    useEffect(() => {
        const fromHash = () => {
            const m = window.location.hash.match(/^#book-([a-z]+)$/);
            if (m && PURPOSES[m[1]]) {
                setPurpose(m[1]);
                setSent(false);
                document.getElementById('book')?.scrollIntoView({ block: 'start' });
            }
        };
        fromHash();
        window.addEventListener('hashchange', fromHash);
        return () => window.removeEventListener('hashchange', fromHash);
    }, []);

    const message = useMemo(() => [
        `Hello Haram Taxi Service, I would like to check availability for a ${vName} with driver.`,
        purpose && `Trip type: ${PURPOSES[purpose]}`,
        name && `Name: ${name}`,
        phone && `WhatsApp: ${phone}`,
        email && `Email: ${email}`,
        `Pickup: ${pickup}`,
        `Drop-off: ${dest}`,
        date && `Date: ${date}`,
        time && `Pickup time: ${time}`,
        flight && `Flight number: ${flight}`,
        adults && `Adults: ${adults}`,
        children && `Children: ${children}`,
        bags && `Bags: ${bags}`,
        bagSize && `Bag size: ${bagSize}`,
        vehicle === 'GMC Yukon' && preferXL && 'Preference: Yukon XL if available — please confirm',
        ret ? `Return journey: yes${retDate ? ` — ${retDate}` : ''}${retTime ? ` at ${retTime}` : ''} (please quote separately)` : 'Return journey: no',
        stops && `Stops: ${stops}`,
        child && 'Child seat: requested — please confirm availability',
        notes && `Notes: ${notes}`,
        'Please confirm what the quote includes (fuel, tolls, parking, waiting time).',
    ].filter(Boolean).join('\n'), [vName, purpose, name, phone, email, pickup, dest, date, time, flight, adults, children, bags, bagSize, vehicle, preferXL, ret, retDate, retTime, stops, child, notes]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    if (dest) qs.set('dropoff', dest);
    if (date) qs.set('date', date);
    qs.set('vehicle', vehicle);
    qs.set('service', [
        purpose ? PURPOSES[purpose] : `${vName} with driver`,
        time && `Pickup ${time}`,
        flight && `Flight ${flight}`,
        adults && `Adults ${adults}`,
        children && `Children ${children}`,
        bags && `Bags ${bags}${bagSize ? ` (${bagSize})` : ''}`,
        vehicle === 'GMC Yukon' && preferXL && 'Prefers Yukon XL if available',
        ret && `Return${retDate ? ` ${retDate}` : ''}${retTime ? ` ${retTime}` : ''}`,
        stops && `Stops: ${stops}`,
        child && 'Child seat requested',
        notes,
    ].filter(Boolean).join(' · '));

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold">Your enquiry is ready to send</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We check {vName} availability for your date and reply with a quote that lists what is included.
                    This is an enquiry, not a confirmed booking.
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
            aria-label="GMC Yukon enquiry"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup location.';
                if (!dest.trim()) next.dest = 'Add a destination.';
                if (!date) next.date = 'Choose a travel date.';
                if (!adults) next.adults = 'How many adults are travelling?';
                if (ret && retDate && date && retDate < date) next.retDate = 'Return date must be after the outbound date.';
                if (email && !/^\S+@\S+\.\S+$/.test(email)) next.email = 'Check the email address.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
            className="space-y-8"
        >
            {/* 1 — journey */}
            <fieldset className="space-y-4">
                <legend className={legend}><span className={num}>1</span> Journey</legend>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Trip type">
                    {Object.entries(PURPOSES).map(([k, l]) => (
                        <button key={k} type="button" aria-pressed={purpose === k} onClick={() => setPurpose(purpose === k ? '' : k)}
                            className={cn('px-3 min-h-[36px] rounded-full border text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                                purpose === k ? 'bg-brand-navy text-white border-brand-navy' : 'border-gray-300 hover:border-brand-navy')}>
                            {l}
                        </button>
                    ))}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`${id}-pickup`} className={lbl}>Pickup *</label>
                        <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Airport, hotel or address" {...errProps('pickup')} />
                        {errText('pickup')}
                    </div>
                    <div>
                        <label htmlFor={`${id}-dest`} className={lbl}>Destination *</label>
                        <input id={`${id}-dest`} className={fld} value={dest} onChange={e => setDest(e.target.value)} placeholder="City, hotel or address" {...errProps('dest')} />
                        {errText('dest')}
                    </div>
                </div>
                <div className="flex flex-wrap gap-2">
                    {PICKUPS.map(p => (
                        <button key={p} type="button" onClick={() => setPickup(p)}
                            className={cn('px-3 min-h-[34px] rounded-md border text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                                pickup === p ? 'bg-brand-gold border-brand-gold text-brand-navy' : 'border-gray-200 bg-gray-50 hover:border-brand-navy')}>
                            {p}
                        </button>
                    ))}
                </div>
                <div className="grid grid-cols-2 gap-4">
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
                            <label htmlFor={`${id}-fl`} className={lbl}>Flight number (optional)</label>
                            <input id={`${id}-fl`} className={fld} value={flight} onChange={e => setFlight(e.target.value)} placeholder="e.g. SV 1234" />
                        </div>
                    )}
                </div>
                <div className="grid grid-cols-2 rounded-md border border-gray-300 overflow-hidden" role="radiogroup" aria-label="One-way or return">
                    {([['One-way', false], ['Return', true]] as const).map(([l, v]) => (
                        <label key={l} className={cn('min-h-[46px] flex items-center justify-center text-sm font-semibold cursor-pointer focus-within:ring-2 focus-within:ring-inset focus-within:ring-brand-gold',
                            ret === v ? 'bg-brand-navy text-white' : 'bg-white hover:bg-gray-50')}>
                            <input type="radio" name={`${id}-ret`} checked={ret === v} onChange={() => setRet(v)} className="sr-only" />
                            {l}
                        </label>
                    ))}
                </div>
                {ret && (
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor={`${id}-retDate`} className={lbl}>Return date</label>
                            <input id={`${id}-retDate`} type="date" min={date || today} className={fld} value={retDate} onChange={e => setRetDate(e.target.value)} {...errProps('retDate')} />
                            {errText('retDate')}
                        </div>
                        <div>
                            <label htmlFor={`${id}-rt`} className={lbl}>Return time</label>
                            <input id={`${id}-rt`} type="time" className={fld} value={retTime} onChange={e => setRetTime(e.target.value)} />
                        </div>
                    </div>
                )}
            </fieldset>

            {/* 2 — passengers */}
            <fieldset className="space-y-4">
                <legend className={legend}><span className={num}>2</span> Passengers &amp; luggage</legend>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`${id}-adults`} className={lbl}>Adults *</label>
                        <select id={`${id}-adults`} className={fld} value={adults} onChange={e => setAdults(e.target.value)} {...errProps('adults')}>
                            <option value="">Select</option>
                            {Array.from({ length: 11 }, (_, i) => String(i + 1)).map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                        {errText('adults')}
                    </div>
                    <div>
                        <label htmlFor={`${id}-ch`} className={lbl}>Children</label>
                        <select id={`${id}-ch`} className={fld} value={children} onChange={e => setChildren(e.target.value)}>
                            <option value="">None</option>
                            {Array.from({ length: 6 }, (_, i) => String(i + 1)).map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor={`${id}-bg`} className={lbl}>Bags</label>
                        <select id={`${id}-bg`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>
                            <option value="">Select</option>
                            {Array.from({ length: 13 }, (_, i) => String(i)).map(v => <option key={v} value={v}>{v === '0' ? 'None' : v}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor={`${id}-bs`} className={lbl}>Bag size</label>
                        <select id={`${id}-bs`} className={fld} value={bagSize} onChange={e => setBagSize(e.target.value)}>
                            <option value="">Select</option>
                            {BAG_SIZES.map(b => <option key={b} value={b}>{b}</option>)}
                        </select>
                    </div>
                    <div className="col-span-2">
                        <label htmlFor={`${id}-vh`} className={lbl}>Vehicle</label>
                        <select id={`${id}-vh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                            {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                        </select>
                    </div>
                </div>
                {vehicle === 'GMC Yukon' && (
                    <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[36px]">
                        <input type="checkbox" checked={preferXL} onChange={e => setPreferXL(e.target.checked)} className="w-4 h-4 accent-brand-navy" />
                        I’d prefer a Yukon XL if one is available
                    </label>
                )}
                {vehicle === 'GMC Yukon' && total > 7 && (
                    <p role="note" className="rounded-md bg-brand-gold-pale px-3 py-2 text-sm text-gray-800">
                        {total} passengers is more than a Yukon seats. Choose the Toyota Hiace, or ask us about two vehicles.
                    </p>
                )}
                {vehicle === 'GMC Yukon' && total >= 6 && total <= 7 && (bagSize === 'Mostly large suitcases' || (parseInt(bags) || 0) > 4) && (
                    <p role="note" className="rounded-md bg-gray-100 px-3 py-2 text-sm text-gray-700">
                        With most seats in use, room for large suitcases is limited. We’ll check your bags fit — or suggest the Staria or Hiace.
                    </p>
                )}
            </fieldset>

            {/* 3 — contact & extras */}
            <fieldset className="space-y-4">
                <legend className={legend}><span className={num}>3</span> Your details</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`${id}-nm`} className={lbl}>Name</label>
                        <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                    </div>
                    <div>
                        <label htmlFor={`${id}-ph`} className={lbl}>WhatsApp number</label>
                        <input id={`${id}-ph`} type="tel" inputMode="tel" className={fld} value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" placeholder="+966…" />
                    </div>
                    <div className="sm:col-span-2">
                        <label htmlFor={`${id}-email`} className={lbl}>Email (optional)</label>
                        <input id={`${id}-email`} type="email" className={fld} value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" {...errProps('email')} />
                        {errText('email')}
                    </div>
                </div>
                <details className="group">
                    <summary className="cursor-pointer select-none text-sm font-semibold min-h-[36px] flex items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                        <span aria-hidden className="motion-safe:transition-transform group-open:rotate-90">›</span> Child seat, stops and instructions (optional)
                    </summary>
                    <div className="mt-3 space-y-4">
                        <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[36px]">
                            <input type="checkbox" checked={child} onChange={e => setChild(e.target.checked)} className="w-4 h-4 accent-brand-navy" />
                            Child seat needed (subject to availability)
                        </label>
                        <div>
                            <label htmlFor={`${id}-st`} className={lbl}>Additional stops</label>
                            <input id={`${id}-st`} className={fld} value={stops} onChange={e => setStops(e.target.value)} placeholder="e.g. office pickup, second hotel, Miqat" />
                        </div>
                        <div>
                            <label htmlFor={`${id}-nt`} className={lbl}>Instructions</label>
                            <textarea id={`${id}-nt`} rows={3} className={cn(fld, 'h-auto py-3')} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Building entrance, meeting times, anything we should know" />
                        </div>
                    </div>
                </details>
            </fieldset>

            <div className="flex flex-col gap-3">
                <button type="submit"
                    className="min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Send enquiry on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[48px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Continue to the booking form
                </Link>
                <p className="text-xs text-gray-500 text-center">An enquiry, not a confirmed booking. Availability and inclusions are confirmed in our reply.</p>
            </div>
        </form>
    );
}
