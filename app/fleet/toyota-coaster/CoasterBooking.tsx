'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';
const SEATS = 17;

const lbl = 'block text-xs font-bold uppercase tracking-[0.12em] text-gray-600 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';
const sect = 'border-t border-gray-200 pt-6';
const sectH = 'font-serif text-lg font-bold text-brand-navy';

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => String(from + i));

function NumSelect({ id, label, value, set, max, min = 0 }: { id: string; label: string; value: string; set: (v: string) => void; max: number; min?: number }) {
    return (
        <div>
            <label htmlFor={id} className={lbl}>{label}</label>
            <select id={id} className={fld} value={value} onChange={e => set(e.target.value)}>
                {range(min, max).map(v => <option key={v}>{v}</option>)}
            </select>
        </div>
    );
}

export default function CoasterBooking() {
    const id = useId();
    const [pickup, setPickup] = useState('');
    const [dest, setDest] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [ret, setRet] = useState(false);
    const [retDate, setRetDate] = useState('');
    const [retTime, setRetTime] = useState('');
    const [flight, setFlight] = useState('');
    const [adults, setAdults] = useState('12');
    const [children, setChildren] = useState('0');
    const [ages, setAges] = useState('');
    const [large, setLarge] = useState('0');
    const [medium, setMedium] = useState('0');
    const [cabin, setCabin] = useState('0');
    const [special, setSpecial] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const isAirport = /airport|\b(jed|med|ruh|dmm)\b/i.test(`${pickup} ${dest}`);
    const kids = parseInt(children) || 0;
    const total = (parseInt(adults) || 0) + kids;
    const big = (parseInt(large) || 0) + (parseInt(medium) || 0);

    const status =
        total > SEATS ? { tone: 'warn', t: `${total} passengers is more than one Coaster seats (${SEATS}).`, d: 'Alternative arrangements may be needed. Send the enquiry and we will advise what we can offer for your date.' }
        : total >= 14 && big >= total * 0.75 ? { tone: 'warn', t: 'Large group with a lot of luggage', d: 'This combination needs a manual check against the vehicle’s luggage space before we can confirm.' }
        : total <= 11 ? { tone: 'info', t: `${total} passengers`, d: 'A Toyota Hiace (up to 11) may also suit your group. We can quote both.' }
        : { tone: 'ok', t: `${total} of ${SEATS} seats`, d: 'Within the Coaster’s seat count. Luggage space is confirmed when we reply.' };

    const message = useMemo(() => 
        `Hello, I would like to enquire about a Toyota Coaster group transfer. Pickup: ${pickup || '___'}. Destination: ${dest || '___'}. Travel date: ${date || '___'}. Passengers: ${total}. Large bags: ${large}. Please share the fare and availability.` + '\n\n' + [
        time && `Pickup time: ${time}`,
        flight && `Flight number: ${flight}`,
        ret ? `Return journey: yes${retDate ? ` — ${retDate}` : ''}${retTime ? ` at ${retTime}` : ''}` : 'Return journey: no',
        `Adults: ${adults}`,
        kids > 0 && `Children: ${children}${ages ? ` (ages: ${ages})` : ''}`,
        `Medium suitcases: ${medium}`,
        `Cabin bags: ${cabin}`,
        special && `Special luggage: ${special}`,
        name && `Name: ${name}`,
        phone && `WhatsApp: ${phone}`,
        email && `Email: ${email}`,
        notes && `Requirements: ${notes}`,
        'Please confirm seating, luggage space and what the quote includes.',
    ].filter(Boolean).join('\n'),
    [pickup, dest, date, total, large, time, flight, ret, retDate, retTime, adults, kids, children, ages, medium, cabin, special, name, phone, email, notes]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    if (dest) qs.set('dropoff', dest);
    if (date) qs.set('date', date);
    qs.set('vehicle', 'Toyota Coaster');
    qs.set('service', [
        'Toyota Coaster group transfer',
        time && `Pickup ${time}`,
        flight && `Flight ${flight}`,
        `Passengers ${total} (adults ${adults}${kids ? `, children ${children}${ages ? ` ages ${ages}` : ''}` : ''})`,
        `Bags L${large}/M${medium}/C${cabin}`,
        special && `Special luggage: ${special}`,
        ret && `Return${retDate ? ` ${retDate}` : ''}${retTime ? ` ${retTime}` : ''}`,
        notes,
    ].filter(Boolean).join(' · '));

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold">Your group enquiry is ready to send</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We check seating, luggage space, the route and Coaster availability for your date,
                    then reply with a quotation. Nothing is booked until you accept it.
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
            aria-label="Toyota Coaster group transfer enquiry"
            noValidate
            className="space-y-6"
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup location.';
                if (!dest.trim()) next.dest = 'Add a destination.';
                if (!date) next.date = 'Choose a travel date.';
                if (ret && retDate && date && retDate < date) next.retDate = 'Return date must be after the outbound date.';
                if (email && !/^\S+@\S+\.\S+$/.test(email)) next.email = 'Check the email address.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <p className="flex items-center gap-2 text-sm"><span className="rounded bg-brand-navy px-2 py-0.5 text-xs font-bold text-brand-gold">Vehicle</span> Toyota Coaster · group transfer</p>

            {/* journey */}
            <fieldset className="space-y-4">
                <legend className={sectH}>Journey details</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`${id}-pickup`} className={lbl}>Pickup location *</label>
                        <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Airport terminal, hotel or address" {...errProps('pickup')} />
                        {errText('pickup')}
                    </div>
                    <div>
                        <label htmlFor={`${id}-dest`} className={lbl}>Destination *</label>
                        <input id={`${id}-dest`} className={fld} value={dest} onChange={e => setDest(e.target.value)} placeholder="Hotel, city or address" {...errProps('dest')} />
                        {errText('dest')}
                    </div>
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
                {isAirport && (
                    <div>
                        <label htmlFor={`${id}-fl`} className={lbl}>Flight number (optional)</label>
                        <input id={`${id}-fl`} className={fld} value={flight} onChange={e => setFlight(e.target.value)} placeholder="e.g. SV 1234 — add all flights in requirements if the group is split" />
                    </div>
                )}
            </fieldset>

            {/* group */}
            <fieldset className={cn(sect, 'space-y-4')}>
                <legend className={cn(sectH, 'float-left w-full mb-4')}>Group details</legend>
                <div className="clear-both grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <NumSelect id={`${id}-ad`} label="Adults" value={adults} set={setAdults} min={1} max={30} />
                    <NumSelect id={`${id}-ch`} label="Children" value={children} set={setChildren} max={15} />
                    <div className="col-span-2 sm:col-span-1">
                        <span className={lbl}>Total passengers</span>
                        <output aria-live="polite" className="flex h-12 items-center rounded-md bg-gray-100 px-3.5 font-serif text-xl font-bold tabular-nums">{total}</output>
                    </div>
                </div>
                {kids > 0 && (
                    <div>
                        <label htmlFor={`${id}-ages`} className={lbl}>Children’s ages</label>
                        <input id={`${id}-ages`} className={fld} value={ages} onChange={e => setAges(e.target.value)} placeholder="e.g. 1, 4, 8 and 12" />
                    </div>
                )}
            </fieldset>

            {/* luggage */}
            <fieldset className={cn(sect, 'space-y-4')}>
                <legend className={cn(sectH, 'float-left w-full mb-4')}>Luggage details</legend>
                <div className="clear-both grid grid-cols-3 gap-3 sm:gap-4">
                    <NumSelect id={`${id}-lg`} label="Large" value={large} set={setLarge} max={40} />
                    <NumSelect id={`${id}-md`} label="Medium" value={medium} set={setMedium} max={40} />
                    <NumSelect id={`${id}-cb`} label="Cabin" value={cabin} set={setCabin} max={40} />
                </div>
                <div>
                    <label htmlFor={`${id}-sp`} className={lbl}>Special luggage (optional)</label>
                    <input id={`${id}-sp`} className={fld} value={special} onChange={e => setSpecial(e.target.value)} placeholder="Wheelchairs, strollers, Zamzam cartons, boxes…" />
                </div>
                <div role="status" aria-live="polite" className={cn('rounded-md border-l-4 px-4 py-3 text-sm',
                    status.tone === 'warn' ? 'border-brand-gold bg-brand-gold-pale' : status.tone === 'ok' ? 'border-[#1FAF54] bg-[#1FAF54]/5' : 'border-gray-300 bg-gray-50')}>
                    <p className="font-semibold">{status.t}</p>
                    <p className="mt-0.5 text-gray-700">
                        {status.d}{' '}
                        {status.tone === 'info' && <Link href="/fleet/toyota-hiace" className="font-semibold underline underline-offset-2">See the Hiace</Link>}
                    </p>
                </div>
            </fieldset>

            {/* contact */}
            <fieldset className={cn(sect, 'space-y-4')}>
                <legend className={cn(sectH, 'float-left w-full mb-4')}>Contact details</legend>
                <div className="clear-both grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`${id}-nm`} className={lbl}>Name</label>
                        <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" placeholder="Group leader or organiser" />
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
                    <div className="sm:col-span-2">
                        <label htmlFor={`${id}-nt`} className={lbl}>Additional requirements (optional)</label>
                        <textarea id={`${id}-nt`} rows={3} className={cn(fld, 'h-auto py-3')} value={notes} onChange={e => setNotes(e.target.value)}
                            placeholder="Several pickup points, child seats, stops on the way, group arriving on different flights…" />
                    </div>
                </div>
            </fieldset>

            <div className="grid gap-3 sm:grid-cols-2">
                <button type="submit"
                    className="min-h-[54px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Send group enquiry on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[54px] rounded-md border-2 border-brand-navy text-brand-navy font-bold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Continue to booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">An enquiry, not a confirmed booking. We confirm seating, luggage space, route and availability before quoting.</p>
        </form>
    );
}
