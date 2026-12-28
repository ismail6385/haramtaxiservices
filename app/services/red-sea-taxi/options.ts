// Stops along the Red Sea coast road, south → north. `km` is an approximate
// road distance from Jeddah where the site has one (lib/routesData.ts:
// Jeddah–Yanbu 350, Jeddah–Umluj 560, Umluj–Red Sea Airport ≈78); null = on quote.
export type Stop = { key: string; name: string; km: number | null; note: string; href: string };

export const STOPS: Stop[] = [
    { key: 'jeddah', name: 'Jeddah', km: 0, note: 'City, corniche and King Abdulaziz Airport (JED) — where most coast trips start.', href: '/locations/jeddah' },
    { key: 'kaec', name: 'KAEC', km: 110, note: 'King Abdullah Economic City: beaches, compounds and a Haramain train station, about an hour north of Jeddah.', href: '/locations/kaec' },
    { key: 'rabigh', name: 'Rabigh', km: 150, note: 'Coastal town just past KAEC, on the way to Yanbu.', href: '/routes/jeddah-to-yanbu' },
    { key: 'yanbu', name: 'Yanbu', km: 350, note: 'Yanbu Al Bahr, the industrial city and Yanbu Airport — the big town on the central coast.', href: '/locations/yanbu' },
    { key: 'umluj', name: 'Umluj', km: 560, note: 'Quiet coastal town with beaches and islands offshore, about 5.5–6 hours from Jeddah.', href: '/locations/umluj' },
    { key: 'rsi', name: 'Red Sea Intl Airport', km: 640, note: 'The airport serving the Red Sea resort area, about 80 km north of Umluj.', href: '/services/red-sea-airport-taxi' },
    { key: 'wajh', name: 'Al Wajh', km: null, note: 'Historic port town further north, with its own small airport.', href: '/locations/al-wajh' },
    { key: 'duba', name: 'Duba', km: null, note: 'Northern port town, where the coast road turns inland towards Tabuk.', href: '/locations/duba' },
    { key: 'neom', name: 'NEOM area', km: null, note: 'The far north-west. Usually reached via Tabuk or Duba — tell us the exact site.', href: '/locations/neom' },
];

export const TRIP_TYPES = ['One-way transfer', 'Airport to resort or hotel', 'Return trip', 'Several days along the coast'];

export function distance(a: Stop, b: Stop) {
    if (a.km === null || b.km === null) return null;
    return Math.abs(a.km - b.km);
}
