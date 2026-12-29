// Owner-approved Makkah fares (SAR, whole vehicle). Shared by the page (schema, FAQ) and the itinerary builder.

export type Group = 'arrive' | 'umrah' | 'out' | 'leave';

export interface Trip { id: string; group: Group; trip: string; camry: number; gmc: number; unit?: string; note?: string; href?: string }

export const GROUPS: { id: Group; label: string }[] = [
    { id: 'arrive', label: 'Arriving' },
    { id: 'umrah', label: 'Umrah & Ziyarat' },
    { id: 'out', label: 'Day trips' },
    { id: 'leave', label: 'Leaving Makkah' },
];

export const TRIPS: Trip[] = [
    { id: 'jed-mak', group: 'arrive', trip: 'Jeddah Airport → Makkah hotel', camry: 300, gmc: 450, href: '/routes/jeddah-airport-to-makkah' },
    { id: 'med-mak', group: 'arrive', trip: 'Madinah hotel → Makkah hotel', camry: 400, gmc: 1000, href: '/routes/madinah-to-makkah' },
    { id: 'aisha', group: 'umrah', trip: 'Masjid Aisha Miqat (Tan’eem) & back', camry: 130, gmc: 250, note: 'For another Umrah from Makkah' },
    { id: 'jiranah', group: 'umrah', trip: 'Ji’ranah Miqat & back', camry: 150, gmc: 300 },
    { id: 'ziyarat', group: 'umrah', trip: 'Makkah Ziyarat', camry: 250, gmc: 450, note: 'Jabal al-Nour, Jabal Thawr, Mina, Arafat…', href: '/routes/makkah-ziyarat-tour' },
    { id: 'hourly', group: 'umrah', trip: 'Driver by the hour', camry: 100, gmc: 130, unit: '/ hour', href: '/services/hourly-chauffeur' },
    { id: 'taif', group: 'out', trip: 'Makkah → Taif day trip, return', camry: 500, gmc: 1000, href: '/routes/makkah-to-taif' },
    { id: 'train', group: 'out', trip: 'Hotel ↔ Makkah train station', camry: 130, gmc: 250, href: '/routes/train-station-transfers-makkah' },
    { id: 'mak-med', group: 'leave', trip: 'Makkah hotel → Madinah hotel', camry: 400, gmc: 1000, href: '/routes/makkah-to-madinah' },
    { id: 'mak-badr', group: 'leave', trip: 'Makkah → Madinah via Badr', camry: 500, gmc: 1200 },
    { id: 'mak-jed', group: 'leave', trip: 'Makkah hotel → Jeddah Airport', camry: 250, gmc: 450, href: '/routes/makkah-to-jeddah-airport' },
];
