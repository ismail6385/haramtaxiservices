import Image from 'next/image';
import Link from 'next/link';
import { Plane, Route, Moon, Clock, Globe2, CreditCard, Languages, Car, MessageCircle, BadgeCheck } from 'lucide-react';
import { AR_PHONE, arWa } from './arData';

/* Same approved prices as components/HomeSections.tsx. Anything not approved stays "اطلب السعر". */

const SERVICES = [
    { icon: Plane, title: 'التوصيل من وإلى المطار', text: 'استقبال وتوصيل في مطارات جدة والمدينة المنورة والرياض والدمام وغيرها من مطارات المملكة.', href: '/services/airport-transfers' },
    { icon: Route, title: 'التنقل بين المدن', text: 'مكة ↔ المدينة وجدة والطائف والرياض والرحلات الطويلة بسيارة خاصة.', href: '/services/intercity-taxi' },
    { icon: Moon, title: 'العمرة والزيارات', text: 'التنقل بين جدة ومكة المكرمة والمدينة المنورة، مع جولات الزيارة في المدينتين.', href: '/services/umrah-taxi' },
    { icon: Clock, title: 'سيارة مع سائق بالساعة', text: 'سيارة وسائق لعدة ساعات — للاجتماعات أو التسوق أو يوم كامل من الزيارات.', href: '/services/hourly-chauffeur' },
    { icon: Globe2, title: 'الرحلات إلى دول الخليج', text: 'رحلات إلى البحرين وقطر والإمارات وغيرها، حسب المسار وتصاريح السيارة.', href: '/gcc-cross-border-taxi' },
];

const ROUTES = [
    { from: 'مطار جدة', to: 'مكة المكرمة', meta: 'نحو ساعة إلى ساعة ونصف', price: '300 ريال', note: 'كامري · جي إم سي من 450 ريالاً', href: '/routes/jeddah-airport-to-makkah', featured: true },
    { from: 'مكة المكرمة', to: 'المدينة المنورة', meta: 'نحو 435–450 كم · 4–5 ساعات', price: '400 ريال', note: 'كامري · ستاريا 550 · جي إم سي 1,000', href: '/routes/makkah-to-madinah', featured: true },
    { from: 'المدينة المنورة', to: 'مكة المكرمة', meta: 'نحو 435–450 كم · 4–5 ساعات', price: '400 ريال', note: 'كامري · ستاريا 550 · جي إم سي 1,000', href: '/routes/madinah-to-makkah' },
    { from: 'مطار جدة', to: 'المدينة المنورة', meta: 'رحلة لمسافة طويلة', price: '400 ريال', note: 'كامري · جي إم سي من 1,000 ريال', href: '/routes/jeddah-airport-to-madinah' },
    { from: 'مكة المكرمة', to: 'الزيارات', meta: 'جولة في معالم مكة', price: '250 ريالاً', note: 'كامري · جي إم سي من 450 ريالاً', href: '/services/makkah-ziyarat' },
    { from: 'الرياض', to: 'جدة', meta: 'رحلة يوم كامل', price: '1,500 ريال', note: 'كامري · جي إم سي من 2,500 ريال', href: '/routes/riyadh-to-jeddah' },
];

const FLEET = [
    { name: 'تويوتا كامري', type: 'سيدان', seats: 'حتى 4 ركاب', img: '/toyota-camry-taxi-sedan.webp', href: '/fleet/toyota-camry', from: 'من 130 ريالاً' },
    { name: 'هيونداي ستاريا', type: 'سيارة عائلية', seats: 'حتى 7 ركاب', img: '/hyundai-staria-family-taxi.webp', href: '/fleet/hyundai-staria', from: 'مكة ↔ المدينة من 550 ريالاً' },
    { name: 'جي إم سي يوكن', type: 'دفع رباعي', seats: 'حتى 7 ركاب', img: '/gmc-yukon-xl-taxi.webp', href: '/fleet/gmc-yukon', from: 'من 250 ريالاً' },
    { name: 'تويوتا هايس', type: 'فان للمجموعات', seats: 'حتى 11 راكباً', img: '/toyota-hiace-commuter-van.webp', href: '/fleet/toyota-hiace', from: 'اطلب السعر' },
    { name: 'تويوتا كوستر', type: 'حافلة صغيرة', seats: 'حتى 17 راكباً', img: '/toyota-coaster-minibus.webp', href: '/fleet/toyota-coaster', from: 'اطلب السعر' },
];

const STEPS = [
    { t: 'أرسل تفاصيل رحلتك', d: 'استخدم نموذج طلب السعر أو واتساب. أخبرنا بمكان الانطلاق والوجهة والتاريخ والوقت وعدد الركاب والحقائب.' },
    { t: 'استلم السعر', d: 'نتحقق من المسار وتوفر السيارة، ثم نرسل لك سعر رحلتك.' },
    { t: 'أكّد وسافر', d: 'وافق على السعر لتأكيد الحجز. نرسل لك بيانات السائق والسيارة بعد تحديدهما.' },
];

const TRUST = [
    { icon: Car, t: 'سيارة خاصة غير مشتركة', d: 'السيارة محجوزة لك ولمجموعتك فقط.' },
    { icon: BadgeCheck, t: 'السعر قبل السفر', d: 'ترى السعر أولاً، ولا يُعتمد أي حجز قبل موافقتك.' },
    { icon: CreditCard, t: 'نقبل الدفع بالبطاقة', d: 'نتفق على تفاصيل الدفع عند الحجز.' },
    { icon: Languages, t: 'سائقون يتحدثون الإنجليزية', d: 'متوفرون عند الطلب — اذكر ذلك عند الحجز.' },
];

const h2 = 'text-3xl md:text-[2.5rem] font-display font-black text-brand-navy leading-[1.3]';
const kicker = 'text-sm font-black text-[#8A6A00]';
const more = 'font-bold text-brand-navy underline-offset-4 hover:underline min-h-[44px] inline-flex items-center';

export default function ArHomeSections() {
    return (
        <>
            {/* ============================== الخدمات */}
            <section className="bg-white pt-14 pb-16 md:pt-20" aria-labelledby="ar-services">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div className="max-w-2xl">
                            <p className={kicker}>خدماتنا</p>
                            <h2 id="ar-services" className={`${h2} mt-3`}>نقل خاص لكل مرحلة من رحلتك</h2>
                        </div>
                        <Link href="/services" className={more}>جميع الخدمات ←</Link>
                    </div>
                    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {SERVICES.map(({ icon: Icon, title, text, href }) => (
                            <li key={href}>
                                <Link href={href} className="group flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 transition-colors hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold-pale text-brand-navy"><Icon className="h-5 w-5" aria-hidden="true" /></span>
                                    <h3 className="mt-5 text-lg font-black text-brand-navy">{title}</h3>
                                    <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{text}</p>
                                    <span className="mt-4 text-sm font-bold text-brand-navy group-hover:underline underline-offset-4">اعرف المزيد ←</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== المسارات والأسعار */}
            <section className="bg-gray-50 py-16 md:py-20" aria-labelledby="ar-routes">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="max-w-2xl">
                        <p className={kicker}>أشهر المسارات</p>
                        <h2 id="ar-routes" className={`${h2} mt-3`}>الأسعار المبدئية لأكثر المسارات طلباً</h2>
                        <p className="mt-4 text-gray-600 leading-loose">
                            الأسعار للسيارة كاملة وليست للشخص. ويعتمد السعر النهائي على نوع السيارة والتاريخ وأي توقفات إضافية،
                            ونؤكده لك قبل السفر.
                        </p>
                    </div>
                    <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {ROUTES.map(r => (
                            <li key={r.href} className={`flex flex-col rounded-2xl p-6 ${r.featured ? 'bg-brand-navy text-white' : 'bg-white border border-gray-200'}`}>
                                <h3 className={`text-xl font-black leading-snug ${r.featured ? 'text-white' : 'text-brand-navy'}`}>
                                    {r.from} <span aria-hidden="true" className="text-brand-gold">←</span><span className="sr-only"> إلى </span> {r.to}
                                </h3>
                                <p className={`mt-1 text-sm ${r.featured ? 'text-white/70' : 'text-gray-500'}`}>{r.meta}</p>
                                <p className="mt-5 flex items-baseline gap-2">
                                    <span className={`text-sm font-bold ${r.featured ? 'text-white/70' : 'text-gray-500'}`}>من</span>
                                    <span className={`text-3xl font-black ${r.featured ? 'text-brand-gold' : 'text-brand-navy'}`}>{r.price}</span>
                                </p>
                                <p className={`text-xs ${r.featured ? 'text-white/70' : 'text-gray-500'}`}>{r.note}</p>
                                <div className="mt-6 grid grid-cols-2 gap-2">
                                    <a href={arWa(`السلام عليكم، أرغب في معرفة سعر رحلة من ${r.from} إلى ${r.to}.`)} target="_blank" rel="noopener noreferrer"
                                        className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#1FAF54] px-3 text-sm font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                        واتساب
                                    </a>
                                    <Link href={r.href}
                                        className={`inline-flex min-h-[46px] items-center justify-center rounded-xl px-3 text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold ${r.featured ? 'bg-white text-brand-navy hover:bg-brand-gold' : 'border border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white'}`}>
                                        تفاصيل المسار
                                    </Link>
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-x-6">
                        <Link href="/routes" className={more}>جميع المسارات ←</Link>
                        <Link href="/pricing" className={more}>دليل الأسعار ←</Link>
                    </div>
                </div>
            </section>

            {/* ============================== السيارات */}
            <section className="bg-white py-16 md:py-20" aria-labelledby="ar-fleet">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                        <div className="max-w-2xl">
                            <p className={kicker}>السيارات</p>
                            <h2 id="ar-fleet" className={`${h2} mt-3`}>اختر السيارة المناسبة لمجموعتك</h2>
                            <p className="mt-4 text-gray-600 leading-loose">من سيارة سيدان لشخصين إلى حافلة صغيرة لمجموعة كاملة. جميع السيارات حسب التوفر في تاريخ رحلتك.</p>
                        </div>
                        <Link href="/fleet" className={more}>قارن بين جميع السيارات ←</Link>
                    </div>
                    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                        {FLEET.map(v => (
                            <li key={v.href}>
                                <Link href={v.href} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 hover:border-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <div className="relative aspect-[4/3] bg-gray-100">
                                        <Image src={v.img} alt={`${v.name} — ${v.type} للتوصيل الخاص في السعودية`} fill
                                            sizes="(min-width:1024px) 20vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
                                    </div>
                                    <div className="flex flex-1 flex-col p-5">
                                        <p className="text-xs font-bold text-[#8A6A00]">{v.type}</p>
                                        <h3 className="mt-1 text-lg font-black text-brand-navy">{v.name}</h3>
                                        <p className="mt-1 text-sm text-gray-600">{v.seats}</p>
                                        <p className="mt-auto pt-4 text-sm font-bold text-brand-navy">{v.from}</p>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ============================== طريقة الحجز + لماذا نحن */}
            <section className="bg-brand-navy text-white py-16 md:py-20" aria-labelledby="ar-how">
                <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
                    <div>
                        <p className="text-sm font-black text-brand-gold">طريقة الحجز</p>
                        <h2 id="ar-how" className="mt-3 text-3xl md:text-[2.5rem] font-display font-black leading-[1.3]">احجز في ثلاث خطوات</h2>
                        <ol className="mt-8 space-y-6">
                            {STEPS.map((s, i) => (
                                <li key={s.t} className="flex gap-5">
                                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-brand-gold font-black text-brand-navy">{i + 1}</span>
                                    <div>
                                        <h3 className="text-lg font-black">{s.t}</h3>
                                        <p className="mt-1 text-white/75 leading-relaxed">{s.d}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                        <div className="mt-8 flex flex-col sm:flex-row gap-3">
                            <a href="#quote" className="inline-flex min-h-[50px] items-center justify-center rounded-xl bg-brand-gold px-6 font-black text-brand-navy hover:bg-brand-gold-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                اطلب السعر
                            </a>
                            <a href={arWa('السلام عليكم، أرغب في معرفة سعر رحلة.')} target="_blank" rel="noopener noreferrer"
                                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#1FAF54] px-6 font-bold text-white hover:bg-[#1a9a49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
                                <MessageCircle className="h-5 w-5" aria-hidden="true" /> واتساب <bdi dir="ltr">{AR_PHONE}</bdi>
                            </a>
                        </div>
                    </div>
                    <div>
                        <p className="text-sm font-black text-brand-gold">لماذا تحجز معنا</p>
                        <h2 className="mt-3 text-3xl md:text-[2.5rem] font-display font-black leading-[1.3]">واضح وخاص وبسيط</h2>
                        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                            {TRUST.map(({ icon: Icon, t, d }) => (
                                <li key={t} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                                    <Icon className="h-6 w-6 text-brand-gold" aria-hidden="true" />
                                    <h3 className="mt-3 font-black">{t}</h3>
                                    <p className="mt-1 text-sm text-white/70 leading-relaxed">{d}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </>
    );
}
