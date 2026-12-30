// Shared, non-client data for the Makkah to Bahrain page and its planner.
// Road distances and times are approximate; border time is never estimated.

export const LEGS = [
    { id: 'l1', from: 'Makkah', to: 'Riyadh', km: 870, time: '8–9 h', note: 'East on Highway 40 across the Najd plateau.' },
    { id: 'l2', from: 'Riyadh', to: 'Al Khobar', km: 420, time: 'about 4 h', note: 'The Riyadh–Dammam highway to the Gulf coast.' },
    { id: 'l3', from: 'Al Khobar', to: 'Bahrain', km: 60, time: 'about 1 h + border', note: 'King Fahd Causeway, Saudi and Bahraini checks, then Manama.' },
] as const;

export const TOTAL_KM = LEGS.reduce((s, l) => s + l.km, 0);

export type Pace = 'straight' | 'riyadh' | 'khobar';

// Hours used for the planner's clock estimates, including short prayer and meal stops.
export const PACES: { id: Pace; t: string; s: string; days: { label: string; hours: [number, number]; plusBorder: boolean }[] }[] = [
    {
        id: 'straight',
        t: 'Straight through',
        s: 'One long day, same car the whole way',
        days: [{ label: 'Makkah → Bahrain', hours: [14, 16], plusBorder: true }],
    },
    {
        id: 'riyadh',
        t: 'Night in Riyadh',
        s: 'Split the drive roughly in half',
        days: [
            { label: 'Makkah → Riyadh', hours: [9, 10], plusBorder: false },
            { label: 'Riyadh → Bahrain', hours: [5, 6], plusBorder: true },
        ],
    },
    {
        id: 'khobar',
        t: 'Night in Al Khobar',
        s: 'Cross the causeway fresh in the morning',
        days: [
            { label: 'Makkah → Al Khobar', hours: [13, 14], plusBorder: false },
            { label: 'Al Khobar → Bahrain', hours: [1, 1.5], plusBorder: true },
        ],
    },
];
