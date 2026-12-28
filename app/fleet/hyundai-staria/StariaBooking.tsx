'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: 'Hyundai Staria', label: 'Hyundai Staria (family van)' },
    { value: 'Toyota Camry', label: 'Toyota Camry (sedan)' },
    { value: 'GMC Yukon', label: 'GMC Yukon (SUV)' },
    { value: 'Toyota Hiace', label: 'Toyota Hiace (group van)' },
];

const QUICK = ['Jeddah Airport (JED)', 'Makkah hotel', 'Madinah hotel', 'Madinah Airport (MED)'];

const lbl = 'block text-sm font-semibold text-gray-800 mb-1.5';
const fld = 'w-full h-12 rounded-xl bg-white border border-gray-300 px-4 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';
const opt = 'font-normal text-gray-500';

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => String(from + i));

export default function StariaBooking() {
    const id = useId();
    const [pickup, setPickup] = useState('');
    const [dest, setDest] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [adults, setAdults] = useState('2');
    const [children, setChildren] = useState('0');
    const [ages, setAges] = useState('');
    const [large, setLarge] = useState('');
    const [small, setSmall] = useState('');
    const [vehicle, setVehicle] = useState('Hyundai Staria');
    const [ret, setRet] = useState(false);
    const [retDate, setRetDate] = useState('');
    const [retTime, setRetTime] = useState('');
    const [flight, setFlight] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const isAirport = /airport|\b(jed|med|ruh|dmm)\b/i.test(`${pickup} ${dest}`);
    const kids = parseInt(children) || 0;
    const total = (parseInt(adults) || 0) + kids;
    const largeN = parseInt(large) || 0;
    const bagsText = [large && `${large} large`, small && `${small} small`].filter(Boolean).join(' and ') || 'no stated';
    const vName = VEHICLES.find(v => v.value === vehicle)!.value;

    const note =
        vehicle !== 'Hyundai Staria' ? null
        : total > 7 ? { warn: true, text: `${total} passengers is more than a Staria seats. A Toyota Hiace (up to 11) is the usual choice.`, href: '/fleet/toyota-hiace', cta: 'See the Hiace' }
        : total >= 6 && largeN >= 4 ? { warn: true, text: 'A full Staria with four or more large suitcases may not fit. We will check the configuration — or suggest the Hiace.', href: '/fleet/toyota-hiace', cta: 'See the Hiace' }
        : total > 0 && total <= 3 && largeN <= 2 ? { warn: false, text: 'A small party with light luggage might also suit a Toyota Camry. Ask us to compare.', href: '/fleet/toyota-camry', cta: 'See the Camry' }
        : total > 0 ? { warn: false, text: 'Sounds like a reasonable Staria trip. We confirm seats and luggage space before you book.' }
        : null;

    const message = useMemo(() => [
        `Hello, I would like to enquire about booking a ${vName} with a driver. My pickup location is ${pickup || '___'}, destination is ${dest || '___'}, and I have ${total || '___'} passengers with ${bagsText} bags. Please share the fare and availability.`,
        '',
        name && `Name: ${name}`,
        phone && `WhatsApp: ${phone}`,
        date && `Date: ${date}`,
        time && `Pickup time: ${time}`,
        flight && `Flight number: ${flight}`,
        `Adults: ${adults}`,
        kids > 0 && `Children: ${children}${ages ? ` (ages: ${ages})` : ''}`,
        large && `Large bags: ${large}`,
        small && `Small bags: ${small}`,
        ret ? `Return journey: yes${retDate ? ` — ${retDate}` : ''}${retTime ? ` at ${retTime}` : ''}` : 'Return journey: no',
        notes && `Requirements: ${notes}`,
    ].filter(x => x !== false && x !== undefined && x !== null).join('\n').replace(/\n{3,}/g, '\n\n'),
    [vName, pickup, dest, total, bagsText, name, phone, date, time, flight, adults, kids, children, ages, large, small, ret, retDate, retTime, notes]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    if (dest) qs.set('dropoff', dest);
    if (date) qs.set('date', date);
    qs.set('vehicle', vehicle);
    qs.set('service', [
        `${vName} with driver`,
        time && `Pickup ${time}`,
        flight && `Flight ${flight}`,
        `Adults ${adults}`,
        kids > 0 && `Children ${children}${ages ? ` (ages ${ages})` : ''}`,
        large && `Large bags ${large}`,
        small && `Small bags ${small}`,
        ret && `Return${retDate ? ` ${retDate}` : ''}${retTime ? ` ${retTime}` : ''}`,
        notes,
    ].filter(Boolean).join(' · '));

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold">Your family’s trip details are ready</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We check seats, luggage space and availability, then reply with a quote.
                    This is an enquiry — nothing is booked until you accept.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-[#1FAF54] text-white font-bold hover:bg-[#1a9a49]">
                        WhatsApp didn’t open? Try again
                    </a>
                    <button type="button" onClick={() => setSent(false)}
                        className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full border border-gray-300 font-semibold hover:border-brand-navy">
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
            aria-label="Hyundai Staria quote request"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup location.';
                if (!dest.trim()) next.dest = 'Add a destination.';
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup location *</label>
                    <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Airport, hotel or address" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-dest`} className={lbl}>Destination *</label>
                    <input id={`${id}-dest`} className={fld} value={dest} onChange={e => setDest(e.target.value)} placeholder="Hotel, city or address" {...errProps('dest')} />
                    {errText('dest')}
                </div>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
                {QUICK.map(p => (
                    <button key={p} type="button" onClick={() => (pickup ? setDest(p) : setPickup(p))}
                        className="px-3 min-h-[34px] rounded-full bg-gray-100 text-xs font-medium text-gray-700 hover:bg-brand-gold-pale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                        {p}
                    </button>
                ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Travel date *</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-tm`} className={lbl}>Pickup time</label>
                    <input id={`${id}-tm`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
            </div>
            {isAirport && (
                <div className="mt-4">
                    <label htmlFor={`${id}-fl`} className={lbl}>Flight number <span className={opt}>(optional)</span></label>
                    <input id={`${id}-fl`} className={fld} value={flight} onChange={e => setFlight(e.target.value)} placeholder="e.g. SV 1234" />
                </div>
            )}

            <div className="mt-6 rounded-2xl bg-gray-50 p-4 sm:p-5">
                <p className="text-sm font-semibold text-gray-800">Who’s travelling, and what are you bringing?</p>
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                        <label htmlFor={`${id}-ad`} className={lbl}>Adults</label>
                        <select id={`${id}-ad`} className={fld} value={adults} onChange={e => setAdults(e.target.value)}>
                            {range(1, 11).map(v => <option key={v}>{v}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor={`${id}-ch`} className={lbl}>Children</label>
                        <select id={`${id}-ch`} className={fld} value={children} onChange={e => setChildren(e.target.value)}>
                            {range(0, 6).map(v => <option key={v}>{v}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor={`${id}-lg`} className={lbl}>Large bags</label>
                        <select id={`${id}-lg`} className={fld} value={large} onChange={e => setLarge(e.target.value)}>
                            <option value="">–</option>
                            {range(0, 12).map(v => <option key={v}>{v}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor={`${id}-sm`} className={lbl}>Small bags</label>
                        <select id={`${id}-sm`} className={fld} value={small} onChange={e => setSmall(e.target.value)}>
                            <option value="">–</option>
                            {range(0, 12).map(v => <option key={v}>{v}</option>)}
                        </select>
                    </div>
                </div>
                {kids > 0 && (
                    <div className="mt-3">
                        <label htmlFor={`${id}-ages`} className={lbl}>Children’s ages</label>
                        <input id={`${id}-ages`} className={fld} value={ages} onChange={e => setAges(e.target.value)} placeholder="e.g. 2, 6 and 9" />
                        <p className="mt-1 text-xs text-gray-500">Helps us plan seating. Mention child-seat needs below — subject to availability.</p>
                    </div>
                )}
                {note && (
                    <p role="status" aria-live="polite" className={cn('mt-3 rounded-xl px-3 py-2 text-sm', note.warn ? 'bg-brand-gold-pale text-gray-800' : 'bg-white text-gray-700')}>
                        {note.text}{' '}
                        {'href' in note && note.href && <Link href={note.href} className="font-semibold underline underline-offset-2">{note.cta}</Link>}
                    </p>
                )}
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor={`${id}-vh`} className={lbl}>Vehicle</label>
                    <select id={`${id}-vh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
                <fieldset>
                    <legend className={lbl}>Journey</legend>
                    <div className="grid grid-cols-2 rounded-xl border border-gray-300 overflow-hidden h-12">
                        {([['One-way', false], ['Return', true]] as const).map(([l, v]) => (
                            <label key={l} className={cn('flex items-center justify-center text-sm font-semibold cursor-pointer focus-within:ring-2 focus-within:ring-inset focus-within:ring-brand-gold',
                                ret === v ? 'bg-brand-navy text-white' : 'bg-white hover:bg-gray-50')}>
                                <input type="radio" name={`${id}-ret`} checked={ret === v} onChange={() => setRet(v)} className="sr-only" />
                                {l}
                            </label>
                        ))}
                    </div>
                </fieldset>
            </div>
            {ret && (
                <div className="mt-4 grid grid-cols-2 gap-4">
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

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor={`${id}-nm`} className={lbl}>Name</label>
                    <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                </div>
                <div>
                    <label htmlFor={`${id}-ph`} className={lbl}>WhatsApp number</label>
                    <input id={`${id}-ph`} type="tel" inputMode="tel" className={fld} value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" placeholder="+966…" />
                </div>
            </div>
            <div className="mt-4">
                <label htmlFor={`${id}-nt`} className={lbl}>Additional requirements <span className={opt}>(optional)</span></label>
                <textarea id={`${id}-nt`} rows={2} className={cn(fld, 'h-auto py-3')} value={notes} onChange={e => setNotes(e.target.value)}
                    placeholder="Child seat, stroller, extra stop, wheelchair, meeting point…" />
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button type="submit"
                    className="flex-1 min-h-[52px] rounded-full bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Send on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="flex-1 min-h-[52px] rounded-full border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="mt-3 text-xs text-gray-500">Seats, luggage space and availability are checked before we confirm. The quote states what is included.</p>
        </form>
    );
}
