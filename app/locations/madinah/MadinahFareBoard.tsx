'use client';

import { useState } from 'react';

type Leg = 'arrive' | 'stay' | 'leave';
type Car = 'sedan' | 'gmc';

interface Fare { trip: string; sedan: number; gmc: number; unit?: string; note?: string }

// Owner-approved fares (SAR, whole vehicle). Keep in sync with the price list.
export const FARES: Record<Leg, Fare[]> = {
    arrive: [
        { trip: 'Madinah Airport (MED) → Madinah hotel', sedan: 150, gmc: 350 },
        { trip: 'Jeddah Airport (JED) → Madinah hotel', sedan: 400, gmc: 1000 },
        { trip: 'Makkah hotel → Madinah hotel', sedan: 400, gmc: 1000 },
        { trip: 'Makkah → Madinah via Badr', sedan: 500, gmc: 1200, note: 'Stop at Badr on the way' },
        { trip: 'Madinah train station → hotel', sedan: 130, gmc: 250 },
    ],
    stay: [
        { trip: 'Madinah Ziyarat', sedan: 250, gmc: 450, note: 'Quba, Qiblatain, Uhud and more' },
        { trip: 'Ziyarat + Wadi Al-Jinn', sedan: 350, gmc: 600 },
        { trip: 'Driver by the hour', sedan: 100, gmc: 130, unit: '/ hour' },
        { trip: 'Hotel ↔ Madinah train station', sedan: 130, gmc: 250 },
    ],
    leave: [
        { trip: 'Madinah hotel → Madinah Airport (MED)', sedan: 150, gmc: 250 },
        { trip: 'Madinah hotel → Makkah hotel', sedan: 400, gmc: 1000, note: 'Miqat stop on request' },
        { trip: 'Madinah → Makkah via Badr', sedan: 500, gmc: 1200 },
        { trip: 'Madinah hotel → Jeddah Airport (JED)', sedan: 400, gmc: 1000 },
    ],
};

const TABS: { id: Leg; label: string }[] = [
    { id: 'arrive', label: 'Arriving' },
    { id: 'stay', label: 'In Madinah' },
    { id: 'leave', label: 'Leaving' },
];

const CARS: { id: Car; label: string; sub: string }[] = [
    { id: 'sedan', label: 'Toyota Camry', sub: 'up to 4 passengers' },
    { id: 'gmc', label: 'GMC Yukon', sub: 'up to 7 passengers' },
];

const waLink = (f: Fare, car: Car) => {
    const name = car === 'sedan' ? 'Toyota Camry' : 'GMC Yukon';
    const price = car === 'sedan' ? f.sedan : f.gmc;
    const text = `Assalamu alaikum, I would like to book: ${f.trip.replace('→', 'to')}\nVehicle: ${name} (SAR ${price.toLocaleString('en-US')}${f.unit ? ' ' + f.unit : ''})\nDate & time: \nPassengers: \nLuggage: `;
    return `https://wa.me/966575806733?text=${encodeURIComponent(text)}`;
};

export default function MadinahFareBoard() {
    const [leg, setLeg] = useState<Leg>('arrive');
    const [car, setCar] = useState<Car>('sedan');

    return (
        <div className="rounded-2xl bg-[#0a1428] text-white shadow-[0_40px_90px_-30px_rgba(10,20,40,0.65)] ring-1 ring-white/10">
            <div className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-6">
                <h2 className="font-display text-lg sm:text-xl">Madinah fares</h2>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-gold">SAR · whole vehicle</span>
            </div>

            {/* Trip stage */}
            <div role="tablist" aria-label="Trip stage" className="mx-5 mt-4 grid grid-cols-3 gap-1 rounded-lg bg-white/[0.06] p-1 sm:mx-6">
                {TABS.map(t => (
                    <button
                        key={t.id}
                        role="tab"
                        type="button"
                        aria-selected={leg === t.id}
                        aria-controls="madinah-fares"
                        onClick={() => setLeg(t.id)}
                        className={`min-h-[40px] rounded-md px-2 text-[13px] font-semibold transition ${leg === t.id ? 'bg-brand-gold text-[#0a1428]' : 'text-white/70 hover:text-white'}`}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            {/* Vehicle */}
            <fieldset className="mx-5 mt-3 flex gap-2 sm:mx-6">
                <legend className="sr-only">Vehicle</legend>
                {CARS.map(c => (
                    <label key={c.id} className={`flex flex-1 cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 transition ${car === c.id ? 'border-brand-gold bg-brand-gold/10' : 'border-white/15 hover:border-white/30'}`}>
                        <input type="radio" name="madinah-car" value={c.id} checked={car === c.id} onChange={() => setCar(c.id)} className="sr-only" />
                        <span className={`h-3.5 w-3.5 shrink-0 rounded-full border-2 ${car === c.id ? 'border-brand-gold bg-brand-gold' : 'border-white/40'}`} aria-hidden="true" />
                        <span className="min-w-0 leading-tight">
                            <span className="block text-[13px] font-semibold">{c.label}</span>
                            <span className="block text-[11px] text-white/50">{c.sub}</span>
                        </span>
                    </label>
                ))}
            </fieldset>

            <ul id="madinah-fares" role="tabpanel" className="mt-3 divide-y divide-white/[0.08] border-t border-white/[0.08]">
                {FARES[leg].map(f => {
                    const price = car === 'sedan' ? f.sedan : f.gmc;
                    return (
                        <li key={f.trip}>
                            <a
                                href={waLink(f, car)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-3 px-5 py-3.5 transition hover:bg-white/[0.04] sm:px-6 focus-visible:outline-none focus-visible:bg-white/[0.06]"
                            >
                                <span className="min-w-0 flex-1">
                                    <span className="block text-[14px] font-medium leading-snug">{f.trip}</span>
                                    {f.note && <span className="block text-[11px] text-white/45">{f.note}</span>}
                                </span>
                                <span className="shrink-0 text-right">
                                    <span className="block font-display text-lg tabular-nums text-brand-gold">
                                        {price.toLocaleString('en-US')}
                                        {f.unit && <span className="ml-1 font-sans text-[11px] text-white/50">{f.unit}</span>}
                                    </span>
                                    <span className="block text-[11px] font-semibold text-[#4ade80] opacity-80 transition group-hover:opacity-100">Book →</span>
                                </span>
                            </a>
                        </li>
                    );
                })}
            </ul>
            <p className="px-5 pb-5 pt-3 text-[11px] leading-relaxed text-white/45 sm:px-6">
                Tap a trip to send it to us on WhatsApp. Your fare is confirmed in our reply before anything is booked. Card, online and POS payments add 15% VAT.
            </p>
        </div>
    );
}
