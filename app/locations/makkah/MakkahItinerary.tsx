'use client';

import { useMemo, useState } from 'react';
import { reportLead } from '@/lib/reportLead';
import { GROUPS, TRIPS } from './makkahFares';

type Car = 'camry' | 'gmc';

// Lets a visitor tick the Makkah trips they need, see an indicative total and
// send the whole plan to WhatsApp in one message.
export default function MakkahItinerary() {
    const [car, setCar] = useState<Car>('camry');
    const [picked, setPicked] = useState<Record<string, number>>({ 'jed-mak': 1, ziyarat: 1, 'mak-jed': 1 });

    const toggle = (id: string) => setPicked(p => {
        const n = { ...p };
        if (n[id]) delete n[id]; else n[id] = 1;
        return n;
    });
    const setQty = (id: string, q: number) => setPicked(p => ({ ...p, [id]: Math.max(1, Math.min(24, q)) }));

    const lines = TRIPS.filter(t => picked[t.id]);
    const total = lines.reduce((s, t) => s + (car === 'camry' ? t.camry : t.gmc) * picked[t.id], 0);
    const carName = car === 'camry' ? 'Toyota Camry' : 'GMC Yukon';

    const message = useMemo(() => [
        'Assalamu alaikum, I would like to book these trips in Makkah:',
        '',
        ...lines.map(t => {
            const price = car === 'camry' ? t.camry : t.gmc;
            const q = picked[t.id];
            return `• ${t.trip.replace(/→/g, 'to')}${t.unit ? ` (${q} hr)` : q > 1 ? ` ×${q}` : ''} — SAR ${(price * q).toLocaleString('en-US')}`;
        }),
        '',
        `Vehicle: ${carName}`,
        `Total shown on website: SAR ${total.toLocaleString('en-US')}`,
        'Dates: ',
        'Hotel in Makkah: ',
        'Passengers / suitcases: ',
    ].join('\n'), [lines, car, picked, carName, total]);

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
            {/* Trip list */}
            <div className="min-w-0 rounded-2xl border border-[#e6dcc6] bg-white">
                <div className="flex flex-col gap-3 border-b border-[#efe7d6] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                    <p className="text-sm font-semibold text-gray-700">Tick the trips you need</p>
                    <div role="radiogroup" aria-label="Vehicle" className="grid grid-cols-2 gap-1 rounded-lg bg-[#f5efe2] p-1">
                        {([['camry', 'Camry · 4 seats'], ['gmc', 'GMC Yukon · 7 seats']] as const).map(([id, l]) => (
                            <button key={id} type="button" role="radio" aria-checked={car === id} onClick={() => setCar(id)}
                                className={`min-h-[40px] rounded-md px-3 text-[13px] font-semibold transition ${car === id ? 'bg-[#0a1428] text-white' : 'text-gray-700 hover:text-black'}`}>
                                {l}
                            </button>
                        ))}
                    </div>
                </div>

                {GROUPS.map(g => (
                    <fieldset key={g.id} className="border-b border-[#efe7d6] last:border-0">
                        <legend className="px-4 pt-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9a7b3f] sm:px-5">{g.label}</legend>
                        <ul className="pb-2">
                            {TRIPS.filter(t => t.group === g.id).map(t => {
                                const on = !!picked[t.id];
                                const price = car === 'camry' ? t.camry : t.gmc;
                                return (
                                    <li key={t.id} className={`flex items-center gap-3 px-4 py-2.5 sm:px-5 ${on ? 'bg-[#fbf7ee]' : ''}`}>
                                        <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                                            <input type="checkbox" checked={on} onChange={() => toggle(t.id)} className="h-5 w-5 shrink-0 accent-[#0a1428]" />
                                            <span className="min-w-0">
                                                <span className="block text-[15px] font-medium leading-snug">{t.trip}</span>
                                                {t.note && <span className="block text-xs text-gray-500">{t.note}</span>}
                                            </span>
                                        </label>
                                        {on && (t.unit || t.id === 'aisha' || t.id === 'jiranah') && (
                                            <span className="flex shrink-0 items-center gap-1" aria-label={t.unit ? 'Hours' : 'Times'}>
                                                <button type="button" onClick={() => setQty(t.id, picked[t.id] - 1)} className="h-8 w-8 rounded border border-gray-300 text-sm" aria-label="Fewer">−</button>
                                                <span className="w-7 text-center text-sm font-semibold tabular-nums">{picked[t.id]}{t.unit ? 'h' : '×'}</span>
                                                <button type="button" onClick={() => setQty(t.id, picked[t.id] + 1)} className="h-8 w-8 rounded border border-gray-300 text-sm" aria-label="More">+</button>
                                            </span>
                                        )}
                                        <span className="w-20 shrink-0 text-right font-semibold tabular-nums">
                                            {price.toLocaleString('en-US')}
                                            {t.unit && <span className="block text-[10px] font-normal text-gray-500">{t.unit}</span>}
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>
                    </fieldset>
                ))}
            </div>

            {/* Summary */}
            <div className="lg:sticky lg:top-28 lg:self-start">
                <div className="rounded-2xl bg-[#0a1428] p-5 text-white sm:p-6" aria-live="polite">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-gold">Your Makkah plan</p>
                    {lines.length === 0 ? (
                        <p className="mt-4 text-white/60">Tick at least one trip.</p>
                    ) : (
                        <ul className="mt-4 space-y-2 text-sm">
                            {lines.map(t => (
                                <li key={t.id} className="flex justify-between gap-3">
                                    <span className="text-white/80">{t.trip}{picked[t.id] > 1 ? ` ×${picked[t.id]}` : ''}</span>
                                    <span className="shrink-0 tabular-nums">{((car === 'camry' ? t.camry : t.gmc) * picked[t.id]).toLocaleString('en-US')}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                    <div className="mt-5 flex items-baseline justify-between border-t border-white/15 pt-4">
                        <span className="text-sm text-white/60">{carName} · total</span>
                        <span className="font-display text-3xl tabular-nums text-brand-gold">SAR {total.toLocaleString('en-US')}</span>
                    </div>
                    <a
                        href={`https://wa.me/966575806733?text=${encodeURIComponent(message)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={e => { if (!lines.length) { e.preventDefault(); return; } reportLead(message); }}
                        aria-disabled={!lines.length}
                        className={`mt-5 flex min-h-[52px] items-center justify-center rounded-xl px-6 font-bold transition-colors ${lines.length ? 'bg-[#1FAF54] hover:bg-[#1a9a49]' : 'cursor-not-allowed bg-white/10 text-white/40'}`}
                    >
                        Send this plan on WhatsApp
                    </a>
                    <p className="mt-3 text-xs leading-relaxed text-white/50">
                        Prices are for the whole vehicle. We confirm everything in our reply before booking. Card, online and POS payments add 15% VAT.
                        Arriving at Jeddah Airport on a tourist or Umrah visa adds a SAR 90 airport parking fee.
                    </p>
                </div>
            </div>
        </div>
    );
}
