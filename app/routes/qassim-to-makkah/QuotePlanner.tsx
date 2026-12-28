'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

const TOWNS = ['Buraidah', 'Unaizah', 'Ar Rass', 'Qassim Airport (ELQ)', 'Other'] as const;
// Vehicle values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: 'Toyota Camry', label: 'Toyota Camry · up to 4' },
    { value: 'GMC Yukon', label: 'GMC Yukon XL · up to 7' },
    { value: 'Hyundai Staria', label: 'Hyundai Staria · up to 7' },
    { value: 'Toyota Hiace', label: 'Toyota Hiace · up to 11' },
];
const PLANS = [
    { value: 'oneway', label: 'One way' },
    { value: 'return', label: 'Return to Qassim' },
    { value: 'madinah', label: 'Continue to Madinah' },
] as const;

const lbl = 'block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function QuotePlanner() {
    const id = useId();
    const [town, setTown] = useState<(typeof TOWNS)[number]>('Buraidah');
    const [otherTown, setOtherTown] = useState('');
    const [address, setAddress] = useState('');
    const [hotel, setHotel] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('');
    const [bags, setBags] = useState('');
    const [vehicle, setVehicle] = useState('');
    const [umrah, setUmrah] = useState(true);
    const [plan, setPlan] = useState<(typeof PLANS)[number]['value']>('oneway');
    const [name, setName] = useState('');
    const [notes, setNotes] = useState('');
    const [sent, setSent] = useState(false);

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const origin = town === 'Other' ? (otherTown || 'Al Qassim') : town === 'Qassim Airport (ELQ)' ? 'Prince Naif bin Abdulaziz International Airport (ELQ)' : town;

    const message = useMemo(() => {
        const v = VEHICLES.find(x => x.value === vehicle)?.label.split(' · ')[0];
        return [
            'Hello Haram Taxi Service, I would like a quote for a private taxi from Al Qassim to Makkah.',
            name && `Name: ${name}`,
            `Pickup: ${origin}${address ? ` — ${address}` : ''}`,
            `Drop-off: ${hotel || 'Makkah'}`,
            date && `Date: ${date}`,
            time && `Pickup time: ${time}`,
            pax && `Passengers: ${pax}`,
            bags && `Large bags: ${bags}`,
            v && `Vehicle preference: ${v}`,
            umrah ? 'Travelling for Umrah: yes — please plan a stop at the Miqat on our route' : 'Travelling for Umrah: no',
            plan === 'return' && 'Also need: return trip Makkah to Qassim',
            plan === 'madinah' && 'Also need: onward trip Makkah to Madinah',
            notes && `Notes: ${notes}`,
        ].filter(Boolean).join('\n');
    }, [name, origin, address, hotel, date, time, pax, bags, vehicle, umrah, plan, notes]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    const qs = new URLSearchParams({ pickup: address ? `${origin}, ${address}` : origin, dropoff: hotel || 'Makkah' });
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    const extras = [umrah && 'Umrah — Miqat stop', plan === 'return' && 'Return to Qassim', plan === 'madinah' && 'Onward to Madinah'].filter(Boolean).join(', ');
    if (extras) qs.set('service', extras);

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h2 className="mt-3 font-serif text-2xl font-bold">Your journey details are ready to send</h2>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp to deliver the message. We will reply with availability, the vehicle and a quote for the whole
                    car. This is a request, not a confirmed booking — the trip is booked once you accept our quote.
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
            onSubmit={e => {
                e.preventDefault();
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <h2 id={`${id}-h`} className="font-serif text-2xl sm:text-[1.7rem] font-bold leading-tight">Where in Qassim should we collect you?</h2>

            <fieldset className="mt-5">
                <legend className="sr-only">Pickup town</legend>
                <div className="flex flex-wrap gap-2">
                    {TOWNS.map(t => (
                        <label key={t}
                            className={cn(
                                'cursor-pointer select-none px-4 min-h-[44px] inline-flex items-center rounded-full border text-sm font-semibold transition-colors',
                                'focus-within:ring-2 focus-within:ring-brand-gold',
                                town === t ? 'bg-brand-navy border-brand-navy text-white' : 'bg-white border-gray-300 text-gray-700 hover:border-brand-navy',
                            )}>
                            <input type="radio" name={`${id}-town`} value={t} checked={town === t} onChange={() => setTown(t)} className="sr-only" />
                            {t}
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                {town === 'Other' && (
                    <div>
                        <label htmlFor={`${id}-ot`} className={lbl}>Town</label>
                        <input id={`${id}-ot`} className={fld} value={otherTown} onChange={e => setOtherTown(e.target.value)} placeholder="e.g. Al Bukayriyah, Al Mithnab" />
                    </div>
                )}
                <div className={town === 'Other' ? '' : 'md:col-span-1'}>
                    <label htmlFor={`${id}-ad`} className={lbl}>{town === 'Qassim Airport (ELQ)' ? 'Flight number (optional)' : 'Pickup address (optional)'}</label>
                    <input id={`${id}-ad`} className={fld} value={address} onChange={e => setAddress(e.target.value)}
                        placeholder={town === 'Qassim Airport (ELQ)' ? 'e.g. SV 1234' : 'District, street or location pin'} />
                </div>
                <div>
                    <label htmlFor={`${id}-ht`} className={lbl}>Makkah drop-off</label>
                    <input id={`${id}-ht`} className={fld} value={hotel} onChange={e => setHotel(e.target.value)} placeholder="Hotel name or address in Makkah" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`${id}-dt`} className={lbl}>Date</label>
                        <input id={`${id}-dt`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor={`${id}-tm`} className={lbl}>Pickup time</label>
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
                        <label htmlFor={`${id}-bg`} className={lbl}>Large bags</label>
                        <select id={`${id}-bg`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>
                            <option value="">Select</option>
                            {['None', '1–2', '3–4', '5–6', '7–10', 'More than 10'].map(v => <option key={v} value={v}>{v}</option>)}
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
                    <label htmlFor={`${id}-nm`} className={lbl}>Your name <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                    <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                </div>
            </div>

            {/* Umrah + plan */}
            <div className="mt-5 grid md:grid-cols-2 gap-4">
                <label htmlFor={`${id}-um`}
                    className={cn('flex items-start gap-3 p-4 border rounded-md cursor-pointer transition-colors', umrah ? 'border-brand-gold bg-brand-gold-pale/60' : 'border-gray-300 bg-white')}>
                    <input id={`${id}-um`} type="checkbox" checked={umrah} onChange={e => setUmrah(e.target.checked)} className="mt-0.5 w-5 h-5 accent-brand-navy shrink-0" />
                    <span>
                        <span className="block font-semibold">Travelling for Umrah</span>
                        <span className="block text-sm text-gray-600">We plan a stop at the Miqat on your route for Ihram.</span>
                    </span>
                </label>
                <fieldset className="p-4 border border-gray-300 rounded-md bg-white">
                    <legend className="px-1 text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">After Makkah</legend>
                    <div className="flex flex-wrap gap-x-5 gap-y-2">
                        {PLANS.map(p => (
                            <label key={p.value} className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[32px]">
                                <input type="radio" name={`${id}-plan`} value={p.value} checked={plan === p.value} onChange={() => setPlan(p.value)} className="w-4 h-4 accent-brand-navy" />
                                {p.label}
                            </label>
                        ))}
                    </div>
                </fieldset>
            </div>

            <div className="mt-4">
                <label htmlFor={`${id}-nt`} className={lbl}>Anything else? <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                <textarea id={`${id}-nt`} rows={2} className={`${fld} h-auto py-3`} value={notes} onChange={e => setNotes(e.target.value)}
                    placeholder="Child seat request, wheelchair, preferred stops…" />
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button type="submit"
                    className="sm:flex-[2] min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Send my request on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="sm:flex-1 min-h-[52px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Prefer the booking form?
                </Link>
            </div>
            <p className="mt-3 text-xs text-gray-500">Only the pickup town is needed to start. We reply with a quote for the whole vehicle; nothing is booked until you accept it.</p>
            <details className="mt-2 text-sm text-gray-500">
                <summary className="cursor-pointer select-none">Preview the message</summary>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-xs bg-gray-50 rounded-md p-3">{message}</pre>
            </details>
        </form>
    );
}
