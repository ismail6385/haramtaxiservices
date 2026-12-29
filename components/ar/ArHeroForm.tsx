'use client';

import { useId, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { reportLead } from '@/lib/reportLead';
import { AR_WA_NUMBER } from './arData';

const TRIPS = [
    { key: 'airport', label: 'توصيل المطار', pickup: 'مطار جدة (JED)', dropoff: 'فندق في مكة المكرمة' },
    { key: 'city', label: 'بين المدن', pickup: 'مكة المكرمة', dropoff: 'المدينة المنورة' },
    { key: 'umrah', label: 'العمرة والزيارات', pickup: 'فندق في مكة المكرمة', dropoff: 'مواقع الزيارة' },
    { key: 'hourly', label: 'بالساعة', pickup: '', dropoff: '' },
] as const;
type TripKey = (typeof TRIPS)[number]['key'];

const PLACES = [
    'مطار جدة (JED)', 'مطار المدينة المنورة (MED)', 'مطار الرياض (RUH)', 'مطار الدمام (DMM)', 'مطار الطائف (TIF)',
    'فندق في مكة المكرمة', 'فندق في المدينة المنورة', 'جدة', 'مكة المكرمة', 'المدينة المنورة', 'الرياض', 'الطائف',
    'الدمام', 'الخبر', 'العلا', 'أبها', 'محطة قطار الحرمين في مكة', 'محطة قطار الحرمين في المدينة', 'البحرين', 'دبي', 'الدوحة',
];

// Values match the main booking form (lib/supabase.ts); labels are Arabic.
const VEHICLES = [
    { value: '', label: 'أي سيارة — اقترحوا لي' },
    { value: 'Toyota Camry', label: 'سيدان · تويوتا كامري · حتى 4 ركاب' },
    { value: 'Hyundai Staria', label: 'عائلية · هيونداي ستاريا · حتى 7' },
    { value: 'GMC Yukon', label: 'دفع رباعي · جي إم سي يوكن · حتى 7' },
    { value: 'Toyota Hiace', label: 'فان للمجموعات · تويوتا هايس · حتى 11' },
    { value: 'Toyota Coaster', label: 'حافلة صغيرة · تويوتا كوستر · حتى 17' },
];
const SEATS: Record<string, number> = { 'Toyota Camry': 4, 'Hyundai Staria': 7, 'GMC Yukon': 7, 'Toyota Hiace': 11, 'Toyota Coaster': 17 };
const VEHICLE_AR: Record<string, string> = {
    'Toyota Camry': 'تويوتا كامري', 'Hyundai Staria': 'هيونداي ستاريا', 'GMC Yukon': 'جي إم سي يوكن',
    'Toyota Hiace': 'تويوتا هايس', 'Toyota Coaster': 'تويوتا كوستر',
};

const lbl = 'block text-[13px] font-bold text-gray-600 mb-1.5';
const fld = 'w-full h-12 rounded-xl bg-gray-50 border border-gray-200 px-3.5 text-[15px] font-medium text-gray-900 placeholder:text-gray-400 placeholder:font-normal outline-none focus-visible:bg-white focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold';

export default function ArHeroForm() {
    const id = useId();
    const router = useRouter();
    const [trip, setTrip] = useState<TripKey>('airport');
    const [pickup, setPickup] = useState<string>(TRIPS[0].pickup);
    const [dropoff, setDropoff] = useState<string>(TRIPS[0].dropoff);
    const [hours, setHours] = useState('4');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [pax, setPax] = useState('2');
    const [vehicle, setVehicle] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});

    const today = useMemo(() => new Date().toISOString().split('T')[0], []);
    const tripLabel = TRIPS.find(t => t.key === trip)!.label;
    const hourly = trip === 'hourly';
    const seats = vehicle ? SEATS[vehicle] : 0;
    const tooMany = seats > 0 && (parseInt(pax) || 0) > seats;

    const chooseTrip = (k: TripKey) => {
        const t = TRIPS.find(x => x.key === k)!;
        setTrip(k);
        setErrors({});
        setPickup(t.pickup);
        setDropoff(t.dropoff);
    };

    const details = [
        tripLabel,
        hourly && `${hours} ساعات`,
        time && `الاستلام ${time}`,
        `الركاب ${pax}`,
    ].filter(Boolean).join(' · ');

    const waText = [
        'السلام عليكم، أرغب في معرفة سعر رحلة.',
        `نوع الرحلة: ${tripLabel}`,
        `مكان الانطلاق: ${pickup || '___'}`,
        hourly ? `المدة: ${hours} ساعات` : `الوجهة: ${dropoff || '___'}`,
        date && `التاريخ: ${date}`,
        time && `الوقت: ${time}`,
        `عدد الركاب: ${pax}`,
        `السيارة: ${vehicle ? VEHICLE_AR[vehicle] : 'اقترحوا لي'}`,
    ].filter(Boolean).join('\n');
    const waHref = `https://wa.me/${AR_WA_NUMBER}?text=${encodeURIComponent(waText)}`;

    const validate = () => {
        const next: Record<string, string> = {};
        if (!pickup.trim()) next.pickup = 'أضف مكان الانطلاق.';
        if (!hourly && !dropoff.trim()) next.dropoff = 'أضف الوجهة.';
        if (!date) next.date = 'اختر التاريخ.';
        setErrors(next);
        const first = Object.keys(next)[0];
        if (first) document.getElementById(`${id}-${first}`)?.focus();
        return !first;
    };

    const errText = (k: string) => errors[k] && <p id={`${id}-${k}-e`} role="alert" className="mt-1 text-xs font-semibold text-red-700">{errors[k]}</p>;
    const errProps = (k: string) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${id}-${k}-e` : undefined });

    return (
        <form
            aria-label="طلب سعر رحلة تاكسي"
            noValidate
            onSubmit={e => {
                e.preventDefault();
                if (!validate()) return;
                const qs = new URLSearchParams();
                qs.set('pickup', pickup);
                qs.set('dropoff', hourly ? `${pickup} (بالساعة، ${hours} ساعات)` : dropoff);
                qs.set('date', date);
                if (vehicle) qs.set('vehicle', vehicle);
                qs.set('service', details);
                router.push(`/booking?${qs.toString()}`);
            }}
        >
            <div role="group" aria-label="نوع الرحلة" className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-xl bg-gray-100">
                {TRIPS.map(t => (
                    <button key={t.key} type="button" aria-pressed={trip === t.key} onClick={() => chooseTrip(t.key)}
                        className={cn('min-h-[40px] px-2 rounded-lg text-[13px] font-bold leading-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                            trip === t.key ? 'bg-white text-brand-navy shadow-sm' : 'text-gray-600 hover:text-brand-navy')}>
                        {t.label}
                    </button>
                ))}
            </div>

            <datalist id={`${id}-places`}>
                {PLACES.map(p => <option key={p} value={p} />)}
            </datalist>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="min-w-0">
                    <label htmlFor={`${id}-pickup`} className={lbl}>مكان الانطلاق</label>
                    <input id={`${id}-pickup`} list={`${id}-places`} className={fld} value={pickup} onChange={e => setPickup(e.target.value)}
                        placeholder="مطار أو فندق أو مدينة" autoComplete="off" {...errProps('pickup')} />
                    {errText('pickup')}
                </div>
                {hourly ? (
                    <div className="min-w-0">
                        <label htmlFor={`${id}-hours`} className={lbl}>المدة</label>
                        <select id={`${id}-hours`} className={fld} value={hours} onChange={e => setHours(e.target.value)}>
                            {['3', '4', '5', '6', '8', '10', '12'].map(h => <option key={h} value={h}>{h} ساعات</option>)}
                        </select>
                    </div>
                ) : (
                    <div className="min-w-0">
                        <label htmlFor={`${id}-dropoff`} className={lbl}>الوجهة</label>
                        <input id={`${id}-dropoff`} list={`${id}-places`} className={fld} value={dropoff} onChange={e => setDropoff(e.target.value)}
                            placeholder="فندق أو عنوان أو مدينة" autoComplete="off" {...errProps('dropoff')} />
                        {errText('dropoff')}
                    </div>
                )}
            </div>

            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="min-w-0">
                    <label htmlFor={`${id}-date`} className={lbl}>التاريخ</label>
                    <input id={`${id}-date`} type="date" min={today} className={`${fld} appearance-none min-w-0`} value={date} onChange={e => setDate(e.target.value)} {...errProps('date')} />
                    {errText('date')}
                </div>
                <div className="min-w-0">
                    <label htmlFor={`${id}-time`} className={lbl}>الوقت</label>
                    <input id={`${id}-time`} type="time" className={`${fld} appearance-none min-w-0`} value={time} onChange={e => setTime(e.target.value)} />
                </div>
                <div className="min-w-0">
                    <label htmlFor={`${id}-pax`} className={lbl}>عدد الركاب</label>
                    <select id={`${id}-pax`} className={fld} value={pax} onChange={e => setPax(e.target.value)}>
                        {Array.from({ length: 17 }, (_, i) => String(i + 1)).map(n => <option key={n}>{n}</option>)}
                    </select>
                </div>
                <div className="min-w-0">
                    <label htmlFor={`${id}-veh`} className={lbl}>السيارة</label>
                    <select id={`${id}-veh`} className={fld} value={vehicle} onChange={e => setVehicle(e.target.value)}>
                        {VEHICLES.map(v => <option key={v.value} value={v.value}>{v.label}</option>)}
                    </select>
                </div>
            </div>
            {tooMany && (
                <p role="note" className="mt-2 rounded-lg bg-brand-gold-pale px-3 py-2 text-xs text-gray-800">
                    عدد الركاب ({pax}) أكثر مما تتسع له سيارة {VEHICLE_AR[vehicle]} عادةً ({seats}). اختر سيارة أكبر أو اترك الخيار على «أي سيارة».
                </p>
            )}

            <div className="mt-4 grid gap-2 sm:grid-cols-[1.4fr_1fr]">
                <button type="submit"
                    className="min-h-[54px] rounded-xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-black text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2">
                    اطلب السعر ←
                </button>
                <a href={waHref} target="_blank" rel="noopener noreferrer"
                    onClick={e => { if (!validate()) { e.preventDefault(); return; } reportLead(waText); }}
                    className="min-h-[54px] rounded-xl bg-[#1FAF54] hover:bg-[#1a9a49] text-white font-bold inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2">
                    اطلب السعر عبر واتساب
                </a>
            </div>
            <p className="mt-3 text-xs text-gray-500">سيارة خاصة غير مشتركة. نؤكد لك التوفر والسعر قبل رحلتك.</p>
        </form>
    );
}
