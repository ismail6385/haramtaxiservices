'use client';

import { useId, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

type V = { value: string; name: string; kind: string; seats: number; img: string; href: string; from?: { trip: string; price: string } };

const TRIPS = ['Airport transfer', 'Makkah ↔ Madinah', 'Intercity trip', 'Ziyarat or day trip', 'By the hour'];

/* A simple guide, not a guarantee — luggage space depends on bag sizes. */
function recommend(pax: number, bags: number): { main: string; alt?: string; why: string } | null {
    if (pax <= 3 && bags <= 3) return { main: 'Toyota Camry', alt: 'Hyundai Staria', why: 'A sedan fits your group and bags, and is the most economical option.' };
    if (pax === 4 && bags <= 2) return { main: 'Toyota Camry', alt: 'Hyundai Staria', why: 'Four people fit in a sedan if luggage is light. With more bags, choose a van.' };
    if (pax <= 7 && bags <= (pax <= 5 ? 8 : 6)) return { main: 'Hyundai Staria', alt: 'GMC Yukon', why: 'A 7-seat van or SUV gives your group room for luggage.' };
    if (pax <= 11 && !(pax >= 9 && bags > 9)) return { main: 'Toyota Hiace', alt: pax <= 7 ? undefined : 'Toyota Coaster', why: 'A group van keeps everyone together with space for bags.' };
    if (pax <= 17) return { main: 'Toyota Coaster', why: 'A minibus carries the whole group in one vehicle.' };
    return null;
}

const lbl = 'block text-[12px] font-bold uppercase tracking-[0.14em] text-gray-600 mb-1.5';
const fld = 'w-full h-12 rounded-xl bg-gray-50 border border-gray-200 px-3 text-[15px] font-medium text-gray-900 outline-none focus-visible:bg-white focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function FleetMatcher({ fleet }: { fleet: V[] }) {
    const id = useId();
    const [pax, setPax] = useState(2);
    const [bags, setBags] = useState(2);
    const [trip, setTrip] = useState(TRIPS[0]);

    const rec = recommend(pax, bags);
    const main = fleet.find(v => v.value === rec?.main);
    const alt = fleet.find(v => v.value === rec?.alt);

    const wa = (v?: V) => `https://wa.me/966575806733?text=${encodeURIComponent(
        ['Hello Haram Taxi Service, I would like a quote.', `Trip: ${trip}`, `Passengers: ${pax} · Bags: ${bags}`, `Vehicle: ${v ? v.name : 'please suggest (more than 17 people)'}`, 'Pickup: ___', 'Drop-off: ___', 'Date: ___'].join('\n'),
    )}`;
    const book = (v: V) => `/booking?${new URLSearchParams({ vehicle: v.value, service: [trip, `Passengers ${pax}`, `Bags ${bags}`].join(' · ') }).toString()}`;

    const step = (label: string, value: number, set: (n: number) => void, min: number, max: number, key: string) => (
        <div>
            <span id={`${id}-${key}`} className={lbl}>{label}</span>
            <div role="group" aria-labelledby={`${id}-${key}`} className="flex h-12 items-stretch rounded-xl border border-gray-200 bg-gray-50 overflow-hidden">
                <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} disabled={value <= min} onClick={() => set(value - 1)}
                    className="w-12 text-xl font-bold text-brand-navy hover:bg-gray-100 disabled:text-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">−</button>
                <output aria-live="polite" className="flex flex-1 items-center justify-center font-display text-xl font-black tabular-nums">{value}</output>
                <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={value >= max} onClick={() => set(value + 1)}
                    className="w-12 text-xl font-bold text-brand-navy hover:bg-gray-100 disabled:text-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">+</button>
            </div>
        </div>
    );

    return (
        <div>
            <div className="grid grid-cols-2 gap-3">
                {step('Passengers', pax, setPax, 1, 25, 'pax')}
                {step('Suitcases', bags, setBags, 0, 25, 'bags')}
                <div className="col-span-2">
                    <label htmlFor={`${id}-trip`} className={lbl}>Trip</label>
                    <select id={`${id}-trip`} className={fld} value={trip} onChange={e => setTrip(e.target.value)}>{TRIPS.map(t => <option key={t}>{t}</option>)}</select>
                </div>
            </div>

            <div aria-live="polite" className="mt-5">
                {main ? (
                    <div className="rounded-2xl border border-gray-200 overflow-hidden">
                        <div className="grid grid-cols-[120px_1fr] sm:grid-cols-[150px_1fr]">
                            <div className="relative bg-gray-100">
                                <Image src={main.img} alt={`${main.name} ${main.kind.toLowerCase()}`} fill sizes="150px" className="object-cover" />
                            </div>
                            <div className="p-4">
                                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8A6A00]">Suggested · {main.kind}</p>
                                <p className="mt-0.5 font-display text-xl font-black">{main.name}</p>
                                <p className="mt-1 text-sm text-gray-600">{rec!.why}</p>
                                {main.from && <p className="mt-1 text-sm text-gray-800">{main.from.trip} from <strong>{main.from.price}</strong></p>}
                            </div>
                        </div>
                        {alt && (
                            <p className="border-t border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-700">
                                Also a good fit: <Link href={alt.href} className="font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">{alt.name}</Link> ({alt.kind.toLowerCase()}, up to {alt.seats})
                            </p>
                        )}
                    </div>
                ) : (
                    <p className="rounded-2xl border border-brand-gold bg-brand-gold-pale p-4 text-sm text-gray-800">
                        For more than 17 people we can arrange several vehicles together. Send us your group size and we suggest the best mix.
                    </p>
                )}
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <a href={wa(main)} target="_blank" rel="noopener noreferrer"
                    className="min-h-[52px] rounded-xl bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold inline-flex items-center justify-center px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Quote on WhatsApp
                </a>
                {main ? (
                    <Link href={book(main)} className="min-h-[52px] rounded-xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-black inline-flex items-center justify-center px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2">
                        Book the {main.name.replace('Toyota ', '').replace('Hyundai ', '')}
                    </Link>
                ) : (
                    <Link href="/booking" className="min-h-[52px] rounded-xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-black inline-flex items-center justify-center px-4">Use the booking form</Link>
                )}
            </div>
            <p className="mt-3 text-xs text-gray-500">A guide only — luggage space depends on bag sizes. We confirm the vehicle with your quote.</p>
        </div>
    );
}
