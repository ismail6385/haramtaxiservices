"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Car, Facebook, Instagram, Mail, CreditCard, Languages, MapPin } from 'lucide-react';
import HomeHeroForm from "./HomeHeroForm";

const WA_URL = 'https://wa.me/966575806733?text=' + encodeURIComponent('Hello Haram Taxi Service, I would like a quote.');
const PHONE = '+966 57 580 6733';
const EMAIL = 'booking@haramtaxiservice.com';

const COLUMNS = [
    {
        title: 'Services',
        links: [
            { name: 'Airport Transfers', href: '/services/airport-transfers' },
            { name: 'Umrah Taxi', href: '/services/umrah-taxi' },
            { name: 'Intercity Taxi', href: '/services/intercity-taxi' },
            { name: 'Ziyarat Tours', href: '/services/ziyarat-tours' },
            { name: 'Hourly Chauffeur', href: '/services/hourly-chauffeur' },
            { name: 'Group Transport', href: '/services/group-transport' },
            { name: 'GCC Cross-Border', href: '/gcc-cross-border-taxi' },
            { name: 'All services', href: '/services' },
        ],
    },
    {
        title: 'Popular routes',
        links: [
            { name: 'Jeddah Airport → Makkah', href: '/routes/jeddah-airport-to-makkah' },
            { name: 'Makkah → Madinah', href: '/routes/makkah-to-madinah' },
            { name: 'Madinah → Makkah', href: '/routes/madinah-to-makkah' },
            { name: 'Jeddah Airport → Madinah', href: '/routes/jeddah-airport-to-madinah' },
            { name: 'Riyadh → Jeddah', href: '/routes/riyadh-to-jeddah' },
            { name: 'Riyadh → Bahrain', href: '/routes/riyadh-to-bahrain' },
            { name: 'All routes', href: '/routes' },
        ],
    },
    {
        title: 'Cities',
        links: [
            { name: 'Makkah', href: '/locations/makkah' },
            { name: 'Madinah', href: '/locations/madinah' },
            { name: 'Jeddah', href: '/locations/jeddah' },
            { name: 'Riyadh', href: '/locations/riyadh' },
            { name: 'Dammam', href: '/locations/dammam' },
            { name: 'Taif', href: '/locations/taif' },
            { name: 'AlUla', href: '/locations/al-ula' },
            { name: 'Tabuk', href: '/locations/tabuk' },
            { name: 'Abha', href: '/locations/abha' },
            { name: 'All locations', href: '/locations' },
        ],
    },
    {
        title: 'Vehicles',
        links: [
            { name: 'Toyota Camry · sedan', href: '/fleet/toyota-camry' },
            { name: 'Hyundai Staria · family van', href: '/fleet/hyundai-staria' },
            { name: 'GMC Yukon · SUV', href: '/fleet/gmc-yukon' },
            { name: 'Toyota Hiace · group van', href: '/fleet/toyota-hiace' },
            { name: 'Toyota Coaster · minibus', href: '/fleet/toyota-coaster' },
            { name: 'Hyundai Starex · van', href: '/fleet/hyundai-starex' },
            { name: 'Compare vehicles', href: '/fleet' },
        ],
    },
    {
        title: 'Company',
        links: [
            { name: 'About us', href: '/about' },
            { name: 'Pricing', href: '/pricing' },
            { name: 'Book online', href: '/booking' },
            { name: 'FAQ', href: '/faq' },
            { name: 'Blog', href: '/blog' },
            { name: 'Travel tools', href: '/tools' },
            { name: 'Gallery', href: '/gallery' },
            { name: 'Contact', href: '/contact' },
        ],
    },
];

function WhatsAppGlyph({ className = '' }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
            <path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
    );
}

const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded';

export default function Footer() {
    const pathname = usePathname();
    if (pathname && pathname.startsWith('/admin')) return null;
    const year = new Date().getFullYear();
    const hideBand = !!pathname && pathname.startsWith("/booking");

    return (
        <footer className="bg-gray-950 text-gray-300" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">Site footer</h2>

            {/* Pre-footer booking band — same quote form as the homepage hero */}
            {!hideBand && (
                <div className="bg-brand-gold text-brand-navy">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                        <div>
                            <p className="text-xs font-black uppercase tracking-[0.22em] text-brand-navy/70">Get a price</p>
                            <p className="mt-2 text-3xl md:text-4xl font-display font-black leading-tight">Planning a trip in Saudi Arabia or the GCC?</p>
                            <p className="mt-3 text-brand-navy/80 font-medium max-w-md">Tell us the route, date and passengers. We reply with a price for your vehicle before you book.</p>
                            <a href={WA_URL} target="_blank" rel="noopener noreferrer"
                                className="mt-6 inline-flex min-h-[48px] items-center gap-2 font-bold text-brand-navy underline decoration-2 underline-offset-4 hover:decoration-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy rounded">
                                <WhatsAppGlyph className="h-5 w-5 text-[#128C3E]" /> WhatsApp {PHONE}
                            </a>
                        </div>
                        <div className="rounded-3xl bg-white text-gray-900 p-4 sm:p-6 shadow-[0_30px_70px_-25px_rgba(0,0,0,0.45)]">
                            <p className="text-lg sm:text-xl font-black text-brand-navy">Where are you going?</p>
                            <p className="mt-0.5 mb-4 text-sm text-gray-500">Private car, door to door. Price confirmed before you travel.</p>
                            <HomeHeroForm />
                        </div>
                    </div>
                </div>
            )}

            {/* Main footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid gap-10 lg:grid-cols-[1.3fr_3.7fr]">
                    {/* Brand + contact */}
                    <div>
                        <Link href="/" className={`inline-flex items-center gap-3 ${focus}`}>
                            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-navy"><Car className="h-7 w-7 text-brand-gold" aria-hidden="true" /></span>
                            <span className="text-2xl font-display font-black text-white tracking-tight">Haram <span className="text-brand-gold">Taxi</span></span>
                        </Link>
                        <p className="mt-5 text-sm leading-relaxed text-gray-400 max-w-sm">
                            Private taxi and chauffeur transfers across Saudi Arabia and the GCC — Umrah journeys, airport pickups,
                            intercity and cross-border trips. Quotes are confirmed before you travel.
                        </p>

                        <ul className="mt-6 space-y-3 text-sm">
                            <li>
                                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-3 min-h-[40px] text-white font-semibold hover:text-[#25D366] ${focus}`}>
                                    <WhatsAppGlyph className="h-5 w-5 text-[#25D366]" /> {PHONE}
                                    <span className="text-xs font-normal text-gray-500">WhatsApp &amp; phone</span>
                                </a>
                            </li>
                            <li>
                                <a href={`mailto:${EMAIL}`} className={`inline-flex items-center gap-3 min-h-[40px] text-white font-semibold hover:text-brand-gold break-all ${focus}`}>
                                    <Mail className="h-5 w-5 text-brand-gold flex-none" aria-hidden="true" /> {EMAIL}
                                </a>
                            </li>
                            <li className="flex items-center gap-3 min-h-[40px] text-gray-400">
                                <MapPin className="h-5 w-5 text-brand-gold flex-none" aria-hidden="true" /> Serving Saudi Arabia &amp; the GCC
                            </li>
                        </ul>

                        <ul className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
                            <li className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-gray-300">
                                <CreditCard className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" /> Card payments accepted
                            </li>
                            <li className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-gray-300">
                                <Languages className="h-3.5 w-3.5 text-brand-gold" aria-hidden="true" /> English-speaking drivers
                            </li>
                        </ul>

                        <div className="mt-6 flex items-center gap-2">
                            <a href="https://www.facebook.com/haramtaxiservice" target="_blank" rel="noopener noreferrer" aria-label="Haram Taxi Service on Facebook"
                                className={`flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/30 ${focus}`}>
                                <Facebook className="h-4 w-4" aria-hidden="true" />
                            </a>
                            <a href="https://www.instagram.com/haramtaxiservice" target="_blank" rel="noopener noreferrer" aria-label="Haram Taxi Service on Instagram"
                                className={`flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/30 ${focus}`}>
                                <Instagram className="h-4 w-4" aria-hidden="true" />
                            </a>
                        </div>
                    </div>

                    {/* Link columns */}
                    <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
                        {COLUMNS.map(col => (
                            <div key={col.title}>
                                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white">{col.title}</h3>
                                <ul className="mt-4 space-y-1">
                                    {col.links.map(l => (
                                        <li key={l.href}>
                                            <Link href={l.href}
                                                className={`inline-flex min-h-[36px] items-center text-sm hover:text-brand-gold transition-colors ${l.name.startsWith('All') || l.name.startsWith('Compare') ? 'font-semibold text-white' : 'text-gray-400'} ${focus}`}>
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

            {/* Official-contact note + legal */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-sm">
                    <p className="text-gray-500">
                        © {year} Haram Taxi Service. All rights reserved.
                    </p>
                    <ul className="flex flex-wrap gap-x-6 gap-y-1">
                        <li><Link href="/privacy" className={`inline-flex min-h-[36px] items-center text-gray-400 hover:text-white ${focus}`}>Privacy Policy</Link></li>
                        <li><Link href="/terms" className={`inline-flex min-h-[36px] items-center text-gray-400 hover:text-white ${focus}`}>Terms of Service</Link></li>
                        <li><Link href="/refund-policy" className={`inline-flex min-h-[36px] items-center text-gray-400 hover:text-white ${focus}`}>Refund Policy</Link></li>
                        <li><Link href="/contact" className={`inline-flex min-h-[36px] items-center text-gray-400 hover:text-white ${focus}`}>Contact</Link></li>
                        <li><Link href="/ar" hrefLang="ar" lang="ar" className={`inline-flex min-h-[36px] items-center text-gray-400 hover:text-white ${focus}`}>العربية</Link></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}
