'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';

type Item = { slug: string; title: string; cat: string };
type Cat = { slug: string; label: string };

export default function ServiceFinder({ items, cats }: { items: Item[]; cats: Cat[] }) {
    const id = useId();
    const [q, setQ] = useState('');
    const [cat, setCat] = useState('');

    const shown = useMemo(() => {
        const words = q.toLowerCase().split(/\s+/).filter(Boolean);
        return items.filter(i => (!cat || i.cat === cat) && words.every(w => i.title.toLowerCase().includes(w)));
    }, [items, q, cat]);

    const chip = (active: boolean) =>
        `min-h-[40px] rounded-full px-4 text-sm font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold ${active ? 'bg-brand-navy text-white border-brand-navy' : 'bg-white text-gray-700 border-gray-300 hover:border-brand-navy'}`;

    return (
        <div>
            <div className="flex flex-col lg:flex-row lg:items-end gap-4">
                <div className="lg:w-[380px]">
                    <label htmlFor={`${id}-q`} className="block text-[12px] font-bold uppercase tracking-[0.14em] text-gray-600 mb-1.5">Search services</label>
                    <input id={`${id}-q`} type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="e.g. Madinah airport, Taif, Bahrain"
                        className="w-full h-12 rounded-lg bg-white border border-gray-300 px-4 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold" />
                </div>
                <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
                    <button type="button" aria-pressed={!cat} onClick={() => setCat('')} className={chip(!cat)}>All</button>
                    {cats.map(c => (
                        <button key={c.slug} type="button" aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)} className={chip(cat === c.slug)}>{c.label}</button>
                    ))}
                </div>
            </div>

            <p aria-live="polite" className="mt-5 text-sm text-gray-600">{shown.length} of {items.length} services</p>

            {shown.length ? (
                <ul className="mt-3 columns-1 sm:columns-2 lg:columns-3 gap-x-10">
                    {shown.map(i => (
                        <li key={i.slug} className="break-inside-avoid border-b border-gray-200">
                            <Link href={`/services/${i.slug}`} className="flex min-h-[48px] items-center justify-between gap-3 py-2 text-[15px] font-medium text-gray-800 hover:text-brand-navy hover:underline underline-offset-4 decoration-brand-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                {i.title}<span aria-hidden="true" className="text-gray-400">→</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="mt-6 rounded-lg bg-white border border-gray-200 p-5 text-gray-700">
                    No service matches “{q}”. Your trip is probably still possible —{' '}
                    <a href="https://wa.me/966575806733" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">ask us on WhatsApp</a>.
                </p>
            )}
        </div>
    );
}
