'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

const PLACES = [
    'Riyadh city',
    'King Khalid International Airport (RUH)',
    'KAFD, Riyadh',
    'Doha hotel',
    'Hamad International Airport (DOH)',
    'West Bay, Doha',
    'The Pearl, Doha',
    'Lusail',
];
const DOCS = [
    'GCC citizen (national ID)',
    'Qatar resident (QID)',
    'Visitor — Hayya / Qatar entry approved',
    'Visitor — not arranged yet',
    'Not sure',
];
const STOPS = ['No stops needed', 'Prayer stops', 'One meal stop in Al Ahsa', 'Prayer and meal stops'];
// `booking` is passed to /booking only when it matches a vehicle in lib/supabase.ts
const VEHICLES = [
    { value: '', label: 'Suggest one for us', seats: 0, booking: '' },
    { value: 'Mid-size SUV', label: 'Mid-size SUV — up to 4', seats: 4, booking: '' },
    { value: 'GMC Yukon / Chevrolet Tahoe', label: 'Large SUV — GMC Yukon / Tahoe, up to 7', seats: 7, booking: 'GMC Yukon' },
    { value: 'Larger group vehicle', label: 'Larger group — ask us', seats: 0, booking: '' },
];

const lbl = 'block text-[13px] font-semibold text-gray-800 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-[#7A1530] focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function SalwaQuote() {
    const id = useId();
    const [dir, setDir] = useState<'to' | 'from'>('to');
    const [pickup, setPickup] = useState('Riyadh city');
    const [dropoff, setDropoff] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('2');
    const [bags, setBags] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [docs, setDocs] = useState('');
    const [stops, setStops] = useState('');
    const [name, setName] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const v = VEHICLES.find(x => x.value === vehicle);
    const seats = v?.seats ?? 0;
    const label = dir === 'to' ? 'Riyadh to Doha' : 'Doha to Riyadh';

    const flip = (d: 'to' | 'from') => {
        if (d === dir) return;
        setDir(d);
        setPickup(dropoff);
        setDropoff(pickup);
        setErrors({});
    };

    // Page links use #quote-<vehicle index> to preselect a vehicle
    useEffect(() => {
        const apply = () => {
            const m = window.location.hash.match(/^#quote-(\d)$/);
            if (!m || !VEHICLES[+m[1]]) return;
            setVehicle(VEHICLES[+m[1]].value);
            document.getElementById('book')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const message = [
        `Hello Haram Taxi Service, I would like a quote for a private taxi ${label} via the Salwa / Abu Samra border.`,
        `Pickup: ${pickup || '___'}`,
        `Drop-off: ${dropoff || '___'}`,
        `Date: ${date || '___'}${time ? ` at ${time}` : ''}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        docs && `Travel documents: ${docs}`,
        stops && `Stops: ${stops}`,
        name && `Name: ${name}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    if (dropoff) qs.set('dropoff', dropoff);
    if (date) qs.set('date', date);
    if (v?.booking) qs.set('vehicle', v.booking);
    qs.set('service', [`${label} via Salwa border`, time && `Pickup ${time}`, vehicle && `Vehicle ${vehicle}`, docs && `Documents: ${docs}`, stops && `Stops: ${stops}`, `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold text-gray-900">Your Qatar trip is ready to send</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We check the crossing, vehicle and availability, then reply with a price.
                    Nothing is booked until you accept it.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">
                        WhatsApp didn’t open? Try again
                    </a>
                    <button type="button" onClick={() => setSent(false)}
                        className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-gray-300 px-6 font-semibold hover:border-[#7A1530]">
                        Edit details
                    </button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Riyadh to Doha quote request"
            noValidate
            className="space-y-4"
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup location.';
                if (!dropoff.trim()) next.dropoff = 'Add a drop-off location.';
                if (!date) next.date = 'Choose a travel date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <div role="group" aria-label="Direction" className="grid grid-cols-2 rounded-md bg-gray-100 p-1">
                {([['to', 'Riyadh → Doha'], ['from', 'Doha → Riyadh']] as const).map(([k, l]) => (
                    <button key={k} type="button" aria-pressed={dir === k} onClick={() => flip(k)}
                        className={cn('min-h-[42px] rounded text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                            dir === k ? 'bg-white text-[#7A1530] shadow-sm' : 'text-gray-600 hover:text-[#7A1530]')}>
                        {l}
                    </button>
                ))}
            </div>

            <datalist id={`${id}-places`}>{PLACES.map(p => <option key={p} value={p} />)}</datalist>

            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup *</label>
                    <input id={`${id}-pickup`} list={`${id}-places`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)}
                        placeholder={dir === 'to' ? 'Home, hotel or RUH Airport' : 'Hotel or address in Doha'} autoComplete="off" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-dropoff`} className={lbl}>Drop-off *</label>
                    <input id={`${id}-dropoff`} list={`${id}-places`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)}
                        placeholder={dir === 'to' ? 'Hotel or address in Doha' : 'Home, hotel or RUH Airport'} autoComplete="off" {...errProps('dropoff')} />
                    {errText('dropoff')}
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Date *</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-time`} className={lbl}>Pickup time</label>
                    <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-pax`} className={lbl}>Passengers</label>
                    <select id={`${id}-pax`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>{range(1, 15).map(x => <option key={x}>{x}</option>)}</select>
                </div>
                <div>
                    <label htmlFor={`${id}-bags`} className={lbl}>Bags</label>
                    <select id={`${id}-bags`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>{range(0, 15).map(x => <option key={x}>{x}</option>)}</select>
                </div>
            </div>

            <div>
                <label htmlFor={`${id}-veh`} className={lbl}>Vehicle</label>
                <select id={`${id}-veh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                    {VEHICLES.map(x => <option key={x.value} value={x.value}>{x.label}</option>)}
                </select>
                {seats > 0 && (parseInt(pax) || 1) > seats && (
                    <p role="note" className="mt-2 rounded-md bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">{pax} passengers is more than this vehicle usually seats ({seats}). We’ll suggest a larger option.</p>
                )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-docs`} className={lbl}>Qatar entry documents</label>
                    <select id={`${id}-docs`} className={fld} value={docs} onChange={e => setDocs(e.target.value)}>
                        <option value="">Select</option>
                        {DOCS.map(d => <option key={d}>{d}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-stops`} className={lbl}>Stops on the way</label>
                    <select id={`${id}-stops`} className={fld} value={stops} onChange={e => setStops(e.target.value)}>
                        <option value="">Decide later</option>
                        {STOPS.map(s => <option key={s}>{s}</option>)}
                    </select>
                </div>
            </div>

            <div>
                <label htmlFor={`${id}-nm`} className={lbl}>Your name</label>
                <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <button type="submit"
                    className="min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get a WhatsApp Quote
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[52px] rounded-md border border-[#7A1530] text-[#7A1530] font-semibold inline-flex items-center justify-center hover:bg-[#7A1530] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">A quote request, not a booking. Cross-border trips depend on vehicle and driver eligibility, which we confirm with your quote.</p>
        </form>
    );
}
