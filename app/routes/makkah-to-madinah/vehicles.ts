// Single source for vehicle specs and starting fares on this page.
// Fares are owner-approved starting prices per vehicle (see lib/routesData.ts → makkah-to-madinah).
export type Vehicle = {
    value: string; // must match lib/supabase.ts vehicle names (booking form)
    name: string;
    kind: string;
    pax: number;
    bags: number;
    fare: number | null; // SAR, starting price per vehicle; null = quote
    img: string;
    text: string;
};

export const VEHICLES: Vehicle[] = [
    {
        value: 'Toyota Camry', name: 'Toyota Camry', kind: 'Sedan', pax: 4, bags: 2, fare: 450,
        img: '/toyota-camry-taxi-sedan.webp',
        text: 'For couples and small groups travelling with light luggage.',
    },
    {
        value: 'Hyundai Staria', name: 'Hyundai Staria', kind: 'Family MPV', pax: 7, bags: 5, fare: 550,
        img: '/hyundai-staria-family-taxi.webp',
        text: 'For families who need more seats and room for suitcases. Sliding doors help elderly passengers.',
    },
    {
        value: 'GMC Yukon', name: 'GMC Yukon XL', kind: 'Full-size SUV', pax: 7, bags: 6, fare: 1000,
        img: '/gmc-yukon-xl-taxi.webp',
        text: 'For families who prefer a large SUV, with a little more luggage space than the Staria.',
    },
    {
        value: 'Toyota Hiace', name: 'Toyota Hiace', kind: 'Van', pax: 11, bags: 10, fare: null,
        img: '/toyota-hiace-commuter-van.webp',
        text: 'For larger families and small groups travelling together with full luggage.',
    },
    {
        value: 'Toyota Coaster', name: 'Toyota Coaster', kind: 'Minibus', pax: 17, bags: 15, fare: null,
        img: '/toyota-coaster-minibus.webp',
        text: 'For organised Umrah groups moving between the two cities together.',
    },
];

export const fareLabel = (v: Vehicle) => (v.fare ? `From SAR ${v.fare.toLocaleString('en-US')}` : 'Request quote');
