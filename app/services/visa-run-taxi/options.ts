// Shared by the page and the border finder. Distances/times/prices from
// lib/routesData.ts. Riyadh prices are the site's published one-way "from"
// prices; everything else is quoted per vehicle.
export type Crossing = {
    to: string;
    via: string;
    km: string;
    time: string;
    price: string | null;
    href: string;
};

export type Start = {
    key: string;
    city: string;
    short: string;
    pickup: string;
    lead: string;
    crossings: Crossing[];
    fly?: boolean;
};

export const STARTS: Start[] = [
    {
        key: 'eastern',
        city: 'Dammam, Khobar or Dhahran',
        short: 'Eastern Province',
        pickup: 'Dammam',
        lead: 'The closest border of all: Bahrain is just across the King Fahd Causeway.',
        crossings: [
            { to: 'Bahrain (Manama)', via: 'King Fahd Causeway', km: '≈ 60–70 km', time: '1–3 hrs incl. border', price: null, href: '/routes/dammam-to-bahrain' },
            { to: 'Qatar (Doha)', via: 'Salwa – Abu Samra crossing', km: '≈ 400 km', time: '4.5–6 hrs incl. border', price: null, href: '/routes/dammam-to-doha' },
        ],
    },
    {
        key: 'riyadh',
        city: 'Riyadh',
        short: 'Riyadh',
        pickup: 'Riyadh',
        lead: 'Bahrain is the usual choice from Riyadh; Qatar is the other option.',
        crossings: [
            { to: 'Bahrain (Manama)', via: 'King Fahd Causeway', km: '≈ 460 km', time: '5–6.5 hrs incl. border', price: 'Camry from SAR 1,250 · GMC from SAR 1,500 one way', href: '/routes/riyadh-to-bahrain' },
            { to: 'Qatar (Doha)', via: 'Salwa – Abu Samra crossing', km: '≈ 580 km', time: '7–10 hrs incl. border', price: 'From SAR 1,500 · GMC from SAR 2,500 one way', href: '/routes/riyadh-to-doha' },
        ],
    },
    {
        key: 'tabuk',
        city: 'Tabuk',
        short: 'Tabuk',
        pickup: 'Tabuk',
        lead: 'In the north-west, the nearest land border is Jordan.',
        crossings: [
            { to: 'Jordan', via: 'Halat Ammar crossing, north of Tabuk', km: 'On request', time: 'Ask for timing', price: null, href: '/services/tabuk-to-jordan-border' },
        ],
    },
    {
        key: 'west',
        city: 'Jeddah, Makkah or Madinah',
        short: 'Jeddah · Makkah · Madinah',
        pickup: 'Jeddah',
        lead: 'There is no land border near the western cities — Bahrain is a 13–15 hour drive from Jeddah. Most people fly out instead, and we take you to the airport.',
        fly: true,
        crossings: [
            { to: 'Jeddah Airport (KAIA)', via: 'For a flight out', km: 'From Makkah ≈ 1–1.5 hrs', time: 'Hotel to terminal', price: 'Makkah hotel → airport: Camry SAR 250 · GMC SAR 450', href: '/routes/makkah-to-jeddah-airport' },
            { to: 'Bahrain by road', via: 'Through Riyadh and the Causeway', km: '≈ 1,350 km', time: '13–15 hrs incl. border', price: null, href: '/routes/jeddah-to-bahrain' },
        ],
    },
];

export const TRIP_TYPES = ['Same day — there and back', 'One way — drop me across the border', 'Return on another day'];
