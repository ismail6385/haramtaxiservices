'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

export const DESTINATIONS = ['Buraidah', 'Unaizah', 'Al Rass', 'Prince Naif bin Abdulaziz Airport (ELQ)', 'Other town in Qassim'];
const TERMINALS = ['Not sure yet', 'Terminal 1', 'Terminal 2', 'Terminal 3', 'Terminal 4', 'Terminal 5'];
// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: '', label: 'Suggest one for us', seats: 0 },
    { value: 'Toyota Camry', label: 'Sedan — Toyota Camry', seats: 4 },
    { value: 'Hyundai Staria', label: 'Family van — Hyundai Staria', seats: 7 },
    { value: 'GMC Yukon', label: 'SUV — GMC Yukon', seats: 7 },
    { value: 'Toyota Hiace', label: 'Group van — Toyota Hiace', seats: 11 },
];

const lbl = 'block text-[13px] font-semibold text-gray-800 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function ArrivalQuote() {
    const id = useId();
    const [flight, setFlight] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [terminal, setTerminal] = useState('');
    const [dest, setDest] = useState('Buraidah');
    const [address, setAddress] = useState('');
    const [pax, setPax] = useState('2');
    const [bags, setBags] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [child, setChild] = useState(false);
    const [name, setName] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const seats = VEHICLES.find(v => v.value === vehicle)?.seats ?? 0;

    // Destination links on the page use #to-<index>
    useEffect(() => {
        const apply = () => {
            const m = window.location.hash.match(/^#to-(\d)$/);
            if (!m || !DESTINATIONS[+m[1]]) return;
            setDest(DESTINATIONS[+m[1]]);
            document.getElementById('book')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const dropoff = `${address ? `${address}, ` : ''}${dest}`;
    const message = [
        'Hello Haram Taxi Service, I would like a quote for a transfer from Riyadh Airport (RUH) to Qassim.',
        flight && `Flight: ${flight}`,
        `Landing: ${date || '___'}${time ? ` at ${time}` : ''}`,
        terminal && terminal !== 'Not sure yet' && `Terminal: ${terminal}`,
        `Drop-off: ${dropoff}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        child && 'Child seat: requested (if available)',
        name && `Name: ${name}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    qs.set('pickup', 'King Khalid International Airport (RUH), Riyadh');
    qs.set('dropoff', dropoff);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', ['Riyadh Airport to Qassim', flight && `Flight ${flight}`, time && `Lands ${time}`, child && 'Child seat requested', `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold text-gray-900">Your arrival details are ready to send</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We check availability and reply with a price and the pickup arrangements.
                    Nothing is booked until you accept the quote.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center justify-center rounded-md bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">
                        WhatsApp didn’t open? Try again
                    </a>
                    <button type="button" onClick={() => setSent(false)}
                        className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-gray-300 px-6 font-semibold hover:border-brand-navy">
                        Edit details
                    </button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Riyadh Airport to Qassim quote request"
            noValidate
            className="space-y-4"
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!date) next.date = 'Choose your landing date.';
                setErrors(next);
                if (next.date) { document.getElementById(`${id}-date`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <fieldset className="space-y-3">
                <legend className="text-xs font-bold uppercase tracking-[0.18em] text-gray-500 mb-2">Your arrival at RUH</legend>
                <div>
                    <label htmlFor={`${id}-fl`} className={lbl}>Flight number</label>
                    <input id={`${id}-fl`} className={`${fld} uppercase placeholder:normal-case`} value={flight} onChange={e => setFlight(e.target.value)} placeholder="e.g. SV 1234" autoComplete="off" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label htmlFor={`${id}-date`} className={lbl}>Landing date *</label>
                        <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                        {errText('date')}
                    </div>
                    <div>
                        <label htmlFor={`${id}-time`} className={lbl}>Landing time</label>
                        <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                    </div>
                </div>
                <div>
                    <label htmlFor={`${id}-term`} className={lbl}>Terminal</label>
                    <select id={`${id}-term`} className={fld} value={terminal} onChange={e => setTerminal(e.target.value)}>
                        {TERMINALS.map(t => <option key={t} value={t === 'Not sure yet' ? '' : t}>{t}</option>)}
                    </select>
                </div>
            </fieldset>

            <fieldset className="space-y-3 border-t border-gray-200 pt-4">
                <legend className="sr-only">Destination in Qassim</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                        <label htmlFor={`${id}-dest`} className={lbl}>Going to</label>
                        <select id={`${id}-dest`} className={fld} value={dest} onChange={e => setDest(e.target.value)}>
                            {DESTINATIONS.map(d => <option key={d}>{d}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor={`${id}-addr`} className={lbl}>Hotel or area <span className="font-normal text-gray-500">(optional)</span></label>
                        <input id={`${id}-addr`} className={fld} value={address} onChange={e => setAddress(e.target.value)} placeholder="Hotel, district or address" autoComplete="off" />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label htmlFor={`${id}-pax`} className={lbl}>Passengers</label>
                        <select id={`${id}-pax`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>{range(1, 11).map(v => <option key={v}>{v}</option>)}</select>
                    </div>
                    <div>
                        <label htmlFor={`${id}-bags`} className={lbl}>Checked bags</label>
                        <select id={`${id}-bags`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>{range(0, 15).map(v => <option key={v}>{v}</option>)}</select>
                    </div>
                </div>
                <div>
                    <label htmlFor={`${id}-veh`} className={lbl}>Vehicle</label>
                    <select id={`${id}-veh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                    {seats > 0 && (parseInt(pax) || 1) > seats && (
                        <p role="note" className="mt-2 rounded-md bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">{pax} passengers is more than a {vehicle} usually seats ({seats}). We’ll suggest a larger vehicle.</p>
                    )}
                </div>
                <label className="flex items-center gap-3 min-h-[40px] cursor-pointer text-sm font-semibold text-gray-800">
                    <input type="checkbox" checked={child} onChange={e => setChild(e.target.checked)} className="h-5 w-5 accent-brand-navy" />
                    Child seat needed <span className="font-normal text-gray-500">(subject to availability)</span>
                </label>
                <div>
                    <label htmlFor={`${id}-nm`} className={lbl}>Your name</label>
                    <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                </div>
            </fieldset>

            <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <button type="submit"
                    className="min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get a WhatsApp Quote
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[52px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">A quote request, not a booking. We confirm the price and pickup details on WhatsApp.</p>
        </form>
    );
}
