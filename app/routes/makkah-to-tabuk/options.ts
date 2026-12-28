// Shared by the page and the planner. Distances: Makkah–Madinah ≈450 km plus
// Madinah–Tabuk ≈620–630 km (lib/routesData.ts); coastal road ≈1,300 km.
// No published price for this route — quoted per vehicle.
export type Road = {
    key: 'inland' | 'coastal';
    name: string;
    via: string;
    km: string;
    drive: [number, number]; // driving hours, min–max
    stops: string[];
    good: string;
};

export const ROADS: Road[] = [
    {
        key: 'inland',
        name: 'Inland, via Madinah',
        via: 'Makkah → Madinah → Tabuk',
        km: '≈ 1,050–1,100 km',
        drive: [11, 12],
        stops: ['Makkah hotel', 'Madinah — a natural halfway break, or an overnight stay', 'The Madinah–Tabuk highway north', 'Tabuk'],
        good: 'The shorter, quicker road. Pray at Masjid an-Nabawi on the way or split the trip with a night in Madinah.',
    },
    {
        key: 'coastal',
        name: 'Coastal, along the Red Sea',
        via: 'Makkah → Jeddah → Yanbu → Al Wajh → Duba → Tabuk',
        km: '≈ 1,300 km',
        drive: [13, 14],
        stops: ['Makkah hotel', 'Jeddah and the coast road north', 'Yanbu, Umluj and Al Wajh', 'Duba, then inland to Tabuk'],
        good: 'Longer but follows the sea. Useful if you need a drop in Yanbu, Al Wajh or Duba on the way.',
    },
];

export const TABUK_DROPS = ['Tabuk city — hotel or home', 'Tabuk Airport (TUU)', 'Military city / base gate', 'Duba, Haql or the NEOM area', 'Other address in Tabuk Region'];
