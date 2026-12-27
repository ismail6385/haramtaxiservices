import type { Metadata } from 'next';
import Link from 'next/link';
import { blogData } from '@/lib/blogData';
import { DEFAULT_OG_IMAGES } from '@/lib/seo';
import BlogExplorer from './BlogExplorer';
import { TOPIC_LABELS, topicOf } from './topics';

const URL = 'https://haramtaxiservice.com/blog';
const TITLE = 'Saudi Travel Guides: Umrah, Airports & Road Trips | Haram Taxi';
const DESCRIPTION =
    'Practical guides for travelling in Saudi Arabia: Umrah and Ziyarat, Jeddah and Madinah airports, Makkah to Madinah, city day trips and GCC border crossings.';

export const metadata: Metadata = {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: { title: TITLE, description: DESCRIPTION, url: URL, type: 'website', images: DEFAULT_OG_IMAGES },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
};

const START_HERE = [
    'taxi-prices-saudi-arabia-2026-makkah-madinah-jeddah-riyadh',
    'taxi-from-jeddah-airport-to-makkah-hotel',
    'private-taxi-vs-haramain-train-makkah-to-madinah',
    'nusuk-tafweej-taxi-rules-2026',
    'makkah-ziyarat-places-guide-taxi',
    'madinah-ziyarat-taxi-tour-complete-guide',
];

const TOOLS = [
    { h: 'Price list', d: 'Starting prices for airport, Makkah–Madinah, Ziyarat and hourly trips.', href: '/pricing' },
    { h: 'Choose a vehicle', d: 'Sedan, SUV, van or minibus — find the right fit for your group.', href: '/fleet' },
    { h: 'All services', d: 'Airport transfers, Umrah, intercity, GCC and chauffeur by the hour.', href: '/services' },
    { h: 'Popular routes', d: 'Distances, travel times and quotes for routes across Saudi Arabia.', href: '/routes' },
];

const fmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const minutes = (html: string) => Math.max(2, Math.round(html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200));

export default function BlogIndexPage() {
    const posts = blogData
        .map(p => {
            const d = new Date(p.date);
            const ok = !Number.isNaN(d.getTime());
            return {
                slug: p.slug,
                title: p.title,
                excerpt: p.excerpt,
                date: ok ? d.toISOString().slice(0, 10) : p.date,
                dateLabel: ok ? fmt.format(d) : p.date,
                topic: topicOf(p.slug, p.title),
                mins: minutes(p.content),
            };
        })
        .sort((a, b) => b.date.localeCompare(a.date));

    const topics = TOPIC_LABELS.map(t => ({ ...t, count: posts.filter(p => p.topic === t.key).length })).filter(t => t.count > 0);
    const start = START_HERE.map(s => posts.find(p => p.slug === s)).filter((p): p is (typeof posts)[number] => !!p);
    const label = Object.fromEntries(TOPIC_LABELS.map(t => [t.key, t.label]));

    const schema = [
        { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${URL}#webpage`, url: URL, name: TITLE, description: DESCRIPTION, inLanguage: 'en' },
        {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            '@id': `${URL}#blog`,
            name: 'Haram Taxi Service travel guides',
            url: URL,
            publisher: { '@type': 'Organization', name: 'Haram Taxi Service', url: 'https://haramtaxiservice.com' },
            blogPost: posts.slice(0, 20).map(p => ({ '@type': 'BlogPosting', headline: p.title, url: `${URL}/${p.slug}`, datePublished: p.date })),
        },
    ];

    const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
    const kicker = 'text-xs font-bold uppercase tracking-[0.24em]';

    return (
        <div className="bg-[#FAF7F0] text-gray-900">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

            {/* ============================== MASTHEAD */}
            <section className="border-b border-gray-300">
                <div className={`${wrap} pt-6 pb-12 md:pb-16`}>
                    <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
                        <ol className="flex flex-wrap items-center gap-2">
                            <li><Link href="/" className="hover:text-gray-900 underline-offset-4 hover:underline">Home</Link></li>
                            <li aria-hidden="true">/</li>
                            <li aria-current="page" className="text-gray-900 font-medium">Travel guides</li>
                        </ol>
                    </nav>

                    <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                        <div>
                            <p className={`${kicker} text-[#8A6A00]`}>Travel guides · {posts.length} articles</p>
                            <h1 className="mt-4 font-display text-[2.4rem] leading-[1.04] sm:text-5xl lg:text-[3.5rem] font-black">
                                Saudi Arabia Travel Guides for Umrah, Airports &amp; Road Trips
                            </h1>
                            <p className="mt-5 text-lg text-gray-700 leading-relaxed max-w-xl">
                                Plain-language guides from the team at Haram Taxi Service: getting from the airport to your hotel,
                                planning Ziyarat, choosing between the train and a car, and what to expect on long drives and border crossings.
                            </p>
                            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Topics">
                                {topics.map(t => (
                                    <li key={t.key}><a href={`#topic-${t.key}`} className="inline-flex min-h-[36px] items-center rounded-full border border-gray-300 bg-white px-3.5 text-sm font-semibold text-gray-700">{t.label} <span className="ml-1.5 text-gray-400">{t.count}</span></a></li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-gray-500">Start here</h2>
                            <ol className="mt-4 border-t-2 border-gray-900">
                                {start.map((p, i) => (
                                    <li key={p.slug} className="border-b border-gray-300">
                                        <Link href={`/blog/${p.slug}`} className="group grid grid-cols-[2.25rem_1fr] gap-3 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                            <span className="font-display text-2xl font-black text-brand-gold tabular-nums leading-none pt-0.5">{i + 1}</span>
                                            <span>
                                                <span className="block font-bold leading-snug group-hover:underline underline-offset-4 decoration-brand-gold decoration-2">{p.title}</span>
                                                <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.12em] text-gray-500">{label[p.topic]} · {p.mins} min read</span>
                                            </span>
                                        </Link>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </section>

            {/* ============================== ALL GUIDES */}
            <section id="guides" className="scroll-mt-24 py-14 md:py-20" aria-labelledby="guides-h">
                <div className={wrap}>
                    <h2 id="guides-h" className="font-display text-3xl md:text-[2.4rem] font-black leading-[1.1]">Browse all guides</h2>
                    <div className="mt-8">
                        <BlogExplorer posts={posts} topics={topics} />
                    </div>
                </div>
            </section>

            {/* ============================== TOOLS */}
            <section className="bg-brand-navy text-white py-14 md:py-16" aria-labelledby="tools">
                <div className={wrap}>
                    <p className={`${kicker} text-brand-gold`}>Planning a trip?</p>
                    <h2 id="tools" className="mt-2 font-display text-3xl md:text-[2.4rem] font-black leading-[1.1]">From reading to booking</h2>
                    <ul className="mt-10 grid gap-px bg-white/15 sm:grid-cols-2 lg:grid-cols-4 border border-white/15">
                        {TOOLS.map(t => (
                            <li key={t.href} className="bg-brand-navy">
                                <Link href={t.href} className="group block h-full p-6 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-gold">
                                    <span className="flex items-center justify-between text-lg font-bold group-hover:text-brand-gold">{t.h}<span aria-hidden="true">→</span></span>
                                    <span className="mt-2 block text-white/70 leading-relaxed">{t.d}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
}
