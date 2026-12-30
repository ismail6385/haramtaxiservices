// Server-side helpers for the /routes hub. Builds a compact, serialisable list
// from routesData so the client finder never imports the full data file.
import { routesData } from '@/lib/routesData';

export type Region = 'hijaz' | 'central' | 'eastern' | 'south' | 'north' | 'cross';

export const REGIONS: { id: Region | 'all'; label: string }[] = [
    { id: 'all', label: 'All routes' },
    { id: 'hijaz', label: 'Makkah · Madinah · Jeddah' },
    { id: 'central', label: 'Riyadh & Central' },
    { id: 'eastern', label: 'Eastern Province' },
    { id: 'south', label: 'South' },
    { id: 'north', label: 'North & AlUla' },
    { id: 'cross', label: 'Cross-border' },
];

export type RouteEntry = {
    slug: string;
    from: string;
    to: string;
    fromKey: string;
    region: Region;
    distance: string;
    duration: string;
    fare?: string;
};

// Owner-approved fares (whole vehicle, Toyota Camry / GMC Yukon).
export const FARES: { slug: string; trip: string; camry: number; gmc: number; note?: string }[] = [
    { slug: 'jeddah-airport-to-makkah', trip: 'Jeddah Airport → Makkah hotel', camry: 300, gmc: 450 },
    { slug: 'makkah-to-jeddah-airport', trip: 'Makkah hotel → Jeddah Airport', camry: 250, gmc: 450 },
    { slug: 'jeddah-airport-to-jeddah-hotel', trip: 'Jeddah Airport → Jeddah hotel', camry: 200, gmc: 300 },
    { slug: 'makkah-to-madinah', trip: 'Makkah → Madinah', camry: 400, gmc: 1000 },
    { slug: 'madinah-to-makkah', trip: 'Madinah → Makkah', camry: 400, gmc: 1000 },
    { slug: 'jeddah-to-madinah', trip: 'Jeddah → Madinah', camry: 400, gmc: 1000 },
    { slug: 'madinah-airport-to-madinah-hotel', trip: 'Madinah Airport → Madinah hotel', camry: 150, gmc: 350 },
    { slug: 'madinah-hotel-to-madinah-airport', trip: 'Madinah hotel → Madinah Airport', camry: 150, gmc: 250 },
    { slug: 'makkah-to-taif', trip: 'Makkah → Taif, return', camry: 500, gmc: 1000 },
    { slug: 'jeddah-to-taif', trip: 'Jeddah → Taif, return', camry: 650, gmc: 1000 },
    { slug: 'haram-to-masjid-aisha', trip: 'Makkah → Masjid Aisha Miqat & back', camry: 130, gmc: 250 },
    { slug: 'haram-to-jiranah', trip: 'Makkah → Ji’ranah Miqat & back', camry: 150, gmc: 300 },
    { slug: 'makkah-ziyarat-tour', trip: 'Makkah Ziyarat', camry: 250, gmc: 450 },
    { slug: 'madinah-ziyarat-tour', trip: 'Madinah Ziyarat', camry: 250, gmc: 450 },
];

const NAMES: Record<string, string> = {
    'al-ahsa': 'Al Ahsa', alula: 'AlUla', 'alula-airport': 'AlUla Airport', neom: 'NEOM', 'neom-city': 'NEOM City',
    hafr: 'Hafr Al Batin', haram: 'Masjid al-Haram', hotel: 'Makkah hotel', 'haram-transport': 'Haram',
    'masjid-aisha': 'Masjid Aisha Miqat', jiranah: 'Ji’ranah Miqat', khamis: 'Khamis Mushait', uae: 'UAE',
    'rijal-almaa': 'Rijal Almaa', 'al-jouf-airport': 'Al Jouf Airport', 'red-sea-airport': 'Red Sea Airport',
    'edge-of-the-world': 'Edge of the World', 'al-wahbah-crater': 'Al Wahbah Crater', 'durra-border': 'Al Durra border',
    'dammam-railway-station': 'Dammam railway station',
};

const SPECIAL: Record<string, { from: string; to: string }> = {
    'train-station-transfers-makkah': { from: 'Makkah', to: 'Haramain train station' },
    'train-station-transfers-madinah': { from: 'Madinah', to: 'Haramain train station' },
    'makkah-ziyarat-tour': { from: 'Makkah', to: 'Ziyarat tour' },
    'madinah-ziyarat-tour': { from: 'Madinah', to: 'Ziyarat tour' },
    'umrah-travel-agency': { from: 'Umrah', to: 'Transport for travel agencies' },
    'hajj-travel-agency': { from: 'Hajj', to: 'Transport for travel agencies' },
    'umrah-transport': { from: 'Umrah', to: 'Transport between the holy cities' },
    'luxury-umrah-transport': { from: 'Umrah', to: 'GMC Yukon transport' },
};

const name = (k: string) =>
    NAMES[k] ?? k.split('-').map(w => (w === 'al' ? 'Al' : w.charAt(0).toUpperCase() + w.slice(1))).join(' ');

const HIJAZ = ['makkah', 'jeddah', 'jeddah-airport', 'jeddah-hotel', 'madinah', 'madinah-airport', 'madinah-hotel', 'taif', 'taif-airport', 'yanbu', 'haram', 'hotel', 'al-lith', 'badr', 'umluj', 'red-sea-airport'];
const CENTRAL = ['riyadh', 'riyadh-airport', 'riyadh-city', 'qassim', 'buraidah', 'unayzah', 'hail', 'diriyah', 'ushaiger', 'jubbah'];
const EASTERN = ['dammam', 'dammam-airport', 'dammam-railway-station', 'khobar', 'dhahran', 'jubail', 'al-ahsa', 'qatif', 'khafji', 'hafr', 'haradh', 'al-uqair', 'half-moon-bay'];
const SOUTH = ['abha', 'khamis', 'khamis-mushait', 'jazan', 'najran', 'al-baha', 'fayfa', 'habala', 'al-soudah', 'rijal-almaa'];
const ABROAD = /^(bahrain|kuwait|doha|qatar|dubai|abu-dhabi|sharjah|al-ain|ras-al-khaimah|muscat|ibri|sohar|aqaba|uae)|-border$/;

function regionOf(from: string, to: string): Region {
    if (ABROAD.test(from) || ABROAD.test(to)) return 'cross';
    if (HIJAZ.includes(from)) return 'hijaz';
    if (CENTRAL.includes(from)) return 'central';
    if (EASTERN.includes(from)) return 'eastern';
    if (SOUTH.includes(from)) return 'south';
    return 'north';
}

export function buildRouteIndex(): RouteEntry[] {
    const fareBySlug = new Map(FARES.map(f => [f.slug, `SAR ${f.camry}`]));
    return routesData.map(r => {
        const special = SPECIAL[r.slug];
        const [f, t] = special ? [r.slug.split('-')[0], ''] : r.slug.split('-to-');
        return {
            slug: r.slug,
            from: special ? special.from : name(f),
            to: special ? special.to : name(t),
            fromKey: special ? special.from.toLowerCase() : f,
            region: special ? 'hijaz' : regionOf(f, t),
            distance: r.distance,
            duration: r.duration,
            fare: fareBySlug.get(r.slug),
        };
    });
}
