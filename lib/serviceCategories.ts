import { Plane, Compass, Star, Route, Briefcase, MapPin, type LucideIcon } from 'lucide-react';
import { servicesData, type ServiceData } from './servicesData';

export interface ServiceCategory {
    slug: string;
    label: string;
    icon: LucideIcon;
    color: string;
    lightColor: string;
    borderColor: string;
    textColor: string;
    description: string;
    h1: string;
    metaTitle: string;
    metaDescription: string;
    intro: string[];
    faqs: { question: string; answer: string }[];
    /** Slug keywords that place a service in this category. Checked in array order. */
    match: RegExp;
}

export const serviceCategories: ServiceCategory[] = [
    {
        slug: 'umrah-hajj',
        label: 'Umrah & Hajj',
        icon: Compass,
        color: 'bg-emerald-600',
        lightColor: 'bg-emerald-50',
        borderColor: 'border-emerald-200',
        textColor: 'text-emerald-700',
        description: 'Umrah taxis, Hajj transport, Miqat transfers and pilgrim group coaches.',
        h1: 'Umrah & Hajj Taxi Services',
        metaTitle: 'Umrah & Hajj Taxi Services in Saudi Arabia',
        metaDescription: 'Private Umrah taxi, Hajj transport, Miqat transfers and pilgrim group coaches between Jeddah, Makkah, Madinah and Taif. Price confirmed before you book.',
        intro: [
            'Our Umrah and Hajj services are built around the pilgrim journey: airport pickup in Jeddah or Madinah, the drive to your Makkah hotel, a stop at the Miqat when you need to enter Ihram, and the Makkah to Madinah transfer afterwards.',
            'Choose a private car for your family, or a minibus or coaster for a whole group. Every booking is door to door, with the price agreed on WhatsApp before you travel.',
        ],
        faqs: [
            { question: 'Can the driver stop at the Miqat for Ihram?', answer: 'Yes. On request the driver stops at the Miqat on your route, such as Qarn al-Manazil on the Taif road, so you can enter Ihram before Makkah.' },
            { question: 'Do you transport Umrah groups?', answer: 'Yes. We arrange minibuses and coasters for groups, alongside private cars and SUVs for families.' },
            { question: 'Is the price agreed before the trip?', answer: 'Yes. You receive the price on WhatsApp before booking. There is no meter.' },
        ],
        match: /umrah|hajj|pilgrim|miqat|haram|coaster|group/,
    },
    {
        slug: 'airport-taxi',
        label: 'Airport Taxi',
        icon: Plane,
        color: 'bg-sky-600',
        lightColor: 'bg-sky-50',
        borderColor: 'border-sky-200',
        textColor: 'text-sky-700',
        description: 'Private transfers from Saudi airports: KAIA, PMIA, KKIA, KFIA and more.',
        h1: 'Airport Taxi & Transfers Across Saudi Arabia',
        metaTitle: 'Airport Taxi & Transfers in Saudi Arabia',
        metaDescription: 'Private airport taxi from Jeddah KAIA, Madinah PMIA, Riyadh KKIA, Dammam KFIA and regional Saudi airports. Pickup planned around your flight, price confirmed before booking.',
        intro: [
            'We cover arrivals and departures at the major Saudi gateways, King Abdulaziz in Jeddah, Prince Mohammad bin Abdulaziz in Madinah, King Khalid in Riyadh and King Fahd in Dammam, plus regional airports from Tabuk and AlUla to Abha and Jazan.',
            'Share your flight details when you book and we plan the pickup around your arrival, then drive you straight to your hotel, home or onward city. Pick the vehicle that fits your luggage and group size.',
        ],
        faqs: [
            { question: 'What happens if my flight is delayed?', answer: 'Share your flight number when you book and message us if it changes. We adjust the pickup time where possible.' },
            { question: 'Where will the driver meet me?', answer: 'We confirm the meeting point and the driver\'s contact on WhatsApp before your pickup.' },
            { question: 'Can I book a transfer to the airport too?', answer: 'Yes. We handle departures as well, timed so you arrive with enough margin for check-in.' },
        ],
        match: /airport|neom-bay/,
    },
    {
        slug: 'intercity-gcc-border',
        label: 'Intercity & GCC Border',
        icon: Route,
        color: 'bg-violet-600',
        lightColor: 'bg-violet-50',
        borderColor: 'border-violet-200',
        textColor: 'text-violet-700',
        description: 'Long-distance intercity rides and cross-border trips to Bahrain, Qatar, the UAE and Jordan.',
        h1: 'Intercity & GCC Cross-Border Taxi',
        metaTitle: 'Intercity & GCC Cross-Border Taxi from Saudi Arabia',
        metaDescription: 'Private intercity taxi between Saudi cities and cross-border transfers to Bahrain, Qatar, the UAE and Jordan. Door to door, price confirmed before booking.',
        intro: [
            'For long journeys we drive you city to city across Saudi Arabia, for example Riyadh to Dammam, Jeddah to Taif or Tabuk to NEOM, without changing vehicles or waiting for a bus.',
            'We also run cross-border trips to the GCC and Jordan: the King Fahd Causeway to Bahrain, and land border trips to Qatar, the UAE and Jordan. Tell us your passport and visa situation when you ask for a quote so we can plan the crossing.',
        ],
        faqs: [
            { question: 'Which countries can you drive to from Saudi Arabia?', answer: 'Bahrain, Qatar, the UAE and Jordan, subject to passenger visas, vehicle eligibility and border rules on the day. Ask us about your route when you book.' },
            { question: 'Do I need a visa for the border crossing?', answer: 'You need valid entry documents for the destination country. Share your nationality when booking and we will tell you what to prepare.' },
            { question: 'Can we stop on long intercity trips?', answer: 'Yes. Rest, prayer and meal stops are planned into long-distance journeys.' },
        ],
        match: /border|bahrain|jordan|kuwait|uae|qatar|yemen|wadeeah|customs|visa-run|intercity|long-distance|express|-to-|kjo|tabuk-neom/,
    },
    {
        slug: 'vip-corporate',
        label: 'VIP & Corporate',
        icon: Briefcase,
        color: 'bg-brand-navy',
        lightColor: 'bg-slate-50',
        borderColor: 'border-slate-200',
        textColor: 'text-slate-800',
        description: 'Executive chauffeurs, hourly car with driver, corporate accounts and industrial staff transport.',
        h1: 'VIP Chauffeur & Corporate Transport',
        metaTitle: 'VIP Chauffeur, Hourly & Corporate Transport in Saudi Arabia',
        metaDescription: 'Executive chauffeur, hourly car with driver, corporate accounts and staff transport in Riyadh, Jeddah, the Eastern Province and industrial cities.',
        intro: [
            'For business travel we provide a chauffeur and a car for as long as you need it: a single meeting, a full day hired by the hour, or a standing arrangement for your company.',
            'We also move staff and contractors to industrial and project sites such as Jubail, Yanbu, Ras Al Khair and Aramco facilities, on schedules your team sets.',
        ],
        faqs: [
            { question: 'Can I hire a car with driver by the hour?', answer: 'Yes. Hourly chauffeur bookings are available, and the driver stays with you between stops.' },
            { question: 'Do you offer corporate accounts?', answer: 'Yes. Companies can book recurring transport. Ask us about invoicing and payment when you book.' },
            { question: 'Which vehicles are available for VIP trips?', answer: 'Premium sedans and large SUVs such as the GMC Yukon. Ask for the vehicle you prefer when booking.' },
        ],
        match: /chauffeur|business|corporate|vip|luxury|industrial|aramco|staff|contractor|commission|kfupm|university|military|kkmc|medical|school|petro|economic-city/,
    },
    {
        slug: 'ziyarat-tours',
        label: 'Ziyarat & Tours',
        icon: Star,
        color: 'bg-amber-600',
        lightColor: 'bg-amber-50',
        borderColor: 'border-amber-200',
        textColor: 'text-amber-700',
        description: 'Ziyarat in Makkah and Madinah, heritage sites, AlUla, mountains, deserts and day trips.',
        h1: 'Ziyarat Tours & Day Trips by Private Taxi',
        metaTitle: 'Ziyarat Tours, Heritage & Day Trips by Private Taxi',
        metaDescription: 'Private Ziyarat tours in Makkah and Madinah, plus AlUla, Hegra, Taif, Abha, desert and heritage day trips across Saudi Arabia with your own driver.',
        intro: [
            'Visit the historic sites of Makkah and Madinah at your own pace: Jabal al-Nour, Jabal Thawr, Mina, Arafat, Masjid Quba, Uhud and the Seven Mosques, with a driver who knows the route.',
            'Beyond the holy cities, we run day trips and tours to AlUla and Hegra, the Taif and Asir mountains, desert landscapes, coastal spots and heritage villages across the Kingdom.',
        ],
        faqs: [
            { question: 'How long does a Ziyarat tour take?', answer: 'A typical Makkah or Madinah Ziyarat takes three to four hours. You can extend it or add stops.' },
            { question: 'Is the driver a tour guide?', answer: 'Drivers know the sites and routes well, but they are not licensed guides. Ask if you need a dedicated guide.' },
            { question: 'Can I customise the itinerary?', answer: 'Yes. Tell us which sites you want and we will plan the route and timing for you.' },
        ],
        match: /ziyarat|tour|trip|circuit|heritage|festival|park|dam-|desert|farm|safari|oasis|village|beach|ferry|soudah|jubbah|nafud|empty-quarter|the-line|sindalah|trojena|half-moon|red-sea-taxi/,
    },
    {
        slug: 'city-taxi',
        label: 'City & Local Taxi',
        icon: MapPin,
        color: 'bg-teal-600',
        lightColor: 'bg-teal-50',
        borderColor: 'border-teal-200',
        textColor: 'text-teal-700',
        description: 'Private local taxi in Saudi cities, from Riyadh, Dammam and Taif to Abha, Tabuk and Najran.',
        h1: 'City & Local Taxi Across Saudi Arabia',
        metaTitle: 'City & Local Private Taxi in Saudi Cities',
        metaDescription: 'Private local taxi in Riyadh, Dammam, Khobar, Taif, Abha, Tabuk, Yanbu, Najran and more Saudi cities. Pre-booked, price confirmed before you ride.',
        intro: [
            'Book a private taxi within your city for shopping, appointments, family visits or getting to the train station. Your driver arrives at the agreed time and the price is agreed before you ride.',
            'We operate in major cities and smaller towns across every region of Saudi Arabia. Pick your city below for local details.',
        ],
        faqs: [
            { question: 'Can I book a taxi for a short local ride?', answer: 'Yes. Local rides within a city can be pre-booked on WhatsApp or through the booking form.' },
            { question: 'Do you have family-sized vehicles?', answer: 'Yes. Seven-seater and larger vehicles are available for families with luggage.' },
            { question: 'Are your taxis available at night?', answer: 'Late-night and early-morning pickups can be arranged. Pre-book and we confirm availability.' },
        ],
        match: /.*/,
    },
];

export function getServiceCategory(serviceSlug: string): ServiceCategory {
    return serviceCategories.find(c => c.match.test(serviceSlug)) ?? serviceCategories[serviceCategories.length - 1];
}

export function getServicesByCategory(): Record<string, ServiceData[]> {
    const out: Record<string, ServiceData[]> = {};
    for (const c of serviceCategories) out[c.slug] = [];
    for (const s of servicesData) out[getServiceCategory(s.slug).slug].push(s);
    return out;
}

/** Display order on the /services hub. */
export const categoryDisplayOrder = ['airport-taxi', 'umrah-hajj', 'ziyarat-tours', 'intercity-gcc-border', 'vip-corporate', 'city-taxi'];

export function orderedCategories(): ServiceCategory[] {
    return categoryDisplayOrder.map(s => serviceCategories.find(c => c.slug === s)!);
}
