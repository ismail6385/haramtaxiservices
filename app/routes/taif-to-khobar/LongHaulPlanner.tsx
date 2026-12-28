'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

const PICKUPS = ['Taif city', 'Taif hotel', 'Taif Airport (TIF)', 'Other'] as const;
const DROPS = ['Al Khobar', 'Dhahran', 'Dammam', 'Jubail', 'Other'] as const;

// Vehicle values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: 'Toyota Camry', label: 'Toyota Camry · 4 passengers · 3 bags' },
    { value: 'GMC Yukon', label: 'GMC Yukon XL · 7 passengers · 6 bags' },
    { value: 'Hyundai Staria', label: 'Hyundai Staria · 7 passengers · 7 bags' },
];

const lbl = 'block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';
const chip = (on: boolean) => cn(
    'cursor-pointer select-none px-3.5 min-h-[44px] inline-flex items-center rounded-full border text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-brand-gold',
    on ? 'bg-brand-navy border-brand-navy text-white' : 'bg-white border-gray-300 text-gray-700 hover:border-brand-navy',
);

export default function LongHaulPlanner() {
    const id = useId();
    const [pickupType, setPickupType] = useState<(typeof PICKUPS)[number]>('Taif city');
    const [pickupAddr, setPickupAddr] = useState('');
    const [dropType, setDropType] = useState<(typeof DROPS)[number]>('Al Khobar');
    const [dropAddr, setDropAddr] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('');
    const [bags, setBags] = useState('');
    const [vehicle, setVehicle] = useState('');
    const [breaks, setBreaks] = useState('');
    const [child, setChild] = useState(false);
    const [returnTrip, setReturnTrip] = useState(false);
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [sent, setSent] = useState(false);

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const pickup = [pickupType === 'Other' ? 'Taif area' : pickupType, pickupAddr].filter(Boolean).join(' — ');
    const dropoff = [dropType === 'Other' ? 'Eastern Province' : dropType, dropAddr].filter(Boolean).join(' — ');
    const vLabel = VEHICLES.find(v => v.value === vehicle)?.label.split(' · ')[0];

    const message = useMemo(() => [
        'Hello Haram Taxi Service, I would like a quote for a private taxi from Taif to the Eastern Province.',
        name && `Name: ${name}`,
        `Pickup: ${pickup}`,
        `Drop-off: ${dropoff}`,
        date && `Date: ${date}`,
        time && `Preferred departure: ${time}`,
        pax && `Passengers: ${pax}`,
        bags && `Large bags: ${bags}`,
        vLabel && `Vehicle preference: ${vLabel}`,
        breaks && `Stops: ${breaks}`,
        child && 'Child seat: requested — please confirm availability',
        returnTrip && 'Also interested in: return journey to Taif',
    ].filter(Boolean).join('\n'), [name, pickup, dropoff, date, time, pax, bags, vLabel, breaks, child, returnTrip]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    // Hand-off to the existing booking form (reads pickup, dropoff, date, vehicle, service)
    const qs = new URLSearchParams({ pickup: `Taif — ${pickup}`, dropoff });
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', [
        'Taif to Al Khobar long-distance transfer',
        time && `Departure ${time}`,
        bags && `Bags: ${bags}`,
        breaks && `Stops: ${breaks}`,
        child && 'Child seat requested',
        returnTrip && 'Return journey wanted',
    ].filter(Boolean).join(' · '));

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h2 className="mt-3 font-serif text-2xl font-bold">Your journey details are ready to send</h2>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We reply with availability, the suggested vehicle and a quote. This is a request, not a
                    confirmed booking — the trip is booked once you accept the quote and the pickup is arranged.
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
                    setError('Please choose a travel date so we can check availability.');
                    document.getElementById(`${id}-dt`)?.focus();
                    return;
                }
                setError('');
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <h2 id={`${id}-h`} className="font-serif text-2xl sm:text-[1.7rem] font-bold leading-tight">Request your Taif to Al Khobar quote</h2>

            <div className="mt-6 grid md:grid-cols-2 gap-6">
                <fieldset>
                    <legend className={lbl}>From Taif</legend>
                    <div className="flex flex-wrap gap-2">
                        {PICKUPS.map(p => (
                            <label key={p} className={chip(pickupType === p)}>
                                <input type="radio" name={`${id}-pu`} checked={pickupType === p} onChange={() => setPickupType(p)} className="sr-only" />
                                {p}
                            </label>
                        ))}
                    </div>
                    <label htmlFor={`${id}-pa`} className="sr-only">Pickup address in Taif</label>
                    <input id={`${id}-pa`} className={`${fld} mt-3`} value={pickupAddr} onChange={e => setPickupAddr(e.target.value)}
                        placeholder={pickupType === 'Taif Airport (TIF)' ? 'Flight number (optional)' : 'District, hotel or location pin'} />
                </fieldset>
                <fieldset>
                    <legend className={lbl}>To the Eastern Province</legend>
                    <div className="flex flex-wrap gap-2">
                        {DROPS.map(d => (
                            <label key={d} className={chip(dropType === d)}>
                                <input type="radio" name={`${id}-do`} checked={dropType === d} onChange={() => setDropType(d)} className="sr-only" />
                                {d}
                            </label>
                        ))}
                    </div>
                    <label htmlFor={`${id}-da`} className="sr-only">Drop-off address</label>
                    <input id={`${id}-da`} className={`${fld} mt-3`} value={dropAddr} onChange={e => setDropAddr(e.target.value)}
                        placeholder="Hotel, district or location pin" />
                </fieldset>
            </div>

            <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <label htmlFor={`${id}-dt`} className={lbl}>Travel date *</label>
                    <input id={`${id}-dt`} type="date" min={today} className={fld} value={date}
                        onChange={e => { setDate(e.target.value); setError(''); }}
                        aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} />
                </div>
                <div>
                    <label htmlFor={`${id}-tm`} className={lbl}>Departure time</label>
                    <input id={`${id}-tm`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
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
                        {['None', '1–2', '3', '4–6', '7', 'More than 7'].map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                </div>
            </div>

            <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor={`${id}-vh`} className={lbl}>Vehicle</label>
                    <select id={`${id}-vh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        <option value="">Suggest one for us</option>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-br`} className={lbl}>Stops on the way</label>
                    <select id={`${id}-br`} className={fld} value={breaks} onChange={e => setBreaks(e.target.value)}>
                        <option value="">Discuss when booking</option>
                        <option value="Prayer breaks only">Prayer breaks only</option>
                        <option value="Prayer breaks and one meal stop">Prayer breaks and one meal stop</option>
                        <option value="Prayer, meal and rest stops — relaxed pace">Relaxed pace — extra rest stops</option>
                        <option value="As few stops as possible">As few stops as possible</option>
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
                    Return journey to Taif later
                </label>
            </div>

            <div className="mt-4">
                <label htmlFor={`${id}-nm`} className={lbl}>Your name <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
            </div>

            {error && <p id={`${id}-err`} role="alert" className="mt-4 text-sm font-semibold text-red-700">{error}</p>}

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button type="submit"
                    className="sm:flex-[2] min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Request a Quote on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="sm:flex-1 min-h-[52px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="mt-3 text-xs text-gray-500">Nothing is booked until you accept the quote. The booking form also takes your email and phone number.</p>
        </form>
    );
}
