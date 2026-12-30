'use client';

import { useMemo, useState } from 'react';
import { reportLead } from '@/lib/reportLead';
import { PACES, type Pace } from './legs';

const DROPS = ['Manama', 'Seef', 'Juffair', 'Muharraq', 'Bahrain International Airport (BAH)', 'Other address in Bahrain'];
const DOCS = ['GCC citizen (national ID)', 'Saudi resident (exit/re-entry visa)', 'Visitor (Bahrain visa or eVisa)', 'Not sure yet'];

const fmt = (h: number) => {
    const day = Math.floor(h / 24);
    const m = Math.round((h % 24) * 60);
    const hh = Math.floor(m / 60) % 24;
    const mm = m % 60;
    const ampm = hh >= 12 ? 'pm' : 'am';
    const h12 = hh % 12 || 12;
    return `${h12}:${String(mm).padStart(2, '0')} ${ampm}${day ? ` (+${day} day)` : ''}`;
};

// Lets the traveller choose how to pace the 1,350 km trip and see rough clock
// times for each day. Border waiting time is never included in the estimate.
export default function PacePlanner() {
    const [pace, setPace] = useState<Pace>('straight');
    const [depart, setDepart] = useState('06:00');
    const [date, setDate] = useState('');
    const [drop, setDrop] = useState(DROPS[0]);
    const [car, setCar] = useState<'Toyota Camry' | 'GMC Yukon'>('GMC Yukon');
    const [pax, setPax] = useState(4);
    const [doc, setDoc] = useState(DOCS[3]);

    const p = PACES.find(x => x.id === pace)!;
    const [dh, dm] = depart.split(':').map(Number);
    const start = (dh || 0) + (dm || 0) / 60;
    const overPax = car === 'Toyota Camry' && pax > 4;

    const message = useMemo(() => [
        'Assalamu alaikum, I would like a quote for a taxi from Makkah to Bahrain.',
        '',
        `• Pace: ${p.t}`,
        `• Date: ${date || ''}`,
        `• Leave Makkah at: ${depart}`,
        `• Drop-off: ${drop}`,
        `• Vehicle: ${car}`,
        `• Passengers: ${pax}`,
        `• Documents: ${doc}`,
        '• Pickup hotel in Makkah: ',
        '• Suitcases: ',
    ].join('\n'), [p, date, depart, drop, car, pax, doc]);

    const field = 'mt-1.5 block min-h-[46px] w-full rounded-lg border border-[#d6dde3] bg-white px-3 text-[15px] outline-none focus-visible:border-[#0a1428] focus-visible:ring-2 focus-visible:ring-brand-gold';
    const label = 'text-[13px] font-semibold text-gray-800';

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
            <div>
                <div role="radiogroup" aria-label="Pace" className="space-y-2">
                    {PACES.map(o => (
                        <button key={o.id} type="button" role="radio" aria-checked={pace === o.id} onClick={() => setPace(o.id)}
                            className={`flex w-full items-center gap-4 rounded-xl border px-4 py-3.5 text-left transition ${pace === o.id ? 'border-[#0a1428] bg-[#0a1428] text-white' : 'border-[#d6dde3] bg-white hover:border-[#0a1428]/50'}`}>
                            <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${pace === o.id ? 'border-brand-gold' : 'border-gray-300'}`}>
                                {pace === o.id && <span className="h-2.5 w-2.5 rounded-full bg-brand-gold" />}
                            </span>
                            <span>
                                <span className="block font-bold">{o.t}</span>
                                <span className={`block text-sm ${pace === o.id ? 'text-white/70' : 'text-gray-500'}`}>{o.s}</span>
                            </span>
                        </button>
                    ))}
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                    <label className="block"><span className={label}>Date</span>
                        <input type="date" value={date} onChange={e => setDate(e.target.value)} className={field} />
                    </label>
                    <label className="block"><span className={label}>Leave Makkah at</span>
                        <input type="time" value={depart} onChange={e => setDepart(e.target.value || '06:00')} className={field} />
                    </label>
                    <label className="col-span-2 block"><span className={label}>Drop-off in Bahrain</span>
                        <select value={drop} onChange={e => setDrop(e.target.value)} className={field}>
                            {DROPS.map(d => <option key={d}>{d}</option>)}
                        </select>
                    </label>
                    <label className="block"><span className={label}>Vehicle</span>
                        <select value={car} onChange={e => setCar(e.target.value as typeof car)} className={field}>
                            <option value="Toyota Camry">Toyota Camry · 4</option>
                            <option value="GMC Yukon">GMC Yukon · 7</option>
                        </select>
                    </label>
                    <label className="block"><span className={label}>Passengers</span>
                        <select value={pax} onChange={e => setPax(Number(e.target.value))} className={field}>
                            {[1, 2, 3, 4, 5, 6, 7].map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                    </label>
                    <label className="col-span-2 block"><span className={label}>Travel documents</span>
                        <select value={doc} onChange={e => setDoc(e.target.value)} className={field}>
                            {DOCS.map(d => <option key={d}>{d}</option>)}
                        </select>
                    </label>
                </div>
                {overPax && <p role="alert" className="mt-3 text-sm font-semibold text-red-700">A Toyota Camry seats up to 4 passengers. Choose the GMC Yukon for 5 to 7.</p>}
            </div>

            <div className="flex flex-col rounded-2xl bg-[#0a1428] p-5 text-white sm:p-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">Your trip, roughly</p>
                <ol className="mt-5 space-y-5">
                    {p.days.map((d, i) => {
                        // Day 2 starts at the first 7:00 am that leaves at least 8 hours of rest.
                        const end1 = start + p.days[0].hours[1];
                        const from = i === 0 ? start : Math.ceil((end1 + 8 - 7) / 24) * 24 + 7;
                        return (
                            <li key={d.label} className="border-l-2 border-brand-gold/60 pl-4">
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Day {i + 1}</p>
                                <p className="mt-1 font-display text-xl">{d.label}</p>
                                <p className="mt-1 text-sm text-white/75">
                                    Leave {fmt(from)} · arrive around {fmt(from + d.hours[0])} to {fmt(from + d.hours[1])}
                                    {d.plusBorder && <span className="text-brand-gold"> + border time</span>}
                                </p>
                            </li>
                        );
                    })}
                </ol>
                {p.days.length > 1 && <p className="mt-4 text-xs text-white/55">Day 2 is shown leaving at 7:00 am; tell us the time you prefer. You arrange your own hotel for the night.</p>}
                <p className="mt-4 text-xs leading-relaxed text-white/55">
                    Times include short prayer and meal stops but not the causeway checks, which vary. The fare is quoted for your trip; an overnight stop changes the quote.
                </p>
                <a href={`https://wa.me/966575806733?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" onClick={() => reportLead(message)}
                    className="mt-6 inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#1FAF54] px-6 font-bold transition-colors hover:bg-[#1a9a49] lg:mt-auto">
                    Get my quote on WhatsApp
                </a>
            </div>
        </div>
    );
}
