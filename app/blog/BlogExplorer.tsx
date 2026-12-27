'use client';

import { useEffect, useId, useMemo, useState } from 'react';
import Link from 'next/link';

type Post = { slug: string; title: string; excerpt: string; date: string; dateLabel: string; topic: string; mins: number };
type Topic = { key: string; label: string; count: number };

const PAGE = 15;

export default function BlogExplorer({ posts, topics }: { posts: Post[]; topics: Topic[] }) {
    const id = useId();
    const [q, setQ] = useState('');
    const [topic, setTopic] = useState('');
    const [limit, setLimit] = useState(PAGE);

    useEffect(() => {
        const apply = () => {
            const m = window.location.hash.match(/^#topic-([a-z]+)$/);
            if (!m || !topics.some(t => t.key === m[1])) return;
            setTopic(m[1]);
            document.getElementById('guides')?.scrollIntoView({ block: 'start' });
        };
        apply();
        window.addEventListener('hashchange', apply);
        return () => window.removeEventListener('hashchange', apply);
    }, [topics]);

    const label = useMemo(() => Object.fromEntries(topics.map(t => [t.key, t.label])), [topics]);
    const matches = useMemo(() => {
        const words = q.toLowerCase().split(/\s+/).filter(Boolean);
        return posts.filter(p => (!topic || p.topic === topic) && words.every(w => `${p.title} ${p.excerpt}`.toLowerCase().includes(w)));
    }, [posts, q, topic]);
    const filtering = !!q || !!topic;
    const visible = filtering ? matches.length : Math.min(limit, matches.length);

    const tab = (active: boolean) =>
        `min-h-[40px] rounded-full px-4 text-sm font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold ${active ? 'bg-brand-navy text-white border-brand-navy' : 'bg-white text-gray-700 border-gray-300 hover:border-brand-navy'}`;

    return (
        <div>
            <div className="grid gap-4 lg:grid-cols-[360px_1fr] lg:items-end">
                <div>
                    <label htmlFor={`${id}-q`} className="block text-[12px] font-bold uppercase tracking-[0.14em] text-gray-600 mb-1.5">Search the guides</label>
                    <input id={`${id}-q`} type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="e.g. Ziyarat, Taif, Bahrain, luggage"
                        className="w-full h-12 rounded-lg bg-white border border-gray-300 px-4 text-[15px] text-gray-900 placeholder:text-gray-400 outline-none focus-visible:border-brand-navy focus-visible:ring-2 focus-visible:ring-brand-gold" />
                </div>
                <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
                    <button type="button" aria-pressed={!topic} onClick={() => setTopic('')} className={tab(!topic)}>All <span className="opacity-60">{posts.length}</span></button>
                    {topics.map(t => (
                        <button key={t.key} type="button" aria-pressed={topic === t.key} onClick={() => setTopic(t.key)} className={tab(topic === t.key)}>
                            {t.label} <span className="opacity-60">{t.count}</span>
                        </button>
                    ))}
                </div>
            </div>

            <p aria-live="polite" className="mt-6 text-sm text-gray-600">
                {filtering ? `${matches.length} guide${matches.length === 1 ? '' : 's'} found` : `Latest guides · showing ${visible} of ${posts.length}`}
            </p>

            {matches.length ? (
                <ol className="mt-3 border-t border-gray-300">
                    {matches.map((p, i) => (
                        // Every post stays in the HTML so the links can be crawled; extra items are only hidden.
                        <li key={p.slug} className={`border-b border-gray-200 ${i >= visible ? 'hidden' : ''}`}>
                            <Link href={`/blog/${p.slug}`} className="group grid gap-1 py-5 md:grid-cols-[170px_1fr] md:gap-8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded">
                                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-gray-500 md:pt-1.5">
                                    <span className="text-[#8A6A00]">{label[p.topic]}</span>
                                    <span className="md:block md:mt-1"><span className="md:hidden"> · </span><time dateTime={p.date}>{p.dateLabel}</time> · {p.mins} min</span>
                                </span>
                                <span>
                                    <span className="block font-display text-xl md:text-[1.4rem] font-black leading-snug text-gray-900 group-hover:underline underline-offset-4 decoration-brand-gold decoration-2">{p.title}</span>
                                    <span className="mt-1.5 block text-gray-600 leading-relaxed line-clamp-2">{p.excerpt}</span>
                                </span>
                            </Link>
                        </li>
                    ))}
                </ol>
            ) : (
                <p className="mt-6 rounded-lg bg-white border border-gray-200 p-5 text-gray-700">
                    No guide matches “{q}”. Ask us directly —{' '}
                    <a href="https://wa.me/966575806733" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-navy underline decoration-brand-gold decoration-2 underline-offset-4">WhatsApp +966 57 580 6733</a>.
                </p>
            )}

            {!filtering && visible < matches.length && (
                <div className="mt-8 text-center">
                    <button type="button" onClick={() => setLimit(l => l + PAGE * 2)}
                        className="inline-flex min-h-[52px] items-center rounded-xl border-2 border-brand-navy px-8 font-bold text-brand-navy hover:bg-brand-navy hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold">
                        Show more guides
                    </button>
                </div>
            )}
        </div>
    );
}
