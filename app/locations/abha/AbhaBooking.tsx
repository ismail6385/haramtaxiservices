'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';
const AIRPORT = 'Abha International Airport (AHB)';

type Kind = 'airport' | 'excursion' | 'transfer';

const TRIPS: Record<string, { label: string; kind: Kind; dest?: string }> = {
    airport: { label: 'Airport (AHB)', kind: 'airport' },
    city: { label: 'Abha city / hotel', kind: 'transfer' },
    soudah: { label: 'Al-Soudah', kind: 'excursion', dest: 'Al-Soudah' },
    habala: { label: 'Habala', kind: 'excursion', dest: 'Habala — cable car / park area' },
    rijal: { label: 'Rijal Almaa', kind: 'excursion', dest: 'Rijal Almaa heritage village' },
    park: { label: 'Mountain day trip', kind: 'excursion', dest: '' },
    khamis: { label: 'Khamis Mushait', kind: 'transfer', dest: 'Khamis Mushait' },
    intercity: { label: 'Another city', kind: 'transfer', dest: '' },
};

// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: '', label: 'Suggest one for us' },
    { value: 'Toyota Camry', label: 'Sedan — Toyota Camry' },
    { value: 'GMC Yukon', label: 'SUV — GMC Yukon' },
    { value: 'Hyundai Staria', label: 'Family van — Hyundai Staria' },
    { value: 'Toyota Hiace', label: 'Group van — Toyota Hiace' },
    { value: 'Toyota Coaster', label: 'Minibus — Toyota Coaster' },
];
const SEATS: Record<string, number> = { 'Toyota Camry': 4, 'GMC Yukon': 7, 'Hyundai Staria': 7, 'Toyota Hiace': 11, 'Toyota Coaster': 17 };

const WAIT = ['Drop-off only', 'Wait about 1–2 hours', 'Half day (about 4–5 hours)', 'Full day', 'Not sure yet'];

const lbl = 'block text-[13px] font-semibold text-[#1E2B26] mb-1.5';
const fld = 'w-full h-12 rounded-lg bg-white border border-[#C9D3CE] px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-[#2E4A3F] focus-visible:ring-2 focus-visible:ring-brand-gold';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function AbhaBooking() {
    const id = useId();
    const [trip, setTrip] = useState('airport');
    const [pickup, setPickup] = useState(AIRPORT);
    const [dest, setDest] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [flight, setFlight] = useState('');
    const [wait, setWait] = useState('');
    const [ret, setRet] = useState(false);
    const [retDate, setRetDate] = useState('');
    const [retTime, setRetTime] = useState('');
    const [retPickup, setRetPickup] = useState('');
    const [adults, setAdults] = useState('2');
    const [children, setChildren] = useState('0');
    const [childSeat, setChildSeat] = useState(false);
    const [bags, setBags] = useState('2');
    const [bagSize, setBagSize] = useState('Mixed sizes');
    const [vehicle, setVehicle] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const kind = TRIPS[trip].kind;
    const kids = parseInt(children) || 0;
    const total = (parseInt(adults) || 0) + kids;
    const seats = vehicle ? SEATS[vehicle] : 0;

    const chooseTrip = (k: string) => {
        setTrip(k);
        setSent(false);
        setErrors({});
        if (k === 'airport') { setPickup(AIRPORT); setDest(''); return; }
        if (pickup === AIRPORT) setPickup('Abha');
        setDest(TRIPS[k].dest ?? '');
        if (TRIPS[k].kind === 'excursion') setRet(true);
    };

    // Section CTAs link to #book-<trip>
    useEffect(() => {
        const apply = () => {
            const m = window.location.hash.match(/^#book-([a-z]+)$/);
            if (m && TRIPS[m[1]]) {
                chooseTrip(m[1]);
                document.getElementById('book')?.scrollIntoView({ block: 'start' });
            }
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const message = useMemo(() => [
        'Hello Haram Taxi Service, I would like a quote for private transport in Abha.',
        `Trip: ${TRIPS[trip].label}`,
        `Pickup: ${pickup}`,
        `${kind === 'excursion' ? 'Exact destination / visitor point' : 'Destination'}: ${dest || '___'}`,
        date && `Date: ${date}`,
        time && `Pickup time: ${time}`,
        kind === 'airport' && flight && `Flight number: ${flight}`,
        kind === 'excursion' && wait && `Waiting at the destination: ${wait}`,
        ret
            ? `Return journey: yes${retDate ? ` — ${retDate}` : ''}${retTime ? ` at ${retTime}` : ''}${retPickup ? `, from ${retPickup}` : ''}`
            : 'Return journey: no',
        `Passengers: ${total} (adults ${adults}${kids ? `, children ${children}` : ''})`,
        childSeat && 'Child seat: requested — please confirm availability',
        `Bags: ${bags} (${bagSize})`,
        `Vehicle preference: ${vehicle || 'please suggest'}`,
        name && `Name: ${name}`,
        phone && `Phone: ${phone}`,
    ].filter(Boolean).join('\n'),
    [trip, kind, pickup, dest, date, time, flight, wait, ret, retDate, retTime, retPickup, total, adults, kids, children, childSeat, bags, bagSize, vehicle, name, phone]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    if (dest) qs.set('dropoff', dest);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', [
        `Abha — ${TRIPS[trip].label}`,
        time && `Pickup ${time}`,
        kind === 'airport' && flight && `Flight ${flight}`,
        kind === 'excursion' && wait && `Waiting: ${wait}`,
        ret && `Return${retDate ? ` ${retDate}` : ''}${retTime ? ` ${retTime}` : ''}${retPickup ? ` from ${retPickup}` : ''}`,
        `Passengers ${total}`,
        childSeat && 'Child seat requested',
        `Bags ${bags} (${bagSize})`,
    ].filter(Boolean).join(' · '));

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold text-[#1E2B26]">Your Abha trip request is ready</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We check the route, the vehicle and availability, then reply with a quote.
                    Nothing is booked until you accept it.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg bg-[#1FAF54] text-white font-bold hover:bg-[#1a9a49]">
                        WhatsApp didn’t open? Try again
                    </a>
                    <button type="button" onClick={() => setSent(false)}
                        className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg border border-[#C9D3CE] font-semibold hover:border-[#2E4A3F]">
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
            aria-label="Abha transport quote request"
            noValidate
            className="space-y-4"
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup location.';
                if (!dest.trim()) next.dest = kind === 'excursion' ? 'Add the exact place you want to reach.' : 'Add a destination.';
                if (!date) next.date = 'Choose a travel date.';
                if (ret && retDate && date && retDate < date) next.retDate = 'Return date can’t be before the outbound date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <fieldset>
                <legend className={lbl}>Where are you going?</legend>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {Object.entries(TRIPS).map(([k, t]) => (
                        <button key={k} type="button" aria-pressed={trip === k} onClick={() => chooseTrip(k)}
                            className={cn('px-2 min-h-[40px] rounded-lg border text-xs font-semibold leading-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                                trip === k ? 'bg-[#2E4A3F] text-white border-[#2E4A3F]' : 'bg-white border-[#C9D3CE] text-[#1E2B26] hover:border-[#2E4A3F]')}>
                            {t.label}
                        </button>
                    ))}
                </div>
            </fieldset>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup location *</label>
                    <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Hotel, home or airport" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-dest`} className={lbl}>{kind === 'excursion' ? 'Exact place / visitor point *' : 'Destination *'}</label>
                    <input id={`${id}-dest`} className={fld} value={dest} onChange={e => setDest(e.target.value)}
                        placeholder={kind === 'airport' ? 'Your hotel or address' : kind === 'excursion' ? 'e.g. a named park, viewpoint or car park' : 'Hotel, address or city'} {...errProps('dest')} />
                    {errText('dest')}
                </div>
            </div>

            {kind === 'airport' && (
                <div>
                    <label htmlFor={`${id}-fl`} className={lbl}>Flight number <span className="font-normal text-gray-500">(optional)</span></label>
                    <input id={`${id}-fl`} className={fld} value={flight} onChange={e => setFlight(e.target.value)} placeholder="e.g. SV 1234 — helps us plan the pickup" />
                </div>
            )}
            {kind === 'excursion' && (
                <div>
                    <label htmlFor={`${id}-wt`} className={lbl}>Should the driver wait?</label>
                    <select id={`${id}-wt`} className={fld} value={wait} onChange={e => setWait(e.target.value)}>
                        <option value="">Select</option>
                        {WAIT.map(w => <option key={w}>{w}</option>)}
                    </select>
                    <p className="mt-1 text-xs text-gray-500">Waiting is quoted separately and only applies once agreed.</p>
                </div>
            )}

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Date *</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-tm`} className={lbl}>Pickup time</label>
                    <input id={`${id}-tm`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
            </div>

            <div className="grid grid-cols-2 rounded-lg border border-[#C9D3CE] overflow-hidden" role="radiogroup" aria-label="One-way or return">
                {([['One-way', false], ['Return', true]] as const).map(([l, v]) => (
                    <label key={l} className={cn('min-h-[44px] flex items-center justify-center text-sm font-semibold cursor-pointer focus-within:ring-2 focus-within:ring-inset focus-within:ring-brand-gold',
                        ret === v ? 'bg-[#2E4A3F] text-white' : 'bg-white hover:bg-[#F1F4F2]')}>
                        <input type="radio" name={`${id}-ret`} checked={ret === v} onChange={() => setRet(v)} className="sr-only" />
                        {l}
                    </label>
                ))}
            </div>
            {ret && (
                <div className="space-y-3">
                    <div className="grid grid-cols-2 gap-3">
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
                    <div>
                        <label htmlFor={`${id}-rp`} className={lbl}>Return pickup point <span className="font-normal text-gray-500">(if different)</span></label>
                        <input id={`${id}-rp`} className={fld} value={retPickup} onChange={e => setRetPickup(e.target.value)} placeholder="e.g. the same car park you were dropped at" />
                    </div>
                </div>
            )}

            <details className="rounded-lg border border-[#DDE3E0] bg-white" open>
                <summary className="cursor-pointer select-none px-4 min-h-[44px] flex items-center justify-between text-sm font-semibold text-[#1E2B26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-lg">
                    Passengers, luggage &amp; vehicle <span className="text-gray-500 font-normal">{total} pax · {bags} bags</span>
                </summary>
                <div className="px-4 pb-4 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label htmlFor={`${id}-ad`} className={lbl}>Adults</label>
                            <select id={`${id}-ad`} className={fld} value={adults} onChange={e => setAdults(e.target.value)}>{range(1, 17).map(v => <option key={v}>{v}</option>)}</select>
                        </div>
                        <div>
                            <label htmlFor={`${id}-ch`} className={lbl}>Children</label>
                            <select id={`${id}-ch`} className={fld} value={children} onChange={e => setChildren(e.target.value)}>{range(0, 10).map(v => <option key={v}>{v}</option>)}</select>
                        </div>
                    </div>
                    {kids > 0 && (
                        <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[36px]">
                            <input type="checkbox" checked={childSeat} onChange={e => setChildSeat(e.target.checked)} className="w-4 h-4 accent-[#2E4A3F]" />
                            Child seat needed (subject to availability)
                        </label>
                    )}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label htmlFor={`${id}-bg`} className={lbl}>Bags</label>
                            <select id={`${id}-bg`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>{range(0, 20).map(v => <option key={v}>{v}</option>)}</select>
                        </div>
                        <div>
                            <label htmlFor={`${id}-bs`} className={lbl}>Bag size</label>
                            <select id={`${id}-bs`} className={fld} value={bagSize} onChange={e => setBagSize(e.target.value)}>
                                {['Cabin bags only', 'Mixed sizes', 'Mostly large suitcases', 'Bulky items'].map(v => <option key={v}>{v}</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label htmlFor={`${id}-vh`} className={lbl}>Vehicle preference</label>
                        <select id={`${id}-vh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                            {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                        </select>
                    </div>
                    {seats > 0 && total > seats && (
                        <p role="note" className="rounded-lg bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">
                            {total} passengers is more than the usual {seats} seats in a {vehicle}. We’ll suggest a larger vehicle or a second car.
                        </p>
                    )}
                </div>
            </details>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-nm`} className={lbl}>Name</label>
                    <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                </div>
                <div>
                    <label htmlFor={`${id}-ph`} className={lbl}>Contact number</label>
                    <input id={`${id}-ph`} type="tel" inputMode="tel" className={fld} value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" placeholder="+966…" />
                </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <button type="submit"
                    className="min-h-[52px] rounded-lg bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get a WhatsApp Quote
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[52px] rounded-lg border border-[#2E4A3F] text-[#2E4A3F] font-semibold inline-flex items-center justify-center hover:bg-[#2E4A3F] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">This is a quote request, not an instant booking. We confirm availability first.</p>
        </form>
    );
}
