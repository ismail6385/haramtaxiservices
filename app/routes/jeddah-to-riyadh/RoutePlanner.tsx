'use client';

import { useMemo, useState } from 'react';
import { reportLead } from '@/lib/reportLead';

const PICKUPS = ['Jeddah address or hotel', 'Jeddah Airport (KAIA)', 'Makkah hotel'];
const DROPS = ['Riyadh address or hotel', 'Riyadh Airport (KKIA)'];

// Driving time is about 9–10 hours; with prayer, food and fuel stops most trips take 10–11.5 hours door to door.
const MIN_H = 10;
const MAX_H = 11.5;

const field =
    'w-full min-w-0 h-11 rounded-lg border border-gray-300 bg-white px-3 text-[15px] text-gray-900 outline-none transition focus:border-brand-navy focus:ring-2 focus:ring-brand-navy/15';
const label = 'mb-1.5 block text-xs font-semibold text-gray-600';

function addHours(date: string, time: string, h: number) {
    const d = new Date(`${date || '2000-01-01'}T${time || '06:00'}:00`);
    d.setMinutes(d.getMinutes() + Math.round(h * 60));
    return d;
}

const fmtTime = (d: Date) => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

function recommend(pax: number, bags: number) {
    if (pax <= 4 && bags <= 3) return { car: 'Toyota Camry', why: 'Fits up to 4 passengers and about 3 suitcases.' };
    if (pax <= 7 && bags <= 6) return { car: 'GMC Yukon', why: 'Room for up to 7 passengers and their luggage on a long drive.' };
    return { car: 'Van or two vehicles', why: 'More than 7 passengers or a lot of luggage — we suggest the right option in our reply.' };
}

export default function RoutePlanner() {
    const [pickup, setPickup] = useState(PICKUPS[0]);
    const [drop, setDrop] = useState(DROPS[0]);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('06:00');
    const [pax, setPax] = useState(2);
    const [bags, setBags] = useState(2);

    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Riyadh' });
    const early = addHours(date, time, MIN_H);
    const late = addHours(date, time, MAX_H);
    const nextDay = early.getDate() !== addHours(date, time, 0).getDate();
    const rec = recommend(pax, bags);

    const message = useMemo(() => {
        const when = date
            ? `${new Date(date + 'T00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} at ${time}`
            : `date to be confirmed, around ${time}`;
        return [
            'Assalamu alaikum, I would like a price for Jeddah to Riyadh.',
            '',
            `Pickup: ${pickup}`,
            `Drop-off: ${drop}`,
            `Departure: ${when}`,
            `Passengers: ${pax}`,
            `Large bags: ${bags}`,
            `Vehicle: ${rec.car}`,
        ].join('\n');
    }, [pickup, drop, date, time, pax, bags, rec.car]);

    return (
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-[0_30px_70px_-35px_rgba(10,20,40,0.45)] lg:grid-cols-[1.15fr_1fr]">
            {/* Inputs */}
            <div className="p-5 sm:p-7">
                <h2 id="plan" className="font-display text-2xl">Plan your drive</h2>
                <p className="mt-1 text-sm text-gray-500">Pick a departure time to see roughly when you reach Riyadh.</p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="rp-pickup" className={label}>From</label>
                        <select id="rp-pickup" className={field} value={pickup} onChange={e => setPickup(e.target.value)}>
                            {PICKUPS.map(p => <option key={p}>{p}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="rp-drop" className={label}>To</label>
                        <select id="rp-drop" className={field} value={drop} onChange={e => setDrop(e.target.value)}>
                            {DROPS.map(p => <option key={p}>{p}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="rp-date" className={label}>Date</label>
                        <input id="rp-date" type="date" min={today} className={`${field} appearance-none`} value={date} onChange={e => setDate(e.target.value)} />
                    </div>
                    <div>
                        <label htmlFor="rp-time" className={label}>Departure time</label>
                        <input id="rp-time" type="time" className={`${field} appearance-none`} value={time} onChange={e => setTime(e.target.value || '06:00')} />
                    </div>
                    <div>
                        <span className={label} id="rp-pax-l">Passengers</span>
                        <Stepper labelId="rp-pax-l" value={pax} min={1} max={14} onChange={setPax} />
                    </div>
                    <div>
                        <span className={label} id="rp-bags-l">Large suitcases</span>
                        <Stepper labelId="rp-bags-l" value={bags} min={0} max={14} onChange={setBags} />
                    </div>
                </div>
            </div>

            {/* Result */}
            <div className="flex flex-col bg-[#0a1428] p-5 text-white sm:p-7" aria-live="polite">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-gold">Estimated arrival</p>
                <p className="mt-2 font-display text-4xl tabular-nums sm:text-5xl">
                    {fmtTime(early)}<span className="mx-2 text-white/40">–</span>{fmtTime(late)}
                </p>
                <p className="mt-1 text-sm text-white/60">
                    {nextDay ? 'Next day. ' : ''}Leaving {time}, with about 9–10 hours of driving plus stops for prayer, food and fuel.
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">Suggested vehicle</p>
                    <p className="mt-1 text-xl font-semibold">{rec.car}</p>
                    <p className="text-sm text-white/60">{rec.why}</p>
                </div>

                <a
                    href={`https://wa.me/966575806733?text=${encodeURIComponent(message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => reportLead(message)}
                    className="mt-7 flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-6 font-bold transition-colors hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                >
                    Get the fare on WhatsApp
                </a>
                <p className="mt-2 text-center text-xs text-white/45">Times are estimates. Traffic, weather and stops change them.</p>
            </div>
        </div>
    );
}

function Stepper({ labelId, value, min, max, onChange }: { labelId: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
    const btn = 'h-11 w-11 shrink-0 rounded-lg border border-gray-300 text-lg font-semibold text-gray-700 transition hover:border-brand-navy disabled:opacity-40';
    return (
        <div role="group" aria-labelledby={labelId} className="flex items-center gap-2">
            <button type="button" className={btn} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label="Decrease">−</button>
            <output className="min-w-0 flex-1 text-center text-lg font-semibold tabular-nums">{value}</output>
            <button type="button" className={btn} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label="Increase">+</button>
        </div>
    );
}
