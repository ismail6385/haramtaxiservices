'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Calendar, Car, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { AR_FLEET_ITEMS, AR_LOCATION_ITEMS, AR_NAV, arWa } from './arData';

const QUOTE_URL = arWa('السلام عليكم، أرغب في معرفة سعر خدمة سيارة مع سائق.');

function WhatsAppIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );
}

/** Gregorian + Umm al-Qura Hijri date in Arabic (client only, avoids hydration mismatch). */
function ArHeaderDate() {
    const [date, setDate] = useState<{ greg: string; hijri: string } | null>(null);
    useEffect(() => {
        const now = new Date();
        setDate({
            greg: new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now),
            hijri: new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }).format(now),
        });
    }, []);
    if (!date) return <div className="h-4 w-40 bg-white/10 rounded animate-pulse" />;
    return (
        <div className="flex items-center gap-2 text-xs font-medium text-white/90 whitespace-nowrap">
            <Calendar className="w-3 h-3 text-slate-300" aria-hidden="true" />
            <span className="hidden sm:inline">{date.greg}</span>
            <span className="text-slate-500/50 hidden sm:inline">|</span>
            <span className="text-slate-200">{date.hijri}</span>
        </div>
    );
}

function Dropdown({ label, allLabel, allHref, items }: { label: string; allLabel: string; allHref: string; items: { name: string; href: string }[] }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
            <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-haspopup="true"
                className="flex items-center gap-1 text-gray-600 hover:text-brand-navy font-semibold transition-colors py-2 text-[15px]">
                {label}
                <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
            {open && (
                <div className="absolute top-full start-0 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-3 ring-1 ring-gray-900/5 z-50">
                    <Link href={allHref} className="block px-5 py-3 text-sm text-gray-900 hover:bg-brand-navy-pale/50 hover:text-brand-navy font-bold border-b border-gray-50">{allLabel}</Link>
                    {items.map(item => (
                        <Link key={item.href} href={item.href} className="block px-5 py-2.5 text-sm text-gray-600 hover:bg-brand-navy-pale/30 hover:text-brand-navy transition-colors">
                            {item.name}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function ArNavbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const close = () => setMobileOpen(false);
    const linkCls = 'text-gray-600 hover:text-brand-navy font-semibold transition-colors text-[15px]';
    const mLink = 'block px-4 py-3 text-gray-700 hover:bg-brand-navy-pale hover:text-brand-navy rounded-lg font-medium transition-colors';

    return (
        <nav className="sticky top-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-md border-b border-gray-100" aria-label="القائمة الرئيسية">
            <div className="bg-brand-navy-dark w-full border-b border-brand-navy/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
                    <ArHeaderDate />
                    <div className="flex items-center gap-4">
                        <span className="hidden sm:block text-xs text-brand-navy-pale font-medium">نخدم السعودية وجميع دول الخليج</span>
                        <Link href="/" hrefLang="en" lang="en" className="inline-flex items-center gap-1 text-xs font-bold text-white hover:text-brand-gold">
                            <Globe className="w-3.5 h-3.5" aria-hidden="true" /> English
                        </Link>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link href="/ar" className="flex items-center gap-3 group">
                        <div className="w-12 h-12 bg-brand-navy rounded-xl flex items-center justify-center group-hover:bg-brand-navy-dark transition-all shadow-lg shadow-brand-navy/20 flex-none">
                            <Car className="w-7 h-7 text-white" aria-hidden="true" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold text-gray-900 font-display leading-none">
                                تاكسي <span className="text-brand-gold">الحرم</span>
                            </span>
                            <span className="text-xs text-gray-500 font-bold mt-1.5">تأجير سيارات مع سائق</span>
                        </div>
                    </Link>

                    <div className="hidden lg:flex items-center gap-7">
                        {AR_NAV.map(l => <Link key={l.href} href={l.href} className={linkCls}>{l.name}</Link>)}
                        <Dropdown label="السيارات" allLabel="جميع السيارات" allHref="/fleet" items={AR_FLEET_ITEMS} />
                        <Dropdown label="المواقع" allLabel="جميع المواقع" allHref="/locations" items={AR_LOCATION_ITEMS} />
                        <Link href="/about" className={linkCls}>من نحن</Link>
                        <Link href="/contact" className={linkCls}>تواصل معنا</Link>
                        <a href={QUOTE_URL} target="_blank" rel="noopener noreferrer"
                            className="inline-flex h-10 items-center gap-2 rounded-md bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 font-bold shadow-md hover:shadow-lg transition-all">
                            <WhatsAppIcon className="w-5 h-5" /> اطلب السعر
                        </a>
                    </div>

                    <button onClick={() => setMobileOpen(o => !o)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600"
                        aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={mobileOpen}>
                        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <div className="lg:hidden bg-white border-t border-gray-100 shadow-xl">
                    <div className="px-4 py-4 space-y-3 max-h-[80vh] overflow-y-auto">
                        {AR_NAV.map(l => <Link key={l.href} href={l.href} onClick={close} className={mLink}>{l.name}</Link>)}
                        {[
                            { title: 'السيارات', all: 'جميع السيارات', href: '/fleet', items: AR_FLEET_ITEMS },
                            { title: 'المواقع', all: 'جميع المواقع', href: '/locations', items: AR_LOCATION_ITEMS },
                        ].map(sec => (
                            <div key={sec.title} className="bg-gray-50/50 rounded-xl p-2">
                                <div className="px-2 py-1.5 text-xs font-bold text-gray-400">{sec.title}</div>
                                <div className="space-y-1">
                                    <Link href={sec.href} onClick={close} className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-white hover:text-brand-navy rounded-lg font-medium">{sec.all}</Link>
                                    {sec.items.map(item => (
                                        <Link key={item.href} href={item.href} onClick={close} className="block px-4 py-2.5 ps-6 text-sm text-gray-600 hover:bg-white hover:text-brand-navy rounded-lg transition-colors">
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                        <Link href="/about" onClick={close} className={mLink}>من نحن</Link>
                        <Link href="/contact" onClick={close} className={mLink}>تواصل معنا</Link>
                        <Link href="/" hrefLang="en" lang="en" onClick={close} className={`${mLink} inline-flex items-center gap-2`}>
                            <Globe className="w-4 h-4" aria-hidden="true" /> English
                        </Link>
                        <a href={QUOTE_URL} target="_blank" rel="noopener noreferrer" onClick={close}
                            className="flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 text-lg font-bold shadow-md">
                            <WhatsAppIcon className="w-5 h-5" /> اطلب السعر
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}

export function ArTopBar() {
    const [visible, setVisible] = useState(true);
    if (!visible) return null;
    return (
        <div className="bg-brand-gold text-brand-navy text-center py-2 ps-8 pe-4 text-sm font-semibold relative z-[1001] flex items-center justify-center gap-2 flex-wrap">
            <span>
                🌍 <strong>السعودية وجميع دول الخليج</strong>
                <span className="hidden sm:inline"> — تاكسي خاص من الباب إلى الباب، والسعر يُؤكَّد قبل السفر</span>
            </span>
            <a href={arWa('السلام عليكم، أرغب في معرفة سعر رحلة تاكسي.')} target="_blank" rel="noopener noreferrer"
                className="bg-brand-navy text-white font-bold px-3 py-1 rounded-full text-xs hover:bg-brand-navy-light transition-colors">
                اطلب السعر ←
            </a>
            <button onClick={() => setVisible(false)} className="absolute start-2 top-1/2 -translate-y-1/2 text-brand-navy/50 hover:text-brand-navy text-lg font-bold" aria-label="إغلاق">
                ×
            </button>
        </div>
    );
}
