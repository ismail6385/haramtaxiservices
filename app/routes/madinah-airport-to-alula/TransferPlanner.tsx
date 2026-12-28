'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';
const PICKUP = 'Madinah Airport (MED) — Prince Mohammad bin Abdulaziz International Airport';

const DESTINATIONS = ['AlUla Old Town area', 'Hotel or resort', 'Elephant Rock area', 'Hegra visitor area', 'Other address'] as const;

// Vehicle values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: 'Toyota Camry', label: 'Toyota Camry · 4 passengers · 2 bags' },
    { value: 'GMC Yukon', label: 'GMC Yukon XL · 7 passengers · 6 bags' },
];

const lbl = 'block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function TransferPlanner() {
    const id = useId();
    const [dest, setDest] = useState<(typeof DESTINATIONS)[number]>('Hotel or resort');
    const [place, setPlace] = useState('');
    const [date, setDate] = useState('');
    const [flight, setFlight] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('');
    const [bags, setBags] = useState('');
    const [vehicle, setVehicle] = useState('');
    const [child, setChild] = useState(false);
    const [returnTrip, setReturnTrip] = useState(false);
    const [name, setName] = useState('');
    const [sent, setSent] = useState(false);
    const [error, setError] = useState('');

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const dropoff = `AlUla — ${place ? `${place} (${dest})` : dest}`;
    const vLabel = VEHICLES.find(v => v.value === vehicle)?.label.split(' · ')[0];

    const message = useMemo(() => [
        'Hello Haram Taxi Service, I would like a quote for a private transfer from Madinah Airport (MED) to AlUla.',
        name && `Name: ${name}`,
        `Drop-off: ${dropoff}`,
        date && `Arrival date: ${date}`,
        flight && `Flight number: ${flight}`,
        time && `Landing time: ${time}`,
        pax && `Passengers: ${pax}`,
        bags && `Large bags: ${bags}`,
        vLabel && `Vehicle preference: ${vLabel}`,
        child && 'Child seat: requested — please confirm availability',
        returnTrip && 'Also interested in: return transfer AlUla to Madinah',
    ].filter(Boolean).join('\n'), [name, dropoff, date, flight, time, pax, bags, vLabel, child, returnTrip]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    // Hand-off to the existing booking form (reads pickup, dropoff, date, vehicle, service)
    const qs = new URLSearchParams({ pickup: PICKUP, dropoff });
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', [
        'Madinah Airport to AlUla transfer',
        flight && `Flight ${flight}`,
        time && `Landing ${time}`,
        bags && `Bags: ${bags}`,
        child && 'Child seat requested',
        returnTrip && 'Return transfer wanted',
    ].filter(Boolean).join(' · '));

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h2 className="mt-3 font-serif text-2xl font-bold">Your transfer details are ready to send</h2>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We reply with availability and a quote for the vehicle. This is a request, not a
                    confirmed booking — the transfer is booked once you accept the quote and pickup arrangements are confirmed.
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

    return (
        <form
            aria-labelledby={`${id}-h`}
            noValidate
            onSubmit={e => {
                e.preventDefault();
                if (!date) {
                    setError('Please add your arrival date so we can check availability.');
                    document.getElementById(`${id}-dt`)?.focus();
                    return;
                }
                setError('');
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <div className="flex items-baseline justify-between gap-4">
                <h2 id={`${id}-h`} className="font-serif text-2xl font-bold leading-tight">Request your transfer quote</h2>
                <span className="hidden sm:inline text-xs font-bold uppercase tracking-[0.16em] text-gray-400">MED → AlUla</span>
            </div>

            <div className="mt-5 rounded-md bg-[#F5EEE4] px-4 py-3 text-sm">
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">Pickup</span>
                <span className="font-semibold text-brand-navy">Madinah Airport (MED)</span>
            </div>

            <fieldset className="mt-5">
                <legend className={lbl}>Where in AlUla?</legend>
                <div className="flex flex-wrap gap-2">
                    {DESTINATIONS.map(d => (
                        <label key={d}
                            className={cn(
                                'cursor-pointer select-none px-3.5 min-h-[44px] inline-flex items-center rounded-full border text-sm font-semibold transition-colors',
                                'focus-within:ring-2 focus-within:ring-brand-gold',
                                dest === d ? 'bg-brand-navy border-brand-navy text-white' : 'bg-white border-gray-300 text-gray-700 hover:border-brand-navy',
                            )}>
                            <input type="radio" name={`${id}-dest`} value={d} checked={dest === d} onChange={() => setDest(d)} className="sr-only" />
                            {d}
                        </label>
                    ))}
                </div>
                <label htmlFor={`${id}-pl`} className="sr-only">Hotel, resort or address in AlUla</label>
                <input id={`${id}-pl`} className={`${fld} mt-3`} value={place} onChange={e => setPlace(e.target.value)}
                    placeholder="Hotel, resort or address (recommended)" />
            </fieldset>

            <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                    <label htmlFor={`${id}-dt`} className={lbl}>Arrival date *</label>
                    <input id={`${id}-dt`} type="date" min={today} className={fld} value={date}
                        onChange={e => { setDate(e.target.value); setError(''); }}
                        aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} />
                </div>
                <div>
                    <label htmlFor={`${id}-tm`} className={lbl}>Landing time</label>
                    <input id={`${id}-tm`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
                <div className="col-span-2 sm:col-span-1">
                    <label htmlFor={`${id}-fl`} className={lbl}>Flight number</label>
                    <input id={`${id}-fl`} className={fld} value={flight} onChange={e => setFlight(e.target.value)} placeholder="e.g. SV 1234" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                    <label htmlFor={`${id}-vh`} className={lbl}>Vehicle</label>
                    <select id={`${id}-vh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        <option value="">Suggest one for us</option>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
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
                        {['None', '1', '2', '3–4', '5–6', 'More than 6'].map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                </div>
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2">
                <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[36px]">
                    <input type="checkbox" checked={child} onChange={e => setChild(e.target.checked)} className="w-4 h-4 accent-brand-navy" />
                    Child seat needed
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[36px]">
                    <input type="checkbox" checked={returnTrip} onChange={e => setReturnTrip(e.target.checked)} className="w-4 h-4 accent-brand-navy" />
                    Return to Madinah later
                </label>
            </div>

            <div className="mt-4">
                <label htmlFor={`${id}-nm`} className={lbl}>Your name <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
            </div>

            {error && <p id={`${id}-err`} role="alert" className="mt-4 text-sm font-semibold text-red-700">{error}</p>}

            <div className="mt-6 flex flex-col gap-3">
                <button type="submit"
                    className="min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Request a Quote on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[48px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Prefer email? Use the booking form
                </Link>
            </div>
            <p className="mt-3 text-xs text-gray-500">The quote is for the whole vehicle. Nothing is booked until you accept it.</p>
        </form>
    );
}
