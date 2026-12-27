// Shared by the fleet hub page and the vehicle matcher (client).
// Vehicle values match the booking form (lib/supabase.ts).
// Prices: owner-confirmed starting prices only (lib/priceList.ts); others are quoted.

export type Vehicle = {
    value: string;
    name: string;
    kind: string;
    seats: number;
    bags: string;
    bestFor: string;
    note: string;
    img: string;
    href: string;
    from?: { trip: string; price: string };
};

export const FLEET: Vehicle[] = [
    {
        value: 'Toyota Camry',
        name: 'Toyota Camry',
        kind: 'Sedan',
        seats: 4,
        bags: '2–3 suitcases',
        bestFor: 'Couples, solo travellers and small families with light luggage',
        note: 'The most economical choice. With four adults on board, keep luggage to one suitcase each or less.',
        img: '/toyota-camry-taxi-sedan.webp',
        href: '/fleet/toyota-camry',
        from: { trip: 'Jeddah Airport → Makkah hotel', price: 'SAR 300' },
    },
    {
        value: 'Hyundai Staria',
        name: 'Hyundai Staria',
        kind: 'Family van',
        seats: 7,
        bags: '≈ 5–6 suitcases',
        bestFor: 'Families with children and Umrah groups of 5–7',
        note: 'Sliding doors and a flat floor make it easy for children and older passengers to get in and out.',
        img: '/hyundai-staria-family-taxi.webp',
        href: '/fleet/hyundai-staria',
        from: { trip: 'Makkah ↔ Madinah', price: 'SAR 550' },
    },
    {
        value: 'GMC Yukon',
        name: 'GMC Yukon',
        kind: 'Full-size SUV',
        seats: 7,
        bags: '≈ 5–6 suitcases',
        bestFor: 'Families wanting extra comfort, VIP and business travel',
        note: 'The most comfortable option for long drives. With all seven seats in use, luggage space is smaller.',
        img: '/gmc-yukon-xl-taxi.webp',
        href: '/fleet/gmc-yukon',
        from: { trip: 'Jeddah Airport → Makkah hotel', price: 'SAR 450' },
    },
    {
        value: 'Toyota Hiace',
        name: 'Toyota Hiace',
        kind: 'Group van',
        seats: 11,
        bags: 'Depends on group size',
        bestFor: 'Groups of 8–11, Ziyarat with the whole family, staff transport',
        note: 'With all 11 seats filled, space for large suitcases is reduced — tell us your luggage so we can check.',
        img: '/toyota-hiace-commuter-van.webp',
        href: '/fleet/toyota-hiace',
    },
    {
        value: 'Toyota Coaster',
        name: 'Toyota Coaster',
        kind: 'Minibus',
        seats: 17,
        bags: 'Depends on group size',
        bestFor: 'Umrah groups, delegations and events of 12–17 people',
        note: 'One vehicle for the whole group, so everyone travels and arrives together.',
        img: '/toyota-coaster-minibus.webp',
        href: '/fleet/toyota-coaster',
    },
];

export const MATCH_FLEET = FLEET.map(v => ({ value: v.value, name: v.name, kind: v.kind, seats: v.seats, img: v.img, href: v.href, from: v.from }));
