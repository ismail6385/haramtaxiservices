'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

const QUICK = ['Jeddah Airport (JED)', 'Makkah hotel', 'Madinah hotel', 'Madinah Airport (MED)'];

const lbl = 'block text-xs font-semibold text-gray-700 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';

function Counter({ id, label, hint, value, set, max }: { id: string; label: string; hint?: string; value: number; set: (n: number) => void; max: number }) {
    return (
        <div>
            <span id={id} className={lbl}>{label}{hint && <span className="font-normal text-gray-500"> · {hint}</span>}</span>
            <div role="group" aria-labelledby={id} className="flex h-12 items-stretch rounded-md border border-gray-300 bg-white overflow-hidden">
                <button type="button" onClick={() => set(Math.max(0, value - 1))} disabled={value <= 0} aria-label={`Decrease ${label.toLowerCase()}`}
                    className="w-11 text-lg font-bold disabled:text-gray-300 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">−</button>
                <output aria-live="polite" className="flex-1 grid place-items-center text-lg font-bold tabular-nums">{value}</output>
                <button type="button" onClick={() => set(Math.min(max, value + 1))} disabled={value >= max} aria-label={`Increase ${label.toLowerCase()}`}
                    className="w-11 text-lg font-bold disabled:text-gray-300 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">+</button>
            </div>
        </div>
    );
}

export default function CamryBooking() {
    const id = useId();
    const [pickup, setPickup] = useState('');
    const [dest, setDest] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState(1);
    const [large, setLarge] = useState(1);
    const [small, setSmall] = useState(1);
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

    // Sedan suitability hint — a guide, not a promise
    const hint =
        pax > 4 ? { tone: 'warn', text: `${pax} passengers is more than a Camry seats. A Hyundai Staria or GMC Yukon (up to 7) is the better choice.`, href: '/fleet/hyundai-staria', cta: 'See the Staria' }
        : large >= 3 || (pax >= 3 && large >= 2 && small >= 2) ? { tone: 'warn', text: 'That may be more luggage than a sedan boot holds. We will check the sizes — or consider the Staria or Yukon.', href: '/fleet/gmc-yukon', cta: 'See the Yukon' }
        : { tone: 'ok', text: 'Looks like a sensible fit for a Camry. We confirm when we reply.' };

    const message = useMemo(() => [
        'Hello, I would like to book a Toyota Camry private transfer. Please share the fare and availability.',
        name && `Name: ${name}`,
        phone && `WhatsApp: ${phone}`,
        `Pickup: ${pickup}`,
        `Destination: ${dest}`,
        date && `Date: ${date}`,
        time && `Pickup time: ${time}`,
        flight && `Flight number: ${flight}`,
        `Passengers: ${pax}`,
        `Large bags: ${large}`,
        `Small bags: ${small}`,
        ret ? `Return journey: yes${retDate ? ` — ${retDate}` : ''}${retTime ? ` at ${retTime}` : ''}` : 'Return journey: no',
        notes && `Requirements: ${notes}`,
        '(Sent from the Toyota Camry page)',
    ].filter(Boolean).join('\n'), [name, phone, pickup, dest, date, time, flight, pax, large, small, ret, retDate, retTime, notes]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    if (dest) qs.set('dropoff', dest);
    if (date) qs.set('date', date);
    qs.set('vehicle', 'Toyota Camry');
    qs.set('service', [
        'Toyota Camry private transfer',
        time && `Pickup ${time}`,
        flight && `Flight ${flight}`,
        `Passengers ${pax}`,
        `Large bags ${large}`,
        `Small bags ${small}`,
        ret && `Return${retDate ? ` ${retDate}` : ''}${retTime ? ` ${retTime}` : ''}`,
        notes,
    ].filter(Boolean).join(' · '));

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold">Your Camry enquiry is ready</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We reply with a journey-specific fare and availability. This is an enquiry —
                    nothing is booked until you accept the quote.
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
            aria-label="Toyota Camry quote request"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup location.';
                if (!dest.trim()) next.dest = 'Add a destination.';
                if (!date) next.date = 'Choose a travel date.';
                if (pax < 1) next.pax = 'Add at least one passenger.';
                if (ret && retDate && date && retDate < date) next.retDate = 'Return date must be after the outbound date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <div className="flex items-center justify-between gap-3 rounded-md bg-gray-50 border border-gray-200 px-4 py-3">
                <span className="text-sm"><span className="text-gray-500">Vehicle:</span> <strong>Toyota Camry</strong> · up to 4 passengers</span>
                <Link href="/fleet" className="text-xs font-semibold underline underline-offset-2">Change</Link>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            <div className="mt-2 flex flex-wrap gap-1.5">
                {QUICK.map(p => (
                    <button key={p} type="button" onClick={() => (pickup ? setDest(p) : setPickup(p))}
                        className="px-2.5 min-h-[32px] rounded border border-gray-200 text-xs text-gray-700 hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                        + {p}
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
                    <label htmlFor={`${id}-fl`} className={lbl}>Flight number <span className="font-normal text-gray-500">· optional</span></label>
                    <input id={`${id}-fl`} className={fld} value={flight} onChange={e => setFlight(e.target.value)} placeholder="e.g. SV 1234" />
                </div>
            )}

            <div className="mt-4 grid grid-cols-3 gap-3">
                <Counter id={`${id}-pax`} label="Passengers" value={pax} set={setPax} max={10} />
                <Counter id={`${id}-lg`} label="Large bags" value={large} set={setLarge} max={10} />
                <Counter id={`${id}-sm`} label="Small bags" value={small} set={setSmall} max={10} />
            </div>
            {errText('pax')}
            <p role="status" aria-live="polite" className={cn('mt-3 rounded-md px-3 py-2 text-sm',
                hint.tone === 'ok' ? 'bg-[#1FAF54]/10 text-gray-800' : 'bg-brand-gold-pale text-gray-800')}>
                {hint.text}{' '}
                {'href' in hint && hint.href && <Link href={hint.href} className="font-semibold underline underline-offset-2">{hint.cta}</Link>}
            </p>

            <div className="mt-5 grid grid-cols-2 rounded-md border border-gray-300 overflow-hidden" role="radiogroup" aria-label="One-way or return">
                {([['One-way', false], ['Return', true]] as const).map(([l, v]) => (
                    <label key={l} className={cn('min-h-[46px] flex items-center justify-center text-sm font-semibold cursor-pointer focus-within:ring-2 focus-within:ring-inset focus-within:ring-brand-gold',
                        ret === v ? 'bg-brand-navy text-white' : 'bg-white hover:bg-gray-50')}>
                        <input type="radio" name={`${id}-ret`} checked={ret === v} onChange={() => setRet(v)} className="sr-only" />
                        {l}
                    </label>
                ))}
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
                <label htmlFor={`${id}-nt`} className={lbl}>Additional requirements <span className="font-normal text-gray-500">· optional</span></label>
                <textarea id={`${id}-nt`} rows={2} className={cn(fld, 'h-auto py-3')} value={notes} onChange={e => setNotes(e.target.value)}
                    placeholder="Child seat (with child’s age), extra stop, meeting point…" />
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <button type="submit"
                    className="min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get fare on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[52px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="mt-3 text-xs text-gray-500">An enquiry, not a confirmed booking. The quote states what is included.</p>
        </form>
    );
}
