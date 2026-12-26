import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Private Taxi & Chauffeur in Saudi Arabia & GCC | Haram Taxi',
  },
  description: 'Private taxi & chauffeur service across Saudi Arabia and the GCC. Umrah transfers, airport pickups, intercity rides and cross-border trips. Get a quote before you travel.',
  keywords: [
    'taxi service saudi arabia', 'umrah taxi', 'makkah to madinah taxi', 'jeddah airport taxi',
    'private driver saudi', 'haram taxi', 'rent a car with driver saudi arabia',
    'chauffeur driven car', 'Makkah to Madinah taxi', 'Jeddah airport transfer',
    'Umrah taxi service', 'VIP taxi Jeddah', 'Makkah taxi booking'
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Haram Taxi Service | Private Taxi Across Saudi Arabia & the GCC',
    description: 'Umrah transfers, airport pickups, intercity and cross-border taxi across Saudi Arabia and the GCC.',
    url: 'https://haramtaxiservice.com',
    siteName: 'Haram Taxi Service',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Haram Taxi Service | Private Taxi Saudi Arabia & GCC',
    description: 'Private taxi across Saudi Arabia and the GCC: Umrah, airports and cross-border trips.',
  },
};
import Hero from '@/components/Hero';
import Script from 'next/script';
import { MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import JsonLdFAQ from '@/components/JsonLdFAQ';
import JsonLdService from '@/components/JsonLdService';
import BlogTeaser from '@/components/BlogTeaser';
import FounderNote from '@/components/FounderNote';
import PilgrimTips from '@/components/PilgrimTips';
import HomeFAQ, { HOME_FAQS } from '@/components/HomeFAQ';
import HomeSections from '@/components/HomeSections';
import WhatsAppFloating from '@/components/WhatsAppFloating';
import StickyCallButton from '@/components/StickyCallButton';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';



export default async function Home() {
  const webSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Haram Taxi Service",
    "url": "https://haramtaxiservice.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://haramtaxiservice.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const speakableSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Haram Taxi Service — Private Taxi in Saudi Arabia",
    "url": "https://haramtaxiservice.com",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "h2", ".speakable"]
    },
    "description": "Haram Taxi Service arranges private taxi and chauffeur transfers across Saudi Arabia and the GCC, including Umrah transfers between Jeddah Airport, Makkah and Madinah. Quotes are confirmed before you travel."
  };

  return (
    <div className="bg-white min-h-screen selection:bg-brand-gold selection:text-brand-navy">
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <Script
        id="speakable-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />
      <JsonLdFAQ faqs={HOME_FAQS} />
      <JsonLdService />
      
      {/* Sticky Components */}
      <WhatsAppFloating />
      <StickyCallButton />

      {/* NEW HERO COMPONENT */}
      <Hero />

      <HomeSections />

      {/* MASSIVE LOCATION GRID - Final SEO Victory */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-8">
                <h2 className="text-5xl md:text-6xl font-display font-black text-brand-navy leading-none tracking-tighter">
                    Cities and airports <br />
                    <span className="text-brand-gold">we cover</span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed">From Tabuk to Abha, and from the holy cities to the GCC borders.</p>
                <Button asChild className="w-full h-12 bg-brand-gold hover:bg-brand-gold-light text-brand-navy font-black text-sm rounded-xl">
                    <Link href="/locations">VIEW ALL LOCATIONS <MapPin className="ml-2 w-4 h-4" /></Link>
                </Button>
            </div>
            
            <div className="lg:col-span-8">
                <div className="grid sm:grid-cols-2 gap-12">
                   {[
                     { title: "Holy City Hubs", areas: [
                       { n: "Makkah Taxi City Center", s: "makkah" },
                       { n: "Madinah Taxi Haram Area", s: "madinah" },
                       { n: "Aziziyah & Misfalah", s: "makkah" },
                       { n: "Quba & Uhud Districts", s: "madinah" },
                       { n: "Mina & Arafat Transfers", s: "makkah" }
                     ]},
                     { title: "Airport Terminals", areas: [
                       { n: "Jeddah Taxi to Airport (JED)", s: "jeddah" },
                       { n: "Riyadh (RUH) King Khalid", s: "riyadh" },
                       { n: "Madinah (MED) Prince Mohammad", s: "madinah" },
                       { n: "DMM King Fahd International", s: "dammam" },
                       { n: "NEOM Bay Airport", s: "neom" }
                     ]},
                     { title: "Regional & Borders", areas: [
                       { n: "Taif Mountain Resorts", s: "taif" },
                       { n: "Yanbu Industrial Gateway", s: "yanbu" },
                       { n: "Tabuk & Jordan Border", s: "tabuk" },
                       { n: "Riyadh Business District", s: "riyadh" },
                       { n: "Dammam & Khobar Coast", s: "dammam" }
                     ]},
                     { title: "Intercity Corridors", areas: [
                       { n: "Makkah to Madinah (Haramain)", s: "makkah" },
                       { n: "Jeddah to Makkah Highway", s: "makkah" },
                       { n: "Riyadh to Makkah Long-Haul", s: "riyadh" },
                       { n: "Hofuf & Al Ahsa Region", s: "al-ahsa" },
                       { n: "Abha & Southern Highlands", s: "abha" }
                     ]}
                   ].map((cat, i) => (
                       <div key={i} className="space-y-6">
                           <h3 className="text-xl font-black text-brand-navy flex items-center gap-3">
                               <span className="w-8 h-px bg-brand-gold" /> {cat.title}
                           </h3>
                           <div className="flex flex-col gap-3">
                               {cat.areas.map((area, j) => (
                                   <Link key={j} href={`/locations/${area.s}`} className="text-sm font-semibold text-gray-600 hover:text-brand-navy transition-colors flex items-center gap-2 min-h-[32px]">
                                       <div className="w-1.5 h-1.5 rounded-full bg-gray-200" /> {area.n}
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

      <HomeFAQ />

      <div className="bg-white py-32 border-t border-gray-100">
         <div className="max-w-7xl mx-auto px-4">
             <PilgrimTips />
         </div>
      </div>

      <div className="bg-white py-16">
        <FounderNote />
      </div>

      <div className="bg-gray-50 py-32 border-t border-gray-200">
        <BlogTeaser />
      </div>

      {/* FOOTER NAP (FOR LOCAL SEO) */}
      <footer className="bg-brand-navy py-10 px-4">
          <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8">
              <div className="vcard flex flex-col items-center text-white/40 font-bold text-xs uppercase tracking-widest gap-2">
                  <div className="fn text-brand-gold text-lg font-black mb-2">HARAM TAXI SERVICE</div>
                  <div className="adr text-center">
                      <span className="locality">Makkah Al Mukarramah</span>, <span className="country-name">Kingdom of Saudi Arabia</span>
                      <div className="text-white/30 text-[10px] normal-case tracking-normal mt-1">Service area — Makkah, Madinah, Jeddah &amp; across Saudi Arabia</div>
                  </div>
                  <div className="tel flex items-center gap-2">
                      <Phone className="w-3 h-3" /> +966 57 580 6733
                  </div>
                  <div className="email">booking@haramtaxiservice.com</div>
              </div>
              <div className="flex flex-wrap justify-center gap-8 text-xs font-black text-white/20 uppercase tracking-[0.2em] border-t border-white/5 pt-8 w-full">
                  <Link href="/locations/makkah">Makkah Taxi</Link>
                  <Link href="/locations/madinah">Madinah Taxi</Link>
                  <Link href="/locations/jeddah">Jeddah Taxi</Link>
                  <Link href="/services/airport-transfers">Airport Pickup</Link>
                  <Link href="/services/umrah-taxi">Umrah Packages</Link>
              </div>
          </div>
      </footer>
    </div>
  );
}
