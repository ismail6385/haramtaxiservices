'use client';

import { useState } from 'react';

export interface Scenario { id: string; q: string; verdict: string; tone: 'yes' | 'depends' | 'info'; body: string[] }

const TONE = {
    yes: 'bg-[#e7f6ec] text-[#14632f]',
    depends: 'bg-brand-gold-pale text-[#7a5a17]',
    info: 'bg-[#e9eef8] text-[#1c3460]',
};

// "What happened?" picker. Every answer is rendered in the HTML (inactive ones
// are hidden) so search engines and screen readers still get the full policy.
export default function RefundScenarios({ items }: { items: Scenario[] }) {
    const [active, setActive] = useState(items[0].id);

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[19rem_1fr] lg:gap-10">
            <div role="tablist" aria-label="What happened?" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible [scrollbar-width:none]">
                {items.map(s => {
                    const on = s.id === active;
                    return (
                        <button
                            key={s.id}
                            id={`tab-${s.id}`}
                            role="tab"
                            type="button"
                            aria-selected={on}
                            aria-controls={`panel-${s.id}`}
                            onClick={() => setActive(s.id)}
                            className={`min-h-[52px] shrink-0 rounded-xl border px-4 py-3 text-left text-[15px] font-semibold leading-snug transition lg:w-full ${on ? 'border-[#0a1428] bg-[#0a1428] text-white' : 'border-gray-200 bg-white text-gray-800 hover:border-gray-400'}`}
                        >
                            {s.q}
                        </button>
                    );
                })}
            </div>

            {items.map(s => (
                <div
                    key={s.id}
                    id={`panel-${s.id}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${s.id}`}
                    hidden={s.id !== active}
                    className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8"
                >
                    <h3 className="font-display text-2xl sm:text-3xl">{s.q}</h3>
                    <p className={`mt-4 inline-block rounded-full px-3 py-1 text-sm font-semibold ${TONE[s.tone]}`}>{s.verdict}</p>
                    <div className="mt-5 space-y-4 text-[16px] leading-[1.75] text-gray-700">
                        {s.body.map(b => <p key={b}>{b}</p>)}
                    </div>
                </div>
            ))}
        </div>
    );
}
