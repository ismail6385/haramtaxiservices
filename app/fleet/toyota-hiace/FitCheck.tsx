'use client';

import { useId, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export const PREFILL_EVENT = 'hiace:prefill';
export type PrefillDetail = { adults?: number; children?: number; bags?: number; bagType?: string; vehicle?: string; purpose?: string };

export const BAG_TYPES = ['Mostly cabin bags', 'Mixed sizes', 'Mostly large suitcases', 'Bulky items (wheelchair, stroller, boxes)'];

const SEATS = 11;

type Verdict = { tone: 'ok' | 'tight' | 'no' | 'small'; title: string; body: string; alt?: { href: string; label: string } };

function assess(adults: number, children: number, bags: number, bagType: string): Verdict {
    const people = adults + children;
    const heavy = bagType === 'Mostly large suitcases' || bagType.startsWith('Bulky');
    if (people === 0) return { tone: 'small', title: 'Add your group', body: 'Enter how many adults and children are travelling.' };
    if (people > SEATS) {
        return {
            tone: 'no',
            title: `${people} passengers is more than one Hiace seats`,
            body: 'The Hiace seats up to 11 passengers, children included. A Toyota Coaster or two vehicles is the better fit — we can quote both.',
            alt: { href: '/fleet/toyota-coaster', label: 'See the Toyota Coaster' },
        };
    }
    if (people <= 4 && bags <= 3) {
        return {
            tone: 'small',
            title: 'The Hiace fits — but you may not need it',
            body: 'For a small group with light luggage, a Toyota Camry or Hyundai Staria may suit you better. Ask us to compare.',
            alt: { href: '/fleet/hyundai-staria', label: 'See the Hyundai Staria' },
        };
    }
    if (people >= 9 && (bags >= people || heavy)) {
        return {
            tone: 'tight',
            title: 'Likely tight — let us check',
            body: 'With most seats filled there is less room behind the last row. Send us the bag count and sizes; we may suggest a larger vehicle or a second car for luggage.',
            alt: { href: '/fleet/toyota-coaster', label: 'Compare with the Toyota Coaster' },
        };
    }
    if (bags > people * 1.5 || (heavy && bags >= people)) {
        return {
            tone: 'tight',
            title: 'Seats are fine — luggage needs checking',
            body: 'Your group fits, but that is a lot of luggage. Tell us the sizes so we can confirm it all fits before you book.',
        };
    }
    return {
        tone: 'ok',
        title: 'This group looks like a good fit',
        body: 'Seats and luggage look reasonable for one Hiace. We confirm the vehicle and the space when we reply to your request.',
    };
}

const toneClass: Record<Verdict['tone'], string> = {
    ok: 'border-[#1FAF54] bg-[#1FAF54]/5',
    small: 'border-gray-300 bg-gray-50',
    tight: 'border-brand-gold bg-brand-gold-pale',
    no: 'border-red-300 bg-red-50',
};
const toneLabel: Record<Verdict['tone'], string> = { ok: 'Good fit', small: 'Fits', tight: 'Check first', no: 'Too many' };

function Stepper({ label, value, set, min = 0, max }: { label: string; value: number; set: (n: number) => void; min?: number; max: number }) {
    const id = useId();
    return (
        <div>
            <span id={id} className="block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5">{label}</span>
            <div role="group" aria-labelledby={id} className="flex h-12 items-stretch rounded-md border border-gray-300 bg-white overflow-hidden">
                <button type="button" onClick={() => set(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Fewer ${label.toLowerCase()}`}
                    className="w-12 text-xl font-bold disabled:text-gray-300 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">−</button>
                <output aria-live="polite" className="flex-1 grid place-items-center font-serif text-xl font-bold tabular-nums">{value}</output>
                <button type="button" onClick={() => set(Math.min(max, value + 1))} disabled={value >= max} aria-label={`More ${label.toLowerCase()}`}
                    className="w-12 text-xl font-bold disabled:text-gray-300 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">+</button>
            </div>
        </div>
    );
}

export default function FitCheck() {
    const [adults, setAdults] = useState(8);
    const [children, setChildren] = useState(0);
    const [bags, setBags] = useState(8);
    const [bagType, setBagType] = useState(BAG_TYPES[1]);
    const v = assess(adults, children, bags, bagType);
    const people = adults + children;

    const sendToForm = () => {
        window.dispatchEvent(new CustomEvent<PrefillDetail>(PREFILL_EVENT, { detail: { adults, children, bags, bagType } }));
        document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] items-start">
            <div className="rounded-lg border border-gray-200 bg-white p-5 sm:p-6">
                <div className="grid grid-cols-2 gap-4">
                    <Stepper label="Adults" value={adults} set={setAdults} max={20} />
                    <Stepper label="Children" value={children} set={setChildren} max={10} />
                    <Stepper label="Bags" value={bags} set={setBags} max={30} />
                    <div>
                        <label htmlFor="fit-bagtype" className="block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5">Bag size</label>
                        <select id="fit-bagtype" value={bagType} onChange={e => setBagType(e.target.value)}
                            className="w-full h-12 rounded-md bg-white border border-gray-300 px-3 text-sm outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold">
                            {BAG_TYPES.map(b => <option key={b}>{b}</option>)}
                        </select>
                    </div>
                </div>

                <div className="mt-5" aria-hidden>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-2">Seats used · {Math.min(people, SEATS)} of {SEATS}</p>
                    <div className="grid grid-cols-11 gap-1">
                        {Array.from({ length: SEATS }).map((_, i) => (
                            <span key={i} className={cn('h-6 rounded-sm',
                                i < adults && i < SEATS ? 'bg-brand-navy' : i < people ? 'bg-brand-gold' : 'bg-gray-200')} />
                        ))}
                    </div>
                    <p className="mt-2 text-xs text-gray-500"><span className="inline-block w-2.5 h-2.5 rounded-sm bg-brand-navy align-middle" /> adult &nbsp; <span className="inline-block w-2.5 h-2.5 rounded-sm bg-brand-gold align-middle" /> child (every child needs a seat)</p>
                </div>
            </div>

            <div role="status" aria-live="polite" className={cn('rounded-lg border-2 p-5 sm:p-6', toneClass[v.tone])}>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-600">{toneLabel[v.tone]}</p>
                <h3 className="mt-2 font-serif text-2xl font-bold leading-tight">{v.title}</h3>
                <p className="mt-3 text-gray-700 leading-relaxed">{v.body}</p>
                <p className="mt-3 text-xs text-gray-500">A guide only. Space depends on bag sizes and the vehicle assigned — we confirm before you book.</p>
                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                    {v.tone !== 'no' && people > 0 && (
                        <button type="button" onClick={sendToForm}
                            className="min-h-[48px] px-5 rounded-md bg-brand-navy text-white font-semibold hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                            Use these numbers in the form
                        </button>
                    )}
                    {v.alt && (
                        <Link href={v.alt.href}
                            className="min-h-[48px] px-5 rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                            {v.alt.label}
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
