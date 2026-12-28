'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

// Journey types and the default pickup / destination they suggest.
const JOURNEYS = [
    { value: 'airport', label: 'Airport transfer', from: 'Jeddah Airport (KAIA)', to: 'Makkah hotel' },
    { value: 'hotel', label: 'Hotel transfer', from: '', to: '' },
    { value: 'makkah-ziyarat', label: 'Makkah Ziyarat', from: 'Makkah hotel', to: 'Makkah Ziyarat sites' },
    { value: 'madinah-ziyarat', label: 'Madinah Ziyarat', from: 'Madinah hotel', to: 'Madinah Ziyarat sites' },
    { value: 'makkah-madinah', label: 'Makkah to Madinah', from: 'Makkah hotel', to: 'Madinah hotel' },
    { value: 'multi', label: 'Multi-city itinerary', from: '', to: '' },
    { value: 'group', label: 'Group transport', from: '', to: '' },
] as const;
type Journey = (typeof JOURNEYS)[number]['value'];

// Vehicle values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: 'Toyota Camry', label: 'Toyota Camry · up to 4' },
    { value: 'GMC Yukon', label: 'GMC Yukon · up to 7' },
    { value: 'Hyundai Staria', label: 'Hyundai Staria · up to 7' },
    { value: 'Toyota Hiace', label: 'Toyota Hiace · up to 11' },
    { value: 'Toyota Coaster', label: 'Toyota Coaster · up to 17' },
];

const NEEDS = [
    { value: 'miqat', label: 'Stop at a Miqat for Ihram' },
    { value: 'child', label: 'Child seat requested' },
    { value: 'mobility', label: 'Passenger with limited mobility' },
    { value: 'wheelchair', label: 'Folding wheelchair to carry' },
    { value: 'luggage', label: 'Extra luggage space' },
] as const;

type Leg = { from: string; to: string; date: string };
const EMPTY_LEG: Leg = { from: '', to: '', date: '' };
const MAX_LEGS = 8;

const lbl = 'block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function UmrahPlanner() {
    const id = useId();
    const [journey, setJourney] = useState<Journey>('airport');
    const [pickup, setPickup] = useState<string>(JOURNEYS[0].from);
    const [dropoff, setDropoff] = useState<string>(JOURNEYS[0].to);
    const [flight, setFlight] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('');
    const [bags, setBags] = useState('');
    const [vehicle, setVehicle] = useState('');
    const [needs, setNeeds] = useState<string[]>([]);
    const [legs, setLegs] = useState<Leg[]>([
        { from: 'Jeddah Airport', to: 'Makkah hotel', date: '' },
        { from: 'Makkah hotel', to: 'Madinah hotel', date: '' },
    ]);
    const [name, setName] = useState('');
    const [notes, setNotes] = useState('');
    const [sent, setSent] = useState(false);

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const isMulti = journey === 'multi';
    const isAirport = journey === 'airport';

    function chooseJourney(value: Journey) {
        const j = JOURNEYS.find(x => x.value === value)!;
        setJourney(value);
        setPickup(j.from);
        setDropoff(j.to);
    }

    // Links elsewhere on the page can open the planner on a journey type: #plan-multi, #plan-group …
    useEffect(() => {
        const apply = () => {
            const m = window.location.hash.match(/^#plan-([a-z-]+)$/);
            if (m && JOURNEYS.some(j => j.value === m[1])) {
                chooseJourney(m[1] as Journey);
                setSent(false);
                document.getElementById('plan')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const updateLeg = (i: number, key: keyof Leg, value: string) =>
        setLegs(ls => ls.map((l, j) => (j === i ? { ...l, [key]: value } : l)));

    const filledLegs = legs.filter(l => l.from || l.to);
    const journeyLabel = JOURNEYS.find(j => j.value === journey)!.label;
    const needLabels = NEEDS.filter(n => needs.includes(n.value)).map(n => n.label);
    const vehicleLabel = VEHICLES.find(x => x.value === vehicle)?.label.split(' · ')[0];

    const message = useMemo(() => {
        const lines: (string | false | undefined)[] = [
            'Hello Haram Taxi Service, I would like a quote for Umrah transportation.',
            `Journey type: ${journeyLabel}`,
            name && `Name: ${name}`,
        ];
        if (isMulti) {
            lines.push('Itinerary:');
            filledLegs.forEach((l, i) => lines.push(`${i + 1}. ${l.from || '?'} → ${l.to || '?'}${l.date ? ` (${l.date})` : ''}`));
        } else {
            lines.push(
                pickup && `Pickup: ${pickup}`,
                dropoff && `Destination: ${dropoff}`,
                isAirport && flight && `Flight number: ${flight}`,
                date && `Date: ${date}`,
                time && `${isAirport ? 'Landing / pickup time' : 'Pickup time'}: ${time}`,
            );
        }
        lines.push(
            pax && `Passengers: ${pax}`,
            bags && `Large bags: ${bags}`,
            vehicleLabel && `Vehicle preference: ${vehicleLabel}`,
            needLabels.length > 0 && `Requirements: ${needLabels.join('; ')}`,
            notes && `Notes: ${notes}`,
        );
        return lines.filter(Boolean).join('\n');
    }, [journeyLabel, name, isMulti, filledLegs, pickup, dropoff, isAirport, flight, date, time, pax, bags, vehicleLabel, needLabels, notes]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    // Hand-off to the existing booking form (it reads pickup, dropoff, date, vehicle, service)
    const qs = new URLSearchParams();
    const first = filledLegs[0];
    const bPickup = isMulti ? first?.from : pickup;
    const bDrop = isMulti ? first?.to : dropoff;
    const bDate = isMulti ? first?.date : date;
    if (bPickup) qs.set('pickup', bPickup);
    if (bDrop) qs.set('dropoff', bDrop);
    if (bDate) qs.set('date', bDate);
    if (vehicle) qs.set('vehicle', vehicle);
    const service = [
        `Umrah taxi — ${journeyLabel}`,
        isAirport && flight && `Flight ${flight}`,
        isMulti && filledLegs.length > 1 && `Itinerary: ${filledLegs.map(l => `${l.from || '?'} → ${l.to || '?'}${l.date ? ` (${l.date})` : ''}`).join('; ')}`,
        needLabels.length > 0 && needLabels.join(', '),
    ].filter(Boolean).join(' · ');
    qs.set('service', service);

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold">Your request is ready to send</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp to deliver it. We reply with availability, the suggested vehicle and a quote. This is a
                    request, not a confirmed booking — nothing is booked until you accept the quote.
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
            <h3 id={`${id}-h`} className="font-serif text-2xl sm:text-[1.7rem] font-bold leading-tight">What do you need to arrange?</h3>

            <fieldset className="mt-5">
                <legend className={lbl}>Journey type</legend>
                <div className="flex flex-wrap gap-2">
                    {JOURNEYS.map(j => (
                        <label key={j.value}
                            className={cn(
                                'cursor-pointer select-none px-4 min-h-[44px] inline-flex items-center rounded-full border text-sm font-semibold transition-colors',
                                'focus-within:ring-2 focus-within:ring-brand-gold',
                                journey === j.value ? 'bg-brand-navy border-brand-navy text-white' : 'bg-white border-gray-300 text-gray-700 hover:border-brand-navy',
                            )}>
                            <input type="radio" name={`${id}-journey`} value={j.value} checked={journey === j.value}
                                onChange={() => chooseJourney(j.value)} className="sr-only" />
                            {j.label}
                        </label>
                    ))}
                </div>
            </fieldset>

            {isMulti ? (
                <fieldset className="mt-5">
                    <legend className={lbl}>Your itinerary — one line per journey</legend>
                    <ol className="space-y-3">
                        {legs.map((leg, i) => (
                            <li key={i} className="grid grid-cols-[2rem_1fr] gap-3 items-start">
                                <span aria-hidden className="mt-3 w-8 h-8 rounded-full bg-brand-gold text-brand-navy text-sm font-bold flex items-center justify-center">{i + 1}</span>
                                <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_9.5rem_auto] gap-2">
                                    <div>
                                        <label htmlFor={`${id}-lf${i}`} className="sr-only">Journey {i + 1} from</label>
                                        <input id={`${id}-lf${i}`} className={fld} placeholder="From" value={leg.from} onChange={e => updateLeg(i, 'from', e.target.value)} />
                                    </div>
                                    <div>
                                        <label htmlFor={`${id}-lt${i}`} className="sr-only">Journey {i + 1} to</label>
                                        <input id={`${id}-lt${i}`} className={fld} placeholder="To" value={leg.to} onChange={e => updateLeg(i, 'to', e.target.value)} />
                                    </div>
                                    <div>
                                        <label htmlFor={`${id}-ld${i}`} className="sr-only">Journey {i + 1} date</label>
                                        <input id={`${id}-ld${i}`} type="date" min={today} className={fld} value={leg.date} onChange={e => updateLeg(i, 'date', e.target.value)} />
                                    </div>
                                    {legs.length > 1 && (
                                        <button type="button" onClick={() => setLegs(ls => ls.filter((_, j) => j !== i))}
                                            className="h-12 px-3 rounded-md text-sm font-semibold text-gray-500 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                                            aria-label={`Remove journey ${i + 1}`}>
                                            Remove
                                        </button>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ol>
                    {legs.length < MAX_LEGS && (
                        <button type="button" onClick={() => setLegs(ls => [...ls, { ...EMPTY_LEG }])}
                            className="mt-3 ml-11 min-h-[44px] px-4 rounded-md border border-dashed border-brand-navy/40 text-sm font-semibold text-brand-navy hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                            + Add another journey
                        </button>
                    )}
                </fieldset>
            ) : (
                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor={`${id}-pu`} className={lbl}>Pickup</label>
                        <input id={`${id}-pu`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Airport, hotel or address" />
                    </div>
                    <div>
                        <label htmlFor={`${id}-do`} className={lbl}>Destination</label>
                        <input id={`${id}-do`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)} placeholder="Hotel name or address" />
                    </div>
                    {isAirport && (
                        <div className="md:col-span-2">
                            <label htmlFor={`${id}-fl`} className={lbl}>Flight number <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                            <input id={`${id}-fl`} className={fld} value={flight} onChange={e => setFlight(e.target.value)} placeholder="e.g. SV 123" />
                        </div>
                    )}
                    <div>
                        <label htmlFor={`${id}-dt`} className={lbl}>{isAirport ? 'Arrival date' : 'Date'}</label>
                        <input id={`${id}-dt`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor={`${id}-tm`} className={lbl}>{isAirport ? 'Landing time' : 'Pickup time'}</label>
                        <input id={`${id}-tm`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                    </div>
                </div>
            )}

            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-4">
                <div>
                    <label htmlFor={`${id}-px`} className={lbl}>Passengers</label>
                    <select id={`${id}-px`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>
                        <option value="">Select</option>
                        {['1', '2', '3', '4', '5', '6', '7', '8–11', '12–17', '18+'].map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-bg`} className={lbl}>Large bags</label>
                    <select id={`${id}-bg`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>
                        <option value="">Select</option>
                        {['None', '1–2', '3–4', '5–6', '7–10', 'More than 10'].map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                </div>
                <div className="col-span-2 md:col-span-1">
                    <label htmlFor={`${id}-vh`} className={lbl}>Vehicle</label>
                    <select id={`${id}-vh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        <option value="">Suggest one for us</option>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
            </div>

            <fieldset className="mt-5">
                <legend className={lbl}>Additional requirements</legend>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {NEEDS.map(n => (
                        <label key={n.value} className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[36px]">
                            <input type="checkbox" checked={needs.includes(n.value)}
                                onChange={e => setNeeds(ns => (e.target.checked ? [...ns, n.value] : ns.filter(x => x !== n.value)))}
                                className="w-4 h-4 accent-brand-navy" />
                            {n.label}
                        </label>
                    ))}
                </div>
                <p className="mt-2 text-xs text-gray-500">Requests are confirmed with your quote — tell us early so we can check what is available.</p>
            </fieldset>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-4">
                <div>
                    <label htmlFor={`${id}-nm`} className={lbl}>Your name <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                    <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                </div>
                <div>
                    <label htmlFor={`${id}-nt`} className={lbl}>Anything else? <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                    <input id={`${id}-nt`} className={fld} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Ziyarat sites, waiting time, extra stops…" />
                </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button type="submit"
                    className="sm:flex-[2] min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Send my request on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="sm:flex-1 min-h-[52px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="mt-3 text-xs text-gray-500">
                Nothing is booked until you accept our quote. The booking form carries your first journey{isMulti ? ' and lists the rest of the itinerary in the notes' : ''}.
            </p>
            <details className="mt-2 text-sm text-gray-500">
                <summary className="cursor-pointer select-none">Preview the message</summary>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-xs bg-gray-50 rounded-md p-3">{message}</pre>
            </details>
        </form>
    );
}
