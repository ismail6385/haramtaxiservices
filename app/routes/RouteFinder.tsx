'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { reportLead } from '@/lib/reportLead';
import type { Region, RouteEntry } from './routeIndex';

type Props = { routes: RouteEntry[]; regions: { id: Region | 'all'; label: string }[] };

// Search + region filter over every route page. All links are rendered in the
// server HTML; filtering only hides rows, so crawlers still see the full list.
export default function RouteFinder({ routes, regions }: Props) {
    const [q, setQ] = useState('');
    const [region, setRegion] = useState<Region | 'all'>('all');

    const needle = q.trim().toLowerCase();
    const visible = useMemo(() => {
        const words = needle.split(/[\s→-]+/).filter(w => w && w !== 'to');
        return new Set(
            routes
                .filter(r => (region === 'all' || r.region === region))
                .filter(r => {
                    if (!words.length) return true;
                    const hay = `${r.from} ${r.to} ${r.slug}`.toLowerCase();
                    return words.every(w => hay.includes(w));
                })
                .map(r => r.slug),
        );
    }, [routes, region, needle]);

    const groups = useMemo(() => {
        const m = new Map<string, RouteEntry[]>();
        for (const r of routes) {
            const list = m.get(r.from) ?? [];
            list.push(r);
            m.set(r.from, list);
        }
        return Array.from(m.entries()).sort((a, b) => b[1].length - a[1].length);
    }, [routes]);

    const askMessage = `Assalamu alaikum, I need a taxi quote.\n\n• Route: ${q.trim()}\n• Date: \n• Passengers / suitcases: `;

    return (
        <div>
            <div className="sticky top-20 z-20 -mx-4 border-b border-[#e6dcc6] bg-[#fbf8f1]/95 px-4 py-4 backdrop-blur sm:-mx-6 sm:px-6">
                <label htmlFor="route-q" className="sr-only">Search a city or route</label>
                <div className="flex items-center gap-3 rounded-2xl border border-[#d8ccb2] bg-white px-4 focus-within:border-[#0a1428]">
                    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-gray-400"><path fill="currentColor" d="M8.5 3a5.5 5.5 0 0 1 4.38 8.83l3.65 3.64-1.06 1.06-3.64-3.65A5.5 5.5 0 1 1 8.5 3Zm0 1.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" /></svg>
                    <input id="route-q" type="search" value={q} onChange={e => setQ(e.target.value)} autoComplete="off"
                        placeholder="Type a city, e.g. Riyadh Makkah"
                        className="min-h-[52px] w-full bg-transparent text-base outline-none placeholder:text-gray-400" />
                    <span className="shrink-0 text-xs tabular-nums text-gray-500" aria-live="polite">{visible.size} routes</span>
                </div>
                <div role="group" aria-label="Region" className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
                    {regions.map(r => (
                        <button key={r.id} type="button" aria-pressed={region === r.id} onClick={() => setRegion(r.id)}
                            className={`min-h-[38px] shrink-0 rounded-full border px-4 text-sm font-semibold transition ${region === r.id ? 'border-[#0a1428] bg-[#0a1428] text-white' : 'border-[#d8ccb2] bg-white text-gray-700 hover:border-[#0a1428]'}`}>
                            {r.label}
                        </button>
                    ))}
                </div>
            </div>

            {visible.size === 0 && (
                <div className="mt-8 rounded-2xl border border-dashed border-[#d8ccb2] bg-white p-6 sm:p-8">
                    <p className="font-display text-2xl">No page for that route yet</p>
                    <p className="mt-2 text-gray-600">We may still be able to do it. Send the route and your date and we reply with a quote.</p>
                    <a href={`https://wa.me/966575806733?text=${encodeURIComponent(askMessage)}`} target="_blank" rel="noopener noreferrer"
                        onClick={() => reportLead(askMessage)}
                        className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#1FAF54] px-6 font-bold text-white transition-colors hover:bg-[#1a9a49]">
                        Ask for a quote on WhatsApp
                    </a>
                </div>
            )}

            <div className="mt-8 space-y-10">
                {groups.map(([from, list]) => {
                    const shown = list.filter(r => visible.has(r.slug)).length;
                    return (
                        <section key={from} hidden={shown === 0} aria-label={`Routes from ${from}`}>
                            <h3 className="flex items-baseline gap-3 border-b border-[#0a1428] pb-2">
                                <span className="font-display text-2xl text-[#0a1428]">{from}</span>
                                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9a7b3f]">{shown} {shown === 1 ? 'route' : 'routes'}</span>
                            </h3>
                            <ul className="mt-1 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
                                {list.map(r => (
                                    <li key={r.slug} hidden={!visible.has(r.slug)} className="border-b border-[#efe7d6]">
                                        <Link href={`/routes/${r.slug}`} className="group flex items-center gap-3 py-3">
                                            <span className="min-w-0 flex-1">
                                                <span className="block truncate font-semibold text-gray-900 group-hover:underline">
                                                    <span aria-hidden="true" className="mr-1 text-[#9a7b3f]">→</span>{r.to || from}
                                                </span>
                                                <span className="block truncate text-xs text-gray-500">{[r.distance, r.duration].filter(Boolean).join(' · ')}</span>
                                            </span>
                                            {r.fare && <span className="shrink-0 rounded-md bg-[#0a1428] px-2 py-1 text-[11px] font-bold text-brand-gold">{r.fare}</span>}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    );
                })}
            </div>
        </div>
    );
}
