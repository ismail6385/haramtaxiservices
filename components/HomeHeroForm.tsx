'use client';

import { useId, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

const TRIPS = [
    { key: 'airport', label: 'Airport transfer', pickup: 'Jeddah Airport (JED)', dropoff: 'Makkah hotel' },
    { key: 'city', label: 'City to city', pickup: 'Makkah', dropoff: 'Madinah' },
    { key: 'umrah', label: 'Umrah & Ziyarat', pickup: 'Makkah hotel', dropoff: 'Ziyarat sites' },
    { key: 'hourly', label: 'By the hour', pickup: '', dropoff: '' },
] as const;
type TripKey = (typeof TRIPS)[number]['key'];

const PLACES = [
    'Jeddah Airport (JED)', 'Madinah Airport (MED)', 'Riyadh Airport (RUH)', 'Dammam Airport (DMM)', 'Taif Airport (TIF)',
    'Makkah hotel', 'Madinah hotel', 'Jeddah', 'Makkah', 'Madinah', 'Riyadh', 'Taif', 'Dammam', 'Khobar', 'AlUla', 'Abha',
    'Haramain Train Station Makkah', 'Haramain Train Station Madinah', 'Bahrain', 'Dubai', 'Doha',
];

// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: '', label: 'Any — suggest for me' },
    { value: 'Toyota Camry', label: 'Sedan · Toyota Camry · up to 4' },
    { value: 'Hyundai Staria', label: 'Family van · Hyundai Staria · up to 7' },
    { value: 'GMC Yukon', label: 'SUV · GMC Yukon · up to 7' },
    { value: 'Toyota Hiace', label: 'Group van · Toyota Hiace · up to 11' },
    { value: 'Toyota Coaster', label: 'Minibus · Toyota Coaster · up to 17' },
];
const SEATS: Record<string, number> = { 'Toyota Camry': 4, 'Hyundai Staria': 7, 'GMC Yukon': 7, 'Toyota Hiace': 11, 'Toyota Coaster': 17 };

const lbl = 'block text-[12px] font-bold uppercase tracking-wider text-gray-600 mb-1.5';
const fld = 'w-full h-12 rounded-xl bg-gray-50 border border-gray-200 px-3.5 text-[15px] font-medium text-gray-900 placeholder:text-gray-400 placeholder:font-normal outline-none focus-visible:bg-white focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function HomeHeroForm() {
    const id = useId();
    const router = useRouter();
    const [trip, setTrip] = useState<TripKey>('airport');
    const [pickup, setPickup] = useState<string>(TRIPS[0].pickup);
    const [dropoff, setDropoff] = useState<string>(TRIPS[0].dropoff);
    const [hours, setHours] = useState('4');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const tripLabel = TRIPS.find(t => t.key === trip)!.label;
    const hourly = trip === 'hourly';
    const seats = vehicle ? SEATS[vehicle] : 0;
    const tooMany = seats > 0 && (parseInt(pax) || 0) > seats;

    const chooseTrip = (k: TripKey) => {
        const t = TRIPS.find(x => x.key === k)!;
        setTrip(k);
        setErrors({});
        setPickup(t.pickup);
        setDropoff(t.dropoff);
    };

    const details = [
        tripLabel,
        hourly && `${hours} hours`,
        time && `Pickup ${time}`,
        `Passengers ${pax}`,
    ].filter(Boolean).join(' · ');

    const waText = [
        'Hello Haram Taxi Service, I would like a quote.',
        `Trip: ${tripLabel}`,
        `Pickup: ${pickup || '___'}`,
        hourly ? `Duration: ${hours} hours` : `Drop-off: ${dropoff || '___'}`,
        date && `Date: ${date}`,
        time && `Time: ${time}`,
        `Passengers: ${pax}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(waText)}`;

    const validate = () => {
        const next: Record<string, string> = {};
        if (!pickup.trim()) next.pickup = 'Add a pickup location.';
        if (!hourly && !dropoff.trim()) next.dropoff = 'Add a drop-off location.';
        if (!date) next.date = 'Choose a date.';
        setErrors(next);
        const first = Object.keys(next)[0];
        if (first) document.getElementById(`${id}-${first}`)?.focus();
        return !first;
    };

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    return (
        <form
            aria-label="Request a taxi quote"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                if (!validate()) return;
                const qs = new URLSearchParams();
                qs.set('pickup', pickup);
                qs.set('dropoff', hourly ? `${pickup} (hourly, ${hours} hours)` : dropoff);
                qs.set('date', date);
                if (vehicle) qs.set('vehicle', vehicle);
                qs.set('service', details);
                router.push(`/booking?${qs.toString()}`);
            }}
        >
            <div role="group" aria-label="Trip type" className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-xl bg-gray-100">
                {TRIPS.map(t => (
                    <button key={t.key} type="button" aria-pressed={trip === t.key} onClick={() => chooseTrip(t.key)}
                        className={cn('min-h-[40px] px-2 rounded-lg text-[13px] font-bold leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                            trip === t.key ? 'bg-white text-brand-navy shadow-sm' : 'text-gray-600 hover:text-brand-navy')}>
                        {t.label}
                    </button>
                ))}
            </div>

            <datalist id={`${id}-places`}>
                {PLACES.map(p => <option key={p} value={p} />)}
            </datalist>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup</label>
                    <input id={`${id}-pickup`} list={`${id}-places`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)}
                        placeholder="Airport, hotel or city" autoComplete="off" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                {hourly ? (
                    <div>
                        <label htmlFor={`${id}-hours`} className={lbl}>Duration</label>
                        <select id={`${id}-hours`} className={fld} value={hours} onChange={e => setHours(e.target.value)}>
                            {['3', '4', '5', '6', '8', '10', '12'].map(h => <option key={h} value={h}>{h} hours</option>)}
                        </select>
                    </div>
                ) : (
                    <div>
                        <label htmlFor={`${id}-dropoff`} className={lbl}>Drop-off</label>
                        <input id={`${id}-dropoff`} list={`${id}-places`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)}
                            placeholder="Hotel, address or city" autoComplete="off" {...errProps('dropoff')} />
                        {errText('dropoff')}
                    </div>
                )}
            </div>

            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Date</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-time`} className={lbl}>Time</label>
                    <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
                <div>
                    <label htmlFor={`${id}-pax`} className={lbl}>Passengers</label>
                    <select id={`${id}-pax`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>
                        {Array.from({ length: 17 }, (_, i) => String(i + 1)).map(n => <option key={n}>{n}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-veh`} className={lbl}>Vehicle</label>
                    <select id={`${id}-veh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
            </div>
            {tooMany && (
                <p role="note" className="mt-2 rounded-lg bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">
                    {pax} passengers is more than a {vehicle} usually seats ({seats}). Pick a larger vehicle or leave it on “Any”.
                </p>
            )}

            <div className="mt-4 grid gap-2 sm:grid-cols-[1.4fr_1fr]">
                <button type="submit"
                    className="min-h-[54px] rounded-xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-black text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2">
                    Get a Quote →
                </button>
                <a href={waHref} target="_blank" rel="noopener noreferrer"
                    onClick={e => { if (!validate()) { e.preventDefault(); return; } reportLead(waText); }}
                    className="min-h-[54px] rounded-xl bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Quote on WhatsApp
                </a>
            </div>
            <p className="mt-3 text-xs text-gray-500">Private car, not shared. We confirm availability and the price before you travel.</p>
        </form>
    );
}
