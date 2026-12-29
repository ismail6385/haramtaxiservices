import './globals.css';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import SiteChrome from '@/components/SiteChrome';
import AttributionTracker from '@/components/AttributionTracker';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';

// Only site-wide defaults belong here: every page that doesn't override a
// field inherits it. A canonical or og:url set here made pages without their
// own (e.g. /tools/*) point Google and share previews at the homepage. Each
// page sets its own canonical; the homepage's is in app/page.tsx.
export const metadata: Metadata = {
  metadataBase: new URL('https://haramtaxiservice.com'),
  title: {
    default: 'Haram Taxi Service | Private Taxi & Airport Transfers Saudi Arabia',
    template: '%s | Haram Taxi Service'
  },
  description: 'Private taxi & chauffeur service in Saudi Arabia and the GCC. ' +
               'Airport transfers from Jeddah (KAIA), Makkah, Madinah & Riyadh. ' +
               'Umrah taxi, Ziyarat, VIP transfers & intercity routes. Price confirmed before you book.',
  keywords: [
    'taxi service Saudi Arabia', 'Haram Taxi Service', 'private taxi Makkah', 'private taxi Madinah',
    'Jeddah airport taxi', 'KAIA airport transfer', 'Umrah taxi', 'makkah to madinah taxi',
    'madinah to makkah taxi', 'taxi Saudi Arabia', 'chauffeur service Saudi Arabia',
    'airport transfer Jeddah', 'airport transfer Makkah', 'airport transfer Madinah',
    'VIP chauffeur Riyadh', 'ziyarat tours Makkah', 'intercity taxi KSA',
  ],
  authors: [{ name: 'Haram Taxi Service' }],
  creator: 'Haram Taxi Service',
  publisher: 'Haram Taxi Service',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // No title/description/url here: pages without their own openGraph would
  // inherit the homepage's. Share previews fall back to the page <title>.
  openGraph: {
    siteName: 'Haram Taxi Service',
    locale: 'en_US',
    type: 'website',
    images: DEFAULT_OG_IMAGES,
  },
  twitter: {
    card: 'summary_large_image',
    images: [DEFAULT_OG_IMAGES[0].url],
    creator: '@haramtaxi',
  },
  verification: {
    google: 'q-DVASWU6Kyf0-UGvNkYPL1EYFzfh3KmLg26ACwGoDM',
  },
  category: 'Transportation Services',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#001F3F' }, // Brand Navy
    { media: '(prefers-color-scheme: dark)', color: '#001F3F' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Organization schema — root-level entity signal for Google
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "@id": "https://haramtaxiservice.com/#organization",
    "name": "Haram Taxi Service",
    "alternateName": ["Haram Taxi", "HTS Saudi"],
    "url": "https://haramtaxiservice.com",
    "logo": "https://haramtaxiservice.com/icon.png",
    "image": "https://haramtaxiservice.com/makkah-clock-tower-new.webp",
    "description": "Haram Taxi Service is a private taxi and chauffeur service in Saudi Arabia and the GCC. We specialise in airport transfers from KAIA Jeddah, Prince Mohammad Airport Madinah, and King Khalid Airport Riyadh. We provide Umrah taxi, Ziyarat tours, VIP chauffeur, and intercity transport across KSA. Prices are confirmed on WhatsApp before booking.",
    "telephone": "+966575806733",
    "email": "booking@haramtaxiservice.com",
    "priceRange": "$$",
    "currenciesAccepted": "SAR, USD",
    "paymentAccepted": "Credit Card, Debit Card",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "SA",
      "addressRegion": "Makkah Province"
    },
    "areaServed": [
      { "@type": "City", "name": "Jeddah", "sameAs": "https://www.wikidata.org/wiki/Q79286" },
      { "@type": "City", "name": "Makkah", "sameAs": "https://www.wikidata.org/wiki/Q43292" },
      { "@type": "City", "name": "Madinah", "sameAs": "https://www.wikidata.org/wiki/Q40452" },
      { "@type": "City", "name": "Riyadh", "sameAs": "https://www.wikidata.org/wiki/Q3692" },
      { "@type": "City", "name": "Taif" },
      { "@type": "City", "name": "Dammam" },
      { "@type": "City", "name": "Abha" },
      { "@type": "Country", "name": "Saudi Arabia" },
      { "@type": "Country", "name": "Bahrain" },
      { "@type": "Country", "name": "Qatar" },
      { "@type": "Country", "name": "United Arab Emirates" },
      { "@type": "Country", "name": "Oman" }
    ],
    "serviceType": [
      "Airport Transfer",
      "Umrah Taxi",
      "Chauffeur Service",
      "VIP Transport",
      "Ziyarat Tours",
      "Intercity Transfer"
    ],
    "sameAs": [
      "https://wa.me/966575806733"
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Organization Schema — Local SEO entity signal */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {/* Geo Meta Tags — Local relevance signals */}
        <meta name="geo.region" content="SA" />
        <meta name="geo.placename" content="Makkah, Jeddah, Madinah, Riyadh, Saudi Arabia" />
        <meta name="geo.position" content="21.3891;39.8579" />
        <meta name="ICBM" content="21.3891, 39.8579" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&family=Google+Sans+Text:wght@400;500;700&display=swap" />
        <link rel="preconnect" href="https://wa.me" />
        {/* WebMCP — inline, runs unconditionally so the checker's injected mock is hit */}
        <script dangerouslySetInnerHTML={{ __html: `
try {
  var __webmcp_tools = [
    {
      name: "book_taxi",
      description: "Book a private taxi for transportation in Saudi Arabia. Specify pickup, destination, travel date, and number of passengers.",
      inputSchema: {
        type: "object",
        properties: {
          pickup: { type: "string", description: "Pickup location (city or address in Saudi Arabia)" },
          destination: { type: "string", description: "Destination (city or address in Saudi Arabia)" },
          date: { type: "string", description: "Travel date (YYYY-MM-DD)" },
          passengers: { type: "number", description: "Number of passengers (1-17)", default: 1 }
        },
        required: ["pickup", "destination", "date"]
      },
      execute: async function(args) {
        var p = new URLSearchParams({ from: args.pickup, to: args.destination, date: args.date, passengers: String(args.passengers || 1) });
        window.location.href = "/booking?" + p.toString();
        return { content: [{ type: "text", text: "Redirecting to the Haram Taxi booking page." }] };
      }
    },
    {
      name: "get_pricing",
      description: "View fixed-rate pricing for taxi routes across Saudi Arabia including Makkah, Madinah, Jeddah, and intercity transfers.",
      inputSchema: { type: "object", properties: {} },
      execute: async function() {
        window.location.href = "/pricing";
        return { content: [{ type: "text", text: "Redirecting to the pricing page." }] };
      }
    },
    {
      name: "browse_routes",
      description: "Browse all available taxi routes between Saudi cities, airports, and holy sites.",
      inputSchema: { type: "object", properties: {} },
      execute: async function() {
        window.location.href = "/routes";
        return { content: [{ type: "text", text: "Redirecting to the routes page." }] };
      }
    },
    {
      name: "contact_whatsapp",
      description: "Open WhatsApp to contact Haram Taxi Service for a booking quote or enquiry.",
      inputSchema: {
        type: "object",
        properties: { message: { type: "string", description: "Optional pre-filled message" } }
      },
      execute: async function(args) {
        var msg = encodeURIComponent(args.message || "Salam, I would like to book a taxi.");
        window.open("https://wa.me/966575806733?text=" + msg, "_blank");
        return { content: [{ type: "text", text: "Opening WhatsApp chat." }] };
      }
    }
  ];
  navigator.modelContext.provideContext(__webmcp_tools);
} catch(e) {}
        ` }} />
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JNCTT4HVXD"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-JNCTT4HVXD');
          `}
        </Script>
        {/* Ahrefs Analytics */}
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="Ca2wnbigqbAZDjHIrnCsDw"
          strategy="lazyOnload"
        />
        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "x4dwky39t8");
          `}
        </Script>
      </head>
      <body className="font-sans" suppressHydrationWarning>
        <SiteChrome>
          {children}
        </SiteChrome>
        <AttributionTracker />
      </body>
    </html>
  );
}
