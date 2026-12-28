// Owner-confirmed per-hour rates (SAR, car with driver). Other vehicles: enter a rate manually.
export const HOURLY_RATES: Record<string, number> = {
    'Toyota Camry': 100,
    'GMC Yukon': 130,
}

export const HOUR_OPTIONS = [2, 3, 4, 5, 6, 8, 10, 12]

/** hours × rate, rounded to 2 decimals; 0 when either is missing. */
export function hourlyTotal(hours: number, rate: number) {
    if (!(hours > 0) || !(rate > 0)) return 0
    return Math.round(hours * rate * 100) / 100
}
