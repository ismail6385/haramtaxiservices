// Shared by the Jeddah page (#trip-n links) and the quote form.
export const JEDDAH_TRIPS = [
    { label: 'Jeddah Airport → Makkah hotel', pickup: 'Jeddah Airport (KAIA)', dropoff: 'Makkah hotel', sedan: 300, gmc: 450 },
    { label: 'Jeddah Airport → Jeddah hotel', pickup: 'Jeddah Airport (KAIA)', dropoff: 'Jeddah hotel', sedan: 200, gmc: 300 },
    { label: 'Jeddah hotel → Jeddah Airport', pickup: 'Jeddah hotel', dropoff: 'Jeddah Airport (KAIA)', sedan: null, gmc: 250 },
    { label: 'Jeddah Airport → Madinah hotel', pickup: 'Jeddah Airport (KAIA)', dropoff: 'Madinah hotel', sedan: 400, gmc: 1000 },
    { label: 'Jeddah → Taif and return', pickup: 'Jeddah', dropoff: 'Taif (return trip)', sedan: 650, gmc: 1000 },
    { label: 'Car with driver by the hour', pickup: 'Jeddah', dropoff: '', sedan: 100, gmc: 130 },
    { label: 'Other trip', pickup: 'Jeddah', dropoff: '', sedan: null, gmc: null },
] as const;
