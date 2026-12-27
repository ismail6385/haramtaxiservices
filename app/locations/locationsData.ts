// Locations hub data. Every slug must match a folder in app/locations.
export type City = { name: string; slug: string; desc: string };
export type Region = { name: string; hub?: string; note: string; cities: City[] };

export const REGIONS: Region[] = [
    {
        name: 'Makkah Region',
        hub: 'makkah-region',
        note: 'Makkah, Jeddah Airport (KAIA) and Taif — the heart of Umrah travel.',
        cities: [
            { name: 'Makkah', slug: 'makkah', desc: 'Hotel transfers, Ziyarat, Miqat trips' },
            { name: 'Jeddah', slug: 'jeddah', desc: 'Jeddah Airport (KAIA), Al Balad, Corniche' },
            { name: 'Taif', slug: 'taif', desc: 'Al Hada mountain road, rose farms, Miqat' },
            { name: 'Rabigh', slug: 'rabigh', desc: 'Red Sea coast town north of Jeddah' },
            { name: 'KAEC', slug: 'kaec', desc: 'King Abdullah Economic City, Haramain station' },
            { name: 'Al Qunfudhah', slug: 'al-qunfudhah', desc: 'Southern Red Sea coast' },
        ],
    },
    {
        name: 'Madinah Region',
        hub: 'madinah-region',
        note: 'Madinah, Yanbu on the Red Sea, and AlUla’s heritage sites.',
        cities: [
            { name: 'Madinah', slug: 'madinah', desc: 'Madinah Airport (MED), hotels, Ziyarat' },
            { name: 'Yanbu', slug: 'yanbu', desc: 'Industrial city, Red Sea port, YNB airport' },
            { name: 'AlUla', slug: 'al-ula', desc: 'Hegra, Old Town, Elephant Rock' },
        ],
    },
    {
        name: 'Riyadh Region',
        hub: 'riyadh-region',
        note: 'The capital, King Khalid Airport (RUH) and the towns of central Najd.',
        cities: [
            { name: 'Riyadh', slug: 'riyadh', desc: 'RUH airport, business travel, Diriyah' },
            { name: 'Al Kharj', slug: 'kharj', desc: 'South of Riyadh' },
            { name: 'Majmaah', slug: 'majmaah', desc: 'University town, north of Riyadh' },
            { name: 'Dawadmi', slug: 'dawadmi', desc: 'West of Riyadh on the Makkah road' },
            { name: 'Shaqra', slug: 'shaqra', desc: 'Heritage town near Ushaiger village' },
            { name: 'Zulfi', slug: 'zulfi', desc: 'Northern Riyadh Province' },
            { name: 'Wadi Ad Dawasir', slug: 'wadi-ad-dawasir', desc: 'Southern Riyadh Province' },
        ],
    },
    {
        name: 'Eastern Province',
        hub: 'eastern-province',
        note: 'Dammam, Khobar and Jubail, plus the King Fahd Causeway to Bahrain.',
        cities: [
            { name: 'Dammam', slug: 'dammam', desc: 'Dammam Airport (DMM), Corniche' },
            { name: 'Al Khobar', slug: 'khobar', desc: 'Near the King Fahd Causeway to Bahrain' },
            { name: 'Dhahran', slug: 'dhahran', desc: 'Aramco, KFUPM, Ithra' },
            { name: 'Jubail', slug: 'jubail', desc: 'Jubail Industrial City' },
            { name: 'Qatif', slug: 'qatif', desc: 'Tarut Island, heritage oasis' },
            { name: 'Al Ahsa', slug: 'al-ahsa', desc: 'UNESCO-listed oasis, Al Qara mountain' },
            { name: 'Al Hofuf', slug: 'al-hofuf', desc: 'Main city of Al Ahsa' },
            { name: 'Ras Tanura', slug: 'ras-tanura', desc: 'Coastal industrial town' },
            { name: 'Abqaiq', slug: 'abqaiq', desc: 'Industrial town inland from Dammam' },
            { name: 'Khafji', slug: 'khafji', desc: 'Northern coast near the Kuwait border' },
            { name: 'Hafr Al Batin', slug: 'hafr-al-batin', desc: 'Northern Eastern Province' },
            { name: 'Salwa', slug: 'salwa', desc: 'On the road to the Qatar border' },
            { name: 'Batha', slug: 'batha', desc: 'On the road to the UAE border' },
        ],
    },
    {
        name: 'Asir Region',
        hub: 'asir-region',
        note: 'Cool highlands around Abha — mountain roads and green valleys.',
        cities: [
            { name: 'Abha', slug: 'abha', desc: 'Abha Airport (AHB), Al Soudah' },
            { name: 'Khamis Mushait', slug: 'khamis-mushait', desc: 'Twin city to Abha' },
            { name: 'Bisha', slug: 'bisha', desc: 'Northern Asir, palm farms' },
            { name: 'Al Namas', slug: 'al-namas', desc: 'Highland town north of Abha' },
        ],
    },
    {
        name: 'Tabuk Region',
        hub: 'tabuk-region',
        note: 'The north-west: Tabuk, NEOM, the Red Sea coast and the Jordan border.',
        cities: [
            { name: 'Tabuk', slug: 'tabuk', desc: 'Tabuk Airport (TUU), gateway to NEOM' },
            { name: 'NEOM', slug: 'neom', desc: 'Project sites in the north-west' },
            { name: 'Haql', slug: 'haql', desc: 'Gulf of Aqaba coast' },
            { name: 'Al Wajh', slug: 'al-wajh', desc: 'Red Sea coast town' },
            { name: 'Duba', slug: 'duba', desc: 'Red Sea port town' },
            { name: 'Umluj', slug: 'umluj', desc: 'Lagoons and islands on the Red Sea' },
            { name: 'Halat Ammar', slug: 'halat-mmar', desc: 'Near the Jordan border, north of Tabuk' },
        ],
    },
    {
        name: 'Al Qassim Region',
        note: 'Buraidah and Unaizah, in the date-growing heart of Najd.',
        cities: [
            { name: 'Buraidah', slug: 'buraidah', desc: 'Qassim Airport (ELQ), dates market' },
            { name: 'Unaizah', slug: 'unaizah', desc: 'Heritage town south of Buraidah' },
            { name: 'Al Rass', slug: 'al-rass', desc: 'On the Qassim–Madinah road' },
        ],
    },
    {
        name: 'Hail Region',
        note: 'Hail city and the Jubbah rock art site.',
        cities: [{ name: 'Hail', slug: 'hail', desc: 'Hail Airport (HAS), Jubbah' }],
    },
    {
        name: 'Al Jouf Region',
        note: 'Sakaka, olive farms and the far north.',
        cities: [
            { name: 'Al Jouf (Sakaka)', slug: 'al-jouf', desc: 'Al Jouf Airport, Marid Castle' },
            { name: 'Qurayyat', slug: 'qurayyat', desc: 'Far north near the Jordan border' },
        ],
    },
    {
        name: 'Northern Borders Region',
        note: 'Arar, Rafha and Turaif along the northern highway.',
        cities: [
            { name: 'Arar', slug: 'arar', desc: 'Regional capital' },
            { name: 'Rafha', slug: 'rafha', desc: 'On the northern highway' },
            { name: 'Turaif', slug: 'turaif', desc: 'North-western town' },
            { name: 'Al Haditha', slug: 'al-haditha', desc: 'Near the Jordan border' },
        ],
    },
    {
        name: 'Najran Region',
        note: 'Najran’s old forts and the edge of the Empty Quarter.',
        cities: [
            { name: 'Najran', slug: 'najran', desc: 'Najran Airport, Al-Ukhdood' },
            { name: 'Sharurah', slug: 'sharurah', desc: 'Edge of the Empty Quarter' },
            { name: 'Al Wadeeah', slug: 'al-wadeeah', desc: 'Far south of Najran Region' },
        ],
    },
    {
        name: 'Jazan Region',
        note: 'The southern Red Sea coast and the Farasan Islands ferry.',
        cities: [{ name: 'Jazan', slug: 'jazan', desc: 'Jazan Airport, Corniche, Farasan ferry' }],
    },
    {
        name: 'Al Bahah Region',
        note: 'Mountain villages between Taif and Abha.',
        cities: [{ name: 'Al Baha', slug: 'al-baha', desc: 'Dhee Ain village, Raghadan forest' }],
    },
];

// Most-booked cities, with an owner-confirmed starting price where one exists.
export const TOP = [
    { name: 'Makkah', slug: 'makkah', line: 'Jeddah Airport → Makkah hotel', price: 'SAR 300' },
    { name: 'Madinah', slug: 'madinah', line: 'Madinah Airport → hotel', price: 'SAR 150' },
    { name: 'Jeddah', slug: 'jeddah', line: 'Jeddah Airport → Jeddah hotel', price: 'SAR 200' },
    { name: 'Taif', slug: 'taif', line: 'Makkah → Taif and return', price: 'SAR 500' },
    { name: 'Riyadh', slug: 'riyadh', line: 'Riyadh → Dammam', price: 'SAR 500' },
    { name: 'Dammam', slug: 'dammam', line: 'Dammam → Riyadh', price: 'SAR 500' },
];
