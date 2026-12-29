import Link from 'next/link';
import { Car, CreditCard, Facebook, Globe, Instagram, Languages, Mail, MapPin } from 'lucide-react';
import ArHeroForm from './ArHeroForm';
import { AR_EMAIL, AR_FOOTER_COLUMNS, AR_PHONE, AR_WA_DEFAULT } from './arData';

function WhatsAppGlyph({ className = '' }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
            <path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );
}

const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

export default function ArFooter() {
    const year = new Date().getFullYear();
    return (
        <footer className="bg-gray-950 text-gray-300" aria-labelledby="ar-footer-heading">
            <h2 id="ar-footer-heading" className="sr-only">تذييل الموقع</h2>

            {/* شريط طلب السعر */}
            <div className="bg-brand-gold text-brand-navy">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                    <div>
                        <p className="text-sm font-black text-brand-navy/70">اعرف السعر</p>
                        <p className="mt-2 text-3xl md:text-4xl font-display font-black leading-snug">تخطط لرحلة في السعودية أو دول الخليج؟</p>
                        <p className="mt-3 text-brand-navy/80 font-medium max-w-md leading-loose">أخبرنا بالمسار والتاريخ وعدد الركاب، ونرسل لك سعر السيارة قبل الحجز.</p>
                        <a href={AR_WA_DEFAULT} target="_blank" rel="noopener noreferrer"
                            className="mt-6 inline-flex min-h-[48px] items-center gap-2 font-bold text-brand-navy underline decoration-2 underline-offset-4 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy rounded">
                            <WhatsAppGlyph className="h-5 w-5 text-[#128C3E]" /> واتساب <bdi dir="ltr">{AR_PHONE}</bdi>
                        </a>
                    </div>
                    <div className="rounded-3xl bg-white text-gray-900 p-4 sm:p-6 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.45)]">
                        <p className="text-lg sm:text-xl font-black text-brand-navy">إلى أين تريد الذهاب؟</p>
                        <p className="mt-0.5 mb-4 text-sm text-gray-500">سيارة خاصة من الباب إلى الباب، والسعر يُؤكَّد قبل السفر.</p>
                        <ArHeroForm />
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid gap-10 lg:grid-cols-[1.3fr_3.7fr]">
                    <div>
                        <Link href="/ar" className={`inline-flex items-center gap-3 ${focus}`}>
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy"><Car className="h-7 w-7 text-brand-gold" aria-hidden="true" /></span>
                            <span className="text-2xl font-display font-black text-white">تاكسي <span className="text-brand-gold">الحرم</span></span>
                        </Link>
                        <p className="mt-5 text-sm leading-loose text-gray-400 max-w-sm">
                            تاكسي خاص وسيارات مع سائق في أنحاء السعودية ودول الخليج — رحلات العمرة، والاستقبال من المطارات، والتنقل بين
                            المدن والرحلات العابرة للحدود. نؤكد لك السعر قبل السفر.
                        </p>
                        <ul className="mt-6 space-y-3 text-sm">
                            <li>
                                <a href={AR_WA_DEFAULT} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-3 min-h-[40px] text-white font-semibold hover:text-[#25D366] ${focus}`}>
                                    <WhatsAppGlyph className="h-5 w-5 text-[#25D366]" /> <bdi dir="ltr">{AR_PHONE}</bdi>
                                    <span className="text-xs font-normal text-gray-500">واتساب واتصال</span>
                                </a>
                            </li>
                            <li>
                                <a href={`mailto:${AR_EMAIL}`} className={`inline-flex items-center gap-3 min-h-[40px] text-white font-semibold hover:text-brand-gold break-all ${focus}`}>
                                    <Mail className="h-5 w-5 text-brand-gold flex-none" aria-hidden="true" /> <bdi dir="ltr">{AR_EMAIL}</bdi>
                                </a>
                            </li>
                            <li className="flex items-center gap-3 min-h-[40px] text-gray-400">
                                <MapPin className="h-5 w-5 text-brand-gold flex-none" aria-hidden="true" /> نخدم السعودية ودول الخليج
                            </li>
                        </ul>
                        <ul className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
                            <li className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-gray-300">
                                <CreditCard className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" /> نقبل الدفع بالبطاقة
                            </li>
                            <li className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-gray-300">
                                <Languages className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" /> سائقون يتحدثون الإنجليزية
                            </li>
                        </ul>
                        <div className="mt-6 flex items-center gap-2">
                            <a href="https://www.facebook.com/haramtaxiservice" target="_blank" rel="noopener noreferrer" aria-label="تاكسي الحرم على فيسبوك"
                                className={`flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/30 ${focus}`}>
                                <Facebook className="h-4 w-4" aria-hidden="true" />
                            </a>
                            <a href="https://www.instagram.com/haramtaxiservice" target="_blank" rel="noopener noreferrer" aria-label="تاكسي الحرم على إنستغرام"
                                className={`flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/30 ${focus}`}>
                                <Instagram className="h-4 w-4" aria-hidden="true" />
                            </a>
                        </div>
                    </div>

                    <nav aria-label="روابط التذييل" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
                        {AR_FOOTER_COLUMNS.map(col => (
                            <div key={col.title}>
                                <h3 className="text-sm font-black text-white">{col.title}</h3>
                                <ul className="mt-4 space-y-1">
                                    {col.links.map(l => (
                                        <li key={l.href}>
                                            <Link href={l.href}
                                                className={`inline-flex min-h-[36px] items-center text-sm hover:text-brand-gold transition-colors ${'all' in l && l.all ? 'font-semibold text-white' : 'text-gray-400'} ${focus}`}>
                                                {l.name}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </nav>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-sm">
                    <p className="text-gray-500">© {year} خدمة تاكسي الحرم. جميع الحقوق محفوظة.</p>
                    <ul className="flex flex-wrap gap-x-6 gap-y-1">
                        <li><Link href="/privacy" className={`inline-flex min-h-[36px] items-center text-gray-400 hover:text-white ${focus}`}>سياسة الخصوصية</Link></li>
                        <li><Link href="/terms" className={`inline-flex min-h-[36px] items-center text-gray-400 hover:text-white ${focus}`}>شروط الخدمة</Link></li>
                        <li><Link href="/contact" className={`inline-flex min-h-[36px] items-center text-gray-400 hover:text-white ${focus}`}>تواصل معنا</Link></li>
                        <li>
                            <Link href="/" hrefLang="en" lang="en" className={`inline-flex min-h-[36px] items-center gap-1.5 text-gray-400 hover:text-white ${focus}`}>
                                <Globe className="h-4 w-4" aria-hidden="true" /> English
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}
