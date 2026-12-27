import { NextResponse } from 'next/server'

const MARKDOWN = `# Haram Taxi Service — Premium Taxi & Transportation in Saudi Arabia

**Website:** https://haramtaxiservice.com
**WhatsApp / Phone:** +966575806733
**Available:** 24/7

---

## About

Haram Taxi Service is Saudi Arabia's leading private transportation provider, trusted by thousands of Umrah and Hajj pilgrims. We offer professional, door-to-door taxi services across Makkah, Madinah, Jeddah, and all major Saudi cities.

---

## Services

- **Umrah Transport** — Private taxis for pilgrims visiting Makkah and Madinah
- **Airport Transfers** — Jeddah (JED), Madinah (MED), Dammam (DMM)
- **Intercity Transfers** — Makkah ↔ Madinah, Jeddah ↔ Makkah, and more
- **VIP Transfers** — Luxury vehicles with professional chauffeurs
- **Group Transport** — Vans and buses for families and groups

---

## Vehicle Fleet

| Vehicle | Seats | Class |
|---------|-------|-------|
| Toyota Camry | 4 | Economy |
| Hyundai Staria | 7 | Premium |
| Toyota HiAce | 11 | Group |
| GMC Yukon | 6 | VIP |
| Toyota Coaster | 17 | Large Group |

---

## Popular Routes & Pricing (SAR)

Prices are per vehicle, one way unless noted.

| Route | Sedan (Toyota Camry) | GMC Yukon |
|-------|----------------------|-----------|
| Jeddah Airport → Makkah hotel | SAR 300 | SAR 450 |
| Makkah hotel → Jeddah Airport | SAR 250 | SAR 450 |
| Jeddah Airport → Jeddah hotel | SAR 200 | SAR 300 |
| Makkah ↔ Madinah (hotel to hotel) | SAR 400 | SAR 1,000 |
| Makkah ↔ Madinah via Badr | SAR 500 | SAR 1,200 |
| Jeddah Airport ↔ Madinah hotel | SAR 400 | SAR 1,000 |
| Madinah Airport → Madinah hotel | SAR 150 | SAR 350 |
| Makkah or Madinah Ziyarat | SAR 250 | SAR 450 |
| Madinah Ziyarat + Wadi Jinn | SAR 350 | SAR 600 |
| Masjid Aisha Meeqat | SAR 130 | SAR 250 |
| Ji'ranah Meeqat | SAR 150 | SAR 300 |
| Hotel ↔ Haramain train station (Makkah or Madinah) | SAR 130 | SAR 250 |
| Jeddah → Taif and return | SAR 650 | SAR 1,000 |
| Makkah → Taif and return | SAR 500 | SAR 1,000 |
| Per hour | SAR 100 | SAR 130 |

Full pricing: https://haramtaxiservice.com/pricing

---

## How to Book

1. **WhatsApp:** Send a message to +966575806733 with pickup, destination, date, and number of passengers
2. **Online form:** https://haramtaxiservice.com/booking

---

## Locations Served

Makkah, Madinah, Jeddah, Riyadh, Dammam, Taif, Al-Ula, Neom, Buraidah, Al-Hofuf, Najran, Zulfi, Majmaah, Al-Jouf, and more.

Full list: https://haramtaxiservice.com/locations

---

## Why Choose Us

- 24/7 availability including Hajj and Ramadan peak seasons
- Licensed, professional drivers
- Fixed prices — no surge pricing
- Vehicles serviced for Haram zone access
- English and Arabic speaking drivers

---

## Contact

- **WhatsApp/Phone:** +966575806733
- **Website:** https://haramtaxiservice.com
- **Booking:** https://haramtaxiservice.com/booking
- **Pricing:** https://haramtaxiservice.com/pricing
- **Routes:** https://haramtaxiservice.com/routes
- **Fleet:** https://haramtaxiservice.com/fleet
`

export async function GET() {
  return new NextResponse(MARKDOWN, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      'x-markdown-tokens': String(MARKDOWN.split(/\s+/).length),
    },
  })
}
