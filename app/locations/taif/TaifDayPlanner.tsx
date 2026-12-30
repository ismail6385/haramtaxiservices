'use client';

import { useMemo, useState } from 'react';
import { reportLead } from '@/lib/reportLead';
import { ROADS, STARTS, STOPS, type Start } from './taifTrips';

type Car = 'camry' | 'gmc';

// Visitor picks where the day starts, the car, the stops and the road.
// Shows the approved fare and hands the whole plan to WhatsApp.
export default function TaifDayPlanner() {
    const [start, setStart] = useState<Start>('makkah');
    const [car, setCar] = useState<Car>('camry');
    const [hours, setHours] = useState(4);
    const [stops, setStops] = useState<string[]>(['hada', 'roses']);
    const [road, setRoad] = useState<(typeof ROADS)[number]['id']>('any');
    const [date, setDate] = useState('');

    const s = STARTS.find(x => x.id === start)!;
    const rate = (car === 'camry' ? s.camry : s.gmc) ?? 0;
    const total = s.unit ? rate * hours : rate;
    const carName = car === 'camry' ? 'Toyota Camry' : 'GMC Yukon';
    const toggle = (id: string) => setStops(p => (p.includes(id) ? p.filter(x => x !== id) : [...p, id]));

    const message = useMemo(() => {
        const names = STOPS.filter(x => stops.includes(x.id)).map(x => x.t);
        return [
            'Assalamu alaikum, I would like to book a Taif trip:',
            '',
            `• ${s.label} (${s.sub.toLowerCase()})${s.unit ? `, ${hours} hours` : ''}`,
            `• Vehicle: ${carName}`,
            `• Places: ${names.length ? names.join(', ') : 'please suggest'}`,
            start !== 'taif' ? `• Road: ${ROADS.find(r => r.id === road)!.t}` : '',
            `• Price shown on website: SAR ${total.toLocaleString('en-US')}`,
            `• Date: ${date || ''}`,
            '• Pickup hotel / address: ',
            '• Passengers: ',
        ].filter(Boolean).join('\n');
    }, [s, hours, carName, stops, start, road, total, date]);

    const href = `https://wa.me/966575806733?text=${encodeURIComponent(message)}`;

    return (
        <div className="overflow-hidden rounded-3xl border border-[#d9e2d6] bg-white shadow-[0_20px_60px_-30px_rgba(10,20,40,0.35)]">
            <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr]">
                <div className="space-y-7 p-5 sm:p-7">
                    {/* 1. start */}
                    <fieldset>
                        <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4d6b4a]">1 · Where does your day start?</legend>
                        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                            {STARTS.map(o => (
                                <button key={o.id} type="button" aria-pressed={start === o.id} onClick={() => setStart(o.id)}
                                    className={`rounded-xl border px-4 py-3 text-left transition ${start === o.id ? 'border-[#0a1428] bg-[#0a1428] text-white' : 'border-[#dfe6dc] hover:border-[#0a1428]/40'}`}>
                                    <span className="block text-sm font-bold">{o.label}</span>
                                    <span className={`block text-xs ${start === o.id ? 'text-white/70' : 'text-gray-500'}`}>{o.sub}</span>
                                </button>
                            ))}
                        </div>
                    </fieldset>

                    {/* 2. car */}
                    <fieldset>
                        <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4d6b4a]">2 · Vehicle</legend>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                            {([['camry', 'Toyota Camry', 'up to 4 passengers'], ['gmc', 'GMC Yukon', 'up to 7 passengers']] as const).map(([id, t, d]) => (
                                <button key={id} type="button" aria-pressed={car === id} onClick={() => setCar(id)}
                                    className={`rounded-xl border px-4 py-3 text-left transition ${car === id ? 'border-[#0a1428] bg-[#0a1428] text-white' : 'border-[#dfe6dc] hover:border-[#0a1428]/40'}`}>
                                    <span className="block text-sm font-bold">{t}</span>
                                    <span className={`block text-xs ${car === id ? 'text-white/70' : 'text-gray-500'}`}>{d}</span>
                                </button>
                            ))}
                        </div>
                        {start === 'taif' && (
                            <div className="mt-3 flex items-center gap-3">
                                <span className="text-sm text-gray-600">Hours</span>
                                <div className="flex items-center rounded-lg border border-[#dfe6dc]">
                                    <button type="button" aria-label="Fewer hours" onClick={() => setHours(h => Math.max(1, h - 1))} className="h-10 w-10 text-lg font-bold">−</button>
                                    <span className="w-10 text-center font-semibold tabular-nums" aria-live="polite">{hours}</span>
                                    <button type="button" aria-label="More hours" onClick={() => setHours(h => Math.min(12, h + 1))} className="h-10 w-10 text-lg font-bold">+</button>
                                </div>
                            </div>
                        )}
                    </fieldset>

                    {/* 3. stops */}
                    <fieldset>
                        <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4d6b4a]">3 · Places you want to see</legend>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {STOPS.map(o => {
                                const on = stops.includes(o.id);
                                return (
                                    <button key={o.id} type="button" aria-pressed={on} onClick={() => toggle(o.id)} title={o.s}
                                        className={`min-h-[40px] rounded-full border px-4 text-sm font-semibold transition ${on ? 'border-[#4d6b4a] bg-[#4d6b4a] text-white' : 'border-[#dfe6dc] text-gray-700 hover:border-[#4d6b4a]'}`}>
                                        {on ? '✓ ' : '+ '}{o.t}
                                    </button>
                                );
                            })}
                        </div>
                    </fieldset>

                    {/* 4. road + date */}
                    {start !== 'taif' && (
                        <fieldset>
                            <legend className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4d6b4a]">4 · Which road up the mountain?</legend>
                            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                                {ROADS.map(r => (
                                    <button key={r.id} type="button" aria-pressed={road === r.id} onClick={() => setRoad(r.id)}
                                        className={`rounded-xl border px-4 py-3 text-left transition ${road === r.id ? 'border-[#4d6b4a] bg-[#eef3ec]' : 'border-[#dfe6dc] hover:border-[#4d6b4a]'}`}>
                                        <span className="block text-sm font-bold">{r.t}</span>
                                        <span className="block text-xs text-gray-500">{r.s}</span>
                                    </button>
                                ))}
                            </div>
                        </fieldset>
                    )}
                    <label className="block">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4d6b4a]">Date (optional)</span>
                        <input type="date" value={date} onChange={e => setDate(e.target.value)}
                            className="mt-2 block min-h-[44px] w-full rounded-xl border border-[#dfe6dc] px-3 text-sm sm:w-64" />
                    </label>
                </div>

                {/* summary */}
                <div className="flex flex-col bg-[#0a1428] p-5 text-white sm:p-7">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">Your Taif day</p>
                    <p className="mt-4 font-display text-5xl tabular-nums">SAR {total.toLocaleString('en-US')}</p>
                    <p className="mt-2 text-sm text-white/70">
                        {s.unit ? `SAR ${rate} ${s.unit} × ${hours} hours, ` : 'Return trip, '}{carName}, whole vehicle.
                    </p>
                    <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-white/80">
                        <li>Start: <span className="text-white">{s.label}</span></li>
                        <li>Places: <span className="text-white">{STOPS.filter(x => stops.includes(x.id)).map(x => x.t).join(', ') || 'we can suggest'}</span></li>
                        {start !== 'taif' && <li>Road: <span className="text-white">{ROADS.find(r => r.id === road)!.t}</span></li>}
                    </ul>
                    <p className="mt-5 text-xs leading-relaxed text-white/55">
                        Waiting time, extra hours and payment terms are confirmed in your quotation. Card, online and POS payments add 15% VAT.
                    </p>
                    <a href={href} target="_blank" rel="noopener noreferrer" onClick={() => reportLead(message)}
                        className="mt-6 inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-6 font-bold transition-colors hover:bg-[#1a9a49] lg:mt-auto">
                        Send this plan on WhatsApp
                    </a>
                </div>
            </div>
        </div>
    );
}
