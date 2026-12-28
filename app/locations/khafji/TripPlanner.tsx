'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

const DESTINATIONS = [
    'Kuwait border (Saudi side, Al Khafji port)',
    'Al Khafji Joint Operations (KJO)',
    'King Fahd International Airport (DMM)',
    'Dammam',
    'Al Khobar',
    'Jubail',
    'Within Khafji',
];

// Values match the vehicle names used by the main booking form (lib/supabase.ts)
const VEHICLES = ['Toyota Camry', 'GMC Yukon', 'Hyundai Staria', 'Toyota Hiace'];

type Props = {
    variant?: 'light' | 'dark';
    className?: string;
    /** Shown above the form */
    heading?: string;
};

export default function TripPlanner({ variant = 'light', className, heading = 'Plan your Khafji journey' }: Props) {
    const id = useId();
    const [pickup, setPickup] = useState('Al Khafji');
    const [destination, setDestination] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [passengers, setPassengers] = useState('');
    const [luggage, setLuggage] = useState('');
    const [vehicle, setVehicle] = useState('');

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const dark = variant === 'dark';

    const message = useMemo(() => {
        const lines = [
            'Hello Haram Taxi Service, I would like a quote for a journey from Khafji.',
            pickup && `Pickup: ${pickup}`,
            destination && `Destination: ${destination}`,
            date && `Date: ${date}`,
            time && `Pickup time: ${time}`,
            passengers && `Passengers: ${passengers}`,
            luggage && `Luggage: ${luggage}`,
            vehicle && `Vehicle preference: ${vehicle}`,
        ].filter(Boolean);
        return lines.join('\n');
    }, [pickup, destination, date, time, passengers, luggage, vehicle]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    const bookingParams = new URLSearchParams();
    if (pickup) bookingParams.set('pickup', pickup);
    if (destination) bookingParams.set('dropoff', destination);
    if (date) bookingParams.set('date', date);
    if (vehicle) bookingParams.set('vehicle', vehicle);
    const bookingHref = `/booking${bookingParams.toString() ? `?${bookingParams}` : ''}`;

    const label = cn('block text-[11px] font-bold uppercase tracking-[0.14em] mb-1.5', dark ? 'text-white/60' : 'text-gray-500');
    const field = cn(
        'w-full h-12 rounded-lg px-3.5 text-[15px] font-medium outline-none transition-colors',
        'focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-0',
        dark
            ? 'bg-white/10 border border-white/15 text-white placeholder:text-white/40 [color-scheme:dark]'
            : 'bg-white border border-gray-300 text-gray-900 placeholder:text-gray-400',
    );
    const optionCls = 'text-gray-900';

    return (
        <form
            className={cn(dark ? 'text-white' : 'text-gray-900', className)}
            onSubmit={(e) => {
                e.preventDefault();
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
            }}
            aria-labelledby={`${id}-title`}
        >
            <h2 id={`${id}-title`} className="text-lg font-bold mb-1">{heading}</h2>
            <p className={cn('text-sm mb-5', dark ? 'text-white/60' : 'text-gray-500')}>
                Only pickup and destination are needed to start. Everything else helps us quote faster.
            </p>

            <fieldset className="mb-4">
                <legend className={label}>Popular destinations</legend>
                <div className="flex flex-wrap gap-2">
                    {DESTINATIONS.slice(0, 4).map(d => {
                        const active = destination === d;
                        return (
                            <button
                                key={d}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setDestination(active ? '' : d)}
                                className={cn(
                                    'text-xs font-semibold px-3 py-2 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                                    active
                                        ? 'bg-brand-gold border-brand-gold text-brand-navy'
                                        : dark ? 'border-white/25 text-white/85 hover:border-brand-gold' : 'border-gray-300 text-gray-700 hover:border-brand-navy',
                                )}
                            >
                                {d.replace(/ \(.*\)$/, '')}
                            </button>
                        );
                    })}
                </div>
            </fieldset>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-pickup`} className={label}>Pickup</label>
                    <input id={`${id}-pickup`} className={field} value={pickup} onChange={e => setPickup(e.target.value)}
                        placeholder="Hotel, home, camp or address" autoComplete="off" />
                </div>
                <div>
                    <label htmlFor={`${id}-dest`} className={label}>Destination</label>
                    <input id={`${id}-dest`} className={field} value={destination} onChange={e => setDestination(e.target.value)}
                        placeholder="Kuwait border, KJO, DMM…" list={`${id}-dest-list`} autoComplete="off" />
                    <datalist id={`${id}-dest-list`}>
                        {DESTINATIONS.map(d => <option key={d} value={d} />)}
                    </datalist>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label htmlFor={`${id}-date`} className={label}>Date</label>
                        <input id={`${id}-date`} type="date" min={today} className={field} value={date} onChange={e => setDate(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor={`${id}-time`} className={label}>Pickup time</label>
                        <input id={`${id}-time`} type="time" className={field} value={time} onChange={e => setTime(e.target.value)} />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label htmlFor={`${id}-pax`} className={label}>Passengers</label>
                        <select id={`${id}-pax`} className={field} value={passengers} onChange={e => setPassengers(e.target.value)}>
                            <option className={optionCls} value="">Select</option>
                            {['1', '2', '3', '4', '5', '6', '7', '8–11', '12+'].map(p => <option className={optionCls} key={p} value={p}>{p}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor={`${id}-bags`} className={label}>Large bags</label>
                        <select id={`${id}-bags`} className={field} value={luggage} onChange={e => setLuggage(e.target.value)}>
                            <option className={optionCls} value="">Select</option>
                            {['None', '1–2', '3–4', '5–6', '7 or more'].map(b => <option className={optionCls} key={b} value={b}>{b}</option>)}
                        </select>
                    </div>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor={`${id}-veh`} className={label}>Vehicle preference</label>
                    <select id={`${id}-veh`} className={field} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        <option className={optionCls} value="">No preference — suggest one</option>
                        {VEHICLES.map(v => <option className={optionCls} key={v} value={v}>{v}</option>)}
                    </select>
                </div>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <button
                    type="submit"
                    className="flex-1 h-12 rounded-lg bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold text-[15px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
                >
                    Send details on WhatsApp
                </button>
                <Link
                    href={bookingHref}
                    className={cn(
                        'flex-1 h-12 rounded-lg inline-flex items-center justify-center font-semibold text-[15px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                        dark ? 'border-white/30 text-white hover:bg-white/10' : 'border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white',
                    )}
                >
                    Book online instead
                </Link>
            </div>

            <details className={cn('mt-4 text-sm', dark ? 'text-white/60' : 'text-gray-500')}>
                <summary className="cursor-pointer select-none">Preview the WhatsApp message</summary>
                <pre className={cn('mt-2 whitespace-pre-wrap font-sans text-xs rounded-lg p-3', dark ? 'bg-white/5' : 'bg-gray-50')}>{message}</pre>
            </details>
        </form>
    );
}
