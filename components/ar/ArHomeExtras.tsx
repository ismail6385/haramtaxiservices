import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Clock, HelpCircle, Lightbulb, MapPin, Quote, ShieldCheck } from 'lucide-react';
import { AR_FAQS, AR_GUIDES, arWa } from './arData';

/* ------------------------------------------------------------------ المدن والمطارات */

const AREAS = [
    {
        title: 'المدن المقدسة', areas: [
            { n: 'تاكسي وسط مكة المكرمة', s: 'makkah' },
            { n: 'تاكسي المدينة المنورة — منطقة الحرم', s: 'madinah' },
            { n: 'العزيزية والمسفلة', s: 'makkah' },
            { n: 'قباء وأحد', s: 'madinah' },
            { n: 'فنادق المنطقة المركزية بمكة', s: 'makkah' },
        ],
    },
    {
        title: 'المطارات', areas: [
            { n: 'مطار الملك عبدالعزيز الدولي بجدة (JED)', s: 'jeddah' },
            { n: 'مطار الملك خالد الدولي بالرياض (RUH)', s: 'riyadh' },
            { n: 'مطار الأمير محمد بن عبدالعزيز بالمدينة (MED)', s: 'madinah' },
            { n: 'مطار الملك فهد الدولي بالدمام (DMM)', s: 'dammam' },
            { n: 'مطار الطائف (TIF)', s: 'taif' },
        ],
    },
    {
        title: 'المناطق', areas: [
            { n: 'الطائف ومصايفها الجبلية', s: 'taif' },
            { n: 'ينبع', s: 'yanbu' },
            { n: 'تبوك', s: 'tabuk' },
            { n: 'وسط الرياض وأحياء الأعمال', s: 'riyadh' },
            { n: 'الدمام والخبر', s: 'dammam' },
        ],
    },
    {
        title: 'الطرق بين المدن', areas: [
            { n: 'مكة المكرمة ← المدينة المنورة', s: 'makkah' },
            { n: 'جدة ← مكة المكرمة', s: 'makkah' },
            { n: 'الرياض ← مكة المكرمة', s: 'riyadh' },
            { n: 'الهفوف والأحساء', s: 'al-ahsa' },
            { n: 'أبها والمرتفعات الجنوبية', s: 'abha' },
        ],
    },
];

export function ArLocations() {
    return (
        <section className="py-20 bg-white" aria-labelledby="ar-areas">
            <div className="max-w-7xl mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4 space-y-8">
                        <h2 id="ar-areas" className="text-4xl md:text-5xl font-display font-black text-brand-navy leading-[1.25]">
                            المدن والمطارات <br />
                            <span className="text-brand-gold">التي نخدمها</span>
                        </h2>
                        <p className="text-lg text-gray-600 leading-loose">من تبوك إلى أبها، ومن الحرمين الشريفين إلى حدود دول الخليج.</p>
                        <Link href="/locations"
                            className="flex w-full h-12 items-center justify-center gap-2 rounded-xl bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-black text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy">
                            عرض جميع المواقع <MapPin className="w-4 h-4" aria-hidden="true" />
                        </Link>
                    </div>
                    <div className="lg:col-span-8">
                        <div className="grid sm:grid-cols-2 gap-12">
                            {AREAS.map(cat => (
                                <div key={cat.title} className="space-y-6">
                                    <h3 className="text-xl font-black text-brand-navy flex items-center gap-3">
                                        <span className="w-8 h-px bg-brand-gold" /> {cat.title}
                                    </h3>
                                    <div className="flex flex-col gap-3">
                                        {cat.areas.map(area => (
                                            <Link key={area.n} href={`/locations/${area.s}`} className="text-sm font-semibold text-gray-600 hover:text-brand-navy transition-colors flex items-center gap-2 min-h-[32px]">
                                                <span className="w-1.5 h-1.5 rounded-full bg-gray-300 flex-none" /> {area.n}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ الأسئلة الشائعة */

export function ArFAQ() {
    return (
        <section className="py-20 bg-white border-t border-gray-100" id="faq" aria-labelledby="ar-faq">
            <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-[0.8fr_1.2fr] gap-12 items-start">
                <div>
                    <p className="text-sm font-black text-brand-navy mb-3">قبل أن تحجز</p>
                    <h2 id="ar-faq" className="text-3xl md:text-4xl font-display font-bold text-gray-900 leading-snug">
                        الأسئلة الشائعة
                    </h2>
                    <p className="mt-4 text-gray-600 leading-loose">
                        لم تجد إجابتك؟{' '}
                        <a href={arWa('السلام عليكم، لدي سؤال عن الحجز.')} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-navy underline underline-offset-4">
                            اسألنا عبر واتساب
                        </a>.
                    </p>
                </div>
                <div className="divide-y divide-gray-200 border-y border-gray-200">
                    {AR_FAQS.map(f => (
                        <details key={f.question} className="group">
                            <summary className="flex items-start justify-between gap-4 cursor-pointer list-none py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded [&::-webkit-details-marker]:hidden">
                                <h3 className="font-semibold text-gray-900 text-base md:text-lg leading-relaxed">{f.question}</h3>
                                <span aria-hidden="true" className="flex-none mt-0.5 text-xl leading-none text-brand-navy transition-transform group-open:rotate-45">+</span>
                            </summary>
                            <p className="pb-5 -mt-1 text-gray-600 leading-loose">{f.answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ نصائح للمعتمرين */

const TIPS = [
    { icon: MapPin, t: 'نقطة اللقاء', d: 'نرسل لك تفاصيل نقطة اللقاء عبر واتساب قبل موعد الاستلام، لأن ترتيبات صالات المطار قد تتغير.' },
    { icon: Clock, t: 'التخطيط لأوقات الذروة', d: 'تزدحم الطرق القريبة من الحرم في مكة والمدينة قبل الصلاة وبعدها وقد يُغلق بعضها، فخطّط لتنقلك بعيداً عن أوقات الصلاة إن أمكن.' },
    { icon: ShieldCheck, t: 'التحقق من السيارة', d: 'قبل الركوب، تأكد من أن السائق والسيارة يطابقان البيانات التي أرسلناها لك.' },
    { icon: HelpCircle, t: 'جولات الزيارة', d: 'ننصح بحجز جولات الزيارة (جبل أحد ومسجد قباء وغار حراء) في الصباح الباكر لتجنب حرارة الظهيرة والزحام.' },
];

export function ArTips() {
    return (
        <div className="bg-brand-navy-pale/30 rounded-3xl p-8 border border-brand-navy/10 space-y-8">
            <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 bg-brand-navy text-white rounded-2xl flex items-center justify-center flex-none">
                    <Lightbulb className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">نصائح لضيوف الرحمن</h2>
                    <p className="text-brand-navy font-medium">لتكون رحلتك الإيمانية أكثر يسراً</p>
                </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
                {TIPS.map(({ icon: Icon, t, d }) => (
                    <div key={t} className="flex items-start gap-4">
                        <div className="mt-1 bg-white p-2 rounded-lg shadow-sm border border-brand-navy/5 flex-none">
                            <Icon className="w-5 h-5 text-brand-navy" aria-hidden="true" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900 mb-1">{t}</h3>
                            <p className="text-gray-600 text-sm leading-loose">{d}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="pt-4 border-t border-brand-navy/10 flex flex-col sm:flex-row items-center justify-between gap-6">
                <p className="text-sm text-brand-navy-dark font-medium opacity-80 text-center sm:text-start">
                    خدماتنا مصممة لتمنحك راحة البال، فتتفرغ لعبادتك.
                </p>
                <Link href="/booking" className="bg-brand-navy hover:bg-brand-navy-light text-white font-black px-6 py-3 rounded-xl text-sm transition-all whitespace-nowrap">
                    احجز تاكسي العمرة الآن
                </Link>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ رسالتنا */

export function ArMission() {
    return (
        <section className="py-24 bg-white border-t border-gray-100" aria-labelledby="ar-mission">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8 relative">
                        <Quote className="w-20 h-20 text-brand-navy-pale absolute -top-10 -start-6 -z-10 opacity-50 -scale-x-100" aria-hidden="true" />
                        <div className="space-y-4">
                            <div className="inline-block px-4 py-1.5 bg-brand-gold-pale text-brand-gold-dark rounded-full text-sm font-bold">
                                رسالتنا
                            </div>
                            <h2 id="ar-mission" className="text-4xl md:text-5xl font-display font-bold text-gray-900 leading-[1.3]">
                                نخدم <span className="text-brand-navy">السعودية ودول الخليج</span> بأمانة
                            </h2>
                        </div>
                        <div className="space-y-6 text-lg text-gray-600 leading-loose">
                            <p>
                                أسسنا <strong>خدمة تاكسي الحرم</strong> لنجعل تنقّل المعتمرين والزوار واضحاً ومريحاً: سعر معروف قبل الرحلة،
                                وسيارة خاصة لك ولعائلتك، وتواصل سهل عبر واتساب.
                            </p>
                            <p>
                                نؤمن أن رحلتك الإيمانية تبدأ من لحظة وصولك. ومهمتنا أن يكون تنقلك بين جدة ومكة المكرمة والمدينة المنورة،
                                واليوم في أنحاء السعودية ودول الخليج، هادئاً ومريحاً ويليق بضيوف الرحمن.
                            </p>
                            <p>
                                نتشرف بأن نكون جزءاً من رحلتك.
                            </p>
                        </div>
                        <div className="pt-6 border-t border-gray-100 flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-brand-navy flex items-center justify-center text-white font-display font-bold text-xl border-2 border-white shadow-md flex-none">
                                HT
                            </div>
                            <div>
                                <div className="font-display font-bold text-xl text-gray-900">فريق تاكسي الحرم</div>
                                <div className="text-brand-navy font-medium">Haram Taxi Service</div>
                            </div>
                        </div>
                    </div>
                    <div className="relative h-[300px] md:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl group">
                        <Image src="/makkah-haram-night-view.webp" alt="المسجد الحرام في مكة المكرمة ليلاً" width={800} height={600}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-transparent to-transparent opacity-60" />
                        <div className="absolute bottom-8 inset-x-8 text-white">
                            <p className="font-display text-lg md:text-2xl font-bold leading-relaxed">
                                «هدفنا بسيط: أنت تتفرغ لعبادتك، ونحن نهتم بالطريق.»
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ أدلة السفر */

export function ArGuides() {
    return (
        <section className="py-20 bg-gray-50" aria-labelledby="ar-guides">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-12 gap-6">
                    <div>
                        <h2 id="ar-guides" className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-3 leading-snug">أدلة العمرة والسفر في السعودية</h2>
                        <p className="text-xl text-gray-600">نصائح عن التاكسي في مكة، والتوصيل من مطار جدة، وطرق الزيارة.</p>
                    </div>
                    <Link href="/blog" className="hidden md:flex items-center gap-2 text-brand-navy font-semibold hover:text-brand-gold transition-colors">
                        جميع المقالات <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {AR_GUIDES.map(g => (
                        <Link key={g.href} href={g.href} hrefLang="en" className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ring-1 ring-gray-900/5">
                            <div className="relative h-56 overflow-hidden">
                                <Image src={g.image} alt={g.title} width={400} height={250}
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <span className="absolute top-4 start-4 bg-white/95 px-3 py-1 rounded-full text-xs font-bold text-brand-navy shadow-md">المقال بالإنجليزية</span>
                            </div>
                            <div className="p-6 flex flex-1 flex-col">
                                <h3 className="text-xl font-display font-bold text-gray-900 mb-3 group-hover:text-brand-navy transition-colors leading-snug">{g.title}</h3>
                                <p className="text-gray-600 text-sm mb-6 leading-loose flex-1">{g.excerpt}</p>
                                <span className="inline-flex items-center gap-2 text-brand-navy font-semibold text-sm group-hover:text-brand-gold transition-colors">
                                    اقرأ المقال <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
                <div className="mt-10 text-center md:hidden">
                    <Link href="/blog" className="inline-flex items-center gap-2 text-brand-navy font-bold hover:text-brand-gold transition-colors">
                        جميع المقالات <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
