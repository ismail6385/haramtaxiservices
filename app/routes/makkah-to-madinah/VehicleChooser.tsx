'use client';

import { useId, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { VEHICLES, fareLabel } from './vehicles';

const wa = (msg: string) => `https://wa.me/966575806733?text=${encodeURIComponent(msg)}`;

export default function VehicleChooser() {
    const id = useId();
    const [pax, setPax] = useState(0);
    const [bags, setBags] = useState(0);
    const filtering = pax > 0 || bags > 0;
    const fits = (v: (typeof VEHICLES)[number]) => v.pax >= pax && v.bags >= bags;
    const fitCount = VEHICLES.filter(fits).length;

    const stepper = (label: string, value: number, set: (n: number) => void, max: number) => (
        <div>
            <p id={`${id}-${label}`} className="text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5">{label}</p>
            <div role="group" aria-labelledby={`${id}-${label}`} className="inline-flex items-center rounded-md border border-gray-300 bg-white">
                <button type="button" onClick={() => set(Math.max(0, value - 1))} aria-label={`Fewer ${label.toLowerCase()}`}
                    className="w-12 h-12 text-xl font-bold hover:bg-gray-50 rounded-l-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold disabled:opacity-30" disabled={value === 0}>−</button>
                <output className="w-12 text-center font-serif text-xl font-bold" aria-live="polite">{value || '–'}</output>
                <button type="button" onClick={() => set(Math.min(max, value + 1))} aria-label={`More ${label.toLowerCase()}`}
                    className="w-12 h-12 text-xl font-bold hover:bg-gray-50 rounded-r-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold disabled:opacity-30" disabled={value === max}>+</button>
            </div>
        </div>
    );

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-end gap-5 sm:gap-8 bg-white rounded-lg border border-brand-navy/10 p-5 sm:p-6">
                {stepper('Passengers', pax, setPax, 20)}
                {stepper('Large bags', bags, setBags, 20)}
                <p className="text-sm text-gray-600 sm:pb-3" aria-live="polite">
                    {!filtering ? 'Set your group to see which vehicles fit.' :
                        fitCount ? `${fitCount} vehicle${fitCount > 1 ? 's' : ''} fit your group.` :
                            'One vehicle is not enough — we can quote two, or a combination.'}
                </p>
            </div>

            <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {VEHICLES.map(v => {
                    const ok = !filtering || fits(v);
                    return (
                        <li key={v.value}
                            className={cn('rounded-lg border bg-white overflow-hidden flex flex-col transition-opacity motion-safe:duration-300',
                                ok ? 'border-brand-navy/10' : 'border-brand-navy/5 opacity-45')}>
                            <div className="relative aspect-[16/10] bg-[#F3EFE8]">
                                <Image src={v.img} alt={`${v.name} for the Makkah to Madinah transfer`} fill
                                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
                                {filtering && ok && (
                                    <span className="absolute top-3 left-3 bg-brand-gold text-brand-navy text-[11px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded">Fits your group</span>
                                )}
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-gray-500">{v.kind}</p>
                                        <h3 className="mt-0.5 font-serif text-2xl font-bold">{v.name}</h3>
                                    </div>
                                    <p className="text-right shrink-0">
                                        <span className="block font-serif text-lg font-bold">{fareLabel(v)}</span>
                                        {v.fare && <span className="block text-[11px] text-gray-500">per vehicle</span>}
                                    </p>
                                </div>
                                <p className="mt-3 text-sm font-semibold text-brand-navy/80">{v.pax} passengers · {v.bags} large bags</p>
                                <p className="mt-2 text-sm text-gray-600 leading-relaxed flex-1">{v.text}</p>
                                <div className="mt-5 grid grid-cols-2 gap-2">
                                    <a href={`#book-${encodeURIComponent(v.value)}`}
                                        className="inline-flex items-center justify-center min-h-[44px] rounded-md bg-brand-navy text-white text-sm font-bold hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                        Book this
                                    </a>
                                    <a href={wa(`Hello Haram Taxi Service, I would like a quote for a ${v.name} from Makkah to Madinah.`)} target="_blank" rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center min-h-[44px] rounded-md border border-brand-navy/30 text-sm font-bold hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                        {v.fare ? 'Check fare' : 'Request quote'}
                                    </a>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
