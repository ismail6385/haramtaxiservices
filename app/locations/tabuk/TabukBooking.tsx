'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

const TRIPS: Record<string, { label: string; dest?: string }> = {
    airport: { label: 'Tabuk Airport (TUU)' },
    city: { label: 'Within Tabuk' },
    neom: { label: 'NEOM area', dest: 'NEOM — ' },
    alula: { label: 'AlUla', dest: 'AlUla' },
    disah: { label: 'Wadi Disah', dest: 'Wadi Disah' },
    haql: { label: 'Haql / coast', dest: 'Haql' },
    jordan: { label: 'Jordan border', dest: 'Halat Ammar border' },
    intercity: { label: 'Other city' },
};

// Values match the main booking form (lib/supabase.ts)
const VEHICLES = [
    { value: '', label: 'Suggest one for us' },
    { value: 'Toyota Camry', label: 'Sedan — Toyota Camry' },
    { value: 'GMC Yukon', label: 'SUV — GMC Yukon' },
    { value: 'Hyundai Staria', label: 'Family van — Hyundai Staria' },
    { value: 'Toyota Hiace', label: 'Group van — Toyota Hiace' },
];

const lbl = 'block text-[13px] font-semibold text-gray-800 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => String(a + i));

export default function TabukBooking() {
    const id = useId();
    const [trip, setTrip] = useState('airport');
    const [pickup, setPickup] = useState('Prince Sultan bin Abdulaziz Airport (TUU)');
    const [dest, setDest] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [ret, setRet] = useState(false);
    const [retDate, setRetDate] = useState('');
    const [retTime, setRetTime] = useState('');
    const [adults, setAdults] = useState('2');
    const [children, setChildren] = useState('0');
    const [childSeat, setChildSeat] = useState(false);
    const [bags, setBags] = useState('2');
    const [bagSize, setBagSize] = useState('Mixed sizes');
    const [vehicle, setVehicle] = useState('');
    const [flight, setFlight] = useState('');
    const [neomSite, setNeomSite] = useState('');
    const [neomAuth, setNeomAuth] = useState('');
    const [border, setBorder] = useState('Drop-off at the Saudi border');
    const [jordanDest, setJordanDest] = useState('');
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [sent, setSent] = useState(false);

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const kids = parseInt(children) || 0;
    const total = (parseInt(adults) || 0) + kids;

    const chooseTrip = (k: string) => {
        setTrip(k);
        setSent(false);
        if (k === 'airport') { setPickup('Prince Sultan bin Abdulaziz Airport (TUU)'); setDest(''); }
        else {
            if (/airport/i.test(pickup)) setPickup('Tabuk');
            setDest(TRIPS[k].dest === 'NEOM — ' ? '' : TRIPS[k].dest ?? '');
        }
    };

    // Section CTAs link to #book-<trip>
    useEffect(() => {
        const apply = () => {
            const m = window.location.hash.match(/^#book-([a-z]+)$/);
            if (m && TRIPS[m[1]]) {
                chooseTrip(m[1]);
                document.getElementById('book')?.scrollIntoView({ block: 'start' });
            }
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const destination = trip === 'neom' ? (neomSite ? `NEOM — ${neomSite}` : 'NEOM (exact site to confirm)') : dest;

    const message = useMemo(() => [
        'Hello Haram Taxi Service, I would like a quote for private transport in Tabuk.',
        `Trip: ${TRIPS[trip].label}`,
        `Pickup: ${pickup}`,
        `Destination: ${destination || '___'}`,
        date && `Date: ${date}`,
        time && `Pickup time: ${time}`,
        trip === 'airport' && flight && `Flight number: ${flight}`,
        trip === 'neom' && neomAuth && `Site access / authorisation: ${neomAuth}`,
        trip === 'jordan' && `Border: ${border}${border.startsWith('Continue') && jordanDest ? ` — ${jordanDest}` : ''}`,
        ret ? `Return journey: yes${retDate ? ` — ${retDate}` : ''}${retTime ? ` at ${retTime}` : ''}` : 'Return journey: no',
        `Passengers: ${total} (adults ${adults}${kids ? `, children ${children}` : ''})`,
        childSeat && 'Child seat: requested — please confirm availability',
        `Bags: ${bags} (${bagSize})`,
        `Vehicle preference: ${vehicle || 'please suggest'}`,
        name && `Name: ${name}`,
        phone && `Phone: ${phone}`,
    ].filter(Boolean).join('\n'),
    [trip, pickup, destination, date, time, flight, neomAuth, border, jordanDest, ret, retDate, retTime, total, adults, kids, children, childSeat, bags, bagSize, vehicle, name, phone]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    const qs = new URLSearchParams();
    if (pickup) qs.set('pickup', pickup);
    if (destination) qs.set('dropoff', destination);
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', [
        `Tabuk — ${TRIPS[trip].label}`,
        time && `Pickup ${time}`,
        trip === 'airport' && flight && `Flight ${flight}`,
        trip === 'neom' && neomAuth && `Access: ${neomAuth}`,
        trip === 'jordan' && border,
        ret && `Return${retDate ? ` ${retDate}` : ''}${retTime ? ` ${retTime}` : ''}`,
        `Passengers ${total}`,
        childSeat && 'Child seat requested',
        `Bags ${bags} (${bagSize})`,
    ].filter(Boolean).join(' · '));

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold">Your Tabuk trip request is ready</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We check the route and vehicle availability and reply with a quote and service details.
                    Nothing is booked until you accept.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <a href={waHref} target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-md bg-[#1FAF54] text-white font-bold hover:bg-[#1a9a49]">
                        WhatsApp didn’t open? Try again
                    </a>
                    <button type="button" onClick={() => setSent(false)}
                        className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-md border border-gray-300 font-semibold hover:border-brand-navy">
                        Edit details
                    </button>
                </div>
            </div>
        );
    }

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    return (
        <form
            aria-label="Tabuk transport quote request"
            noValidate
            className="space-y-4"
            onSubmit={e => {
                e.preventDefault();
                const next: Record<string, string> = {};
                if (!pickup.trim()) next.pickup = 'Add a pickup location.';
                if (trip === 'neom' ? !neomSite.trim() : !dest.trim()) next[trip === 'neom' ? 'neom' : 'dest'] = trip === 'neom' ? 'Add the exact NEOM destination or site name.' : 'Add a destination.';
                if (!date) next.date = 'Choose a travel date.';
                if (ret && retDate && date && retDate < date) next.retDate = 'Return date must be after the outbound date.';
                setErrors(next);
                const first = Object.keys(next)[0];
                if (first) { document.getElementById(`${id}-${first}`)?.focus(); return; }
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <fieldset>
                <legend className={lbl}>Trip type</legend>
                <div className="flex flex-wrap gap-1.5">
                    {Object.entries(TRIPS).map(([k, t]) => (
                        <button key={k} type="button" aria-pressed={trip === k} onClick={() => chooseTrip(k)}
                            className={cn('px-3 min-h-[36px] rounded-md border text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                                trip === k ? 'bg-brand-navy text-white border-brand-navy' : 'bg-white border-gray-300 hover:border-brand-navy')}>
                            {t.label}
                        </button>
                    ))}
                </div>
            </fieldset>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-pickup`} className={lbl}>Pickup location *</label>
                    <input id={`${id}-pickup`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Hotel, home or airport" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                {trip === 'neom' ? (
                    <div>
                        <label htmlFor={`${id}-neom`} className={lbl}>Exact NEOM destination *</label>
                        <input id={`${id}-neom`} className={fld} value={neomSite} onChange={e => setNeomSite(e.target.value)} placeholder="e.g. hotel in Sharma, NEOM Bay Airport, site name" {...errProps('neom')} />
                        {errText('neom')}
                    </div>
                ) : (
                    <div>
                        <label htmlFor={`${id}-dest`} className={lbl}>Destination *</label>
                        <input id={`${id}-dest`} className={fld} value={dest} onChange={e => setDest(e.target.value)} placeholder={trip === 'airport' ? 'Your hotel or address' : 'Hotel, address or place'} {...errProps('dest')} />
                        {errText('dest')}
                    </div>
                )}
            </div>

            {trip === 'airport' && (
                <div>
                    <label htmlFor={`${id}-fl`} className={lbl}>Flight number <span className="font-normal text-gray-500">(optional)</span></label>
                    <input id={`${id}-fl`} className={fld} value={flight} onChange={e => setFlight(e.target.value)} placeholder="e.g. SV 1234 — we confirm the meeting point" />
                </div>
            )}
            {trip === 'neom' && (
                <div>
                    <label htmlFor={`${id}-auth`} className={lbl}>Site access</label>
                    <select id={`${id}-auth`} className={fld} value={neomAuth} onChange={e => setNeomAuth(e.target.value)}>
                        <option value="">Select</option>
                        <option>Public location (hotel, airport, visitor area)</option>
                        <option>Restricted site — I have authorisation from my host</option>
                        <option>Restricted site — authorisation not yet arranged</option>
                        <option>Not sure</option>
                    </select>
                    <p className="mt-1 text-xs text-gray-500">We can’t arrange permits or guarantee entry to restricted sites.</p>
                </div>
            )}
            {trip === 'jordan' && (
                <div className="space-y-3">
                    <fieldset>
                        <legend className={lbl}>Border plan</legend>
                        <div className="grid sm:grid-cols-2 gap-2">
                            {['Drop-off at the Saudi border', 'Continue into Jordan (ask first)'].map(o => (
                                <label key={o} className={cn('flex items-center gap-2 rounded-md border px-3 min-h-[46px] text-sm cursor-pointer focus-within:ring-2 focus-within:ring-brand-gold',
                                    border === o ? 'border-brand-navy bg-brand-gold-pale font-semibold' : 'border-gray-300 bg-white')}>
                                    <input type="radio" name={`${id}-border`} checked={border === o} onChange={() => setBorder(o)} className="accent-brand-navy" />
                                    {o}
                                </label>
                            ))}
                        </div>
                    </fieldset>
                    {border.startsWith('Continue') && (
                        <div>
                            <label htmlFor={`${id}-jd`} className={lbl}>Jordan-side destination</label>
                            <input id={`${id}-jd`} className={fld} value={jordanDest} onChange={e => setJordanDest(e.target.value)} placeholder="e.g. Aqaba, Petra, Amman" />
                            <p className="mt-1 text-xs text-gray-500">Only possible if vehicle permissions and driver eligibility are confirmed. Passports and visas are the traveller’s responsibility.</p>
                        </div>
                    )}
                </div>
            )}

            <div className="grid grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-date`} className={lbl}>Date *</label>
                    <input id={`${id}-date`} type="date" min={today} className={fld} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div>
                    <label htmlFor={`${id}-tm`} className={lbl}>Pickup time</label>
                    <input id={`${id}-tm`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
            </div>

            <div className="grid grid-cols-2 rounded-md border border-gray-300 overflow-hidden" role="radiogroup" aria-label="One-way or return">
                {([['One-way', false], ['Return', true]] as const).map(([l, v]) => (
                    <label key={l} className={cn('min-h-[44px] flex items-center justify-center text-sm font-semibold cursor-pointer focus-within:ring-2 focus-within:ring-inset focus-within:ring-brand-gold',
                        ret === v ? 'bg-brand-navy text-white' : 'bg-white hover:bg-gray-50')}>
                        <input type="radio" name={`${id}-ret`} checked={ret === v} onChange={() => setRet(v)} className="sr-only" />
                        {l}
                    </label>
                ))}
            </div>
            {ret && (
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label htmlFor={`${id}-retDate`} className={lbl}>Return date</label>
                        <input id={`${id}-retDate`} type="date" min={date || today} className={fld} value={retDate} onChange={e => setRetDate(e.target.value)} {...errProps('retDate')} />
                        {errText('retDate')}
                    </div>
                    <div>
                        <label htmlFor={`${id}-rt`} className={lbl}>Return time</label>
                        <input id={`${id}-rt`} type="time" className={fld} value={retTime} onChange={e => setRetTime(e.target.value)} />
                    </div>
                </div>
            )}

            <details className="group rounded-md border border-gray-200 bg-white" open>
                <summary className="cursor-pointer select-none px-4 min-h-[44px] flex items-center justify-between text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-md">
                    Passengers, luggage &amp; vehicle <span className="text-gray-500 font-normal">{total} pax · {bags} bags</span>
                </summary>
                <div className="px-4 pb-4 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label htmlFor={`${id}-ad`} className={lbl}>Adults</label>
                            <select id={`${id}-ad`} className={fld} value={adults} onChange={e => setAdults(e.target.value)}>{range(1, 15).map(v => <option key={v}>{v}</option>)}</select>
                        </div>
                        <div>
                            <label htmlFor={`${id}-ch`} className={lbl}>Children</label>
                            <select id={`${id}-ch`} className={fld} value={children} onChange={e => setChildren(e.target.value)}>{range(0, 8).map(v => <option key={v}>{v}</option>)}</select>
                        </div>
                    </div>
                    {kids > 0 && (
                        <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[36px]">
                            <input type="checkbox" checked={childSeat} onChange={e => setChildSeat(e.target.checked)} className="w-4 h-4 accent-brand-navy" />
                            Child seat needed (subject to availability)
                        </label>
                    )}
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <label htmlFor={`${id}-bg`} className={lbl}>Bags</label>
                            <select id={`${id}-bg`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>{range(0, 20).map(v => <option key={v}>{v}</option>)}</select>
                        </div>
                        <div>
                            <label htmlFor={`${id}-bs`} className={lbl}>Bag size</label>
                            <select id={`${id}-bs`} className={fld} value={bagSize} onChange={e => setBagSize(e.target.value)}>
                                {['Cabin bags only', 'Mixed sizes', 'Mostly large suitcases', 'Bulky items'].map(v => <option key={v}>{v}</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label htmlFor={`${id}-vh`} className={lbl}>Vehicle preference</label>
                        <select id={`${id}-vh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                            {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                        </select>
                    </div>
                    {(trip === 'disah') && vehicle === 'Toyota Camry' && (
                        <p role="note" className="rounded-md bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">A sedan isn’t suited to the unpaved tracks inside Wadi Disah. We’ll confirm a suitable drop-off point.</p>
                    )}
                </div>
            </details>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                    <label htmlFor={`${id}-nm`} className={lbl}>Name</label>
                    <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
                </div>
                <div>
                    <label htmlFor={`${id}-ph`} className={lbl}>Contact number</label>
                    <input id={`${id}-ph`} type="tel" inputMode="tel" className={fld} value={phone} onChange={e => setPhone(e.target.value)} autoComplete="tel" placeholder="+966…" />
                </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <button type="submit"
                    className="min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Request a Quote on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="min-h-[52px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="text-xs text-gray-500">A quote request, not an instant booking. We confirm availability first.</p>
        </form>
    );
}
