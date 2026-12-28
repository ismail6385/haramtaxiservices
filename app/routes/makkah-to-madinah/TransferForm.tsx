'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';
import { VEHICLES, fareLabel } from './vehicles';
import { reportLead } from '@/lib/reportLead';

const WHATSAPP = '966575806733';

const STOPS = [
    { value: 'rest', label: 'Extra rest or meal stop' },
    { value: 'badr', label: 'Badr detour (request)' },
    { value: 'miqat', label: 'Miqat stop (request)' },
] as const;

const lbl = 'block text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500 mb-1.5';
const fld = 'w-full h-12 rounded-md bg-white border border-gray-300 px-3.5 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function TransferForm() {
    const id = useId();
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('');
    const [bags, setBags] = useState('');
    const [vehicle, setVehicle] = useState('');
    const [stops, setStops] = useState<string[]>([]);
    const [otherStop, setOtherStop] = useState('');
    const [child, setChild] = useState(false);
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [sent, setSent] = useState(false);

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);

    // "Book this" links on vehicle cards use #book-<vehicle>
    useEffect(() => {
        const apply = () => {
            const m = window.location.hash.match(/^#book-(.+)$/);
            if (!m) return;
            const v = decodeURIComponent(m[1]);
            if (VEHICLES.some(x => x.value === v)) {
                setVehicle(v);
                setSent(false);
                document.getElementById('book')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, []);

    const v = VEHICLES.find(x => x.value === vehicle);
    const stopLabels = [...STOPS.filter(s => stops.includes(s.value)).map(s => s.label.replace(' (request)', '')), otherStop && `Other: ${otherStop}`].filter(Boolean) as string[];

    const message = useMemo(() => [
        'Hello Haram Taxi Service, I would like to book a private taxi from Makkah to Madinah.',
        name && `Name: ${name}`,
        `Pickup: ${pickup ? `${pickup}, Makkah` : 'Makkah'}`,
        `Drop-off: ${dropoff ? `${dropoff}, Madinah` : 'Madinah'}`,
        date && `Date: ${date}`,
        time && `Preferred pickup time: ${time}`,
        pax && `Passengers: ${pax}`,
        bags && `Large bags: ${bags}`,
        v && `Vehicle: ${v.name}`,
        stopLabels.length > 0 && `Stop requests (please confirm time and fare): ${stopLabels.join('; ')}`,
        child && 'Child seat: requested — please confirm availability',
    ].filter(Boolean).join('\n'), [name, pickup, dropoff, date, time, pax, bags, v, stopLabels, child]);

    const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

    // Hand-off to the existing booking form (reads pickup, dropoff, date, vehicle, service)
    const qs = new URLSearchParams({
        pickup: pickup ? `${pickup}, Makkah` : 'Makkah',
        dropoff: dropoff ? `${dropoff}, Madinah` : 'Madinah',
    });
    if (date) qs.set('date', date);
    if (vehicle) qs.set('vehicle', vehicle);
    qs.set('service', ['Makkah to Madinah transfer', time && `Pickup ${time}`, bags && `Bags: ${bags}`, stopLabels.length > 0 && `Stop requests: ${stopLabels.join(', ')}`, child && 'Child seat requested'].filter(Boolean).join(' · '));

    if (sent) {
        return (
            <div role="status" aria-live="polite" className="py-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#1FAF54]">WhatsApp opened</p>
                <h3 className="mt-3 font-serif text-2xl font-bold">Your transfer request is ready to send</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">
                    Press send in WhatsApp. We reply with availability and the confirmed fare{stopLabels.length ? ', including any time or charge for the stops you asked for' : ''}.
                    Nothing is booked until you accept it.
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

    return (
        <form
            aria-labelledby={`${id}-h`}
            noValidate
            onSubmit={e => {
                e.preventDefault();
                if (!date) {
                    setError('Please choose a travel date so we can check availability.');
                    document.getElementById(`${id}-dt`)?.focus();
                    return;
                }
                setError('');
                reportLead(message);
                window.open(waHref, '_blank', 'noopener,noreferrer');
                setSent(true);
            }}
        >
            <h3 id={`${id}-h`} className="font-serif text-2xl sm:text-[1.7rem] font-bold leading-tight">Check your fare</h3>

            <div className="mt-5 grid md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor={`${id}-pu`} className={lbl}>Pickup in Makkah</label>
                    <input id={`${id}-pu`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Hotel name or address" />
                </div>
                <div>
                    <label htmlFor={`${id}-do`} className={lbl}>Drop-off in Madinah</label>
                    <input id={`${id}-do`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)} placeholder="Hotel name or address" />
                </div>
            </div>

            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                    <label htmlFor={`${id}-dt`} className={lbl}>Date *</label>
                    <input id={`${id}-dt`} type="date" min={today} className={fld} value={date}
                        onChange={e => { setDate(e.target.value); setError(''); }}
                        aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} />
                </div>
                <div>
                    <label htmlFor={`${id}-tm`} className={lbl}>Pickup time</label>
                    <input id={`${id}-tm`} type="time" className={fld} value={time} onChange={e => setTime(e.target.value)} />
                </div>
                <div>
                    <label htmlFor={`${id}-px`} className={lbl}>Passengers</label>
                    <select id={`${id}-px`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>
                        <option value="">Select</option>
                        {['1', '2', '3', '4', '5', '6', '7', '8–11', '12–17', '18+'].map(x => <option key={x} value={x}>{x}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor={`${id}-bg`} className={lbl}>Large bags</label>
                    <select id={`${id}-bg`} className={fld} value={bags} onChange={e => setBags(e.target.value)}>
                        <option value="">Select</option>
                        {['None', '1–2', '3–5', '6', '7–10', '11–15', 'More than 15'].map(x => <option key={x} value={x}>{x}</option>)}
                    </select>
                </div>
            </div>

            <div className="mt-4">
                <label htmlFor={`${id}-vh`} className={lbl}>Vehicle</label>
                <select id={`${id}-vh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                    <option value="">Suggest one for us</option>
                    {VEHICLES.map(x => <option key={x.value} value={x.value}>{x.name} · {x.pax} pax · {x.bags} bags · {fareLabel(x)}</option>)}
                </select>
            </div>

            <fieldset className="mt-5">
                <legend className={lbl}>Optional stops — requests, confirmed with your fare</legend>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                    {STOPS.map(s => (
                        <label key={s.value} className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[36px]">
                            <input type="checkbox" checked={stops.includes(s.value)}
                                onChange={e => setStops(ss => (e.target.checked ? [...ss, s.value] : ss.filter(x => x !== s.value)))}
                                className="w-4 h-4 accent-brand-navy" />
                            {s.label}
                        </label>
                    ))}
                    <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer min-h-[36px]">
                        <input type="checkbox" checked={child} onChange={e => setChild(e.target.checked)} className="w-4 h-4 accent-brand-navy" />
                        Child seat needed
                    </label>
                </div>
                <label htmlFor={`${id}-os`} className="sr-only">Other stop</label>
                <input id={`${id}-os`} className={`${fld} mt-3`} value={otherStop} onChange={e => setOtherStop(e.target.value)} placeholder="Any other stop? (optional)" />
            </fieldset>

            <div className="mt-4">
                <label htmlFor={`${id}-nm`} className={lbl}>Your name <span className="normal-case tracking-normal font-normal">(optional)</span></label>
                <input id={`${id}-nm`} className={fld} value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
            </div>

            {error && <p id={`${id}-err`} role="alert" className="mt-4 text-sm font-semibold text-red-700">{error}</p>}

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button type="submit"
                    className="sm:flex-[2] min-h-[52px] rounded-md bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    Send on WhatsApp
                </button>
                <Link href={`/booking?${qs.toString()}`}
                    className="sm:flex-1 min-h-[52px] rounded-md border border-brand-navy text-brand-navy font-semibold inline-flex items-center justify-center hover:bg-brand-navy hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                    Use the booking form
                </Link>
            </div>
            <p className="mt-3 text-xs text-gray-500">
                Starting fares are per vehicle for a direct transfer. Stops, season and exact addresses can change the final fare, which is confirmed before you book.
            </p>
        </form>
    );
}
