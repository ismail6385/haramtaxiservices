// Shared by the Dammam page (#trip-<key> links) and the quote form.
// Distances / times from lib/routesData.ts. Only Dammam → Riyadh carries a
// published starting price on the site; everything else is quoted per vehicle.
export type Trip = {
    key: string;
    label: string;
    pickup: string;
    dropoff: string;
    note: string;
    sedan: number | null;
    gmc: number | null;
    airport?: boolean;
    border?: boolean;
    hourly?: boolean;
};

export const DAMMAM_TRIPS: Trip[] = [
    { key: 'kfac-arrival', label: 'KFAC Airport → Dammam, Khobar or Dhahran', pickup: 'King Fahd International Airport (DMM)', dropoff: '', note: 'About 45–50 km to central Dammam or Khobar, roughly 35–50 minutes.', sedan: null, gmc: null, airport: true },
    { key: 'kfac-departure', label: 'Hotel or home → KFAC Airport', pickup: '', dropoff: 'King Fahd International Airport (DMM)', note: 'The airport is far from the city — leave about an hour for the drive.', sedan: null, gmc: null },
    { key: 'bahrain', label: 'Dammam or Khobar → Bahrain (Causeway)', pickup: 'Dammam', dropoff: 'Manama, Bahrain', note: 'About 70 km. Allow 1.5–3 hours including both border checks.', sedan: null, gmc: null, border: true },
    { key: 'metro', label: 'Within Dammam, Khobar and Dhahran', pickup: 'Dammam', dropoff: 'Al Khobar', note: 'Dammam to Khobar is about 30 minutes; Dhahran is in between.', sedan: null, gmc: null },
    { key: 'jubail', label: 'Dammam → Jubail or Qatif', pickup: 'Dammam', dropoff: 'Jubail Industrial City', note: 'Jubail is about 100 km north (≈ 1 hour); Qatif about 30 minutes.', sedan: null, gmc: null },
    { key: 'riyadh', label: 'Dammam → Riyadh', pickup: 'Dammam', dropoff: 'Riyadh', note: 'About 400 km, roughly 4 hours on the Riyadh–Dammam highway.', sedan: 500, gmc: 1000 },
    { key: 'long', label: 'Al Ahsa, Makkah, Madinah or Jeddah', pickup: 'Dammam', dropoff: '', note: 'Al Ahsa is about 1.5 hours; Makkah and Jeddah are 12+ hour drives.', sedan: null, gmc: null },
    { key: 'hourly', label: 'Car with driver by the hour or day', pickup: 'Dammam', dropoff: '', note: 'For meetings, site visits or shopping with stops — tell us your plan.', sedan: null, gmc: null, hourly: true },
];

export const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;
