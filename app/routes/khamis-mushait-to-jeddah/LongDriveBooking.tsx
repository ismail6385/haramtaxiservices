'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

// Values match the main booking form (lib/supabase.ts)
export const VEHICLE_OPTIONS = [
    { value: 'Toyota Camry', label: 'Toyota Camry — sedan, up to 4' },
    { value: 'Hyundai Staria', label: 'Hyundai Staria — family van, up to 7' },
    { value: 'GMC Yukon', label: 'GMC Yukon — SUV, up to 7' },
    { value: 'Toyota Hiace', label: 'Toyota Hiace — group van, up to 11' },
];
const VEHICLE_SLUGS: Record<string, string> = { camry: 'Toyota Camry', staria: 'Hyundai Staria', yukon: 'GMC Yukon', hiace: 'Toyota Hiace' };
const MAX: Record<string, number> = { 'Toyota Camry': 4, 'Hyundai Staria': 7, 'GMC Yukon': 7, 'Toyota Hiace': 11 };

const CODES = ['+966', '+971', '+973', '+965', '+968', '+974', '+20', '+92', '+91', '+44', '+1', 'Other'];

const lbl = 'block text-[13px] font-semibold text-gray-800 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

function Sel({ id, label, value, set, opts }: { id: string; label: string; value: string; set: (v: string) => void; opts: string[] }) {
    return (
        <div>
            <label htmlFor={id} className={lbl}>{label}</label>
            <select id={id} className={fld} value={value} onChange={e => set(e.target.value)}>
                {opts.map(o => <option key={o}>{o}</option>)}
            </select>
        </div>
    );
}

export default function LongDriveBooking() {
    const id = useId();
    const [pickup, setPickup] = useState('Khamis Mushait');
    const [dest, setDest] = useState('Jeddah');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [ret, setRet] = useState(false);
    const [retDate, setRetDate] = useState('');
    const [adults, setAdults] = useState('2');
    const [children, setChildren] = useState('0');
    const [ages, setAges] = useState('');
    const [large, setLarge] = useState('2');
    const [medium, setMedium] = useState('0');
    const [cabin, setCabin] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [flight, setFlight] = useState('');
    const [extra, setExtra] = useState('');
    const [name, setName] = useState('');
    const [code, setCode] = useState('+966');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const kids = parseInt(children) || 0;
    const total = (parseInt(adults) || 0) + kids;
    const isAirport = /airport|\b(jed|ahb)\b/i.test(`${pickup} ${dest}`);

    // vehicle cards link to #quote-<slug> to preselect
    useEffect(() => {
        const apply = () => {
            const m = window.location.hash.match(/^#quote-([a-z]+)$/);
            if (m && VEHICLE_SLUGS[m[1]]) {
                setVehicle(VEHICLE_SLUGS[m[1]]);
                setSent(false);
                document.getElementById('quote')?.scrollIntoView({ block: 'start' });
            }
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const over = vehicle && total > MAX[vehicle];

    const message = useMemo(() =>
        `Hello, I would like a private taxi from ${pickup || 'Khamis Mushait'} to ${dest || 'Jeddah'}. Travel date: ${date || '___'}. Passengers: ${total}. Large bags: ${large}. Preferred vehicle: ${vehicle || 'please suggest'}. Please share the fare and availability.` + '\n\n' + [
            time && `Pickup time: ${time}`,
            ret ? `Return journey: yes${retDate ? ` — ${retDate}` : ''} (Jeddah to Khamis Mushait)` : 'Return journey: no',
            `Adults: ${adults}`,
            kids > 0 && `Children: ${children}${ages ? ` (ages: ${ages})` : ''}`,
            `Medium suitcases: ${medium}`,
            `Cabin bags: ${cabin}`,
            flight && `Flight number: ${flight}`,
            extra && `Stops / requirements: ${extra}`,
            name && `Name: ${name}`,
            phone && `WhatsApp: ${code === 'Other' ? '' : code} ${phone}`.trim(),
            email && `Email: ${email}`,
        ].filter(Boolean).join('\n'),
    [pickup, dest, date, total, large, vehicle, time, ret, retDate, adults, kids, children, ages, medium, cabin, flight, extra, name, code, phone, email]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams({ pickup, dropoff: dest });
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', [
        'Khamis Mushait to Jeddah transfer',
        time && `Pickup ${time}`,
        `Passengers ${total} (adults ${adults}${kids ? `, children ${children}${ages ? ` ages ${ages}` : ''}` : ''})`,
        `Bags L${large}/M${medium}/C${cabin}`,
        flight && `Flight ${flight}`,
        ret && `Return${retDate ? ` ${retDate}` : ''}`,
        extra,
    ].filter(Boolean).join(' · '));

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold">Your transfer request is ready</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We check the vehicle and date and reply with a quote for the whole vehicle
                    {ret ? ', with the return journey quoted as well' : ''}. This is an enquiry — nothing is booked until you accept.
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
            aria-label="Khamis Mushait to Jeddah transfer enquiry"
            noValidate
            className="space-y-5"
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add your pickup address in Khamis Mushait.';
                if (!dest.trim()) next.dest = 'Add your drop-off in Jeddah.';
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup in Khamis Mushait *</label>
                    <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Home, hotel or address" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-dest`} className={lbl}>Drop-off in Jeddah *</label>
                    <input id={`${id}-dest`} className={fld} value={dest} onChange={e => setDest(e.target.value)} placeholder="Hotel, home or airport" {...errProps('dest')} />
                    {errText('dest')}
                </div>
            </div>
            <div className="-mt-2 flex flex-wrap gap-2">
                {['King Abdulaziz Airport, Jeddah (JED)', 'Jeddah hotel'].map(p => (
                    <button key={p} type="button" onClick={() => setDest(p)}
                        className={cn('px-3 min-h-[34px] rounded-full border text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                            dest === p ? 'bg-brand-navy text-white border-brand-navy' : 'border-gray-300 hover:border-brand-navy')}>
                        Drop-off: {p}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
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
                <div>
                    <label htmlFor={`${id}-retDate`} className={lbl}>Return date (Jeddah → Khamis Mushait)</label>
                    <input id={`${id}-retDate`} type="date" min={date || today} className={fld} value={retDate} onChange={e => setRetDate(e.target.value)} {...errProps('retDate')} />
                    {errText('retDate')}
                </div>
            )}

            <div className="rounded-lg bg-gray-50 p-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <Sel id={`${id}-ad`} label="Adults" value={adults} set={setAdults} opts={range(1, 15)} />
                    <Sel id={`${id}-ch`} label="Children" value={children} set={setChildren} opts={range(0, 8)} />
                </div>
                {kids > 0 && (
                    <div>
                        <label htmlFor={`${id}-ages`} className={lbl}>Children’s ages</label>
                        <input id={`${id}-ages`} className={fld} value={ages} onChange={e => setAges(e.target.value)} placeholder="e.g. 3 and 7" />
                    </div>
                )}
                <div className="grid grid-cols-3 gap-3">
                    <Sel id={`${id}-lg`} label="Large bags" value={large} set={setLarge} opts={range(0, 15)} />
                    <Sel id={`${id}-md`} label="Medium" value={medium} set={setMedium} opts={range(0, 15)} />
                    <Sel id={`${id}-cb`} label="Cabin" value={cabin} set={setCabin} opts={range(0, 15)} />
                </div>
                <div>
                    <label htmlFor={`${id}-vh`} className={lbl}>Preferred vehicle</label>
                    <select id={`${id}-vh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        <option value="">Suggest one for my group</option>
                        {VEHICLE_OPTIONS.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
                {over && (
                    <p role="note" className="rounded-md bg-brand-gold-pale px-3 py-2 text-sm text-gray-800">
                        {total} passengers is more than the {vehicle} seats ({MAX[vehicle]}). Pick a larger vehicle or let us suggest one.
                    </p>
                )}
            </div>

            {isAirport && (
                <div>
                    <label htmlFor={`${id}-fl`} className={lbl}>Flight number (optional)</label>
                    <input id={`${id}-fl`} className={fld} value={flight} onChange={e => setFlight(e.target.value)} placeholder="Departure flight from Jeddah, e.g. SV 1234" />
                </div>
            )}
            <div>
                <label htmlFor={`${id}-ex`} className={lbl}>Stops or special requirements (optional)</label>
                <textarea id={`${id}-ex`} rows={2} className={cn(fld, 'h-auto py-3')} value={extra} onChange={e => setExtra(e.target.value)}
                    placeholder="Meal or prayer stops, child seat, overnight stop request…" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-gray-200 pt-5">
                <div className="sm:col-span-2">
                    <label htmlFor={`${id}-nm`} className={lbl}>Full name</label>
                    <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                </div>
                <div>
                    <label htmlFor={`${id}-ph`} className={lbl}>WhatsApp number</label>
                    <div className="flex gap-2">
                        <label htmlFor={`${id}-cc`} className="sr-only">Country code</label>
                        <select id={`${id}-cc`} className={cn(fld, 'w-[6.5rem] px-2')} value={code} onChange={e => setCode(e.target.value)}>
                            {CODES.map(c => <option key={c}>{c}</option>)}
                        </select>
                        <input id={`${id}-ph`} type="tel" inputMode="tel" className={fld} value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel-national" placeholder="5X XXX XXXX" />
                    </div>
                </div>
                <div>
                    <label htmlFor={`${id}-email`} className={lbl}>Email (optional)</label>
                    <input id={`${id}-email`} type="email" className={fld} value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" {...errProps('email')} />
                    {errText('email')}
                </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <button type="submit"
                    className="min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get quote on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[52px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">Only pickup, drop-off and date are required. This is an enquiry for review — not a confirmed booking.</p>
        </form>
    );
}
