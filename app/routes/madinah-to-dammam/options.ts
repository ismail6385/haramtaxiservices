// Shared by the page and the planner. Usual road: Madinah → Buraidah (≈520 km)
// → Riyadh (≈330 km) → Dammam (≈400 km) ≈ 1,200–1,250 km, 11.5–12.5 h driving.
// No published price for this route — quoted per vehicle.
export const LEGS = [
    { from: 'Madinah', to: 'Buraidah (Qassim)', km: 520, h: '≈ 5 h' },
    { from: 'Buraidah', to: 'Riyadh', km: 330, h: '≈ 3–3.5 h' },
    { from: 'Riyadh', to: 'Dammam', km: 400, h: '≈ 4 h' },
];

export const SPLITS = [
    { key: 'oneday', label: 'All in one day', day1: '11.5–12.5 h driving plus breaks', day2: '' },
    { key: 'buraidah', label: 'Night in Buraidah', day1: '≈ 5 h to Buraidah', day2: '≈ 7–7.5 h on to Dammam' },
    { key: 'riyadh', label: 'Night in Riyadh', day1: '≈ 8–8.5 h to Riyadh', day2: '≈ 4 h on to Dammam' },
] as const;

export const DROPS = ['Dammam', 'Al Khobar', 'Dhahran', 'Qatif', 'Jubail (≈ 1 h further)', 'King Fahd Airport (DMM)'];

export const DRIVE: [number, number] = [11.5, 12.5];
export const BREAKS: [number, number] = [1.5, 2];

export function addHours(time: string, h: number) {
    const [hh, mm] = time.split(':').map(Number);
    const total = hh * 60 + mm + Math.round(h * 60);
    const day = Math.floor(total / 1440);
    const m = total % 1440;
    return { clock: `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, day };
}
