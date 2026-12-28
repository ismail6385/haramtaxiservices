'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { FARES, MADINAH_PICKUPS, sar } from './options';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';
const lbl = 'block text-[12px] font-bold uppercase tracking-[0.14em] text-gray-600 mb-1.5';
const fld = 'w-full h-12 rounded-lg bg-white border border-[#DCD3C2] px-3 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-gray-900 focus-visible:ring-2 focus-visible:ring-brand-gold aria-[invalid=true]:border-red-600';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function IhramQuote() {
    const id = useId();
    const [route, setRoute] = useState<'direct' | 'badr'>('direct');
    const [pickup, setPickup] = useState(MADINAH_PICKUPS[0]);
    const [hotel, setHotel] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('2');
    const [bags, setBags] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [miqat, setMiqat] = useState(true);
    const [notes, setNotes] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => {
        const n = new Date();
        return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    }, []);
    const v = FARES.find(f => f.value === vehicle);
    const fare = v ? v[route] : null;
    const tooMany = v && (parseInt(pax) || 1) > v.pax;

    useEffect(() => {
        const apply = () => {
            const h = window.location.hash;
            if (h === '#via-badr') setRoute('badr');
            else if (h === '#direct') setRoute('direct');
            else {
                const m = h.match(/^#veh-(\d)$/);
                if (!m || !FARES[+m[1]]) return;
                setVehicle(FARES[+m[1]].value);
            }
            document.getElementById('quote')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const routeLabel = route === 'badr' ? 'Via Badr (Ziyarat stop)' : 'Direct';
    const message = [
        'Hello Haram Taxi Service, I would like a quote for a private taxi from Madinah to Makkah.',
        `Route: ${routeLabel}`,
        `Pickup: ${pickup || '___'}`,
        `Makkah hotel: ${hotel || '___'}`,
        `Date: ${date || '___'}${time ? ` at ${time}` : ''}`,
        `Passengers: ${pax} · Bags: ${bags}`,
        `Vehicle: ${vehicle || 'please suggest'}`,
        `Stop at Miqat Dhul Hulayfah: ${miqat ? 'Yes' : 'No'}`,
        notes && `Notes: ${notes}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', /madinah|med\)/i.test(pickup) ? pickup : `${pickup}, Madinah`);
    qs.set('dropoff', hotel ? `${hotel}, Makkah` : 'Makkah hotel');
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', ['Madinah to Makkah', routeLabel, miqat && 'Miqat stop', time && `Pickup ${time}`, notes, `Passengers ${pax}`, `Bags ${bags}`].filter(Boolean).join(' · '));

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    const tab = (active: boolean) =>
        `min-h-[44px] rounded-md px-3 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold ${active ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-white'}`;

    if (sent) {
        return (
            <div role="status" aria-live="polite">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-gray-900">Your Madinah → Makkah details are ready</h3>
                <p className="mt-2 text-gray-700">Press send in WhatsApp. We reply with the price for your vehicle — nothing is booked until you accept it.</p>
                <div className="mt-5 flex flex-col gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49]">WhatsApp didn’t open? Try again</a>
                    <button type="button" onClick={() => setSent(false)} className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-gray-300 px-6 font-semibold hover:border-gray-900">Edit details</button>
                </div>
            </div>
        );
    }

    return (
        <form
            aria-label="Madinah to Makkah quote request"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup in Madinah.';
                if (!date) next.date = 'Choose a travel date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
            className="space-y-3"
        >
            <div role="group" aria-label="Route" className="grid grid-cols-2 gap-1 rounded-lg bg-[#EFE8DA] p-1">
                <button type="button" aria-pressed={route === 'direct'} onClick={() => setRoute('direct')} className={tab(route === 'direct')}>Direct</button>
                <button type="button" aria-pressed={route === 'badr'} onClick={() => setRoute('badr')} className={tab(route === 'badr')}>Via Badr</button>
            </div>

            <datalist id={`${id}-med`}>{MADINAH_PICKUPS.map(p => <option key={p} value={p} />)}</datalist>
            <div className="grid gap-3 sm:grid-cols-2">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>From — Madinah</label>
                    <input id={`${id}-pickup`} list={`${id}-med`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} autoComplete="off" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                <div>
                    <label htmlFor={`${id}-hotel`} className={lbl}>To — Makkah hotel</label>
                    <input id={`${id}-hotel`} className={fld} value={hotel} onChange={e => setHotel(e.target.value)} placeholder="Hotel name or area" autoComplete="off" />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Date</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-time`} className={lbl}>Pickup time</label>
                    <input id={`${id}-time`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                    <label htmlFor={`${id}-pax`} className={lbl}>Passengers</label>
                    <select id={`${id}-pax`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>{range(1, 17).map(n => <option key={n}>{n}</option>)}</select>
                </div>
                <div>
                    <label htmlFor={`${id}-bags`} className={lbl}>Bags</label>
                    <select id={`${id}-bags`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>{range(0, 20).map(n => <option key={n}>{n}</option>)}</select>
                </div>
                <div className="col-span-2 sm:col-span-1">
                    <label htmlFor={`${id}-veh`} className={lbl}>Vehicle</label>
                    <select id={`${id}-veh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        <option value="">Suggest one</option>
                        {FARES.map(f => <option key={f.value} value={f.value}>{f.name} (up to {f.pax})</option>)}
                    </select>
                </div>
            </div>
            {tooMany && (
                <p role="note" className="rounded-lg bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">{pax} passengers is more than a {v!.name} usually seats ({v!.pax}). We’ll suggest a larger vehicle.</p>
            )}

            <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-lg border border-[#DCD3C2] bg-white px-3 py-3 focus-within:ring-2 focus-within:ring-brand-gold">
                <input type="checkbox" checked={miqat} onChange={e => setMiqat(e.target.checked)} className="mt-0.5 h-5 w-5 accent-gray-900" />
                <span className="text-sm text-gray-800"><strong>Stop at Miqat Dhul Hulayfah</strong> (Abyar Ali) to enter Ihram — just outside Madinah, on the way.</span>
            </label>
            <div>
                <label htmlFor={`${id}-notes`} className={lbl}>Notes</label>
                <input id={`${id}-notes`} className={fld} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Elderly passenger, child seat, flight…" />
            </div>

            <p aria-live="polite" className="rounded-lg bg-gray-900 px-4 py-3 text-sm text-white">
                {fare ? (
                    <>{v!.name}, {route === 'badr' ? 'via Badr' : 'direct'}: from <strong className="text-brand-gold">{sar(fare)}</strong> per vehicle</>
                ) : v ? (
                    <>{v.name} {route === 'badr' ? 'via Badr ' : ''}is quoted on request.</>
                ) : (
                    <>{route === 'badr' ? 'Via Badr' : 'Direct'}: Camry from <strong className="text-brand-gold">{sar(route === 'badr' ? 500 : 400)}</strong> · GMC Yukon from <strong className="text-brand-gold">{sar(route === 'badr' ? 1200 : 1000)}</strong></>
                )}
            </p>

            <div className="grid gap-2 sm:grid-cols-[1.3fr_1fr]">
                <button type="submit" className="min-h-[52px] rounded-lg bg-[#1FAF54] hover:bg-[#1a9a49] px-6 text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Get my WhatsApp quote
                </button>
                <Link href={`/booking?${qs.toString()}`} className="flex min-h-[52px] items-center justify-center rounded-lg border-2 border-gray-900 px-6 font-bold text-gray-900 hover:bg-gray-900 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Booking form
                </Link>
            </div>
            <p className="text-xs text-gray-600">A quote request, not a booking. Child seats are subject to availability.</p>
        </form>
    );
}
