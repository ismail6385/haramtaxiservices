'use client';

import { useId, useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export type Station = {
    key: string;
    city: string;
    arabic: string;
    role: string;
    services: { label: string; href?: string; note?: string }[];
    cta: { label: string; href: string };
};

type Hop = { label: string; detail: string };

export default function JourneyMap({ stations, hops }: { stations: Station[]; hops: Hop[] }) {
    const id = useId();
    const [active, setActive] = useState(1);
    const tabs = useRef<(HTMLButtonElement | null)[]>([]);

    function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
        let next = i;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % stations.length;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + stations.length) % stations.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = stations.length - 1;
        else return;
        e.preventDefault();
        setActive(next);
        tabs.current[next]?.focus();
    }

    const s = stations[active];

    return (
        <div>
            {/* The line */}
            <div role="tablist" aria-label="Umrah journey stages" className="relative grid grid-cols-3">
                <div aria-hidden className="absolute left-[16.66%] right-[16.66%] top-[27px] h-[2px] bg-white/15" />
                <div aria-hidden
                    className="absolute left-[16.66%] top-[27px] h-[2px] bg-brand-gold transition-all duration-500 ease-out"
                    style={{ width: `${(active / (stations.length - 1)) * 66.66}%` }} />
                {stations.map((st, i) => (
                    <div key={st.key} className="relative flex flex-col items-center text-center">
                        <button
                            ref={el => { tabs.current[i] = el; }}
                            role="tab"
                            id={`${id}-t${i}`}
                            aria-selected={active === i}
                            aria-controls={`${id}-p`}
                            tabIndex={active === i ? 0 : -1}
                            onClick={() => setActive(i)}
                            onKeyDown={e => onKey(e, i)}
                            className="group flex flex-col items-center gap-3 focus-visible:outline-none"
                        >
                            <span className={cn(
                                'relative z-10 w-14 h-14 rounded-full border-2 flex items-center justify-center font-serif text-lg font-bold transition-all duration-300',
                                'group-focus-visible:ring-2 group-focus-visible:ring-brand-gold group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-brand-navy',
                                active === i ? 'bg-brand-gold border-brand-gold text-brand-navy scale-110' : i < active ? 'bg-brand-navy border-brand-gold text-brand-gold' : 'bg-brand-navy border-white/30 text-white/70 group-hover:border-white',
                            )}>
                                {i + 1}
                            </span>
                            <span>
                                <span className={cn('block font-serif text-xl sm:text-3xl font-bold transition-colors', active === i ? 'text-white' : 'text-white/60 group-hover:text-white')}>{st.city}</span>
                                <span className="block text-sm text-white/40 mt-0.5" lang="ar">{st.arabic}</span>
                            </span>
                        </button>
                    </div>
                ))}
            </div>

            {/* Distances between stations */}
            <div className="mt-6 grid grid-cols-2 gap-4 sm:px-[8%]">
                {hops.map(h => (
                    <p key={h.label} className="text-center text-xs sm:text-sm text-white/55">
                        <span className="block font-semibold text-white/80">{h.label}</span>
                        {h.detail}
                    </p>
                ))}
            </div>

            {/* Panel */}
            <div id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-t${active}`}
                className="mt-10 grid lg:grid-cols-[0.9fr_1.4fr] gap-8 lg:gap-14 border-t border-white/10 pt-10">
                <div key={s.key} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold">Stage {active + 1} of {stations.length}</p>
                    <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-white">{s.city}</h3>
                    <p className="mt-4 text-white/70 leading-relaxed max-w-md">{s.role}</p>
                    <a href={s.cta.href}
                        className="mt-7 inline-flex items-center min-h-[48px] px-6 rounded-md bg-brand-gold text-brand-navy font-bold hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                        {s.cta.label}
                    </a>
                </div>
                <ul key={`${s.key}-l`} className="divide-y divide-white/10 animate-in fade-in duration-700">
                    {s.services.map(sv => (
                        <li key={sv.label} className="py-4 first:pt-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6">
                            {sv.href ? (
                                <Link href={sv.href} className="font-semibold text-white hover:text-brand-gold underline-offset-4 hover:underline">
                                    {sv.label} <span aria-hidden>→</span>
                                </Link>
                            ) : (
                                <span className="font-semibold text-white">{sv.label}</span>
                            )}
                            {sv.note && <span className="text-sm text-white/50 sm:text-right">{sv.note}</span>}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
