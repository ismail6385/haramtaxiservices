// Owner-confirmed starting prices (SAR, per vehicle). Single source for the
// price list on /pricing and the Umrah taxi page. Keep in step with the
// matching entries in lib/routesData.ts and lib/servicesData.ts.

export type PriceRow = {
    trip: string;
    sedan: number | null; // Toyota Camry
    gmc: number | null; // GMC Yukon
    note?: string;
    href?: string;
};

export type PriceGroup = { id: string; title: string; rows: PriceRow[] };

export const PRICE_GROUPS: PriceGroup[] = [
    {
        id: 'airport',
        title: 'Airport transfers',
        rows: [
            { trip: 'Jeddah Airport → Makkah hotel', sedan: 300, gmc: 450, href: '/routes/jeddah-airport-to-makkah' },
            { trip: 'Makkah hotel → Jeddah Airport', sedan: 250, gmc: 450, href: '/routes/makkah-to-jeddah-airport' },
            { trip: 'Jeddah Airport → Jeddah hotel', sedan: 200, gmc: 300, href: '/routes/jeddah-airport-to-jeddah-hotel' },
            { trip: 'Jeddah hotel → Jeddah Airport', sedan: null, gmc: 250 },
            { trip: 'Jeddah Airport → Madinah hotel', sedan: 400, gmc: 1000, href: '/routes/jeddah-airport-to-madinah' },
            { trip: 'Madinah hotel → Jeddah Airport', sedan: 400, gmc: 1000, href: '/routes/madinah-hotel-to-jeddah-airport' },
            { trip: 'Madinah Airport → Madinah hotel', sedan: 150, gmc: 350, href: '/routes/madinah-airport-to-madinah-hotel' },
            { trip: 'Madinah hotel → Madinah Airport', sedan: 150, gmc: 250, href: '/routes/madinah-hotel-to-madinah-airport' },
        ],
    },
    {
        id: 'intercity',
        title: 'Makkah ↔ Madinah',
        rows: [
            { trip: 'Makkah hotel → Madinah hotel', sedan: 400, gmc: 1000, href: '/routes/makkah-to-madinah' },
            { trip: 'Madinah hotel → Makkah hotel', sedan: 400, gmc: 1000, href: '/routes/madinah-to-makkah' },
            { trip: 'Makkah → Madinah via Badr', sedan: 500, gmc: 1200, note: 'Includes a stop at Badr', href: '/services/badr-ziyarat-tour' },
            { trip: 'Madinah → Makkah via Badr', sedan: 500, gmc: 1200, note: 'Includes a stop at Badr', href: '/services/badr-ziyarat-tour' },
        ],
    },
    {
        id: 'ziyarat',
        title: 'Ziyarat & Meeqat',
        rows: [
            { trip: 'Makkah Ziyarat', sedan: 250, gmc: 450, href: '/services/makkah-ziyarat' },
            { trip: 'Madinah Ziyarat', sedan: 250, gmc: 450, href: '/services/madinah-ziyarat' },
            { trip: 'Madinah Ziyarat + Wadi Jinn', sedan: 350, gmc: 600, href: '/services/madinah-wadi-jinn-tour' },
            { trip: 'Masjid Aisha (Taneem) Meeqat', sedan: 130, gmc: 250, href: '/routes/haram-to-masjid-aisha' },
            { trip: 'Ji’ranah Meeqat', sedan: 150, gmc: 300, href: '/routes/haram-to-jiranah' },
        ],
    },
    {
        id: 'train',
        title: 'Haramain train station',
        rows: [
            { trip: 'Makkah hotel ↔ Makkah train station', sedan: 130, gmc: 250, note: 'Each way', href: '/routes/train-station-transfers-makkah' },
            { trip: 'Madinah hotel ↔ Madinah train station', sedan: 130, gmc: 250, note: 'Each way', href: '/routes/train-station-transfers-madinah' },
        ],
    },
    {
        id: 'taif',
        title: 'Taif day trips & hourly',
        rows: [
            { trip: 'Jeddah → Taif and return', sedan: 650, gmc: 1000, note: 'Return trip', href: '/routes/jeddah-to-taif' },
            { trip: 'Makkah → Taif and return', sedan: 500, gmc: 1000, note: 'Return trip', href: '/routes/makkah-to-taif' },
            { trip: 'Car with driver, per hour', sedan: 100, gmc: 130, note: 'Per hour', href: '/services/hourly-chauffeur' },
        ],
    },
];

export const sar = (n: number | null) => (n == null ? 'On request' : `SAR ${n.toLocaleString('en-US')}`);
