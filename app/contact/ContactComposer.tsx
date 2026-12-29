'use client';

import { useMemo, useState } from 'react';
import { reportLead } from '@/lib/reportLead';

const WA_NUMBER = '966575806733';
const VEHICLES = ['Not sure — suggest one', 'Toyota Camry (sedan)', 'GMC Yukon (SUV)', 'Hyundai Staria (van)'];

const field =
    'w-full min-w-0 h-11 rounded-lg border border-white/15 bg-white/[0.06] px-3 text-[15px] text-white placeholder:text-white/40 outline-none transition focus:border-brand-gold focus:bg-white/10';
const label = 'block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55 mb-1.5';

// Builds the WhatsApp message as the visitor types and shows it as a chat bubble,
// so they can see exactly what will be sent before WhatsApp opens.
export default function ContactComposer() {
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('2');
    const [bags, setBags] = useState('2');
    const [vehicle, setVehicle] = useState(VEHICLES[0]);
    const [note, setNote] = useState('');
    const [touched, setTouched] = useState(false);

    const ready = pickup.trim().length > 1 && dropoff.trim().length > 1;

    const message = useMemo(() => {
        const when = [date && new Date(date + 'T00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }), time].filter(Boolean).join(' at ');
        return [
            'Assalamu alaikum, I would like a price for a private transfer.',
            '',
            `Pickup: ${pickup.trim() || '…'}`,
            `Drop-off: ${dropoff.trim() || '…'}`,
            `Date & time: ${when || 'to be confirmed'}`,
            `Passengers: ${pax}`,
            `Luggage: ${bags} large bag${bags === '1' ? '' : 's'}`,
            `Vehicle: ${vehicle}`,
            ...(note.trim() ? [`Notes: ${note.trim()}`] : []),
        ].join('\n');
    }, [pickup, dropoff, date, time, pax, bags, vehicle, note]);

    const href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Riyadh' });

    return (
        <div className="rounded-2xl border border-white/10 bg-[#0b1630]/80 backdrop-blur p-4 sm:p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]">
            <div className="flex items-baseline justify-between gap-3 mb-4">
                <h2 className="font-display text-xl text-white">Write your request</h2>
                <span className="text-[11px] uppercase tracking-[0.14em] text-brand-gold">Opens in WhatsApp</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label htmlFor="cc-pickup" className={label}>Pickup</label>
                    <input id="cc-pickup" className={field} placeholder="e.g. Jeddah Airport, Terminal 1" value={pickup} onChange={e => setPickup(e.target.value)} autoComplete="off" />
                </div>
                <div>
                    <label htmlFor="cc-drop" className={label}>Drop-off</label>
                    <input id="cc-drop" className={field} placeholder="e.g. hotel name in Makkah" value={dropoff} onChange={e => setDropoff(e.target.value)} autoComplete="off" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div className="min-w-0">
                        <label htmlFor="cc-date" className={label}>Date</label>
                        <input id="cc-date" type="date" min={today} className={`${field} appearance-none [color-scheme:dark]`} value={date} onChange={e => setDate(e.target.value)} />
                    </div>
                    <div className="min-w-0">
                        <label htmlFor="cc-time" className={label}>Time</label>
                        <input id="cc-time" type="time" className={`${field} appearance-none [color-scheme:dark]`} value={time} onChange={e => setTime(e.target.value)} />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div className="min-w-0">
                        <label htmlFor="cc-pax" className={label}>Passengers</label>
                        <select id="cc-pax" className={field} value={pax} onChange={e => setPax(e.target.value)}>
                            {Array.from({ length: 12 }, (_, i) => String(i + 1)).map(n => <option key={n} value={n} className="text-black">{n}</option>)}
                        </select>
                    </div>
                    <div className="min-w-0">
                        <label htmlFor="cc-bags" className={label}>Large bags</label>
                        <select id="cc-bags" className={field} value={bags} onChange={e => setBags(e.target.value)}>
                            {Array.from({ length: 11 }, (_, i) => String(i)).map(n => <option key={n} value={n} className="text-black">{n}</option>)}
                        </select>
                    </div>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="cc-vehicle" className={label}>Vehicle</label>
                    <select id="cc-vehicle" className={field} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        {VEHICLES.map(v => <option key={v} value={v} className="text-black">{v}</option>)}
                    </select>
                </div>
                <div className="sm:col-span-2">
                    <label htmlFor="cc-note" className={label}>Anything else <span className="normal-case tracking-normal text-white/35">(optional)</span></label>
                    <input id="cc-note" className={field} placeholder="Flight number, child seat request, extra stop…" value={note} onChange={e => setNote(e.target.value)} maxLength={300} />
                </div>
            </div>

            {/* Live preview of the message */}
            <div className="mt-5 rounded-xl bg-[#0e1b14] p-3 sm:p-4" aria-live="polite">
                <p className="text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">Message preview</p>
                <div className="ml-auto max-w-[95%] rounded-lg rounded-tr-none bg-[#1f5c3a] px-3 py-2 text-[13px] leading-relaxed text-white/95 whitespace-pre-line break-words">
                    {message}
                </div>
            </div>

            {touched && !ready && (
                <p role="alert" className="mt-3 text-sm text-amber-300">Add a pickup and a drop-off so we can price the trip.</p>
            )}

            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={e => {
                    if (!ready) { e.preventDefault(); setTouched(true); return; }
                    reportLead(message);
                }}
                className="mt-4 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#1FAF54] px-6 font-bold text-white transition-colors hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1630]"
            >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.23 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.7C5.8.7.7 5.8.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.25 0 11.35-5.1 11.35-11.35 0-3.03-1.18-5.88-3.32-8.02" /></svg>
                Send to WhatsApp
            </a>
            <p className="mt-2 text-center text-xs text-white/45">Nothing is booked until we reply with a price and you confirm it.</p>
        </div>
    );
}
