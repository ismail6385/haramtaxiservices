import Image from 'next/image';
import Link from 'next/link';
import { CreditCard, Languages, Car, MessageCircle } from 'lucide-react';
import ArHeroForm from './ArHeroForm';
import { AR_PHONE, AR_WA_DEFAULT } from './arData';

// Same approved starting prices as the English hero (lib/routesData.ts).
const ROUTES = [
    { label: 'مطار جدة ← مكة المكرمة', href: '/routes/jeddah-airport-to-makkah', from: 'من 300 ريال' },
    { label: 'مكة المكرمة ← المدينة المنورة', href: '/routes/makkah-to-madinah', from: 'من 400 ريال' },
    { label: 'المدينة المنورة ← مكة المكرمة', href: '/routes/madinah-to-makkah', from: 'من 400 ريال' },
    { label: 'مطار جدة ← المدينة المنورة', href: '/routes/jeddah-airport-to-madinah', from: 'من 400 ريال' },
    { label: 'الرياض ← جدة', href: '/routes/riyadh-to-jeddah', from: 'من 1,500 ريال' },
    { label: 'مكة المكرمة ← الطائف', href: '/routes/makkah-to-taif', from: 'ذهاب وعودة من 500 ريال' },
];

const TRUST = [
    { icon: Car, text: 'سيارة خاصة لك وحدك — غير مشتركة' },
    { icon: CreditCard, text: 'نقبل الدفع بالبطاقة' },
    { icon: Languages, text: 'سائقون يتحدثون الإنجليزية متوفرون' },
];

export default function ArHero() {
    return (
        <section className="relative overflow-hidden bg-brand-navy-dark text-white">
            <div className="absolute inset-0" aria-hidden="true">
                <Image
                    src="/hero-slide-3.webp"
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-[30%_center] opacity-60 lg:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-brand-navy-dark/80 via-brand-navy-dark/85 to-brand-navy-dark lg:bg-gradient-to-l lg:from-brand-navy-dark lg:via-brand-navy-dark/85 lg:to-brand-navy-dark/30" />
            </div>

            <div className="container relative px-4 pt-10 pb-28 md:pt-16 lg:pt-20 lg:pb-32">
                <div className="grid lg:grid-cols-[1fr_minmax(0,560px)] gap-8 lg:gap-12 items-center">
                    <div className="max-w-2xl">
                        <p className="text-sm font-bold text-brand-gold">
                            السعودية · البحرين · قطر · الإمارات · عُمان
                        </p>
                        <h1 className="mt-4 text-[2.1rem] leading-[1.3] sm:text-5xl sm:leading-[1.25] lg:text-[3.2rem] font-display font-black">
                            تاكسي وليموزين خاص مع سائق{' '}
                            <span className="text-brand-gold">في السعودية ودول الخليج</span>
                        </h1>
                        <p className="mt-5 text-base sm:text-lg text-gray-200 leading-loose max-w-xl">
                            توصيل المعتمرين ومن وإلى المطارات وبين المدن بسيارة خاصة من الباب إلى الباب. اطلب سعر رحلتك والسيارة
                            المناسبة لك قبل السفر.
                        </p>

                        <ul className="mt-6 hidden lg:flex flex-col gap-3">
                            {TRUST.map(({ icon: Icon, text }) => (
                                <li key={text} className="flex items-center gap-3 text-[15px] font-semibold text-white">
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10"><Icon className="h-4 w-4 text-brand-gold" aria-hidden="true" /></span>
                                    {text}
                                </li>
                            ))}
                        </ul>
                        <a href={AR_WA_DEFAULT} target="_blank" rel="noopener noreferrer"
                            className="mt-6 hidden lg:inline-flex items-center gap-2 min-h-[44px] font-bold text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                            <MessageCircle className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
                            واتساب <bdi dir="ltr">{AR_PHONE}</bdi>
                        </a>
                    </div>

                    <div id="quote" className="scroll-mt-24 rounded-3xl bg-white text-gray-900 p-4 sm:p-6 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.55)]">
                        <h2 className="text-lg sm:text-xl font-black text-brand-navy">إلى أين تريد الذهاب؟</h2>
                        <p className="mt-0.5 mb-4 text-sm text-gray-500">أخبرنا بتفاصيل الرحلة، ونرسل لك سعر السيارة.</p>
                        <ArHeroForm />
                    </div>
                </div>

                <ul className="mt-6 lg:hidden grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm font-semibold">
                    {TRUST.map(({ icon: Icon, text }) => (
                        <li key={text} className="flex items-center gap-2 text-white">
                            <Icon className="h-4 w-4 text-brand-gold flex-none" aria-hidden="true" />{text}
                        </li>
                    ))}
                    <li>
                        <a href={AR_WA_DEFAULT} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 min-h-[36px] text-white underline underline-offset-4">
                            <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />واتساب <bdi dir="ltr">{AR_PHONE}</bdi>
                        </a>
                    </li>
                </ul>

                <div className="mt-8 lg:mt-12">
                    <h2 className="text-sm font-bold text-gray-300">أشهر المسارات</h2>
                    <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2">
                        {ROUTES.map(r => (
                            <li key={r.href}>
                                <Link href={r.href}
                                    className="flex lg:flex-col items-center lg:items-start justify-between gap-1 h-full min-h-[52px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 hover:border-brand-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                                    <span className="text-sm font-bold text-white">{r.label}</span>
                                    <span className="text-xs font-semibold text-brand-gold whitespace-nowrap">{r.from}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-2 text-xs text-gray-400">الأسعار المبدئية لسيارة سيدان تويوتا كامري. ويعتمد السعر النهائي على نوع السيارة والتاريخ والتوقفات.</p>
                </div>
            </div>
        </section>
    );
}
