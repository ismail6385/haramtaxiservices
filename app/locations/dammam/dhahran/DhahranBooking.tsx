'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

const PRESETS = [
    { key: 'airport', label: 'Airport', from: 'King Fahd International Airport (DMM)', to: 'Dhahran' },
    { key: 'aramco', label: 'Aramco area', from: '', to: 'Saudi Aramco area, Dhahran' },
    { key: 'ithra', label: 'ITHRA', from: '', to: 'ITHRA — King Abdulaziz Center for World Culture' },
    { key: 'kfupm', label: 'KFUPM', from: '', to: 'KFUPM, Dhahran' },
    { key: 'corporate', label: 'Corporate', from: '', to: '' },
] as const;
type Preset = (typeof PRESETS)[number]['key'];

const TRIP_TYPES = ['One-way', 'Return', 'Hourly / multiple stops'] as const;
const ACCESS = [
    { value: 'internal', label: 'Authorized internal pickup / drop-off' },
    { value: 'gate', label: 'Main gate or approved external meeting point' },
    { value: 'help', label: 'Need help confirming the meeting point' },
] as const;

// Vehicle values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: 'Toyota Camry', label: 'Toyota Camry · up to 4' },
    { value: 'GMC Yukon', label: 'GMC Yukon · up to 7' },
    { value: 'Hyundai Staria', label: 'Hyundai Staria · up to 7' },
    { value: 'Toyota Hiace', label: 'Toyota Hiace · up to 11' },
];

const lbl = 'block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function DhahranBooking() {
    const id = useId();
    const [preset, setPreset] = useState<Preset | ''>('');
    const [pickup, setPickup] = useState('');
    const [dest, setDest] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('');
    const [bags, setBags] = useState('');
    const [vehicle, setVehicle] = useState('');
    const [trip, setTrip] = useState<(typeof TRIP_TYPES)[number]>('One-way');
    const [flight, setFlight] = useState('');
    const [company, setCompany] = useState('');
    const [access, setAccess] = useState('');
    const [notes, setNotes] = useState('');
    const [name, setName] = useState('');
    const [errors, setErrors] = useState<{ pickup?: string; dest?: string; date?: string }>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const showAccess = preset === 'aramco' || preset === 'kfupm' || /aramco|camp|compound|kfupm/i.test(`${pickup} ${dest}`);

    function applyPreset(key: Preset) {
        const p = PRESETS.find(x => x.key === key)!;
        setPreset(key);
        if (p.from) setPickup(p.from);
        if (p.to) setDest(p.to);
        setErrors({});
    }

    // Section CTAs link to #booking-<preset>
    useEffect(() => {
        const apply = () => {
            const m = window.location.hash.match(/^#booking-([a-z]+)$/);
            if (m && PRESETS.some(p => p.key === m[1])) {
                applyPreset(m[1] as Preset);
                setSent(false);
                document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const accessLabel = ACCESS.find(a => a.value === access)?.label;
    const vLabel = VEHICLES.find(v => v.value === vehicle)?.label.split(' · ')[0];

    const message = useMemo(() => [
        'Hello Haram Taxi Service, I would like a quote for a private transfer in Dhahran.',
        name && `Name: ${name}`,
        company && `Company: ${company}`,
        `Pickup: ${pickup}`,
        `Destination: ${dest}`,
        date && `Date: ${date}`,
        time && `Pickup time: ${time}`,
        `Trip type: ${trip}`,
        pax && `Passengers: ${pax}`,
        bags && `Large bags: ${bags}`,
        vLabel && `Vehicle preference: ${vLabel}`,
        flight && `Flight number: ${flight}`,
        showAccess && accessLabel && `Access arrangement: ${accessLabel}`,
        notes && `Notes: ${notes}`,
    ].filter(Boolean).join('\n'), [name, company, pickup, dest, date, time, trip, pax, bags, vLabel, flight, showAccess, accessLabel, notes]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    if (dest) qs.set('dropoff', dest);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', [
        `Dhahran transfer — ${trip}`,
        company && `Company: ${company}`,
        flight && `Flight ${flight}`,
        time && `Pickup ${time}`,
        showAccess && accessLabel && `Access: ${accessLabel}`,
        notes,
    ].filter(Boolean).join(' · '));

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h2 className="mt-3 font-serif text-2xl font-bold">Your request is ready to send</h2>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We reply with availability and a quote. Nothing is booked until you accept it
                    {showAccess ? ', and any restricted-site meeting point is agreed with you in advance' : ''}.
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

    const err = (k: keyof typeof errors) => errors[k] && <p id={`${id}-${k}-e`} className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;

    return (
        <form
            aria-labelledby={`${id}-h`}
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: typeof errors = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup location.';
                if (!dest.trim()) next.dest = 'Add a destination.';
                if (!date) next.date = 'Choose a date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) {
                    document.getElementById(`${id}-${first}`)?.focus();
                    return;
                }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <h2 id={`${id}-h`} className="font-serif text-2xl font-bold leading-tight">Book a Dhahran transfer</h2>

            <fieldset className="mt-4">
                <legend className="sr-only">Journey shortcut</legend>
                <div className="flex flex-wrap gap-2">
                    {PRESETS.map(p => (
                        <label key={p.key}
                            className={cn('cursor-pointer select-none px-3.5 min-h-[40px] inline-flex items-center rounded-full border text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-brand-gold',
                                preset === p.key ? 'bg-brand-navy border-brand-navy text-white' : 'bg-white border-gray-300 text-gray-700 hover:border-brand-navy')}>
                            <input type="radio" name={`${id}-preset`} checked={preset === p.key} onChange={() => applyPreset(p.key)} className="sr-only" />
                            {p.label}
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className="mt-4 grid sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup *</label>
                    <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Hotel, office, airport or address"
                        aria-invalid={!!errors.pickup} aria-describedby={errors.pickup ? `${id}-pickup-e` : undefined} />
                    {err('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-dest`} className={lbl}>Destination *</label>
                    <input id={`${id}-dest`} className={fld} value={dest} onChange={e => setDest(e.target.value)} placeholder="Where are you going?"
                        aria-invalid={!!errors.dest} aria-describedby={errors.dest ? `${id}-dest-e` : undefined} />
                    {err('dest')}
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`${id}-date`} className={lbl}>Date *</label>
                        <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)}
                            aria-invalid={!!errors.date} aria-describedby={errors.date ? `${id}-date-e` : undefined} />
                        {err('date')}
                    </div>
                    <div>
                        <label htmlFor={`${id}-tm`} className={lbl}>Time</label>
                        <input id={`${id}-tm`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`${id}-px`} className={lbl}>Passengers</label>
                        <select id={`${id}-px`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>
                            <option value="">Select</option>
                            {['1', '2', '3', '4', '5', '6', '7', '8–11', '12+'].map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor={`${id}-bg`} className={lbl}>Bags</label>
                        <select id={`${id}-bg`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>
                            <option value="">Select</option>
                            {['None', '1–2', '3–4', '5–6', '7+'].map(v => <option key={v} value={v}>{v}</option>)}
                        </select>
                    </div>
                </div>
                <div>
                    <label htmlFor={`${id}-vh`} className={lbl}>Vehicle</label>
                    <select id={`${id}-vh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        <option value="">Suggest one for us</option>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-tt`} className={lbl}>Trip type</label>
                    <select id={`${id}-tt`} className={fld} value={trip} onChange={e => setTrip(e.target.value as typeof trip)}>
                        {TRIP_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                </div>
            </div>

            {showAccess && (
                <fieldset className="mt-5 rounded-md border border-brand-gold/60 bg-brand-gold-pale/50 p-4">
                    <legend className="px-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-navy">Restricted-site access</legend>
                    <div className="space-y-2">
                        {ACCESS.map(a => (
                            <label key={a.value} className="flex items-start gap-2.5 text-sm cursor-pointer">
                                <input type="radio" name={`${id}-access`} value={a.value} checked={access === a.value} onChange={() => setAccess(a.value)} className="mt-0.5 w-4 h-4 accent-brand-navy" />
                                {a.label}
                            </label>
                        ))}
                    </div>
                    <p className="mt-2 text-xs text-gray-600">Internal access needs authorization arranged by you or your host.</p>
                </fieldset>
            )}

            <details className="mt-4 group">
                <summary className="cursor-pointer select-none text-sm font-semibold text-brand-navy min-h-[36px] flex items-center gap-2 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    <span aria-hidden className="motion-safe:transition-transform group-open:rotate-90">›</span> Flight, company and other details
                </summary>
                <div className="mt-3 grid sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`${id}-fl`} className={lbl}>Flight number</label>
                        <input id={`${id}-fl`} className={fld} value={flight} onChange={e => setFlight(e.target.value)} placeholder="e.g. SV 1234" />
                    </div>
                    <div>
                        <label htmlFor={`${id}-co`} className={lbl}>Company</label>
                        <input id={`${id}-co`} className={fld} value={company} onChange={e => setCompany(e.target.value)} autoComplete="organization" />
                    </div>
                    <div>
                        <label htmlFor={`${id}-nm`} className={lbl}>Your name</label>
                        <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                    </div>
                    <div>
                        <label htmlFor={`${id}-nt`} className={lbl}>Other requirements</label>
                        <input id={`${id}-nt`} className={fld} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Waiting time, extra stops…" />
                    </div>
                </div>
            </details>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button type="submit"
                    className="sm:flex-[2] min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Send request on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="sm:flex-1 min-h-[52px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Booking form
                </Link>
            </div>
            <p className="mt-3 text-xs text-gray-500">The booking form also takes your email and phone number. Nothing is booked until you accept the quote.</p>
        </form>
    );
}
