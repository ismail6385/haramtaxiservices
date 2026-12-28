// Shared by the page and the quote form. Fares: starting prices per vehicle
// from lib/routesData.ts (madinah-to-makkah): direct and via Badr. null = quote.
export type Fare = { value: string; name: string; kind: string; pax: number; bags: string; direct: number | null; badr: number | null; img: string };

export const FARES: Fare[] = [
    { value: 'Toyota Camry', name: 'Toyota Camry', kind: 'Sedan', pax: 4, bags: '2 suitcases', direct: 400, badr: 500, img: '/toyota-camry-taxi-sedan.webp' },
    { value: 'Hyundai Staria', name: 'Hyundai Staria', kind: 'Family van', pax: 7, bags: '≈ 5 suitcases', direct: 550, badr: null, img: '/hyundai-staria-family-taxi.webp' },
    { value: 'GMC Yukon', name: 'GMC Yukon', kind: 'Full-size SUV', pax: 7, bags: '≈ 5–6 suitcases', direct: 1000, badr: 1200, img: '/gmc-yukon-xl-taxi.webp' },
    { value: 'Toyota Hiace', name: 'Toyota Hiace', kind: 'Group van', pax: 11, bags: 'Depends on group', direct: null, badr: null, img: '/toyota-hiace-commuter-van.webp' },
    { value: 'Toyota Coaster', name: 'Toyota Coaster', kind: 'Minibus', pax: 17, bags: 'Depends on group', direct: null, badr: null, img: '/toyota-coaster-minibus.webp' },
];

export const MADINAH_PICKUPS = ['Madinah hotel (central area)', 'Madinah Airport (MED)', 'Madinah Haramain train station', 'Home or address in Madinah'];

export const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;
