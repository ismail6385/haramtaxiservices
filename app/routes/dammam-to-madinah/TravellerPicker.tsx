'use client';

import { useState } from 'react';
import { reportLead } from '@/lib/reportLead';

type Who = 'couple' | 'family' | 'group' | 'elders';

const OPTIONS: Record<Who, { label: string; sub: string; car: string; carWhy: string; tips: string[] }> = {
    couple: {
        label: 'One or two people',
        sub: 'Light luggage',
        car: 'Toyota Camry',
        carWhy: 'The lower fare, and plenty of room for two on a long drive.',
        tips: [
            'An early start gets you to Madinah in time to check in and rest before evening.',
            'Ask the driver to stop for each prayer on the way — you will pass several prayer times.',
        ],
    },
    family: {
        label: 'Family with children',
        sub: 'Up to 7 people',
        car: 'GMC Yukon',
        carWhy: 'Three rows, room for luggage and space for children to rest on a 12-hour day.',
        tips: [
            'Plan more stops than you think — children travel better with a break every couple of hours.',
            'Request a child seat when booking; seats are subject to availability.',
            'Keep snacks, water and a change of clothes in the car rather than in the boot.',
        ],
    },
    group: {
        label: 'Group of 5–7 adults',
        sub: 'Full luggage',
        car: 'GMC Yukon or Hyundai Staria',
        carWhy: 'Seven seats with luggage space; the Staria gives the most room for bags.',
        tips: [
            'Tell us the number of large suitcases — on this distance, luggage decides the vehicle.',
            'More than 7 people? Ask about a van or two cars travelling together.',
        ],
    },
    elders: {
        label: 'Travelling with elderly parents',
        sub: 'Comfort first',
        car: 'GMC Yukon',
        carWhy: 'More legroom and a calmer ride over many hours.',
        tips: [
            'Consider splitting the trip over two days — ask us whether it can be arranged and how it changes the fare.',
            'Mention any mobility needs when booking so we can plan stops and the vehicle around them.',
            'Ask for an English-speaking driver if that makes the day easier.',
        ],
    },
};

const ORDER: Who[] = ['couple', 'family', 'group', 'elders'];

export default function TravellerPicker() {
    const [who, setWho] = useState<Who>('family');
    const o = OPTIONS[who];

    const message = [
        'Assalamu alaikum, I would like a price for a private taxi from Dammam to Madinah.',
        '',
        `Travelling: ${o.label}`,
        `Vehicle: ${o.car}`,
        'Pickup (Dammam / Khobar / Dhahran / other): ',
        'Madinah hotel: ',
        'Date: ',
        'Passengers: ',
        'Large suitcases: ',
    ].join('\n');

    return (
        <div>
            <div role="radiogroup" aria-label="Who is travelling" className="grid grid-cols-2 gap-2 lg:grid-cols-4">
                {ORDER.map(k => {
                    const on = k === who;
                    return (
                        <button
                            key={k}
                            type="button"
                            role="radio"
                            aria-checked={on}
                            onClick={() => setWho(k)}
                            className={`min-h-[64px] rounded-xl border px-4 py-3 text-left transition ${on ? 'border-brand-navy bg-brand-navy text-white' : 'border-gray-300 bg-white hover:border-brand-navy'}`}
                        >
                            <span className="block text-[15px] font-semibold leading-tight">{OPTIONS[k].label}</span>
                            <span className={`block text-xs ${on ? 'text-white/65' : 'text-gray-500'}`}>{OPTIONS[k].sub}</span>
                        </button>
                    );
                })}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 rounded-2xl border border-gray-200 bg-white p-5 sm:p-7 lg:grid-cols-[0.9fr_1.4fr_auto] lg:items-start lg:gap-10" aria-live="polite">
                <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">Suggested vehicle</p>
                    <p className="mt-1 font-display text-2xl">{o.car}</p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{o.carWhy}</p>
                </div>
                <ul className="space-y-3">
                    {o.tips.map(t => (
                        <li key={t} className="flex gap-3 text-[15px] leading-relaxed text-gray-700">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
                            {t}
                        </li>
                    ))}
                </ul>
                <a
                    href={`https://wa.me/966575806733?text=${encodeURIComponent(message)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => reportLead(message)}
                    className="inline-flex min-h-[52px] items-center justify-center whitespace-nowrap rounded-xl bg-[#1FAF54] px-6 font-bold text-white transition-colors hover:bg-[#1a9a49]"
                >
                    Ask for this fare
                </a>
            </div>
        </div>
    );
}
