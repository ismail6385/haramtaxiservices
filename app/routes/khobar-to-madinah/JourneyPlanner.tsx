'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

const PICKUPS = ['Al Khobar (home or hotel)', 'Dhahran', 'Dammam', 'King Fahd International Airport (DMM)'];
const DROPOFFS = ['Madinah hotel near Masjid an-Nabawi', 'Madinah residential address', 'Prince Mohammad bin Abdulaziz Airport (MED)'];
// Must match vehicle names used by the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: 'Toyota Camry', label: 'Toyota Camry — up to 4 passengers' },
    { value: 'Hyundai Staria', label: 'Hyundai Staria — up to 7 passengers' },
    { value: 'GMC Yukon', label: 'GMC Yukon XL — up to 7 passengers' },
];

const label = 'block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5';
const field =
    'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none transition-colors focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function JourneyPlanner() {
    const id = useId();
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [passengers, setPassengers] = useState('');
    const [bags, setBags] = useState('');
    const [vehicle, setVehicle] = useState('');
    const [name, setName] = useState('');
    const [returnTrip, setReturnTrip] = useState(false);
    const [returnDate, setReturnDate] = useState('');

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);

    const message = useMemo(() => {
        const vehicleLabel = VEHICLES.find(v => v.value === vehicle)?.label.split(' — ')[0];
        return [
            'Hello Haram Taxi Service, I would like a quote for a private taxi from Khobar to Madinah.',
            name && `Name: ${name}`,
            `Pickup: ${pickup || 'Al Khobar'}`,
            `Drop-off: ${dropoff || 'Madinah'}`,
            date && `Date: ${date}`,
            time && `Pickup time: ${time}`,
            passengers && `Passengers: ${passengers}`,
            bags && `Large bags: ${bags}`,
            vehicleLabel && `Vehicle preference: ${vehicleLabel}`,
            returnTrip && `Return trip Madinah to Khobar: yes${returnDate ? `, on ${returnDate}` : ''}`,
        ].filter(Boolean).join('\n');
    }, [name, pickup, dropoff, date, time, passengers, bags, vehicle, returnTrip, returnDate]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    const qs = new URLSearchParams({ pickup: pickup || 'Al Khobar', dropoff: dropoff || 'Madinah' });
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    if (returnTrip) qs.set('service', `Return trip Madinah to Khobar${returnDate ? ` on ${returnDate}` : ''}`);

    return (
        <form
            aria-labelledby={`${id}-h`}
            onSubmit={e => {
                e.preventDefault();
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
            }}
        >
            <h2 id={`${id}-h`} className="font-serif text-2xl font-bold">Request your Khobar to Madinah quote</h2>
            <p className="mt-1 text-sm text-gray-500">Nothing is required — send what you know and we fill in the rest with you.</p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-4">
                <div>
                    <label htmlFor={`${id}-p`} className={label}>Pickup in the Eastern Province</label>
                    <input id={`${id}-p`} className={field} list={`${id}-pl`} value={pickup} onChange={e => setPickup(e.target.value)}
                        placeholder="Address, hotel or compound in Al Khobar" autoComplete="off" />
                    <datalist id={`${id}-pl`}>{PICKUPS.map(p => <option key={p} value={p} />)}</datalist>
                </div>
                <div>
                    <label htmlFor={`${id}-d`} className={label}>Drop-off in Madinah</label>
                    <input id={`${id}-d`} className={field} list={`${id}-dl`} value={dropoff} onChange={e => setDropoff(e.target.value)}
                        placeholder="Hotel name or address" autoComplete="off" />
                    <datalist id={`${id}-dl`}>{DROPOFFS.map(p => <option key={p} value={p} />)}</datalist>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`${id}-dt`} className={label}>Travel date</label>
                        <input id={`${id}-dt`} type="date" min={today} className={field} value={date} onChange={e => setDate(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor={`${id}-t`} className={label}>Pickup time</label>
                        <input id={`${id}-t`} type="time" className={field} value={time} onChange={e => setTime(e.target.value)} />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`${id}-px`} className={label}>Passengers</label>
                        <select id={`${id}-px`} className={field} value={passengers} onChange={e => setPassengers(e.target.value)}>
                            <option value="">Select</option>
                            {['1', '2', '3', '4', '5', '6', '7', 'More than 7'].map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor={`${id}-b`} className={label}>Large bags</label>
                        <select id={`${id}-b`} className={field} value={bags} onChange={e => setBags(e.target.value)}>
                            <option value="">Select</option>
                            {['None', '1–2', '3–4', '5–6', '7 or more'].map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                    </div>
                </div>

                <div>
                    <label htmlFor={`${id}-v`} className={label}>Vehicle</label>
                    <select id={`${id}-v`} className={field} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        <option value="">Not sure — suggest one</option>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-n`} className={label}>Your name <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                    <input id={`${id}-n`} className={field} value={name} onChange={e => setName(e.target.value)} autoComplete="name" placeholder="So we know who we are speaking to" />
                </div>

                <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pt-1">
                    <label htmlFor={`${id}-r`} className="inline-flex items-center gap-3 text-[15px] font-medium cursor-pointer">
                        <input id={`${id}-r`} type="checkbox" checked={returnTrip} onChange={e => setReturnTrip(e.target.checked)}
                            className="w-5 h-5 accent-brand-navy" />
                        I also need a return trip, Madinah to Khobar
                    </label>
                    {returnTrip && (
                        <div className="flex items-center gap-3">
                            <label htmlFor={`${id}-rd`} className="text-sm text-gray-500">Return date</label>
                            <input id={`${id}-rd`} type="date" min={date || today} className={`${field} h-10 w-auto`} value={returnDate} onChange={e => setReturnDate(e.target.value)} />
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button type="submit"
                    className="sm:flex-[2] min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Send my journey on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="sm:flex-1 min-h-[52px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="mt-3 text-xs text-gray-500">
                Sending a request does not confirm a booking. We reply with availability and a quote; the trip is booked only when you accept it.
            </p>

            <details className="mt-3 text-sm text-gray-500">
                <summary className="cursor-pointer select-none">Preview the message</summary>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-xs bg-gray-50 rounded-md p-3">{message}</pre>
            </details>
        </form>
    );
}
