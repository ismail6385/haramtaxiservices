// Shared by the page and the night planner. ≈850 km via Buraidah (Qassim):
// Riyadh–Buraidah ≈330 km, Buraidah–Madinah ≈520 km. 8–9 h driving.
// No published price for this route; Madinah Ziyarat add-on is owner-confirmed.
export const DRIVE: [number, number] = [8, 9];
export const BREAKS: [number, number] = [1, 1.5];

export const DEPARTURES = [
    { key: 'isha', label: 'After Isha', time: '21:30', note: 'Most popular — drive through the night, reach Madinah in the morning.' },
    { key: 'late', label: 'Late night', time: '23:00', note: 'Sleep a little at home first, arrive late morning.' },
    { key: 'dawn', label: 'After Fajr', time: '05:30', note: 'Daytime drive, arrive in the afternoon in time for Asr or Maghrib.' },
    { key: 'custom', label: 'My own time', time: '', note: 'Pick any time that works for you.' },
] as const;

export const ZIYARAT = { sedan: 250, gmc: 450 };

export const sar = (n: number) => `SAR ${n.toLocaleString('en-US')}`;

export function addHours(time: string, h: number) {
    const [hh, mm] = time.split(':').map(Number);
    const total = hh * 60 + mm + Math.round(h * 60);
    const day = Math.floor(total / 1440);
    const m = total % 1440;
    return { clock: `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, day };
}
