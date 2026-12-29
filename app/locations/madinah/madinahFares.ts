// Owner-approved Madinah fares, shared by the page (schema, FAQ) and the fare board.

export type Leg = 'arrive' | 'stay' | 'leave';
export type Car = 'sedan' | 'gmc';

export interface Fare { trip: string; sedan: number; gmc: number; unit?: string; note?: string }

// Owner-approved fares (SAR, whole vehicle). Keep in sync with the price list.
export const FARES: Record<Leg, Fare[]> = {
    arrive: [
        { trip: 'Madinah Airport (MED) → Madinah hotel', sedan: 150, gmc: 350 },
        { trip: 'Jeddah Airport (JED) → Madinah hotel', sedan: 400, gmc: 1000 },
        { trip: 'Makkah hotel → Madinah hotel', sedan: 400, gmc: 1000 },
        { trip: 'Makkah → Madinah via Badr', sedan: 500, gmc: 1200, note: 'Stop at Badr on the way' },
        { trip: 'Madinah train station → hotel', sedan: 130, gmc: 250 },
    ],
    stay: [
        { trip: 'Madinah Ziyarat', sedan: 250, gmc: 450, note: 'Quba, Qiblatain, Uhud and more' },
        { trip: 'Ziyarat + Wadi Al-Jinn', sedan: 350, gmc: 600 },
        { trip: 'Driver by the hour', sedan: 100, gmc: 130, unit: '/ hour' },
        { trip: 'Hotel ↔ Madinah train station', sedan: 130, gmc: 250 },
    ],
    leave: [
        { trip: 'Madinah hotel → Madinah Airport (MED)', sedan: 150, gmc: 250 },
        { trip: 'Madinah hotel → Makkah hotel', sedan: 400, gmc: 1000, note: 'Miqat stop on request' },
        { trip: 'Madinah → Makkah via Badr', sedan: 500, gmc: 1200 },
        { trip: 'Madinah hotel → Jeddah Airport (JED)', sedan: 400, gmc: 1000 },
    ],
};
