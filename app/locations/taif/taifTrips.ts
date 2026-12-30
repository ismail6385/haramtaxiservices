// Shared, non-client data for the Taif page and its day-trip planner.
// Only owner-approved fares live here (whole vehicle, SAR).

export type Start = 'jeddah' | 'makkah' | 'taif';

export const STARTS: { id: Start; label: string; sub: string; camry: number | null; gmc: number | null; unit?: string }[] = [
    { id: 'jeddah', label: 'From Jeddah', sub: 'Day trip, return to Jeddah', camry: 650, gmc: 1000 },
    { id: 'makkah', label: 'From Makkah', sub: 'Day trip, return to Makkah', camry: 500, gmc: 1000 },
    { id: 'taif', label: 'Already in Taif', sub: 'Driver by the hour', camry: 100, gmc: 130, unit: '/ hour' },
];

export const STOPS: { id: string; t: string; s: string; href: string }[] = [
    { id: 'hada', t: 'Al Hada', s: 'Mountain road, viewpoints, cable car', href: '/locations/taif/al-hada' },
    { id: 'shafa', t: 'Al Shafa', s: 'Higher villages and farms', href: '/locations/taif/shafa' },
    { id: 'roses', t: 'Rose farms', s: 'Best in the spring harvest', href: '/locations/taif/wadi-naaman' },
    { id: 'city', t: 'Taif city centre', s: 'Shubra Palace, old souqs', href: '/locations/taif/city-center' },
    { id: 'rudaf', t: 'Al Rudaf Park', s: 'Rock formations, family park', href: '/locations/taif/al-rudaf' },
    { id: 'hawiya', t: 'Al Hawiya', s: 'North side of the city', href: '/locations/taif/al-hawiya' },
];

export const ROADS = [
    { id: 'hada', t: 'Al Hada road', s: 'The mountain road with hairpin bends and views' },
    { id: 'sayl', t: 'As-Sayl road', s: 'Easier gradient, passes Qarn al-Manazil Miqat' },
    { id: 'any', t: 'Driver decides', s: 'Whichever is open and better on the day' },
] as const;
