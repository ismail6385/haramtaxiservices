'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

const DAMMAM_PICKUPS = ['Dammam city', 'King Fahd International Airport (DMM)', 'Dammam railway station', 'Al Khobar', 'Dhahran', 'Qatif'];
const STOPS = ['No stops needed', 'Prayer stops', 'One rest / meal stop', 'Prayer and meal stops'];

type Props = {
    /** Saudi end of the trip, e.g. "Dammam" or "Riyadh" */
    origin?: string;
    defaultPickup?: string;
    places?: string[];
    /** Long-distance routes: ask about rest and prayer stops */
    askStops?: boolean;
};
const DOCS = [
    'GCC citizen (national ID)',
    'Saudi resident — exit/re-entry visa ready',
    'Visitor — Bahrain visa or eVisa ready',
    'Not sure yet',
];
// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: '', label: 'Suggest one for us', seats: 0 },
    { value: 'Toyota Camry', label: 'Sedan — Toyota Camry', seats: 4 },
    { value: 'Hyundai Staria', label: 'Family van — Hyundai Staria', seats: 7 },
    { value: 'GMC Yukon', label: 'SUV — GMC Yukon', seats: 7 },
    { value: 'Toyota Hiace', label: 'Group van — Toyota Hiace', seats: 11 },
];

const lbl = 'block text-[13px] font-semibold text-gray-800 mb-1.5';
const fld = 'w-full h-12 rounded-lg bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-[#0B4F5C] focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function CausewayBooking({ origin = 'Dammam', defaultPickup = 'Dammam city', places = DAMMAM_PICKUPS, askStops = false }: Props) {
    const id = useId();
    const [direction, setDirection] = useState<'to' | 'from'>('to');
    const [pickup, setPickup] = useState(defaultPickup);
    const [dropoff, setDropoff] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('2');
    const [bags, setBags] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [docs, setDocs] = useState('');
    const [ret, setRet] = useState(false);
    const [retDate, setRetDate] = useState('');
    const [retTime, setRetTime] = useState('');
    const [flight, setFlight] = useState('');
    const [stops, setStops] = useState('');
    const [name, setName] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const seats = VEHICLES.find(v => v.value === vehicle)?.seats ?? 0;
    const total = parseInt(pax) || 1;
    const airport = /airport|DMM|BAH|RUH/i.test(`${pickup} ${dropoff}`);

    const flip = (d: 'to' | 'from') => {
        if (d === direction) return;
        setDirection(d);
        setPickup(dropoff);
        setDropoff(pickup);
        setErrors({});
        setSent(false);
    };

    // Section links use #book-<direction>
    useEffect(() => {
        const apply = () => {
            const m = window.location.hash.match(/^#book-(to|from)$/);
            if (!m) return;
            const d = m[1] as 'to' | 'from';
            setDirection(d);
            if (d === 'from') { setPickup(''); setDropoff(defaultPickup); } else { setPickup(defaultPickup); setDropoff(''); }
            document.getElementById('book')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, [defaultPickup]);

    const message = [
        `Hello Haram Taxi Service, I would like a quote for ${direction === 'to' ? `${origin} to Bahrain` : `Bahrain to ${origin}`} via the King Fahd Causeway.`,
        `Pickup: ${pickup || '___'}`,
        `Drop-off: ${dropoff || '___'}`,
        date && `Date: ${date}${time ? ` at ${time}` : ''}`,
        airport && flight && `Flight: ${flight}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        docs && `Travel documents: ${docs}`,
        askStops && stops && `Stops: ${stops}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        ret ? `Return trip: yes${retDate ? ` — ${retDate}` : ''}${retTime ? ` at ${retTime}` : ''}` : 'Return trip: no',
        name && `Name: ${name}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    if (dropoff) qs.set('dropoff', dropoff);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', [
        `${direction === 'to' ? `${origin} to Bahrain` : `Bahrain to ${origin}`} via King Fahd Causeway`,
        time && `Pickup ${time}`,
        docs && `Documents: ${docs}`,
        askStops && stops && `Stops: ${stops}`,
        ret && `Return${retDate ? ` ${retDate}` : ''}${retTime ? ` ${retTime}` : ''}`,
        `Passengers ${pax}`,
        `Bags ${bags}`,
    ].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold text-gray-900">Your causeway trip is ready to send</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We check the crossing, the vehicle and availability, then reply with a price.
                    Nothing is booked until you accept it.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">
                        WhatsApp didn’t open? Try again
                    </a>
                    <button type="button" onClick={() => setSent(false)}
                        className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-gray-300 px-6 font-semibold hover:border-[#0B4F5C]">
                        Edit details
                    </button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label={`${origin} to Bahrain quote request`}
            noValidate
            className="space-y-4"
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup location.';
                if (!dropoff.trim()) next.dropoff = 'Add a drop-off location.';
                if (!date) next.date = 'Choose a travel date.';
                if (ret && retDate && date && retDate < date) next.retDate = 'Return date can’t be before the travel date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <div role="group" aria-label="Direction" className="grid grid-cols-2 rounded-lg bg-gray-100 p-1">
                {([['to', 'Saudi → Bahrain'], ['from', 'Bahrain → Saudi']] as const).map(([k, l]) => (
                    <button key={k} type="button" aria-pressed={direction === k} onClick={() => flip(k)}
                        className={cn('min-h-[42px] rounded-md text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                            direction === k ? 'bg-white text-[#0B4F5C] shadow-sm' : 'text-gray-600 hover:text-[#0B4F5C]')}>
                        {l}
                    </button>
                ))}
            </div>

            <datalist id={`${id}-places`}>
                {places.map(p => <option key={p} value={p} />)}
                <option value="Manama hotel" />
                <option value="Bahrain International Airport (BAH)" />
                <option value="Seef / Juffair, Manama" />
            </datalist>

            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup *</label>
                    <input id={`${id}-pickup`} list={`${id}-places`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)}
                        placeholder={direction === 'to' ? `Hotel, home or airport in ${origin}` : 'Hotel or address in Bahrain'} autoComplete="off" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-dropoff`} className={lbl}>Drop-off *</label>
                    <input id={`${id}-dropoff`} list={`${id}-places`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)}
                        placeholder={direction === 'to' ? 'Hotel or address in Bahrain' : `Hotel, home or airport in ${origin}`} autoComplete="off" {...errProps('dropoff')} />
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

            {airport && (
                <div>
                    <label htmlFor={`${id}-fl`} className={lbl}>Flight number <span className="font-normal text-gray-500">(optional)</span></label>
                    <input id={`${id}-fl`} className={fld} value={flight} onChange={e => setFlight(e.target.value)} placeholder="Helps us plan time for the border" />
                </div>
            )}

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-pax`} className={lbl}>Passengers</label>
                    <select id={`${id}-pax`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>{range(1, 11).map(v => <option key={v}>{v}</option>)}</select>
                </div>
                <div>
                    <label htmlFor={`${id}-bags`} className={lbl}>Bags</label>
                    <select id={`${id}-bags`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>{range(0, 15).map(v => <option key={v}>{v}</option>)}</select>
                </div>
            </div>

            <div>
                <label htmlFor={`${id}-veh`} className={lbl}>Vehicle</label>
                <select id={`${id}-veh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                    {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                </select>
                {seats > 0 && total > seats && (
                    <p role="note" className="mt-2 rounded-md bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">{pax} passengers is more than a {vehicle} usually seats ({seats}). We’ll suggest a larger vehicle.</p>
                )}
            </div>

            <div>
                <label htmlFor={`${id}-docs`} className={lbl}>Travel documents</label>
                <select id={`${id}-docs`} className={fld} value={docs} onChange={e => setDocs(e.target.value)}>
                    <option value="">Select (helps us plan the border)</option>
                    {DOCS.map(d => <option key={d}>{d}</option>)}
                </select>
            </div>

            {askStops && (
                <div>
                    <label htmlFor={`${id}-stops`} className={lbl}>Stops on the way</label>
                    <select id={`${id}-stops`} className={fld} value={stops} onChange={e => setStops(e.target.value)}>
                        <option value="">Decide later</option>
                        {STOPS.map(o => <option key={o}>{o}</option>)}
                    </select>
                </div>
            )}

            <label className="flex items-center gap-3 min-h-[40px] cursor-pointer text-sm font-semibold text-gray-800">
                <input type="checkbox" checked={ret} onChange={e => setRet(e.target.checked)} className="h-5 w-5 accent-[#0B4F5C]" />
                Book the return crossing too
            </label>
            {ret && (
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
            )}

            <div>
                <label htmlFor={`${id}-nm`} className={lbl}>Your name</label>
                <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
            </div>

            <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <button type="submit"
                    className="min-h-[52px] rounded-lg bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get a WhatsApp Quote
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[52px] rounded-lg border border-[#0B4F5C] text-[#0B4F5C] font-semibold inline-flex items-center justify-center hover:bg-[#0B4F5C] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">A quote request, not a booking. Cross-border trips depend on vehicle and driver eligibility, which we confirm with your quote.</p>
        </form>
    );
}
