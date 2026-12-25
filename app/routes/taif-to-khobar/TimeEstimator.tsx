'use client';

import { useId, useState } from 'react';

// Driving-time range for the route, in minutes (≈ 11–12 hours without stops)
const DRIVE_MIN = 11 * 60;
const DRIVE_MAX = 12 * 60;

const PACES = [
    { value: 'light', label: 'Prayer breaks only', stopMinutes: 60 },
    { value: 'standard', label: 'Prayers + a meal', stopMinutes: 120 },
    { value: 'relaxed', label: 'Relaxed, extra rest', stopMinutes: 180 },
] as const;

function fmtDuration(min: number) {
    const h = Math.floor(min / 60);
    const m = min % 60;
    return m ? `${h} h ${m} min` : `${h} h`;
}

function fmtClock(startMin: number, add: number) {
    const total = startMin + add;
    const day = Math.floor(total / 1440);
    const t = ((total % 1440) + 1440) % 1440;
    const h = Math.floor(t / 60);
    const m = Math.round(t % 60 / 15) * 15;
    const hh = (m === 60 ? h + 1 : h) % 24;
    const mm = m === 60 ? 0 : m;
    const ampm = hh < 12 ? 'am' : 'pm';
    const h12 = hh % 12 === 0 ? 12 : hh % 12;
    return `${h12}:${String(mm).padStart(2, '0')} ${ampm}${day > 0 ? ' (next day)' : ''}`;
}

export default function TimeEstimator() {
    const id = useId();
    const [departure, setDeparture] = useState('06:00');
    const [pace, setPace] = useState<(typeof PACES)[number]['value']>('standard');

    const p = PACES.find(x => x.value === pace)!;
    const [hh, mm] = departure.split(':').map(Number);
    const start = (Number.isFinite(hh) ? hh : 6) * 60 + (Number.isFinite(mm) ? mm : 0);
    const totalMin = DRIVE_MIN + p.stopMinutes;
    const totalMax = DRIVE_MAX + p.stopMinutes;

    // Bar proportions (of the longest possible day)
    const scale = DRIVE_MAX + 180;

    return (
        <div className="bg-white rounded-lg border border-brand-navy/10 p-6 sm:p-8">
            <div className="grid sm:grid-cols-2 gap-5">
                <div>
                    <label htmlFor={`${id}-dep`} className="block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5">Leave Taif at</label>
                    <input id={`${id}-dep`} type="time" value={departure} onChange={e => setDeparture(e.target.value)}
                        className="w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold" />
                </div>
                <fieldset>
                    <legend className="block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5">Pace</legend>
                    <div className="flex flex-col gap-1.5">
                        {PACES.map(x => (
                            <label key={x.value} className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
                                <input type="radio" name={`${id}-pace`} checked={pace === x.value} onChange={() => setPace(x.value)} className="w-4 h-4 accent-brand-navy" />
                                {x.label} <span className="text-gray-400">· ~{fmtDuration(x.stopMinutes)} of stops</span>
                            </label>
                        ))}
                    </div>
                </fieldset>
            </div>

            <div className="mt-7" aria-hidden>
                <div className="flex h-4 rounded-full overflow-hidden bg-gray-100">
                    <div className="bg-brand-navy" style={{ width: `${(DRIVE_MIN / scale) * 100}%` }} />
                    <div className="bg-brand-navy/40" style={{ width: `${((DRIVE_MAX - DRIVE_MIN) / scale) * 100}%` }} />
                    <div className="bg-brand-gold motion-safe:transition-all motion-safe:duration-300" style={{ width: `${(p.stopMinutes / scale) * 100}%` }} />
                </div>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-gray-500">
                    <span><span className="inline-block w-2.5 h-2.5 rounded-sm bg-brand-navy mr-1.5 align-middle" />Driving, 11–12 h</span>
                    <span><span className="inline-block w-2.5 h-2.5 rounded-sm bg-brand-gold mr-1.5 align-middle" />Stops</span>
                </div>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-brand-navy/10 pt-5" aria-live="polite">
                <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-gray-500">Total time on the road</dt>
                    <dd className="mt-1 font-serif text-xl sm:text-2xl font-bold">{fmtDuration(totalMin)} – {fmtDuration(totalMax)}</dd>
                </div>
                <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-gray-500">Rough arrival window</dt>
                    <dd className="mt-1 font-serif text-xl sm:text-2xl font-bold">{fmtClock(start, totalMin)} – {fmtClock(start, totalMax)}</dd>
                </div>
            </dl>
            <p className="mt-4 text-xs text-gray-500">
                An estimate only. Traffic around Riyadh, roadworks, weather and your actual stops all change the arrival time.
            </p>
        </div>
    );
}
