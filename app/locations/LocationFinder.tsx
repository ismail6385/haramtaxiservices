'use client';

import { useId, useMemo, useState } from 'react';
import Link from 'next/link';

type Item = { name: string; slug: string; region: string };

export default function LocationFinder({ items }: { items: Item[] }) {
    const id = useId();
    const [q, setQ] = useState('');
    const hits = useMemo(() => {
        const s = q.trim().toLowerCase();
        if (!s) return [];
        return items.filter(i => i.name.toLowerCase().includes(s) || i.region.toLowerCase().includes(s)).slice(0, 8);
    }, [items, q]);
    const wa = `https://wa.me/966575806733?text=${encodeURIComponent(`Hello Haram Taxi Service, I need a taxi in ${q.trim() || '___'}.\nPickup: ___\nDrop-off: ___\nDate: ___`)}`;

    return (
        <div className="relative">
            <label htmlFor={`${id}-q`} className="block text-[12px] font-bold uppercase tracking-[0.14em] text-white/70 mb-2">Find your city</label>
            <input id={`${id}-q`} type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Type a city, e.g. Taif, Khobar, AlUla"
                autoComplete="off" aria-describedby={`${id}-r`}
                className="w-full h-14 rounded-xl bg-white px-4 text-base text-gray-900 placeholder:text-gray-400 outline-none focus-visible:ring-4 focus-visible:ring-brand-gold" />
            <div id={`${id}-r`} aria-live="polite">
                {q.trim() && (
                    <div className="mt-2 rounded-xl bg-white text-gray-900 shadow-xl overflow-hidden">
                        {hits.length ? (
                            <ul>
                                {hits.map(h => (
                                    <li key={h.slug} className="border-b border-gray-100 last:border-0">
                                        <Link href={`/locations/${h.slug}`} className="flex min-h-[48px] items-center justify-between gap-3 px-4 py-2 hover:bg-gray-50 focus-visible:outline-none focus-visible:bg-brand-gold-pale">
                                            <span className="font-semibold">{h.name}</span>
                                            <span className="text-sm text-gray-500">{h.region}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="px-4 py-3 text-sm text-gray-700">
                                No page for “{q.trim()}” yet — most trips in Saudi Arabia can still be arranged.{' '}
                                <a href={wa} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#137A3A] underline underline-offset-4">Ask on WhatsApp</a>
                            </p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
