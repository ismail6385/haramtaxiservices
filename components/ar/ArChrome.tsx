'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowUp, CalendarCheck } from 'lucide-react';
import { arWa } from './arData';

const WA_FLOAT = arWa('السلام عليكم، أرغب في حجز تاكسي. أرجو تزويدي بالتفاصيل.');
const WA_BAR = arWa('السلام عليكم، أحتاج سعر رحلة تاكسي من فضلكم.');

function useScrolled(px: number) {
    const [on, setOn] = useState(false);
    useEffect(() => {
        const f = () => setOn(window.scrollY > px);
        f();
        window.addEventListener('scroll', f, { passive: true });
        return () => window.removeEventListener('scroll', f);
    }, [px]);
    return on;
}

function WhatsAppIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true" focusable="false">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );
}

/**
 * The root layout renders <html lang="en">. While an Arabic page is open we
 * switch it to lang="ar" dir="rtl", and restore it when the visitor leaves.
 */
export function ArHtmlLang() {
    useEffect(() => {
        const html = document.documentElement;
        const prev = { lang: html.lang, dir: html.dir };
        html.lang = 'ar';
        html.dir = 'rtl';
        return () => { html.lang = prev.lang || 'en'; html.dir = prev.dir || 'ltr'; };
    }, []);
    return null;
}

/** WhatsApp, booking and back-to-top buttons — mirrored to the left for RTL. */
export function ArFloatingButtons() {
    const shown = useScrolled(100);
    const topShown = useScrolled(300);
    const hidden = 'translate-y-10 opacity-0 pointer-events-none';
    return (
        <>
            <a href={WA_FLOAT} target="_blank" rel="noopener noreferrer" aria-label="احجز عبر واتساب"
                className={`group fixed bottom-8 left-6 z-50 p-4 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center ${shown ? 'translate-y-0 opacity-100' : hidden}`}>
                <WhatsAppIcon className="w-8 h-8" />
                <span className="absolute left-full ml-3 bg-white text-gray-800 px-3 py-1 rounded-lg text-sm font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    احجز عبر واتساب
                </span>
            </a>
            <Link href="/booking" aria-label="فتح نموذج الحجز" tabIndex={shown ? undefined : -1} aria-hidden={!shown}
                className={`group fixed bottom-[108px] left-[28px] z-50 hidden md:flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold text-brand-navy shadow-xl ring-2 ring-brand-navy transition-all duration-300 hover:bg-brand-navy hover:text-brand-gold ${shown ? 'translate-y-0 opacity-100' : hidden}`}>
                <CalendarCheck className="h-6 w-6" aria-hidden="true" />
                <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-lg bg-white px-3 py-1 text-sm font-bold text-gray-800 shadow-md opacity-0 transition-opacity group-hover:opacity-100">
                    نموذج الحجز
                </span>
            </Link>
            {topShown && (
                <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="العودة إلى الأعلى"
                    className="fixed bottom-[176px] left-[32px] z-40 hidden md:flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand-navy bg-white text-brand-navy shadow-lg transition-colors hover:bg-brand-navy hover:text-white">
                    <ArrowUp className="h-5 w-5" aria-hidden="true" />
                </button>
            )}
        </>
    );
}

/** Mobile bottom bar: call, book, WhatsApp. */
export function ArMobileBar() {
    const shown = useScrolled(300);
    if (!shown) return null;
    return (
        <div className="fixed bottom-0 inset-x-0 z-[998] md:hidden bg-brand-navy border-t border-brand-gold/30 px-3 py-2 flex items-center gap-2 shadow-[0_-10px_40px_rgba(0,0,0,0.3)]">
            <div className="flex-1 min-w-0">
                <p className="text-white font-bold text-sm truncate">تحتاج تاكسي؟ 🚖</p>
                <p className="text-brand-gold text-xs truncate">سيارة خاصة · الدفع بالبطاقة</p>
            </div>
            <a href="tel:+966575806733" className="flex items-center gap-1 bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-bold px-3 py-2.5 rounded-lg text-sm whitespace-nowrap">
                📞 اتصال
            </a>
            <Link href="/booking" className="flex items-center bg-white hover:bg-brand-gold-pale text-brand-navy font-bold px-3 py-2.5 rounded-lg text-sm whitespace-nowrap">
                احجز
            </Link>
            <a href={WA_BAR} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-bold px-3 py-2.5 rounded-lg text-sm whitespace-nowrap">
                <WhatsAppIcon className="w-4 h-4" /> واتساب
            </a>
        </div>
    );
}
