export interface RoutePricing {
    vehicle: string;
    price: string;
    capacity: string;
    luggage: string;
}

export interface RouteData {
    slug: string;
    title: string;
    description: string;
    h1: string;
    distance: string;
    duration: string;
    content: string;
    image?: string;
    pricing: RoutePricing[];
    faqs: { question: string; answer: string }[];
    // Optional — omitted (undefined) preserves existing behavior for all other routes.
    showPilgrimTips?: boolean;
    contextualLinks?: { label: string; href: string }[];
    /** Shown under the pricing table, e.g. airport fees. */
    pricingNote?: string;
}

export const routesData: RouteData[] = [
    {
        slug: "jeddah-airport-to-makkah",
        title: "Taxi Jeddah Airport to Makkah | competitive quotes",
        description: "Book reliable taxi from Jeddah Airport (KAIA) to Makkah Hotel. 24/7 service, meet & greet. Camry Available, GMC Available. No hidden fees.",
        h1: "Trusted Taxi from Jeddah Airport to Makkah",
        distance: "100 km",
        duration: "1 hour 15 minutes",
        content: "Start your Umrah journey with peace of mind. Our driver will wait for you at the Jeddah Airport arrivals hall with a name sign. We service all terminals including Terminal 1, North Terminal, and Hajj Terminal. Direct transfer to your hotel in Makkah (Clock Tower, Aziziyah, etc).",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 300 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
            { vehicle: "GMC Yukon", price: "From 450 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Coaster", price: "Get Quote", capacity: "17 Pax", luggage: "15 Bags" },
        ],
        pricingNote: "Airport parking fee: passengers arriving on a tourist visa or an Umrah visa pay an extra 90 SAR airport parking fee. Umrah visa holders are transported in a Nusuk-registered vehicle.",
        faqs: [
            { question: "Is there an airport parking fee?", answer: "Yes. If you arrive on a tourist visa or an Umrah visa, an extra 90 SAR airport parking fee is added to the fare. Umrah visa holders are transported in a Nusuk-registered vehicle." },
            { question: "How much is a taxi from Jeddah Airport to Makkah?", answer: "Prices start from Get Quote for a Camry and Get Quote for a GMC Yukon." },
            { question: "Do you pick up from the New Terminal 1?", answer: "Yes, we provide pickups from all Jeddah Airport terminals." }
        ]
    },
    {
        slug: "jeddah-to-madinah",
        title: "Taxi Jeddah to Madinah | 2027 Rates",
        description: "Book a taxi from Jeddah City/Airport to Madinah. Direct transfer, comfortable vehicles. competitive quotes competitive quotes - WhatsApp for Quote.",
        h1: "Jeddah to Madinah Taxi Service",
        distance: "400 km",
        duration: "4 hours",
        content: "Travel seamlessly from Jeddah to the Prophet's City of Madinah with our private door-to-door taxi. Whether departing from a Jeddah hotel or King Abdulaziz International Airport (KAIA), we deliver you directly to any Madinah hotel near Masjid Nabawi via the fast Hijrah Highway in approximately 4 hours. No shared rides, no detours — just you, your family, and a professional driver.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 400 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
            { vehicle: "GMC Yukon", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long does the Jeddah to Madinah taxi take?",
                            "answer": "The journey is approximately 400 km and takes around 4 hours via the Hijrah Highway."
                  },
                  {
                            "question": "Is the Jeddah to Madinah taxi a private ride?",
                            "answer": "Yes, all our transfers are 100% private door-to-door with no shared passengers."
                  },
                  {
                            "question": "Can I be picked up from a Jeddah hotel instead of the airport?",
                            "answer": "Absolutely. We pick up from any Jeddah hotel, residence, or King Abdulaziz Airport (KAIA)."
                  }
        ]
    },
    {
        slug: "makkah-to-madinah",
        title: "Makkah to Madinah Taxi | Private Umrah Transfer",
        description: "Private taxi from your Makkah hotel to Madinah. Camry, Staria, GMC Yukon XL, Hiace or Coaster. About 435–450 km, 4–5 hours. Optional stops on request.",
        h1: "Makkah to Madinah Private Taxi Transfer",
        distance: "About 435–450 km",
        duration: "4 - 5 hours",
        content: "A private transfer from your hotel or address in Makkah to your destination in Madinah, usually on the Hijrah Highway. The drive is about 435–450 km and takes around 4–5 hours, plus any breaks. Optional stops, such as a Badr detour or a Miqat stop, can be requested when you book; the time and any change to the fare are confirmed before booking.",
        pricingNote: "Via Badr (Ziyarat stop on the way): Toyota Camry from 500 SAR, GMC Yukon from 1,200 SAR.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 400 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "From 550 SAR", capacity: "7 Pax", luggage: "5 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
            { vehicle: "GMC Yukon", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Coaster", price: "Get Quote", capacity: "17 Pax", luggage: "15 Bags" },
        ],
        faqs: [
            { question: "How much is a taxi from Makkah to Madinah?", answer: "From 400 SAR in a Toyota Camry, 550 SAR in a Hyundai Staria and 1,000 SAR in a GMC Yukon, for the whole vehicle (not per person)." },
            { question: "How long is the drive from Makkah to Madinah?", answer: "About 435–450 km, which takes around 4–5 hours of driving, plus any breaks or optional detour." },
            { question: "Can we arrange a Miqat stop?", answer: "Tell us before booking if your plans include a Miqat stop, so the route, timing and any extra cost can be confirmed. Our drivers do not give religious rulings." }
        ]
    },
    {
        slug: "makkah-to-jeddah-airport",
        title: "Taxi Makkah Hotel to Jeddah Airport | 24/7 Drop-off",
        description: "Reliable transfer from your Makkah hotel to King Abdulaziz Airport (Jeddah). Arrive on time for your flight. competitive rates starting Get Quote",
        h1: "Makkah Hotel to Jeddah Airport Taxi",
        distance: "100 km",
        duration: "1 hour 15 minutes",
        content: "End your Umrah trip with a hassle-free ride to the airport. We pick you up from your hotel lobby in Makkah (Clock Tower, Aziziyah, etc) and drop you off at your departure terminal in Jeddah (Terminal 1, North Terminal, or Hajj Terminal). Ensure you arrive on time for your flight with our reliable taxi service.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 250 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
            { vehicle: "GMC Yukon", price: "From 450 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Coaster", price: "Get Quote", capacity: "17 Pax", luggage: "15 Bags" },
        ],
        faqs: [
            { question: "When should I leave Makkah for my flight?", answer: "We recommend leaving at least 4 hours before your international flight departure." }
        ]
    },
    {
        slug: "madinah-hotel-to-jeddah-airport",
        title: "Madinah to Jeddah Airport Taxi | Direct Transfer",
        description: "Book a direct taxi from Madinah Hotel to Jeddah Airport. Fast and comfortable via Hijrah Highway. Prices start from Get Quote",
        h1: "Madinah Hotel to Jeddah Airport Transfer",
        distance: "415 km",
        duration: "4 hours",
        content: "Direct transfer from your hotel in Madinah to Jeddah Airport. Avoid the hassle of buses and travel in privacy.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 400 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
            { vehicle: "GMC Yukon", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Coaster", price: "Get Quote", capacity: "17 Pax", luggage: "15 Bags" },
        ],
        faqs: [
            { question: "Is it a direct ride?", answer: "Yes, this is a private non-stop transfer to Jeddah Airport." }
        ]
    },
    {
        slug: "madinah-hotel-to-madinah-airport",
        title: "Madinah Hotel to Airport Taxi | Prince Mohammad Airport",
        description: "Quick transfer from your Madinah hotel to Prince Mohammad Bin Abdulaziz Airport. 24/7 Service.",
        h1: "Madinah Hotel to Madinah Airport Taxi",
        distance: "20 km",
        duration: "25 minutes",
        content: "Fast and convenient drop-off to Madinah Airport. Ensure you arrive on time for your departure.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 150 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
            { vehicle: "GMC Yukon", price: "From 250 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How far is Madinah city from Madinah Airport?",
                            "answer": "Most Madinah hotels are 20–30 km from Prince Mohammad Bin Abdulaziz Airport, approximately 25 minutes by taxi."
                  },
                  {
                            "question": "How early should I leave my hotel for my flight?",
                            "answer": "We recommend booking your taxi at least 3 hours before your flight for domestic and 4 hours for international departures."
                  },
                  {
                            "question": "Do you track my flight in case of delays?",
                            "answer": "Yes, we monitor flight schedules so your driver is always on time."
                  }
        ]
    },
    {
        slug: "dammam-to-makkah",
        title: "Dammam to Makkah Taxi | Long Distance Transfer",
        description: "Private taxi from Dammam/Khobar/Dhahran to Makkah. Comfortable long-distance travel.",
        h1: "Dammam to Makkah Taxi Transfer",
        distance: "1,250 km",
        duration: "12-13 hours",
        content: "A premium long-distance service for those who prefer road travel over flying. We provide spacious vehicles like GMC Yukon for this long journey.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Dammam to Makkah?",
                            "answer": "The journey is approximately 1,250 km and takes 12–13 hours by private taxi."
                  },
                  {
                            "question": "Is a rest stop included on this long journey?",
                            "answer": "Yes, our driver will make comfort stops along the route so passengers can rest, pray, and refresh."
                  },
                  {
                            "question": "Which vehicle is best for Dammam to Makkah?",
                            "answer": "We recommend the GMC Yukon for maximum comfort on this long-haul journey."
                  }
        ]
    },
    {
        slug: "riyadh-to-makkah",
        title: "Riyadh to Makkah Taxi | Private Car for Umrah, Door to Hotel",
        description: "Private taxi from Riyadh to your Makkah hotel for Umrah — about 870 km via Taif, with a Miqat stop for ihram. WhatsApp quote.",
        h1: "Riyadh to Makkah Taxi Service",
        distance: "About 870 km",
        duration: "8-9 hours",
        content: "Private transfer from Riyadh to your hotel in Makkah via Highway 40 and the Taif region, with stops for prayer, rest and the Miqat (Qarn al-Manazil) for pilgrims entering ihram.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Riyadh to Makkah?",
                            "answer": "The journey is approximately 870 km and takes 8–9 hours by private taxi via the Makkah–Madinah highway."
                  },
                  {
                            "question": "Can I book a Riyadh to Makkah taxi for Umrah?",
                            "answer": "Yes, this is one of our most popular Umrah routes. We offer vehicle options from Camry to GMC Yukon."
                  },
                  {
                            "question": "Is there a rest stop along the way?",
                            "answer": "Yes. Rest, meal and prayer stops can be planned along the route — tell us what you need when you book."
                  }
        ]
    },
    {
        slug: "tabuk-to-jordan-border",
        title: "Tabuk to Jordan Border Taxi Transfer",
        description: "Taxi service from Tabuk to Halat Ammar or Haql border crossings. Reliable border transfer.",
        h1: "Tabuk to Jordan Border Transfer",
        distance: "About 110–120 km",
        duration: "About 1.5 hours",
        content: "Crossing into Jordan? We provide transfers from Tabuk city/airport to the Halat Ammar border or Al Durra border (Haql).",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
                  {
                            "question": "Which border crossing is used for Tabuk to Jordan?",
                            "answer": "We typically use the Halat Ammar border crossing, which is approximately 110–120 km from Tabuk city."
                  },
                  {
                            "question": "Do I need a visa for Jordan?",
                            "answer": "Most nationalities can get a Jordan visa on arrival. We recommend confirming your visa requirements before travel."
                  },
                  {
                            "question": "How long does the border crossing take?",
                            "answer": "Border processing usually takes 30–60 minutes depending on traffic. We account for this in our quoted journey time."
                  }
        ]
    },
    {
        slug: "alula-to-madinah",
        title: "AlUla to Madinah Taxi Transfer",
        description: "Scenic drive from AlUla to Madinah. Visit the Prophet's Mosque after your tour of Hegra.",
        h1: "AlUla to Madinah Taxi Service",
        distance: "330 km",
        duration: "3.5 hours",
        content: "Private transfer from AlUla's resorts to Madinah. Enjoy the desert landscapes in comfort.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from AlUla to Madinah?",
                            "answer": "The journey is approximately 330 km and takes around 3.5 hours via the Hejaz highway."
                  },
                  {
                            "question": "Can I be picked up from an AlUla resort?",
                            "answer": "Yes, we pick up from all major AlUla resorts including Habitas, Banyan Tree, and Shaden."
                  },
                  {
                            "question": "Is this a private taxi or shared?",
                            "answer": "This is a 100% private transfer. No other passengers will be in your vehicle."
                  }
        ]
    },
    {
        slug: "najran-to-yemen-border",
        title: "Najran to Yemen Border (Wadeeah) Taxi",
        description: "Transport from Najran to Al Wadeeah border crossing.",
        h1: "Najran to Yemen Border Taxi",
        distance: "350 km",
        duration: "4 hours",
        content: "Specialized transfer service to the Al Wadeeah border crossing into Yemen.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
                  {
                            "question": "Which border crossing is used for Najran to Yemen?",
                            "answer": "We transfer to the Al Wadeeah border crossing, which is the main crossing point between Najran and Yemen."
                  },
                  {
                            "question": "How long is the drive to Al Wadeeah from Najran?",
                            "answer": "The drive is approximately 350 km and takes around 4 hours."
                  },
                  {
                            "question": "Is the road to the Yemen border safe?",
                            "answer": "Yes, we only operate on the approved, secure highway routes and monitor conditions before every trip."
                  }
        ]
    },
    {
        slug: "hafr-to-kuwait-border",
        title: "Hafr Al Batin to Kuwait Border Taxi",
        description: "Taxi from Hafr Al Batin to Al Raqi (Kuwait border).",
        h1: "Hafr Al Batin to Kuwait Border Transfer",
        distance: "100 km",
        duration: "1 hour",
        content: "Short and convenient ride to the Kuwait border crossing.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
        ],
        faqs: [
                  {
                            "question": "Which border crossing is used for Hafr Al Batin to Kuwait?",
                            "answer": "We use the Al Raqi border crossing, which is the main Saudi-Kuwait crossing point."
                  },
                  {
                            "question": "How long does the drive from Hafr Al Batin to the Kuwait border take?",
                            "answer": "It is approximately 100 km and takes about 1 hour by private taxi."
                  },
                  {
                            "question": "Do I need specific documents for crossing into Kuwait?",
                            "answer": "GCC nationals need their ID card. Other nationalities should have a valid passport and Kuwait entry visa."
                  }
        ]
    },
    {
        slug: "al-ahsa-to-uae",
        title: "Al Ahsa to UAE Border (Batha) Taxi",
        description: "Taxi from Al Ahsa / Hofuf to Al Batha border (UAE).",
        h1: "Al Ahsa to UAE Border Transfer",
        distance: "300 km",
        duration: "3 hours",
        content: "Transfer service to the UAE border at Batha.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
        ],
        faqs: [
                  {
                            "question": "Which border is used for Al Ahsa to UAE?",
                            "answer": "We use the Al Batha border crossing into the UAE, which is approximately 300 km from Al Ahsa."
                  },
                  {
                            "question": "How long does the Al Ahsa to UAE transfer take?",
                            "answer": "The drive takes approximately 3 hours, plus border processing time which varies."
                  },
                  {
                            "question": "Is this a private taxi to the UAE border?",
                            "answer": "Yes, it is a completely private door-to-door service from Al Ahsa to the UAE border crossing."
                  }
        ]
    },
    {
        slug: "hail-to-riyadh",
        title: "Hail to Riyadh Taxi Service",
        description: "Travel from Hail to Riyadh by road.",
        h1: "Hail to Riyadh Taxi Transfer",
        distance: "640 km",
        duration: "6 hours",
        content: "Long-distance taxi from Hail to Riyadh.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Hail to Riyadh?",
                            "answer": "The journey is approximately 640 km and takes around 6 hours by private taxi."
                  },
                  {
                            "question": "Can I be dropped off at Riyadh Airport?",
                            "answer": "Yes, we can drop you off at King Khalid International Airport (RUH) or any Riyadh destination."
                  },
                  {
                            "question": "Is the Hail to Riyadh taxi private?",
                            "answer": "Yes, all our intercity transfers are 100% private with no shared passengers."
                  }
        ]
    },
    {
        slug: "riyadh-to-hail",
        title: "Riyadh to Hail Taxi | Private Car, Door to Door (≈630 km)",
        description: "Private taxi from Riyadh or RUH Airport to Hail city, Hail Airport or Jubbah. About 620–640 km, around 6 hours driving. Price per car on WhatsApp.",
        h1: "Riyadh to Hail Taxi — Private Car, Door to Door",
        distance: "620–640 km",
        duration: "6 hours",
        content: "Private taxi from Riyadh to Hail — about 620–640 km north via the Qassim highway and Buraidah, around 6 hours of driving. Pickup anywhere in Riyadh or at King Khalid International Airport (RUH); drop-off in Hail city, at Hail Airport (HAS), a hotel, or onward to Jubbah. Price per vehicle, confirmed on WhatsApp before you book.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Hail?", answer: "The journey is about 620–640 km and takes around 6 hours of driving via the Qassim highway and Buraidah. With stops, plan for about 7 hours door to door." },
            { question: "Can I be picked up from Riyadh Airport (RUH) and taken to Hail?", answer: "Yes — we pick up from King Khalid International Airport (RUH) or any Riyadh address and transfer directly to Hail city or Jubbah." },
            { question: "Is there a train from Riyadh to Hail?", answer: "Yes — Saudi Arabia Railways (SAR) runs passenger services from Riyadh that stop in Hail. Check sar.com.sa for times and fares. A private car suits families, groups and heavy luggage, and goes door to door." }
        ]
    },
    {
        slug: "hail-to-madinah",
        title: "Hail to Madinah Taxi | Northern Route Private Transfer",
        description: "Taxi from Hail to Madinah — approximately 450km, 4.5 hours west through the Hejaz highlands. Drop-off at Madinah hotels, Masjid al-Nabawi, or Prince Mohammad bin Abdulaziz Airport (MED).",
        h1: "Hail to Madinah Taxi Transfer",
        distance: "450 km",
        duration: "4.5 hours",
        content: "Private taxi from Hail to Madinah — 450km west on Highway 60 through the northern Hejaz. Drop-off at any Madinah hotel, Al-Masjid an-Nabawi, or MED airport. Fixed rate confirmed before departure.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is the Hail to Madinah drive?", answer: "Approximately 450km — around 4.5 hours by private taxi on the highway west through the Hejaz highlands." },
            { question: "Can I be dropped at Al-Masjid an-Nabawi?", answer: "Yes — direct drop to the mosque's main entrances, the hotel district, or Prince Mohammad bin Abdulaziz Airport (MED)." },
            { question: "Is the road from Hail to Madinah a good road?", answer: "Yes — modern dual carriageway for the majority of the route. The last section approaching Madinah is well-developed." }
        ]
    },
    {
        slug: "madinah-to-hail",
        title: "Madinah to Hail Taxi | Return Northern Route Transfer",
        description: "Private taxi from Madinah to Hail — 450km east on Highway 60. Pickup at Madinah hotels, Masjid al-Nabawi, or MED airport. Fixed rate.",
        h1: "Madinah to Hail Taxi Transfer",
        distance: "450 km",
        duration: "4.5 hours",
        content: "Return taxi from Madinah to Hail — pickup from your Madinah hotel, Masjid al-Nabawi, or MED airport. Direct transfer to Hail city or Jubbah. Fixed rate confirmed on WhatsApp.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "Can I be picked up from MED Madinah Airport and taken to Hail?", answer: "Yes — we pickup from Prince Mohammad bin Abdulaziz Airport (MED) with flight tracking and name board, then drive directly to Hail." },
            { question: "Can I go directly to Jubbah UNESCO from Madinah?", answer: "Yes — Madinah to Jubbah is approximately 550km. We can transfer directly to the Jubbah rock art site on arrival, then continue to Hail." },
            { question: "Is the Madinah to Hail route through desert?", answer: "Yes — the route passes through the northern Hejaz and central Najd plateau. Sparse desert highway with service stations at regular intervals." }
        ]
    },
    {
        slug: "hail-to-tabuk",
        title: "Hail to Tabuk Taxi | Northern Saudi Long-Distance Transfer",
        description: "Private taxi from Hail to Tabuk — approximately 500km northwest. Transfer to Tabuk city, AlUla, NEOM, or Tabuk Airport (TUU). Fixed rate.",
        h1: "Hail to Tabuk Taxi Transfer",
        distance: "500 km",
        duration: "5 hours",
        content: "Long-distance private taxi from Hail to Tabuk — 500km northwest through northern Saudi Arabia. Transfer to Tabuk city, Tabuk Airport (TUU), AlUla, or NEOM. Fixed rate confirmed before departure.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is the Hail to Tabuk drive?", answer: "Approximately 500km — around 5 hours by private taxi on the northern highway through the Hejaz." },
            { question: "Can I continue from Tabuk to AlUla or NEOM?", answer: "Yes — Tabuk is the jumping-off point for both AlUla (220km south) and NEOM (200km northwest). We can arrange onward transfer." },
            { question: "Is there a stopover option at Jubbah on the way?", answer: "Jubbah UNESCO is not directly on the Hail–Tabuk route but can be added as a detour north before continuing to Tabuk. Confirm with us when booking." }
        ]
    },
    {
        slug: "tabuk-to-hail",
        title: "Tabuk to Hail Taxi | Return Northern Saudi Transfer",
        description: "Private taxi from Tabuk to Hail — 500km southeast. Pickup at Tabuk city, TUU Airport, AlUla, or NEOM. Direct transfer to Hail city.",
        h1: "Tabuk to Hail Taxi Transfer",
        distance: "500 km",
        duration: "5 hours",
        content: "Return taxi from Tabuk to Hail — pickup from Tabuk city, Tabuk Airport (TUU), AlUla, or NEOM. Direct transfer to Hail city, Jubbah, or Hail Airport (HAS). Fixed rate confirmed on WhatsApp.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "Can I be picked up from AlUla and taken to Hail?", answer: "Yes — AlUla to Hail is approximately 720km (7 hours). We offer this as a full-day transfer with a rest stop. Fixed rate confirmed before booking." },
            { question: "Can I connect from Hail to the Jubbah UNESCO site from this route?", answer: "Yes — Jubbah is 100km north of Hail city. We can route directly to Jubbah on arrival if pre-arranged." },
            { question: "Is there an overnight option for Tabuk to Hail?", answer: "For early morning pickups from Tabuk, a same-day Tabuk–Hail transfer is standard. If departing Tabuk late, an overnight option with hotel stop at a midpoint can be arranged." }
        ]
    },
    {
        slug: "hail-to-jubbah",
        title: "Hail to Jubbah Taxi | UNESCO Rock Art Day Trip",
        description: "Taxi from Hail to Jubbah UNESCO petroglyphs — 100km north, 1 hour. Driver waits at site. No taxis at Jubbah — pre-book essential. Fixed rate.",
        h1: "Hail to Jubbah UNESCO Day Trip Taxi",
        distance: "100 km",
        duration: "1 hour",
        content: "Day trip taxi from Hail to Jubbah — 100km north on Highway 65 to the UNESCO World Heritage rock art site. Driver waits 2–3 hours at the petroglyphs, then returns to Hail. No taxis at Jubbah — pre-booking is essential. Fixed round-trip rate.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "Why do I need to pre-book the Hail to Jubbah taxi?", answer: "Jubbah has no local taxis, Careem, or Uber. Without a pre-booked driver, you are stranded 100km from Hail with no return options. Always pre-book a round-trip driver-waits transfer." },
            { question: "How long should I spend at Jubbah?", answer: "2–3 hours is adequate for the main Jabal Umm Sinman rock art panels, visitor centre, and oasis walk. Full morning (4 hours) gives time to explore thoroughly." },
            { question: "Is Jubbah suitable for children?", answer: "Yes — the boardwalk paths at Jubbah are stroller-accessible. Young children find the massive rock carvings engaging. Bring sun protection and water regardless of season." }
        ]
    },
    {
        slug: "jazan-to-abha",
        title: "Jazan to Abha Taxi Transfer",
        description: "Scenic drive from Jazan to Abha.",
        h1: "Jazan to Abha Taxi Service",
        distance: "200 km",
        duration: "2.5 hours",
        content: "Travel from the coast of Jazan to the mountains of Abha.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Jazan to Abha?",
                            "answer": "The journey is approximately 200 km and takes around 2.5 hours, ascending into the Asir mountains."
                  },
                  {
                            "question": "Is the road from Jazan to Abha safe?",
                            "answer": "Yes, our drivers are experienced on the mountain highways of Asir and take the route safely."
                  },
                  {
                            "question": "Can I book a return trip from Abha back to Jazan?",
                            "answer": "Yes, we offer both one-way and round-trip bookings on this route."
                  }
        ]
    },
    {
        slug: "abha-to-jazan",
        title: "Abha to Jazan Taxi | Asir Mountain to Red Sea Coast Transfer",
        description: "Private taxi from Abha to Jazan — 200km, 2.5 hours descending the Asir escarpment to the Red Sea coast. Transfer to Jazan city, Jizan Corniche, or Farasan Islands ferry port.",
        h1: "Abha to Jazan Taxi Transfer",
        distance: "200 km",
        duration: "2.5 hours",
        content: "Scenic descent from Abha (2,200m) to Jazan on the Red Sea coast — one of Saudi Arabia's most dramatic highway transitions. Fixed rate, experienced mountain-road drivers. Drop-off at Jazan city, Corniche hotels, or Farasan ferry port.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "Can I go directly from Abha to Farasan Islands ferry port?", answer: "Yes — Abha to Farasan ferry port is approximately 215km. We can take you directly to the port for a morning ferry. Confirm your ferry departure time so we plan the departure time from Abha accordingly." },
            { question: "What is the drive from Abha to Jazan like?", answer: "The Abha–Jazan highway is one of Saudi Arabia's most scenic — descending the Asir escarpment from 2,200m to sea level, passing through cloud forest, terraced farms, and Tihama coastal plain. The descent section has switchbacks and spectacular valley views." },
            { question: "How long is the Abha to Jazan drive?", answer: "Approximately 200km and 2.5 hours. The mountain descent section takes more time per km due to the winding road, but the total journey is straightforward on this well-maintained highway." }
        ]
    },
    {
        slug: "jazan-to-najran",
        title: "Jazan to Najran Taxi | Southern Saudi Long-Distance Transfer",
        description: "Private taxi from Jazan to Najran — approximately 430km, 4.5 hours southeast through southern Saudi Arabia. Transfer to Najran city, Ukhdood archaeological site, or Najran Airport.",
        h1: "Jazan to Najran Taxi Transfer",
        distance: "430 km",
        duration: "4.5 hours",
        content: "Long-distance private taxi from Jazan to Najran — 430km southeast through southern Saudi Arabia. Direct to Najran city, Ukhdood (pre-Islamic archaeological site), or Najran Airport (EAM). Fixed rate confirmed before departure.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is the Jazan to Najran drive?", answer: "Approximately 430km — about 4.5 hours by private taxi through southern Saudi Arabia." },
            { question: "Can I stop at Abha or Khamis Mushait en route?", answer: "Abha and Khamis Mushait are approximately midway on the Jazan–Najran route. We can stop for an hour in either city before continuing to Najran — add this as a combined day transfer when booking." },
            { question: "Is there a domestic flight from Jazan to Najran?", answer: "Domestic flights between Jazan and Najran are limited. Private taxi is often more practical for this route, especially with luggage and flexible timing." }
        ]
    },
    {
        slug: "najran-to-jazan",
        title: "Najran to Jazan Taxi | Return Southern Saudi Transfer",
        description: "Private taxi from Najran to Jazan — 430km northwest. Transfer from Najran city, Ukhdood, or Najran Airport to Jazan city, Corniche, or GIZ Airport.",
        h1: "Najran to Jazan Taxi Transfer",
        distance: "430 km",
        duration: "4.5 hours",
        content: "Return taxi from Najran to Jazan — pickup from Najran city, Ukhdood archaeological site, or Najran Airport (EAM). Direct to Jazan city, Jizan Corniche hotels, or Farasan Islands ferry port. Fixed rate.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "Can I be picked up from Najran Airport (EAM)?", answer: "Yes — we pickup from Najran Airport with flight tracking and name board, then drive directly to Jazan city or any Jazan destination." },
            { question: "Is the Najran to Jazan route through Yemen border areas?", answer: "The route stays well within Saudi Arabia on the main southern highway. No Yemen border crossings are involved." },
            { question: "Can I continue to the Farasan Islands on the same day from Najran?", answer: "Possible for early departures from Najran (pre-dawn) — arriving at Jazan ferry port by noon for an afternoon crossing. Confirm timing when booking." }
        ]
    },
    {
        slug: "riyadh-to-buraidah",
        title: "Riyadh to Buraidah Taxi | Qassim Transfer — 330km, 3.5 Hours",
        description: "Private taxi from Riyadh to Buraidah — 330km north on Highway 65, 3.5 hours. Dates market, ELQ Airport, hotel drops. Fixed rate, door-to-door.",
        h1: "Riyadh to Buraidah Taxi Transfer",
        distance: "330 km",
        duration: "3.5 hours",
        content: "Private taxi from Riyadh to Buraidah — the main Qassim route north on Highway 65 (Qassim Expressway). Door-to-door from any Riyadh address to Buraidah city, ELQ Airport, hotel, or the Dates Market complex. Standard vehicle for 1–4 passengers; SUV available for larger groups or luggage. Fixed rate confirmed on WhatsApp before departure.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 550 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "From 1,200 SAR", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Buraidah?", answer: "Approximately 330km — 3 to 3.5 hours on the Qassim Expressway (Highway 65) with normal traffic. The road is a well-maintained 4-lane divided highway for most of the route." },
            { question: "What is the best time to travel Riyadh to Buraidah?", answer: "Early morning (before 7am) or mid-morning departures avoid Riyadh exit traffic. The highway itself is uncongested for most of the route. Avoid Friday afternoon return traffic (Riyadh-bound, opposite direction)." },
            { question: "Can I go to ELQ Airport directly from Riyadh?", answer: "Yes — we drop directly at Prince Naif bin Abdulaziz Airport (ELQ). Confirm your flight time when booking so we plan the departure from Riyadh accordingly." },
            { question: "Is the Riyadh to Buraidah route safe?", answer: "Yes — Highway 65 (Qassim Road) is one of the safest and busiest intercity highways in Saudi Arabia. Well-maintained, well-lit, patrol presence, and service stations throughout the route." },
            { question: "Can I stop at the Dates Market on arrival in Buraidah?", answer: "Yes — the Souq Al-Tamr is the most popular arrival stop for visitors from Riyadh during harvest season (August–September). Mention this when booking and we route directly to the market." }
        ]
    },
    {
        slug: "buraidah-to-riyadh",
        title: "Buraidah to Riyadh Taxi | Qassim to Capital — 330km",
        description: "Private taxi from Buraidah to Riyadh — 330km south on Highway 65, 3.5 hours. ELQ Airport pickups, hotel pickups, door-to-door. Fixed rate.",
        h1: "Buraidah to Riyadh Taxi Transfer",
        distance: "330 km",
        duration: "3.5 hours",
        content: "Private taxi from Buraidah to Riyadh — 330km south on the Qassim Expressway. Pickup from ELQ Airport, Buraidah hotels, the Dates Market, or any city address. Drop to any Riyadh destination. Fixed rate confirmed on WhatsApp.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How do I get from Buraidah to Riyadh by taxi?", answer: "Book a private taxi via WhatsApp. We pick up from your hotel, the airport (ELQ), or any Buraidah address and drive directly to your Riyadh destination. No shared rides, no stops." },
            { question: "What time should I leave Buraidah for a Riyadh morning meeting?", answer: "For a 9am arrival in Riyadh, depart Buraidah by 5:30–6:00am to allow for morning traffic near Riyadh. For a 10am meeting, 6:30am departure is typically comfortable." },
            { question: "Can I be picked up from ELQ Airport to Riyadh?", answer: "Yes — we offer ELQ Airport pickup with flight tracking. Driver meets you at arrivals and drives directly to Riyadh — useful for passengers connecting through Buraidah." },
            { question: "Is there a shared taxi (minibus) Buraidah to Riyadh?", answer: "SAPTCO coaches run Buraidah–Riyadh. However, for door-to-door, fixed-rate, and flexible-time travel, private taxi is more practical — especially for families or passengers with luggage." },
            { question: "Can the taxi pick up from Unaizah on the way to Riyadh?", answer: "Yes — Unaizah is 25km south of Buraidah on the Riyadh direction. We can add a Unaizah pickup to a Buraidah–Riyadh transfer for a small additional charge. Confirm when booking." }
        ]
    },
    {
        slug: "buraidah-to-madinah",
        title: "Buraidah to Madinah Taxi | Qassim to Hejaz — 430km",
        description: "Private taxi from Buraidah to Madinah — 430km west, 4.5 hours. Haram hotel drops, Quba Mosque area, Al Anabiya. Fixed rate door-to-door.",
        h1: "Buraidah to Madinah Taxi Transfer",
        distance: "430 km",
        duration: "4.5 hours",
        content: "Private taxi from Buraidah to Madinah — 430km across the Najd–Hejaz corridor, 4 to 4.5 hours. Drops to the Haram hotel zone, Quba area, or any Madinah address. Fixed rate confirmed before departure.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is Buraidah to Madinah by taxi?", answer: "Approximately 430km — 4 to 4.5 hours driving west across the Najd plateau to Madinah Al Munawwarah." },
            { question: "Can you drop at the Haram hotel zone in Madinah?", answer: "Yes — we drop at any Madinah address including the hotels surrounding Al Masjid Al Nabawi, Quba Mosque, and the Al Anabiya / Bab Al Salam areas." },
            { question: "Is this route used for Umrah trips from Qassim?", answer: "Yes — many Qassim families travel Buraidah–Madinah for Umrah and ziyarah. We offer this as a standard transfer with prayer stops on request." },
            { question: "Can I continue from Madinah to Makkah on the same booking?", answer: "Yes — we offer Buraidah–Madinah–Makkah as a full-day transfer. Madinah to Makkah is an additional 4 hours. Confirm the full itinerary when booking." },
            { question: "Is there an airport connection at Madinah?", answer: "Yes — we drop at Prince Mohammad bin Abdulaziz Airport (MED/OEMA) in Madinah if you are flying onward. Confirm flight time when booking." }
        ]
    },
    {
        slug: "madinah-to-buraidah",
        title: "Madinah to Buraidah Taxi | Hejaz to Qassim — 430km",
        description: "Private taxi from Madinah to Buraidah — 430km east, 4.5 hours. Hotel pickups, airport pickups, door-to-door to Qassim. Fixed rate.",
        h1: "Madinah to Buraidah Taxi Transfer",
        distance: "430 km",
        duration: "4.5 hours",
        content: "Private taxi from Madinah to Buraidah — pickup from Haram hotels, MED Airport, or any Madinah address. Drop to any Buraidah destination. 430km east across the Hejaz–Najd corridor, 4–4.5 hours. Fixed rate.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "Can you pick up from the Haram hotels in Madinah?", answer: "Yes — we pickup from the full hotel zone surrounding Al Masjid Al Nabawi, Quba area, and MED Airport. Confirm your address when booking." },
            { question: "How do I get from Madinah Airport to Buraidah by taxi?", answer: "We offer MED Airport pickup with flight tracking — driver meets you at arrivals and drives directly to Buraidah. Journey time approximately 4 to 4.5 hours." },
            { question: "Can we make prayer stops on the Madinah to Buraidah route?", answer: "Yes — we stop at mosques on the route for prayers on request. Journey time of 4.5 hours typically includes one main stop." },
            { question: "Is the Madinah to Buraidah highway safe?", answer: "The main highway east from Madinah toward Buraidah (via Highway 60 or 65 north) is a well-maintained, patrolled Saudi highway. Standard long-distance intercity transfer." },
            { question: "What if I want to stop in Hail on the way from Madinah to Buraidah?", answer: "Madinah to Hail to Buraidah is possible as a multi-stop transfer — Madinah to Hail is approximately 450km, then Hail to Buraidah is 220km further. A full-day journey. Confirm the full routing when booking." }
        ]
    },
    {
        slug: "buraidah-to-hail",
        title: "Buraidah to Hail Taxi | Qassim to Shammar — 220km",
        description: "Private taxi from Buraidah to Hail — 220km northwest, 2.5 hours. Jabal Aja, A'arif Fort, Hail city transfers. Fixed rate.",
        h1: "Buraidah to Hail Taxi Transfer",
        distance: "220 km",
        duration: "2.5 hours",
        content: "Private taxi from Buraidah to Hail — 220km northwest across the Najd into the Shammar heartland, 2.5 hours. Drop to Hail city, Hail Airport (HAS), or any Hail area destination. Fixed rate.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is Buraidah to Hail by taxi?", answer: "Approximately 220km northwest — 2 to 2.5 hours on the main Hail highway. The drive crosses the Najd plateau with straightforward highway conditions." },
            { question: "Can you drop at Hail Airport (HAS)?", answer: "Yes — we drop at Hail Regional Airport for connecting flights. Confirm your departure time when booking so we plan the Buraidah pickup accordingly." },
            { question: "Can I continue to Jubbah from Hail on the same day?", answer: "Yes — Jubbah UNESCO rock art is 100km north of Hail. Buraidah–Hail–Jubbah is a full-day transfer possible with an early departure from Buraidah." },
            { question: "Is there a direct bus Buraidah to Hail?", answer: "SAPTCO may run intercity coach services on this route. However, private taxi is more flexible for timing and door-to-door delivery." },
            { question: "What is in Hail worth stopping for?", answer: "Hail is the Shammar tribal heartland — historic A'arif Fort, Qasr Barzan palace, Jabal Aja mountain, and 100km north, the Jubbah UNESCO petroglyphs. A full Hail visit warrants 1–2 days." }
        ]
    },
    {
        slug: "hail-to-buraidah",
        title: "Hail to Buraidah Taxi | Shammar to Qassim — 220km",
        description: "Private taxi from Hail to Buraidah — 220km southeast, 2.5 hours. Hotel pickups, airport pickups, door-to-door. Fixed rate.",
        h1: "Hail to Buraidah Taxi Transfer",
        distance: "220 km",
        duration: "2.5 hours",
        content: "Private taxi from Hail to Buraidah — pickup from Hail city, Hail Airport (HAS), or any Hail area address. Drop to any Buraidah destination. 220km southeast, 2.5 hours. Fixed rate.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How do I get from Hail to Buraidah by private taxi?", answer: "Book via WhatsApp. We pickup from your hotel, Hail Airport (HAS), or any Hail address and drive directly to your Buraidah destination. Fixed rate confirmed before booking." },
            { question: "Can I be picked up from Hail Airport to Buraidah?", answer: "Yes — we offer HAS Airport pickup. Confirm your arrival flight when booking and we&apos;ll be waiting at arrivals with a name board." },
            { question: "What is the route from Hail to Buraidah?", answer: "The main route takes the highway southeast from Hail toward Qassim — passing through the central Najd plateau. Well-maintained divided highway throughout." },
            { question: "Is Hail to Buraidah part of a longer route to Riyadh?", answer: "Yes — Hail to Riyadh via Buraidah is possible: Hail–Buraidah (220km) + Buraidah–Riyadh (330km) = 550km total. Can be done in a single day with an early departure. Confirm the full routing." },
            { question: "Can you pick up from Jubbah and drive to Buraidah?", answer: "Yes — Jubbah to Buraidah is approximately 320km (Jubbah–Hail 100km + Hail–Buraidah 220km). We offer this as a multi-stop transfer with a brief rest in Hail." }
        ]
    },
    {
        slug: "hafr-to-riyadh",
        title: "Hafr Al Batin to Riyadh Taxi",
        description: "Taxi from Hafr Al Batin to Riyadh.",
        h1: "Hafr Al Batin to Riyadh Transfer",
        distance: "500 km",
        duration: "5 hours",
        content: "Connect from the Northern region to the capital.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Hafr Al Batin to Riyadh?",
                            "answer": "The journey is approximately 500 km and takes about 5 hours by private taxi."
                  },
                  {
                            "question": "Can I be picked up from Hafr Al Batin city center?",
                            "answer": "Yes, we pick up from any location within Hafr Al Batin city."
                  },
                  {
                            "question": "Is this a direct non-stop transfer?",
                            "answer": "Yes, it is a direct private transfer. We stop only for prayers and comfort breaks upon request."
                  }
        ]
    },
    {
        slug: "al-ahsa-to-qatar",
        title: "Al Ahsa to Qatar Border (Salwa) Taxi | Distance 150 km, 1.5 Hours",
        description: "Private taxi from Al Ahsa (Hofuf, Mubarraz) to the Salwa border with Qatar. About 150 km and 1.5 hours. Fixed price for the whole car, card or cash, WhatsApp booking.",
        h1: "Al Ahsa to Qatar Border (Salwa) Taxi",
        distance: "150 km",
        duration: "1.5 hours",
        content: "The Al Ahsa to Qatar border distance is about 150 km. From Hofuf or Mubarraz the drive to the Salwa crossing takes around 1.5 hours on the Salwa road (Route 95 / Route 10). Salwa is the Saudi side of the only land border with Qatar; the Qatari side is Abu Samra, and Doha is roughly another 95 km (about 1 hour) beyond the border. We pick you up from your home, hotel or Al Ahsa Airport, drive you to the Salwa border, and can continue to Doha when your trip and documents allow. Private vehicle only, no sharing, fixed price agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "What is the distance from Al Ahsa to the Qatar border?", answer: "About 150 km from Hofuf city centre to the Salwa border crossing. From Mubarraz it is slightly further. The drive takes around 1.5 hours." },
            { question: "How far is Doha from Al Ahsa?", answer: "Roughly 245 km in total: about 150 km to the Salwa border, then around 95 km from Abu Samra (Qatar side) to Doha. Allow 3 to 3.5 hours including the border formalities." },
            { question: "Which border crossing is used for Al Ahsa to Qatar?", answer: "Salwa on the Saudi side and Abu Samra on the Qatari side. It is the only land border between Saudi Arabia and Qatar." },
            { question: "How long does the border crossing take?", answer: "Usually 30 to 60 minutes, and longer on weekends, holidays and during major events in Qatar. We plan your pickup time around this." },
            { question: "Do I need a visa for Qatar?", answer: "GCC nationals can enter with their national ID. Other nationalities need a valid Qatar visa or visa waiver. Share your nationality when booking and we will advise, but please confirm the latest rules with the Qatari authorities." },
            { question: "Can you pick me up from Al Ahsa Airport?", answer: "Yes. We pick up from Al Ahsa International Airport, hotels in Hofuf and Mubarraz, and any address in the Al Ahsa governorate." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Salwa Border Guide", href: "/locations/salwa" },
            { label: "Al Ahsa to Dammam", href: "/routes/al-ahsa-to-dammam" },
            { label: "Riyadh to Doha", href: "/routes/riyadh-to-doha" },
        ],
    },
    {
        slug: "buraidah-to-unayzah",
        title: "Buraidah to Unayzah Taxi",
        description: "Local transfer between Qassim cities.",
        h1: "Buraidah to Unayzah Transfer",
        distance: "30 km",
        duration: "30 minutes",
        content: "Local taxi service in Al Qassim.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
        ],
        faqs: [
                  {
                            "question": "How far is Buraidah from Unayzah?",
                            "answer": "Buraidah and Unayzah are only 30 km apart, making the taxi ride approximately 30 minutes."
                  },
                  {
                            "question": "Is a taxi from Buraidah to Unayzah expensive?",
                            "answer": "It is a short local transfer. Contact us on WhatsApp for an instant quote."
                  },
                  {
                            "question": "Can I book a return trip?",
                            "answer": "Yes, we offer flexible return trip bookings for the Buraidah–Unayzah route."
                  }
        ]
    },
    {
        slug: "yanbu-to-madinah",
        title: "Yanbu to Madinah Taxi Service",
        description: "Transfer from Yanbu industrial city or airport to Madinah.",
        h1: "Yanbu to Madinah Taxi Transfer",
        distance: "230 km",
        duration: "2.5 hours",
        content: "Travel from the Red Sea coast to the Holy City of Madinah.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Yanbu to Madinah?",
                            "answer": "The journey is approximately 230 km and takes around 2.5 hours by private taxi."
                  },
                  {
                            "question": "Can I be picked up from Yanbu Airport?",
                            "answer": "Yes, we provide pickups from Yanbu Airport (YNB) as well as Yanbu city and industrial areas."
                  },
                  {
                            "question": "Is this a popular route for pilgrims?",
                            "answer": "Yes, many pilgrims arriving at Yanbu Airport use this service to reach Masjid Nabawi in Madinah."
                  }
        ]
    },
    {
        slug: "abha-to-khamis",
        title: "Abha to Khamis Mushait Taxi",
        description: "Local taxi between Abha and Khamis Mushait.",
        h1: "Abha to Khamis Mushait Transfer",
        distance: "30 km",
        duration: "30 minutes",
        content: "Quick local transfer.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
        ],
        faqs: [
                  {
                            "question": "How far is Abha from Khamis Mushait?",
                            "answer": "Abha and Khamis Mushait are only about 30 km apart, making the taxi ride approximately 30 minutes."
                  },
                  {
                            "question": "Is a taxi the best way to travel between Abha and Khamis Mushait?",
                            "answer": "Yes, a private taxi is the most convenient option for direct door-to-door travel between the two cities."
                  },
                  {
                            "question": "Can I book this taxi for Abha Airport pickups?",
                            "answer": "Yes, we offer pickups from Abha Regional Airport (AHB) for onward transfers to Khamis Mushait."
                  }
        ]
    },
    {
        slug: "arar-to-iraq-border",
        title: "Arar to Iraq Border (Jadidah) Taxi",
        description: "Transfer from Arar to the Iraq border (Jadidah Arar).",
        h1: "Arar to Iraq Border Transfer",
        distance: "60 km",
        duration: "45 minutes",
        content: "Reliable transfer to the border crossing.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
        ],
        faqs: [
                  {
                            "question": "How far is Arar from the Iraq border?",
                            "answer": "The Jadidah Arar border crossing is approximately 60 km from Arar city, about 45 minutes by taxi."
                  },
                  {
                            "question": "Which border crossing is used for Arar to Iraq?",
                            "answer": "The Jadidah Arar crossing is the main Saudi-Iraq border point used for our transfers."
                  },
                  {
                            "question": "Do I need a visa to enter Iraq from Saudi Arabia?",
                            "answer": "Most nationalities require a visa to enter Iraq. Confirm your visa status before booking the transfer."
                  }
        ]
    },
    {
        slug: "train-station-transfers-makkah",
        title: "Makkah Hotel to Haramain Train Station Taxi",
        description: "Taxi service from Makkah hotels to Haramain High Speed Railway Station. competitive rates.",
        h1: "Makkah Hotel to Train Station Transfer",
        distance: "10 km",
        duration: "20 minutes",
        content: "Catch your train on time. reliable transfer from Clock Tower or Aziziyah to the Makkah Train Station.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 130 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "From 250 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the taxi from Makkah hotels to the train station?",
                            "answer": "From central Makkah hotels like Clock Tower, the drive is approximately 10 km and takes 20 minutes."
                  },
                  {
                            "question": "How early should I book the taxi to catch my Haramain train?",
                            "answer": "We recommend arriving at the station at least 45 minutes before departure. Book your taxi accordingly."
                  },
                  {
                            "question": "Do you offer meet and greet at Makkah Train Station?",
                            "answer": "Yes, we can arrange hotel pickup and driver assistance to the correct departure platform."
                  }
        ]
    },
    {
        slug: "train-station-transfers-madinah",
        title: "Madinah Hotel to Haramain Train Station Taxi",
        description: "Taxi service from Madinah hotels to Haramain High Speed Railway Station. competitive rates.",
        h1: "Madinah Hotel to Train Station Transfer",
        distance: "12 km",
        duration: "25 minutes",
        content: "Seamless transfer to Madinah Train Station. We ensure you reach the platform relaxed and on time.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 130 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "From 250 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the taxi from Madinah hotels to the train station?",
                            "answer": "Most Madinah hotels near Masjid Nabawi are approximately 12 km from the Haramain station, about 25 minutes."
                  },
                  {
                            "question": "How early should I leave my hotel for the Haramain train?",
                            "answer": "We recommend being at Madinah train station at least 45 minutes before departure."
                  },
                  {
                            "question": "Can I pre-book a Madinah train station transfer?",
                            "answer": "Yes, WhatsApp us your train departure time and hotel address to arrange a pre-scheduled pickup."
                  }
        ]
    },
    {
        slug: "makkah-ziyarat-tour",
        title: "Makkah Ziyarat Taxi Tour | Historical Sites",
        description: "Visit Cave Hira, Cave Thawr, Mina, and Arafat with our guided Makkah Ziyarat taxi service.",
        h1: "Makkah Historical Places (Ziyarat) Tour",
        distance: "City Tour",
        duration: "4 Hours",
        content: "Explore the sacred history of Makkah. Our knowledgeable drivers will take you to Jabal Al-Nour, Jabal Thawr, Masjid Al-Jinn, and the Hajj sites (Mina, Muzdalifah, Arafat).",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 250 SAR", capacity: "4 Pax", luggage: "N/A" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "N/A" },
            { vehicle: "GMC Yukon", price: "From 450 SAR", capacity: "7 Pax", luggage: "N/A" },
        ],
        faqs: [
                  {
                            "question": "What historical sites are included in the Makkah Ziyarat tour?",
                            "answer": "Our tour covers Jabal Al-Nour (Cave Hira), Jabal Thawr, Masjid Al-Jinn, Masjid Aisha, and the Hajj sites: Mina, Muzdalifah, and Arafat."
                  },
                  {
                            "question": "How long does the Makkah Ziyarat tour take?",
                            "answer": "The full tour takes approximately 4 hours. We can customize the duration based on your needs."
                  },
                  {
                            "question": "Is the Makkah Ziyarat tour a private service?",
                            "answer": "Yes, the tour is 100% private — just you and your family with your dedicated driver and vehicle."
                  }
        ]
    },
    {
        slug: "madinah-ziyarat-tour",
        title: "Madinah Ziyarat Taxi Tour | Holy Sites",
        description: "Visit Masjid Quba, Mount Uhud, and Qiblatain with our Madinah Ziyarat taxi service.",
        h1: "Madinah Historical Places (Ziyarat) Tour",
        distance: "City Tour",
        duration: "4 Hours",
        content: "Complete your pilgrimage with a tour of Madinah's holy sites. Visit the first mosque of Islam (Quba), the site of the Battle of Uhud, and more.",
        pricingNote: "Madinah Ziyarat with Wadi Jinn: Toyota Camry from 350 SAR, GMC Yukon from 600 SAR.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 250 SAR", capacity: "4 Pax", luggage: "N/A" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "N/A" },
            { vehicle: "GMC Yukon", price: "From 450 SAR", capacity: "7 Pax", luggage: "N/A" },
        ],
        faqs: [
                  {
                            "question": "What sites are included in the Madinah Ziyarat tour?",
                            "answer": "The tour covers Masjid Quba, Al-Baqi Cemetery, Mount Uhud, Masjid Al-Qiblatain, and other important Islamic sites."
                  },
                  {
                            "question": "How long does the Madinah Ziyarat tour take?",
                            "answer": "The full Madinah historical tour takes approximately 4 hours depending on your stops."
                  },
                  {
                            "question": "Is the driver knowledgeable about Islamic history?",
                            "answer": "Yes, our Madinah drivers are trained guides who can explain the significance of each site."
                  }
        ]
    },
    {
        slug: "umrah-travel-agency",
        title: "Umrah Travel Agency Transport | Reliable Pilgrim Transfers",
        description: "Looking for an Umrah travel agency for transport? We provide comprehensive ground transportation for pilgrims. Groups, families, and individuals.",
        h1: "Umrah Travel Agency Transport Services",
        distance: "All Cities",
        duration: "Flexible",
        content: "If you are searching for a reliable partner for your Umrah travel agency needs, look no further. We specialize in providing seamless ground transportation for pilgrims. Whether you are a travel agent looking for a trusted local transporter or a pilgrim organizing your own group, we offer the professional service expected from a top-tier Umrah travel agency.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "Can you provide transport for an Umrah group?",
                            "answer": "Yes, we specialize in group Umrah transport with vehicles ranging from GMC Yukons to Toyota Coasters for large groups."
                  },
                  {
                            "question": "Do you coordinate with Umrah travel agents?",
                            "answer": "Yes, we partner with travel agencies to provide seamless ground transportation for their pilgrims."
                  },
                  {
                            "question": "What routes do you cover for Umrah transport?",
                            "answer": "We cover all Umrah routes including Jeddah Airport to Makkah, Makkah to Madinah, and Madinah back to Jeddah Airport."
                  }
        ]
    },
    {
        slug: "hajj-travel-agency",
        title: "Hajj Travel Agency Transport | Hajj 2027/1448",
        description: "Expert Hajj travel agency transport services. We manage logistics for Hajj pilgrims between Mina, Arafat, and Muzdalifah.",
        h1: "Hajj Travel Agency Transport Solutions",
        distance: "Mashaer",
        duration: "Hajj Days",
        content: "Hajj requires precise logistics and timing. As a specialized Hajj travel agency transport provider, we understand the critical nature of these days. We offer dedicated transport services for Hajj groups, ensuring you move between Mina, Arafat, and Muzdalifah comfortably and on time.",
        pricing: [
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "Limited" },
            { vehicle: "Luxury Bus", price: "Get Quote", capacity: "49 Pax", luggage: "Large" },
        ],
        faqs: [
                  {
                            "question": "Do you provide Hajj transport between Mina, Arafat, and Muzdalifah?",
                            "answer": "Yes, we offer dedicated Hajj transport for the Mashaer (sacred sites) days with experienced drivers who know the timings."
                  },
                  {
                            "question": "What vehicles are available for Hajj groups?",
                            "answer": "We have GMC Yukons for small groups and luxury buses for large Hajj delegations."
                  },
                  {
                            "question": "How far in advance should I book Hajj transport?",
                            "answer": "We strongly recommend booking Hajj transport at least 3–4 months in advance as demand is very high during Hajj season."
                  }
        ]
    },
    {
        slug: "umrah-transport",
        title: "Umrah Transport Services | Makkah & Madinah Taxi",
        description: "Best Umrah transport service in Saudi Arabia. Reliable taxi transfers between Jeddah, Makkah, and Madinah for Umrah pilgrims.",
        h1: "Premium Umrah Transport Services",
        distance: "KSA Wide",
        duration: "24/7 Service",
        content: "Reliable Umrah transport is the key to a stress-free pilgrimage. We provide dedicated transport for Umrah, connecting you from Jeddah Airport to Makkah, and onwards to Madinah. Our drivers are trained to serve pilgrims with respect and patience.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "What does your Umrah transport service include?",
                            "answer": "Our service includes airport pickup, hotel drop-off, and all intercity transfers between Jeddah, Makkah, and Madinah."
                  },
                  {
                            "question": "Is your Umrah transport available 24/7?",
                            "answer": "Yes, we operate 24/7 to accommodate all flight arrivals and departures throughout Umrah season."
                  },
                  {
                            "question": "Can I book Umrah transport for a large family group?",
                            "answer": "Yes, we have vehicles for groups of all sizes, from 4-passenger Camrys to 17-passenger Coasters."
                  }
        ]
    },
    {
        slug: "luxury-umrah-transport",
        title: "Luxury Umrah Transport | VIP GMC Yukon Taxi",
        description: "Experience luxury transport for Umrah. VIP GMC Yukon XL and luxury vans for discerning pilgrims. Privacy and comfort guaranteed.",
        h1: "Luxury Umrah Transport & VIP Taxi",
        distance: "VIP Service",
        duration: "Custom",
        content: "For those seeking the highest level of comfort, our luxury transport services offer late-model GMC Yukon XL and luxury vans. Enjoy privacy glass, premium leather seating, and experienced chauffeurs who understand the needs of VIP guests.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "What makes your luxury Umrah transport different?",
                            "answer": "We offer late-model GMC Yukon XL with premium leather seating, privacy glass, and experienced chauffeurs dedicated to VIP pilgrim comfort."
                  },
                  {
                            "question": "Is the luxury Umrah vehicle air-conditioned?",
                            "answer": "Yes, all our luxury vehicles feature powerful air conditioning essential for the Saudi climate."
                  },
                  {
                            "question": "Can I request a specific vehicle for my Umrah trip?",
                            "answer": "Yes, you can request our GMC Yukon XL or luxury van when booking via WhatsApp."
                  }
        ]
    },
    {
        slug: "madinah-to-makkah",
        title: "Madinah to Makkah Taxi | Private Transfer 2027",
        description: "Book a private taxi from Madinah to Makkah. Comfortable ride via Hijrah Highway. competitive quotes competitive quotes - WhatsApp for Quote. Stop at Meeqat included.",
        h1: "Madinah to Makkah Taxi Service",
        distance: "450 km",
        duration: "4 hours 30 minutes",
        content: "Travel from the Prophet's City to the Holy City of Makkah. Our experienced drivers take you via the fast Hijrah Highway with an optional stop at Meeqat Dhul Hulayfah for those who wish to enter Ihram. Comfortable, air-conditioned vehicles ensure a smooth journey between the two holiest cities.",
        pricingNote: "Via Badr (Ziyarat stop on the way): Toyota Camry from 500 SAR, GMC Yukon from 1,200 SAR.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 400 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "From 550 SAR", capacity: "7 Pax", luggage: "5 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
            { vehicle: "GMC Yukon", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Coaster", price: "Get Quote", capacity: "17 Pax", luggage: "15 Bags" },
        ],
        faqs: [
            { question: "Can we stop at Meeqat on the way?", answer: "Yes, our drivers will stop at Meeqat Dhul Hulayfah for you to enter Ihram before proceeding to Makkah." },
            { question: "How long does it take from Madinah to Makkah?", answer: "The drive takes approximately 4.5 hours via the Hijrah Highway." }
        ]
    },
    {
        slug: "hotel-to-haram-transport",
        title: "Hotel to Haram Transport | Daily Shuttle Makkah",
        description: "Convenient hotel to Haram transport in Makkah. Private transfers from Aziziyah or distant hotels to the Clock Tower.",
        h1: "Hotel to Haram Transport Services",
        distance: "Local",
        duration: "15 min",
        content: "Staying in Aziziyah or Exotels? Our hotel to Haram transport service ensures you never miss a prayer. Booking a private daily transfer allows you to move between your hotel and the Haram with ease, avoiding the crowded public buses.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "None" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "None" },
        ],
        faqs: [
                  {
                            "question": "How long does it take from Aziziyah to the Haram by taxi?",
                            "answer": "From Aziziyah, the drive to the Clock Tower area near Masjid Al-Haram takes approximately 15–20 minutes."
                  },
                  {
                            "question": "Can I book daily hotel to Haram transfers?",
                            "answer": "Yes, we offer flexible daily booking packages so you can arrange your Haram visits in advance."
                  },
                  {
                            "question": "Do you serve all Makkah hotels for Haram transfers?",
                            "answer": "Yes, we pick up from all Makkah hotels including Aziziyah, Al Shisha, and distant properties."
                  }
        ]
    },
    {
        slug: "riyadh-to-kuwait-city",
        title: "Riyadh, Saudi Arabia to Kuwait City, Kuwait Taxi Transfer",
        description: "Cross-border private taxi from Riyadh, Saudi Arabia (e.g. 11564) to Kuwait City, Kuwait (e.g. 13001). Direct, safe inter-country transport.",
        h1: "Riyadh, Saudi Arabia to Kuwait City, Kuwait Transfer",
        distance: "650 km",
        duration: "7 hours",
        content: "Travel safely across borders from Riyadh, Saudi Arabia (postal codes 11564, 12211, etc.) directly to Kuwait City, Kuwait (postal code 13001). Our experienced drivers handle the long-distance route expertly, ensuring a comfortable cross-border journey.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "Do you provide cross-border taxi from Saudi to Kuwait?", answer: "Yes, we provide direct private taxis from Riyadh to Kuwait City." },
            { question: "What are the postal codes covered?", answer: "We pick up from all major Riyadh districts (e.g., 11564, 12211) and drop off anywhere in Kuwait City (e.g., 13001)." },
            { question: "Do you pick up from Riyadh Airport (RUH)?", answer: "Yes, we provide 24/7 pickups from King Khalid International Airport (RUH) in Riyadh for direct transfer to Kuwait." }
        ]
    },
    {
        slug: "dammam-to-kuwait",
        title: "Dammam to Kuwait Taxi | City & Airport Transfer",
        description: "Reliable taxi from Dammam City or King Fahd Airport (DMM) to Kuwait. Comfortable private rides for individuals and families.",
        h1: "Dammam to Kuwait Taxi Service",
        distance: "400 km",
        duration: "4 hours 30 minutes",
        content: "Book a direct private transfer from Dammam to Kuwait. Whether you need a pickup from Dammam City Center, Khobar, or King Fahd International Airport (DMM), we offer safe and reliable cross-border taxi services. Our drivers are experienced in border crossing procedures at Al Raqi.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "Do you pick up from Dammam Airport (DMM)?", answer: "Yes, we provide airport-to-door service from DMM to any location in Kuwait." },
            { question: "Is this a private ride?", answer: "Yes, all our interstate transfers are 100% private door-to-door services." }
        ]
    },
    {
        slug: "kuwait-to-dammam",
        title: "Kuwait to Dammam Taxi | Airport & City Drop-off",
        description: "Travel from Kuwait City to Dammam, Khobar, or DMM Airport by private taxi. Professional cross-border drivers.",
        h1: "Kuwait to Dammam Taxi Transfer",
        distance: "400 km",
        duration: "4 hours 30 minutes",
        content: "Safe and comfortable taxi from Kuwait City directly to Dammam, Saudi Arabia. We serve all areas of Kuwait and drop you off at your home, hotel, or Dammam Airport (DMM). Door-to-door service with simplified border crossing.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Kuwait to Dammam?", answer: "The journey typically takes 4.5 hours depending on border traffic." }
        ]
    },
    {
        slug: "kuwait-to-riyadh",
        title: "Kuwait to Riyadh Taxi | Direct Cross-Border Service",
        description: "Book a private taxi from Kuwait to Riyadh, Saudi Arabia. Inter-city and Airport transfers available 24/7.",
        h1: "Kuwait to Riyadh Taxi Transfer",
        distance: "650 km",
        duration: "7 hours",
        content: "Long-distance private taxi from Kuwait City to Riyadh. We pick you up from your location in Kuwait and drop you off at your destination in Riyadh, including King Khalid Airport (RUH) or any Riyadh district (11564, etc.).",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "Do you provide return trips from Kuwait to Riyadh?", answer: "Yes, we handle daily transfers between Kuwait and Riyadh for both families and business travelers." }
        ]
    },
    {
        slug: "khobar-to-kuwait",
        title: "Taxi Khobar to Kuwait | King Fahd Causeway & Border Transfer",
        description: "Private taxi from Al Khobar or Dhahran to Kuwait City. Safe border crossing via Khafji. Door-to-door VIP service for families.",
        h1: "Khobar to Kuwait Taxi Service",
        distance: "420 km",
        duration: "4 hours 45 minutes",
        content: "Travel from Al Khobar or Dhahran directly to Kuwait. Our professional drivers pick you up from any Khobar district or hotel and handle the border crossing at Al Raqi/Khafji. We also provide direct transfers from the King Fahd Causeway area.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Do you pick up from Dhahran?", answer: "Yes, we serve all areas of Dhahran and Khobar for direct Kuwait transfers." }
        ]
    },
    {
        slug: "kuwait-to-khobar",
        title: "Taxi Kuwait to Khobar | Direct Cross-Border Transfer",
        description: "Private taxi from Kuwait City to Al Khobar, Dhahran, or Saudi Aramco. Professional drivers and comfortable rides.",
        h1: "Kuwait to Khobar Taxi Service",
        distance: "420 km",
        duration: "4 hours 45 minutes",
        content: "Direct private taxi from Kuwait City to Al Khobar and Dhahran. We provide door-to-door service, picking you up from your location in Kuwait and dropping you off anywhere in Khobar, including the Corniche, hotels, or Saudi Aramco areas.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Kuwait to Al Khobar?",
                            "answer": "The journey is approximately 420 km and takes around 4 hours 45 minutes by private taxi."
                  },
                  {
                            "question": "Do you drop off at Saudi Aramco in Dhahran?",
                            "answer": "Yes, we drop off anywhere in Khobar, Dhahran, and the Saudi Aramco residential areas."
                  },
                  {
                            "question": "Is this a private taxi from Kuwait to Saudi Arabia?",
                            "answer": "Yes, it is a 100% private cross-border transfer with no shared passengers."
                  }
        ]
    },
    {
        slug: "jubail-to-kuwait",
        title: "Taxi Jubail to Kuwait | Industrial City Cross-Border Transfer",
        description: "Professional taxi service from Jubail Industrial City to Kuwait. Safe, direct, and reliable transport for professionals.",
        h1: "Jubail to Kuwait Taxi Service",
        distance: "320 km",
        duration: "3 hours 45 minutes",
        content: "We offer specialized cross-border transport from Jubail Industrial City directly to Kuwait. Ideal for business specialists and families, our private cars provide a comfortable 3.5-hour journey through the Al Raqi border.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Jubail to Kuwait?",
                            "answer": "The journey is approximately 320 km and takes around 3 hours 45 minutes."
                  },
                  {
                            "question": "Do you pick up from Jubail Royal Commission?",
                            "answer": "Yes, we pick up from all Jubail Royal Commission areas and industrial city zones."
                  },
                  {
                            "question": "Is this a private taxi or shared?",
                            "answer": "This is a completely private transfer — no other passengers."
                  }
        ]
    },
    {
        slug: "kuwait-to-jubail",
        title: "Taxi Kuwait to Jubail | Direct Private Transfer",
        description: "Private taxi from Kuwait City to Jubail Industrial City. Door-to-door service for business and residents.",
        h1: "Kuwait to Jubail Taxi Service",
        distance: "320 km",
        duration: "3 hours 45 minutes",
        content: "Travel from Kuwait City to Jubail Industrial City in comfort. Our private taxi service ensures a direct, safe, and efficient journey across the border to the Eastern Province's industrial hub.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Kuwait to Jubail?",
                            "answer": "The journey is approximately 320 km and takes around 3 hours 45 minutes by private taxi."
                  },
                  {
                            "question": "Do you drop off at Jubail Industrial City?",
                            "answer": "Yes, we drop off at Jubail Industrial City, Royal Commission compounds, and residential areas."
                  },
                  {
                            "question": "Is this a private cross-border taxi?",
                            "answer": "Yes, all our Kuwait–Saudi transfers are 100% private door-to-door services."
                  }
        ]
    },
    {
        slug: "khafji-to-kuwait",
        title: "Taxi Khafji to Kuwait | Border Crossing Service",
        description: "Quick taxi from Khafji border town to anywhere in Kuwait City. Reliable 24/7 service.",
        h1: "Khafji to Kuwait Taxi Service",
        distance: "110 km",
        duration: "1 hour 30 minutes",
        content: "Located right at the border? We provide quick and easy transfers from Khafji city or the border zone directly into Kuwait City. Perfect for those needing a reliable local border crossing partner.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Khafji to Kuwait City?",
                            "answer": "Khafji is very close to the Kuwait border. The journey to Kuwait City takes approximately 1 hour 30 minutes."
                  },
                  {
                            "question": "Do you operate 24/7 for Khafji to Kuwait transfers?",
                            "answer": "Yes, our Khafji to Kuwait service operates around the clock."
                  },
                  {
                            "question": "Can I be picked up from the Khafji border zone?",
                            "answer": "Yes, we pick up from Khafji city, the refinery area, and the border zone."
                  }
        ]
    },
    {
        slug: "riyadh-to-dammam",
        title: "Riyadh to Dammam Taxi | Private Car from SAR 500, About 4 Hours",
        description: "Private taxi from Riyadh or RUH Airport to Dammam, Al Khobar, Dhahran or DMM Airport. About 400 km and 4 hours. Camry from SAR 500, GMC Yukon from SAR 1,000.",
        h1: "Riyadh to Dammam Taxi — Private Car from SAR 500",
        distance: "400 km",
        duration: "4 hours",
        content: "Private taxi from Riyadh to Dammam — about 400 km east on Highway 40, around 4 hours of driving. Pickup anywhere in Riyadh or at King Khalid International Airport (RUH); drop-off in Dammam, Al Khobar, Dhahran, Qatif, Jubail or King Fahd International Airport (DMM). Price per vehicle, confirmed on WhatsApp before you book.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 500 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Dammam?", answer: "About 400 km and around 4 hours of driving on Highway 40. With one short stop, plan for 4 to 4.5 hours door to door." },
            { question: "Do you drop off in Al Khobar as well?", answer: "Yes, we drop off anywhere in the Eastern Province including Dammam, Dhahran, Al Khobar, Jubail and King Fahd International Airport (DMM)." }
        ]
    },
    {
        slug: "jeddah-airport-to-yanbu",
        title: "Jeddah Airport to Yanbu Taxi | Direct Industrial City Transfer",
        description: "Reliable transfer from Jeddah King Abdulaziz Airport to Yanbu Industrial City & Royal Commission. Private taxi service.",
        h1: "Jeddah Airport to Yanbu Taxi",
        distance: "330 km",
        duration: "3.5 hours",
        content: "Landing at Jeddah Airport and heading to the Royal Commission? We offer specialized private taxi transfers from Jeddah (KAIA) directly to Yanbu. Ideal for maritime, oil, and gas executives looking for a safe, discreet, and fast transfer via the coastal highway.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Jeddah Airport to Yanbu?",
                            "answer": "The journey is approximately 330 km and takes around 3.5 hours via the coastal highway."
                  },
                  {
                            "question": "Do you serve the Yanbu Royal Commission?",
                            "answer": "Yes, we drop off at all Yanbu Royal Commission zones including the industrial city and residential compounds."
                  },
                  {
                            "question": "Can I book this for late-night or early-morning flights?",
                            "answer": "Yes, we operate 24/7. Your driver will meet you at the arrivals hall regardless of flight time."
                  }
        ]
    },
    {
        slug: "riyadh-airport-to-qassim",
        title: "Riyadh Airport to Qassim Taxi | Buraidah & Unaizah Transfers",
        description: "Private taxi from King Khalid International Airport (RUH) to Buraidah, Unaizah, Al Rass and all of Qassim. About 350 km, around 3.5 hours.",
        h1: "Riyadh Airport to Qassim Taxi Transfer",
        distance: "About 350 km",
        duration: "3.5 hours",
        content: "Direct intercity transfer from Riyadh to the Al Qassim region. Whether you're heading to Buraidah or Unaizah for family visits or agricultural business, your driver takes you about 350 km directly from King Khalid International Airport, without a stop in Riyadh city.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Riyadh Airport to Qassim?",
                            "answer": "The journey is approximately 350 km and takes around 3.5 hours from King Khalid Airport to Buraidah."
                  },
                  {
                            "question": "Do you drop off in Unaizah as well?",
                            "answer": "Yes, we serve all Qassim cities including Buraidah, Unaizah, and smaller surrounding towns."
                  },
                  {
                            "question": "Can I pre-book this transfer for my flight arrival?",
                            "answer": "Yes, WhatsApp us your flight number and landing time, and we confirm the pickup arrangements with your quote."
                  }
        ]
    },
    {
        slug: "madinah-airport-to-yanbu",
        title: "Madinah Airport to Yanbu Taxi | Direct Port City Transfer",
        description: "Fast and secure taxi from Prince Mohammad Bin Abdulaziz Airport (Madinah) to Yanbu. Book your premium ride today.",
        h1: "Madinah to Yanbu Taxi Service",
        distance: "230 km",
        duration: "2.5 hours",
        content: "Connecting the Holy City with the Red Sea industrial hub. We provide 24/7 direct pick-ups from Madinah Airport or Madinah hotels straight to Yanbu. Enjoy a smooth 2.5-hour highway drive in premium, air-conditioned vehicles.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Madinah Airport to Yanbu?",
                            "answer": "The journey is approximately 230 km and takes around 2.5 hours by private taxi."
                  },
                  {
                            "question": "Do you pick up from Prince Mohammad Bin Abdulaziz Airport?",
                            "answer": "Yes, we provide meet and greet pickup from Madinah Airport (MED) for direct transfer to Yanbu."
                  },
                  {
                            "question": "Is this service available for industry workers?",
                            "answer": "Yes, many oil, gas, and maritime professionals use this route. We offer executive vehicles for business travelers."
                  }
        ]
    },
    {
        slug: "riyadh-to-al-ahsa",
        title: "Riyadh to Al Ahsa Taxi | Premium Intercity Transfer",
        description: "Travel from Riyadh to Hofuf and Al Ahsa by private taxi. Safe, reliable, and comfortable 330km journey.",
        h1: "Riyadh to Al Ahsa Taxi Service",
        distance: "330 km",
        duration: "3 hours 15 minutes",
        content: "Connecting Riyadh with the historic Al Ahsa Oasis. Our drivers know the Riyadh-Hofuf corridor perfectly, ensuring a swift and safe journey. Perfect for weekend getaways, business trips to the Eastern Province, or family visits.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Riyadh to Al Ahsa?",
                            "answer": "The journey is approximately 330 km and takes around 3 hours 15 minutes by private taxi."
                  },
                  {
                            "question": "Do you serve Al Ahsa Oasis and Hofuf city?",
                            "answer": "Yes, we drop off at any location within Al Ahsa including Hofuf city center and the UNESCO Al Ahsa Oasis."
                  },
                  {
                            "question": "Can I book a return trip from Al Ahsa to Riyadh?",
                            "answer": "Yes, we offer both one-way and round-trip transfers on the Riyadh–Al Ahsa route."
                  }
        ]
    },

    {
        slug: "riyadh-to-bahrain",
        title: "Riyadh to Bahrain Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Riyadh or RUH Airport to Manama and all of Bahrain via the King Fahd Causeway. About 460 km, from SAR 1,250.",
        h1: "Riyadh to Bahrain Taxi Service",
        distance: "About 460 km",
        duration: "5 - 6.5 hours (incl. border checks)",
        content: "Experience a seamless, long-distance ride from the capital to the island of Bahrain. Your driver will pick you up anywhere in Riyadh and drop you off directly at your hotel or residence in Manama, crossing at the King Fahd Causeway and staying with you through both border checks. Popular for business travelers, weekend family trips, and corporate delegations between the two Gulf capitals.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 1,250 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "From 1,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Bahrain?", answer: "The journey from Riyadh to Manama, Bahrain is about 460 km. Driving takes about 4 to 4.5 hours; with a stop and border checks most trips take 5 to 6.5 hours door to door." },
            { question: "Do I need a visa to cross from Saudi Arabia to Bahrain?", answer: "GCC nationals do not require a visa. Other nationalities should arrange their Bahrain visa in advance. Check evisa.gov.bh before travel." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway, the bridge linking Saudi Arabia's Eastern Province with Bahrain." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops can be made along the Riyadh-Dammam highway." },
        ]
    },
    {
        slug: "riyadh-to-doha",
        title: "Riyadh to Doha Taxi | Private Cross-Border Transfer to Qatar",
        description: "Private taxi from Riyadh to Doha, Qatar via the Salwa border. GMC Yukon / Tahoe from 2,500 SAR, mid-size SUV from 1,500 SAR. Door to door.",
        h1: "Riyadh to Doha Taxi Service",
        distance: "About 580 km",
        duration: "7 - 10 hours (incl. border)",
        content: "Travel from Riyadh to Doha in a private car with your own driver. We pick you up from your home, hotel or King Khalid International Airport and drive east via Al-Ahsa to the Salwa (Abu Samra) border, then on to your hotel or address anywhere in Doha. Rest and prayer stops can be planned along the way, and the vehicle and driver's eligibility for the crossing is confirmed with your quote. Make sure every passenger has valid entry documents for Qatar before you travel.",
        pricing: [
            { vehicle: "GMC Yukon / Chevrolet Tahoe", price: "From 2,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Mid-size SUV", price: "From 1,500 SAR", capacity: "4 Pax", luggage: "3 Bags" },
        ],
        faqs: [
            { question: "How much is a taxi from Riyadh to Doha?", answer: "A mid-size SUV starts from 1,500 SAR and a GMC Yukon or Chevrolet Tahoe from 2,500 SAR, for the whole vehicle." },
            { question: "Which border do you use to reach Qatar?", answer: "We cross at Salwa on the Saudi side and Abu Samra on the Qatari side, the main land border between the two countries." },
            { question: "Do I need a visa for Qatar?", answer: "GCC nationals can enter with their ID. Other nationalities need a valid Qatar visa or visa waiver. Share your nationality when booking and we will advise." },
        ]
    },
    {
        slug: "riyadh-to-dubai",
        title: "Riyadh to Dubai Taxi | Private SUV Transfer to the UAE",
        description: "Private SUV taxi from Riyadh to Dubai, UAE, door to door via the Batha border. GMC Yukon from 4,000 SAR.",
        h1: "Riyadh to Dubai Taxi Service",
        distance: "About 1,000 km",
        duration: "10 - 11 hours (incl. border)",
        content: "A private, long-distance SUV transfer from Riyadh to Dubai. Your driver collects you anywhere in Riyadh and drives via the Al-Batha / Ghuwaifat border into the UAE, past Abu Dhabi and on to your hotel or address in Dubai. This is a long journey, so we plan regular rest, meal and prayer stops. All passengers need valid UAE entry documents.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "From 4,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How much is a taxi from Riyadh to Dubai?", answer: "A private SUV (GMC Yukon XL) from Riyadh to Dubai starts from 4,000 SAR for the whole vehicle." },
            { question: "How long does the drive take?", answer: "Around 10 to 11 hours including the border crossing and rest stops." },
            { question: "Do I need a visa for the UAE?", answer: "GCC nationals can enter with their ID. Other nationalities need a valid UAE visa or visa on arrival eligibility. Tell us your nationality when booking." },
        ]
    },
    {
        slug: "riyadh-to-abu-dhabi",
        title: "Riyadh to Abu Dhabi Taxi | Private SUV Transfer to the UAE",
        description: "Private SUV taxi from Riyadh to Abu Dhabi, UAE via the Batha border. GMC Yukon from 3,500 SAR, door to door.",
        h1: "Riyadh to Abu Dhabi Taxi Service",
        distance: "About 850 km",
        duration: "9 - 10 hours (incl. border)",
        content: "Travel from Riyadh to Abu Dhabi in a private SUV with a driver who knows the route. We pick you up anywhere in Riyadh and cross into the UAE at the Al-Batha / Ghuwaifat border, then continue to your hotel or address in Abu Dhabi. Rest, meal and prayer stops are planned along the way. All passengers need valid UAE entry documents.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "From 3,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How much is a taxi from Riyadh to Abu Dhabi?", answer: "A private SUV (GMC Yukon XL) from Riyadh to Abu Dhabi starts from 3,500 SAR for the whole vehicle." },
            { question: "Which border do you cross?", answer: "We cross at Al-Batha on the Saudi side and Ghuwaifat on the UAE side." },
            { question: "Can you continue to Dubai?", answer: "Yes. See our Riyadh to Dubai route, or ask us for a quote with stops in both cities." },
        ]
    },
    {
        slug: "khobar-to-bahrain",
        title: "Khobar to Bahrain Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Khobar in Saudi Arabia to Bahrain via King Fahd Causeway. Door-to-door, fixed quote, experienced cross-border drivers. About 60 km.",
        h1: "Khobar to Bahrain Taxi Service",
        distance: "About 60 km",
        duration: "1 - 1.5 hours (incl. causeway)",
        content: "Travel from Khobar in Saudi Arabia to Bahrain in a private car with your own driver. We pick you up from your home, hotel or airport in Khobar and drive you directly to your address in Bahrain, crossing at the King Fahd Causeway. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 60 km and usually takes 1 - 1.5 hours (incl. causeway), depending on border queues. Every passenger needs valid travel documents for Bahrain.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Khobar to Bahrain?", answer: "The journey is about 60 km and usually takes 1 - 1.5 hours (incl. causeway). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Khobar and Bahrain?", answer: "We cross at the King Fahd Causeway." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Bahrain visa or eVisa, and a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "bahrain-to-khobar",
        title: "Bahrain to Khobar Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Bahrain to Khobar in Saudi Arabia via King Fahd Causeway. Door-to-door, fixed quote, experienced cross-border drivers. About 60 km.",
        h1: "Bahrain to Khobar Taxi Service",
        distance: "About 60 km",
        duration: "1 - 1.5 hours (incl. causeway)",
        content: "Travel from Bahrain to Khobar in Saudi Arabia in a private car with your own driver. We pick you up from your home, hotel or airport in Bahrain and drive you directly to your address in Khobar, crossing at the King Fahd Causeway. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 60 km and usually takes 1 - 1.5 hours (incl. causeway), depending on border queues. Every passenger needs valid travel documents for Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Bahrain to Khobar?", answer: "The journey is about 60 km and usually takes 1 - 1.5 hours (incl. causeway). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Bahrain and Khobar?", answer: "We cross at the King Fahd Causeway." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Bahrain visa or eVisa, and a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "jubail-to-bahrain",
        title: "Jubail to Bahrain Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Jubail in Saudi Arabia to Bahrain via King Fahd Causeway. Door-to-door, fixed quote, experienced cross-border drivers. About 150 km.",
        h1: "Jubail to Bahrain Taxi Service",
        distance: "About 150 km",
        duration: "2 - 2.5 hours (incl. causeway)",
        content: "Travel from Jubail in Saudi Arabia to Bahrain in a private car with your own driver. We pick you up from your home, hotel or airport in Jubail and drive you directly to your address in Bahrain, crossing at the King Fahd Causeway. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 150 km and usually takes 2 - 2.5 hours (incl. causeway), depending on border queues. Every passenger needs valid travel documents for Bahrain.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jubail to Bahrain?", answer: "The journey is about 150 km and usually takes 2 - 2.5 hours (incl. causeway). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Jubail and Bahrain?", answer: "We cross at the King Fahd Causeway." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Bahrain visa or eVisa, and a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "bahrain-to-jubail",
        title: "Bahrain to Jubail Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Bahrain to Jubail in Saudi Arabia via King Fahd Causeway. Door-to-door, fixed quote, experienced cross-border drivers. About 150 km.",
        h1: "Bahrain to Jubail Taxi Service",
        distance: "About 150 km",
        duration: "2 - 2.5 hours (incl. causeway)",
        content: "Travel from Bahrain to Jubail in Saudi Arabia in a private car with your own driver. We pick you up from your home, hotel or airport in Bahrain and drive you directly to your address in Jubail, crossing at the King Fahd Causeway. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 150 km and usually takes 2 - 2.5 hours (incl. causeway), depending on border queues. Every passenger needs valid travel documents for Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Bahrain to Jubail?", answer: "The journey is about 150 km and usually takes 2 - 2.5 hours (incl. causeway). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Bahrain and Jubail?", answer: "We cross at the King Fahd Causeway." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Bahrain visa or eVisa, and a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "al-ahsa-to-bahrain",
        title: "Al Ahsa to Bahrain Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Al Ahsa in Saudi Arabia to Bahrain via King Fahd Causeway. Door-to-door, fixed quote, experienced cross-border drivers. About 210 km.",
        h1: "Al Ahsa to Bahrain Taxi Service",
        distance: "About 210 km",
        duration: "2.5 - 3 hours (incl. causeway)",
        content: "Travel from Al Ahsa in Saudi Arabia to Bahrain in a private car with your own driver. We pick you up from your home, hotel or airport in Al Ahsa and drive you directly to your address in Bahrain, crossing at the King Fahd Causeway. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 210 km and usually takes 2.5 - 3 hours (incl. causeway), depending on border queues. Every passenger needs valid travel documents for Bahrain.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Al Ahsa to Bahrain?", answer: "The journey is about 210 km and usually takes 2.5 - 3 hours (incl. causeway). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Al Ahsa and Bahrain?", answer: "We cross at the King Fahd Causeway." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Bahrain visa or eVisa, and a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "dammam-to-doha",
        title: "Dammam to Doha Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Dammam in Saudi Arabia to Doha via Salwa / Abu Samra border. Door-to-door, fixed quote, experienced cross-border drivers. About 400 km.",
        h1: "Dammam to Doha Taxi Service",
        distance: "About 400 km",
        duration: "4.5 - 6 hours (incl. border)",
        content: "Travel from Dammam in Saudi Arabia to Doha in a private car with your own driver. We pick you up from your home, hotel or airport in Dammam and drive you directly to your address in Doha, crossing at the Salwa (Saudi) / Abu Samra (Qatar) border. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 400 km and usually takes 4.5 - 6 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for Qatar.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dammam to Doha?", answer: "The journey is about 400 km and usually takes 4.5 - 6 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Dammam and Doha?", answer: "We cross at the Salwa (Saudi) / Abu Samra (Qatar) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Qatar visa or visa waiver, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "doha-to-dammam",
        title: "Doha to Dammam Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Doha to Dammam in Saudi Arabia via Salwa / Abu Samra border. Door-to-door, fixed quote, experienced cross-border drivers. About 400 km.",
        h1: "Doha to Dammam Taxi Service",
        distance: "About 400 km",
        duration: "4.5 - 6 hours (incl. border)",
        content: "Travel from Doha to Dammam in Saudi Arabia in a private car with your own driver. We pick you up from your home, hotel or airport in Doha and drive you directly to your address in Dammam, crossing at the Salwa (Saudi) / Abu Samra (Qatar) border. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 400 km and usually takes 4.5 - 6 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Doha to Dammam?", answer: "The journey is about 400 km and usually takes 4.5 - 6 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Doha and Dammam?", answer: "We cross at the Salwa (Saudi) / Abu Samra (Qatar) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Qatar visa or visa waiver, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "khobar-to-doha",
        title: "Khobar to Doha Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Khobar in Saudi Arabia to Doha via Salwa / Abu Samra border. Door-to-door, fixed quote, experienced cross-border drivers. About 390 km.",
        h1: "Khobar to Doha Taxi Service",
        distance: "About 390 km",
        duration: "4.5 - 6 hours (incl. border)",
        content: "Travel from Khobar in Saudi Arabia to Doha in a private car with your own driver. We pick you up from your home, hotel or airport in Khobar and drive you directly to your address in Doha, crossing at the Salwa (Saudi) / Abu Samra (Qatar) border. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 390 km and usually takes 4.5 - 6 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for Qatar.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Khobar to Doha?", answer: "The journey is about 390 km and usually takes 4.5 - 6 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Khobar and Doha?", answer: "We cross at the Salwa (Saudi) / Abu Samra (Qatar) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Qatar visa or visa waiver, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "dammam-to-dubai",
        title: "Dammam to Dubai Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Dammam in Saudi Arabia to Dubai via Al Batha / Ghuwaifat border. Door-to-door, fixed quote, experienced cross-border drivers. About 900 km.",
        h1: "Dammam to Dubai Taxi Service",
        distance: "About 900 km",
        duration: "9 - 11 hours (incl. border)",
        content: "Travel from Dammam in Saudi Arabia to Dubai in a private car with your own driver. We pick you up from your home, hotel or airport in Dammam and drive you directly to your address in Dubai, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 900 km and usually takes 9 - 11 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for the UAE. On long journeys we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dammam to Dubai?", answer: "The journey is about 900 km and usually takes 9 - 11 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Dammam and Dubai?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
        ]
    },
    {
        slug: "dubai-to-dammam",
        title: "Dubai to Dammam Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Dubai to Dammam in Saudi Arabia via Al Batha / Ghuwaifat border. Door-to-door, fixed quote, experienced cross-border drivers. About 900 km.",
        h1: "Dubai to Dammam Taxi Service",
        distance: "About 900 km",
        duration: "9 - 11 hours (incl. border)",
        content: "Travel from Dubai to Dammam in Saudi Arabia in a private car with your own driver. We pick you up from your home, hotel or airport in Dubai and drive you directly to your address in Dammam, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 900 km and usually takes 9 - 11 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for the UAE. On long journeys we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dubai to Dammam?", answer: "The journey is about 900 km and usually takes 9 - 11 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Dubai and Dammam?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
        ]
    },
    {
        slug: "khobar-to-dubai",
        title: "Khobar to Dubai Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Khobar in Saudi Arabia to Dubai via Al Batha / Ghuwaifat border. Door-to-door, fixed quote, experienced cross-border drivers. About 890 km.",
        h1: "Khobar to Dubai Taxi Service",
        distance: "About 890 km",
        duration: "9 - 11 hours (incl. border)",
        content: "Travel from Khobar in Saudi Arabia to Dubai in a private car with your own driver. We pick you up from your home, hotel or airport in Khobar and drive you directly to your address in Dubai, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 890 km and usually takes 9 - 11 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for the UAE. On long journeys we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Khobar to Dubai?", answer: "The journey is about 890 km and usually takes 9 - 11 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Khobar and Dubai?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
        ]
    },
    {
        slug: "dammam-to-abu-dhabi",
        title: "Dammam to Abu Dhabi Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Dammam in Saudi Arabia to Abu Dhabi via Al Batha / Ghuwaifat border. Door-to-door, fixed quote, experienced cross-border drivers. About 760 km.",
        h1: "Dammam to Abu Dhabi Taxi Service",
        distance: "About 760 km",
        duration: "8 - 9 hours (incl. border)",
        content: "Travel from Dammam in Saudi Arabia to Abu Dhabi in a private car with your own driver. We pick you up from your home, hotel or airport in Dammam and drive you directly to your address in Abu Dhabi, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 760 km and usually takes 8 - 9 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for the UAE. On long journeys we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dammam to Abu Dhabi?", answer: "The journey is about 760 km and usually takes 8 - 9 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Dammam and Abu Dhabi?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
        ]
    },
    {
        slug: "abu-dhabi-to-dammam",
        title: "Abu Dhabi to Dammam Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Abu Dhabi to Dammam in Saudi Arabia via Al Batha / Ghuwaifat border. Door-to-door, fixed quote, experienced cross-border drivers. About 760 km.",
        h1: "Abu Dhabi to Dammam Taxi Service",
        distance: "About 760 km",
        duration: "8 - 9 hours (incl. border)",
        content: "Travel from Abu Dhabi to Dammam in Saudi Arabia in a private car with your own driver. We pick you up from your home, hotel or airport in Abu Dhabi and drive you directly to your address in Dammam, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 760 km and usually takes 8 - 9 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for the UAE. On long journeys we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Abu Dhabi to Dammam?", answer: "The journey is about 760 km and usually takes 8 - 9 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Abu Dhabi and Dammam?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
        ]
    },
    {
        slug: "doha-to-riyadh",
        title: "Doha to Riyadh Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Doha to Riyadh in Saudi Arabia via Salwa / Abu Samra border. Door-to-door, about 580 km. Quote on WhatsApp.",
        h1: "Doha to Riyadh Taxi Service",
        distance: "About 580 km",
        duration: "7 - 10 hours (incl. border)",
        content: "Travel from Doha to Riyadh in Saudi Arabia in a private car with your own driver. We pick you up from your home, hotel or airport in Doha and drive you directly to your address in Riyadh, crossing at the Salwa (Saudi) / Abu Samra (Qatar) border. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 570 km and usually takes 6 - 7 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for Saudi Arabia.",
        pricing: [
            { vehicle: "GMC Yukon / Chevrolet Tahoe", price: "From 2,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Mid-size SUV", price: "From 1,500 SAR", capacity: "4 Pax", luggage: "3 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Doha to Riyadh?", answer: "The journey is about 570 km and usually takes 6 - 7 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Doha and Riyadh?", answer: "We cross at the Salwa (Saudi) / Abu Samra (Qatar) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Qatar visa or visa waiver, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "dubai-to-riyadh",
        title: "Dubai to Riyadh Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Dubai to Riyadh in Saudi Arabia via Al Batha / Ghuwaifat border. Door-to-door, fixed quote, experienced cross-border drivers. About 1,000 km.",
        h1: "Dubai to Riyadh Taxi Service",
        distance: "About 1,000 km",
        duration: "10 - 11 hours (incl. border)",
        content: "Travel from Dubai to Riyadh in Saudi Arabia in a private car with your own driver. We pick you up from your home, hotel or airport in Dubai and drive you directly to your address in Riyadh, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 1,000 km and usually takes 10 - 11 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for the UAE. On long journeys we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "From 4,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dubai to Riyadh?", answer: "The journey is about 1,000 km and usually takes 10 - 11 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Dubai and Riyadh?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
        ]
    },
    {
        slug: "abu-dhabi-to-riyadh",
        title: "Abu Dhabi to Riyadh Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Abu Dhabi to Riyadh in Saudi Arabia via Al Batha / Ghuwaifat border. Door-to-door, fixed quote, experienced cross-border drivers. About 850 km.",
        h1: "Abu Dhabi to Riyadh Taxi Service",
        distance: "About 850 km",
        duration: "9 - 10 hours (incl. border)",
        content: "Travel from Abu Dhabi to Riyadh in Saudi Arabia in a private car with your own driver. We pick you up from your home, hotel or airport in Abu Dhabi and drive you directly to your address in Riyadh, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 850 km and usually takes 9 - 10 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for the UAE. On long journeys we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "From 3,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Abu Dhabi to Riyadh?", answer: "The journey is about 850 km and usually takes 9 - 10 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Abu Dhabi and Riyadh?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
        ]
    },
    {
        slug: "kuwait-to-makkah",
        title: "Kuwait to Makkah Taxi | Umrah by Road from Kuwait",
        description: "Private car for Umrah by road from Kuwait to Makkah via Al Raqai / Al Salmi border. Miqat stop for Ihram, rest stops, door to your Makkah hotel. About 1,400 km.",
        h1: "Kuwait to Makkah Taxi for Umrah",
        distance: "About 1,400 km",
        duration: "14 - 16 hours (incl. border)",
        content: "Perform Umrah by road with a private car and driver from Kuwait to your hotel in Makkah. We cross into Saudi Arabia at the Al Raqai (Saudi) / Al Salmi (Kuwait) border near Hafr Al Batin and continue via Hafr Al Batin and Qassim. Before Makkah the driver stops at the Miqat on your route so you can enter Ihram. The trip is about 1,400 km and takes 14 - 16 hours (incl. border), so we plan rest, meal and prayer stops. Make sure you have your Umrah permit on the Nusuk app before you travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "Will the driver stop at the Miqat?", answer: "Yes. The driver stops at the Miqat on your route: Qarn al-Manazil (As-Sayl al-Kabir) if you approach via Taif, or Dhul Hulaifah (Abyar Ali) if you travel via Madinah." },
            { question: "How long is the drive from Kuwait to Makkah?", answer: "The journey is about 1,400 km and usually takes 14 - 16 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Kuwait and Makkah?", answer: "We cross at the Al Raqai (Saudi) / Al Salmi (Kuwait) border near Hafr Al Batin." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need valid visas for both countries; for Umrah you also need your Umrah permit on the Nusuk app." },
            { question: "Do I need an Umrah permit?", answer: "Yes. Book your Umrah permit on the Nusuk app before travelling." },
        ]
    },
    {
        slug: "makkah-to-kuwait",
        title: "Makkah to Kuwait Taxi | Private Car Home after Umrah",
        description: "Private car from your Makkah hotel back to Kuwait after Umrah, via Al Raqai / Al Salmi border. Door to door, rest stops. About 1,400 km.",
        h1: "Makkah to Kuwait Taxi Service",
        distance: "About 1,400 km",
        duration: "14 - 16 hours (incl. border)",
        content: "Travel home after Umrah in a private car, from your hotel in Makkah directly to your address in Kuwait. We drive via Qassim and Hafr Al Batin and cross at the Al Raqai (Saudi) / Al Salmi (Kuwait) border near Hafr Al Batin. The trip is about 1,400 km and takes 14 - 16 hours (incl. border), so we plan rest, meal and prayer stops.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Kuwait?", answer: "The journey is about 1,400 km and usually takes 14 - 16 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Makkah and Kuwait?", answer: "We cross at the Al Raqai (Saudi) / Al Salmi (Kuwait) border near Hafr Al Batin." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need valid visas for both countries; for Umrah you also need your Umrah permit on the Nusuk app." },
        ]
    },
    {
        slug: "kuwait-to-madinah",
        title: "Kuwait to Madinah Taxi | Private Car to Madinah by Road",
        description: "Private car from Kuwait to your hotel in Madinah via Al Raqai / Al Salmi border, Hafr Al Batin and Qassim. Rest and prayer stops. About 1,150 km.",
        h1: "Kuwait to Madinah Taxi Service",
        distance: "About 1,150 km",
        duration: "12 - 13 hours (incl. border)",
        content: "Travel by road from Kuwait to Madinah in a private car with your own driver. We cross at the Al Raqai (Saudi) / Al Salmi (Kuwait) border near Hafr Al Batin, then drive via Hafr Al Batin and Qassim to your hotel near Masjid an-Nabawi. The trip is about 1,150 km and takes 12 - 13 hours (incl. border), with rest, meal and prayer stops along the way. If you continue to Makkah for Umrah afterwards, the Miqat for travellers from Madinah is Dhul Hulaifah (Abyar Ali), and we can arrange that transfer too.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Kuwait to Madinah?", answer: "The journey is about 1,150 km and usually takes 12 - 13 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Kuwait and Madinah?", answer: "We cross at the Al Raqai (Saudi) / Al Salmi (Kuwait) border near Hafr Al Batin." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need valid visas for both countries; for Umrah you also need your Umrah permit on the Nusuk app." },
        ]
    },
    {
        slug: "doha-to-makkah",
        title: "Doha to Makkah Taxi | Umrah by Road from Qatar",
        description: "Private car for Umrah by road from Doha to Makkah via Salwa / Abu Samra border. Miqat stop for Ihram, rest stops, door to your Makkah hotel. About 1,450 km.",
        h1: "Doha to Makkah Taxi for Umrah",
        distance: "About 1,450 km",
        duration: "15 - 16 hours (incl. border)",
        content: "Perform Umrah by road with a private car and driver from Doha to your hotel in Makkah. We cross into Saudi Arabia at the Salwa (Saudi) / Abu Samra (Qatar) border and continue via Riyadh and Taif. Before Makkah the driver stops at the Miqat, Qarn al-Manazil (As-Sayl al-Kabir), so you can enter Ihram. The trip is about 1,450 km and takes 15 - 16 hours (incl. border), so we plan rest, meal and prayer stops. Make sure you have your Umrah permit on the Nusuk app before you travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "Will the driver stop at the Miqat?", answer: "Yes. On this route the driver stops at Qarn al-Manazil (As-Sayl al-Kabir) on the Taif road so you can enter Ihram before Makkah." },
            { question: "How long is the drive from Doha to Makkah?", answer: "The journey is about 1,450 km and usually takes 15 - 16 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Doha and Makkah?", answer: "We cross at the Salwa (Saudi) / Abu Samra (Qatar) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Qatar visa or visa waiver, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "Do I need an Umrah permit?", answer: "Yes. Book your Umrah permit on the Nusuk app before travelling." },
        ]
    },
    {
        slug: "makkah-to-doha",
        title: "Makkah to Doha Taxi | Private Car Home after Umrah",
        description: "Private car from your Makkah hotel back to Doha after Umrah, via Salwa / Abu Samra border. Door to door, rest stops. About 1,450 km.",
        h1: "Makkah to Doha Taxi Service",
        distance: "About 1,450 km",
        duration: "15 - 16 hours (incl. border)",
        content: "Travel home after Umrah in a private car, from your hotel in Makkah directly to your address in Doha. We drive via Taif and Riyadh and cross at the Salwa (Saudi) / Abu Samra (Qatar) border. The trip is about 1,450 km and takes 15 - 16 hours (incl. border), so we plan rest, meal and prayer stops.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Doha?", answer: "The journey is about 1,450 km and usually takes 15 - 16 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Makkah and Doha?", answer: "We cross at the Salwa (Saudi) / Abu Samra (Qatar) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Qatar visa or visa waiver, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "dubai-to-makkah",
        title: "Dubai to Makkah Taxi | Umrah by Road from the UAE",
        description: "Private car for Umrah by road from Dubai to Makkah via Al Batha / Ghuwaifat border. Miqat stop for Ihram, rest stops, door to your Makkah hotel. About 1,850 km.",
        h1: "Dubai to Makkah Taxi for Umrah",
        distance: "About 1,850 km",
        duration: "19 - 21 hours (incl. border)",
        content: "Perform Umrah by road with a private car and driver from Dubai to your hotel in Makkah. We cross into Saudi Arabia at the Al Batha (Saudi) / Ghuwaifat (UAE) border and continue via Riyadh and Taif. Before Makkah the driver stops at the Miqat, Qarn al-Manazil (As-Sayl al-Kabir), so you can enter Ihram. The trip is about 1,850 km and takes 19 - 21 hours (incl. border), so we plan rest, meal and prayer stops and recommend an overnight stop in Riyadh. Make sure you have your Umrah permit on the Nusuk app before you travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "Will the driver stop at the Miqat?", answer: "Yes. On this route the driver stops at Qarn al-Manazil (As-Sayl al-Kabir) on the Taif road so you can enter Ihram before Makkah." },
            { question: "How long is the drive from Dubai to Makkah?", answer: "The journey is about 1,850 km and usually takes 19 - 21 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Dubai and Makkah?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "Do I need an Umrah permit?", answer: "Yes. Book your Umrah permit on the Nusuk app before travelling." },
        ]
    },
    {
        slug: "makkah-to-dubai",
        title: "Makkah to Dubai Taxi | Private Car Home after Umrah",
        description: "Private car from your Makkah hotel back to Dubai after Umrah, via Al Batha / Ghuwaifat border. Door to door, rest stops. About 1,850 km.",
        h1: "Makkah to Dubai Taxi Service",
        distance: "About 1,850 km",
        duration: "19 - 21 hours (incl. border)",
        content: "Travel home after Umrah in a private car, from your hotel in Makkah directly to your address in Dubai. We drive via Taif and Riyadh and cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border. The trip is about 1,850 km and takes 19 - 21 hours (incl. border), so we plan rest, meal and prayer stops and recommend an overnight stop in Riyadh.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Dubai?", answer: "The journey is about 1,850 km and usually takes 19 - 21 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Makkah and Dubai?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "jeddah-to-bahrain",
        title: "Jeddah to Bahrain Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Jeddah in Saudi Arabia to Bahrain via King Fahd Causeway. Door-to-door, fixed quote, experienced cross-border drivers. About 1,350 km.",
        h1: "Jeddah to Bahrain Taxi Service",
        distance: "About 1,350 km",
        duration: "13 - 15 hours (incl. causeway)",
        content: "Travel from Jeddah in Saudi Arabia to Bahrain in a private car with your own driver. We pick you up from your home, hotel or airport in Jeddah and drive you directly to your address in Bahrain, crossing at the King Fahd Causeway. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 1,350 km and usually takes 13 - 15 hours (incl. causeway), depending on border queues. Every passenger needs valid travel documents for Bahrain. On long journeys we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Bahrain?", answer: "The journey is about 1,350 km and usually takes 13 - 15 hours (incl. causeway). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Jeddah and Bahrain?", answer: "We cross at the King Fahd Causeway." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Bahrain visa or eVisa, and a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
        ]
    },
    {
        slug: "bahrain-to-jeddah",
        title: "Bahrain to Jeddah Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Bahrain to Jeddah in Saudi Arabia via King Fahd Causeway. Door-to-door, fixed quote, experienced cross-border drivers. About 1,350 km.",
        h1: "Bahrain to Jeddah Taxi Service",
        distance: "About 1,350 km",
        duration: "13 - 15 hours (incl. causeway)",
        content: "Travel from Bahrain to Jeddah in Saudi Arabia in a private car with your own driver. We pick you up from your home, hotel or airport in Bahrain and drive you directly to your address in Jeddah, crossing at the King Fahd Causeway. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 1,350 km and usually takes 13 - 15 hours (incl. causeway), depending on border queues. Every passenger needs valid travel documents for Saudi Arabia. On long journeys we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Bahrain to Jeddah?", answer: "The journey is about 1,350 km and usually takes 13 - 15 hours (incl. causeway). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Bahrain and Jeddah?", answer: "We cross at the King Fahd Causeway." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Bahrain visa or eVisa, and a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
        ]
    },
    {
        slug: "riyadh-to-muscat",
        title: "Riyadh to Muscat Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Riyadh in Saudi Arabia to Muscat via Empty Quarter crossing. Door-to-door, fixed quote, experienced cross-border drivers. About 1,310 km.",
        h1: "Riyadh to Muscat Taxi Service",
        distance: "About 1,310 km",
        duration: "14 - 15 hours (incl. border)",
        content: "Travel from Riyadh in Saudi Arabia to Muscat in a private car with your own driver. We pick you up from your home, hotel or airport in Riyadh and drive you directly to your address in Muscat, crossing at the Empty Quarter (Rub al Khali) crossing, Ramlat Khaila on the Omani side. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 1,310 km and usually takes 14 - 15 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for Oman. On long journeys we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Muscat?", answer: "The journey is about 1,310 km and usually takes 14 - 15 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Riyadh and Muscat?", answer: "We cross at the Empty Quarter (Rub al Khali) crossing, Ramlat Khaila on the Omani side." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Oman visa or eVisa, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
        ]
    },
    {
        slug: "muscat-to-riyadh",
        title: "Muscat to Riyadh Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Muscat to Riyadh in Saudi Arabia via Empty Quarter crossing. Door-to-door, fixed quote, experienced cross-border drivers. About 1,310 km.",
        h1: "Muscat to Riyadh Taxi Service",
        distance: "About 1,310 km",
        duration: "14 - 15 hours (incl. border)",
        content: "Travel from Muscat to Riyadh in Saudi Arabia in a private car with your own driver. We pick you up from your home, hotel or airport in Muscat and drive you directly to your address in Riyadh, crossing at the Empty Quarter (Rub al Khali) crossing, Ramlat Khaila on the Omani side. Your driver knows the border procedure and will guide you through the passport and vehicle checks. The trip is about 1,310 km and usually takes 14 - 15 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for Saudi Arabia. On long journeys we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Muscat to Riyadh?", answer: "The journey is about 1,310 km and usually takes 14 - 15 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross between Muscat and Riyadh?", answer: "We cross at the Empty Quarter (Rub al Khali) crossing, Ramlat Khaila on the Omani side." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Oman visa or eVisa, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
        ]
    },
    {
        slug: "riyadh-airport-to-bahrain",
        title: "Riyadh Airport to Bahrain Taxi | Direct from KKIA (RUH)",
        description: "Direct private taxi from King Khalid International Airport (RUH) to Bahrain via King Fahd Causeway. Meet & greet in arrivals, flight tracking. About 470 km.",
        h1: "Riyadh Airport to Bahrain Taxi",
        distance: "About 470 km",
        duration: "4.5 - 5 hours (incl. causeway)",
        content: "Travel from Riyadh Airport to Bahrain in a private car with your own driver. We pick you up from the arrivals hall at King Khalid International Airport (RUH) and drive you directly to Bahrain, crossing at the King Fahd Causeway. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 470 km and usually takes 4.5 - 5 hours (incl. causeway), depending on border queues. Your driver tracks your flight and meets you in arrivals with a name sign, so you can go straight from the plane to the border without a stop in the city. Every passenger needs valid travel documents for Bahrain.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 1,250 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "From 1,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh Airport to Bahrain?", answer: "The journey is about 470 km and usually takes 4.5 - 5 hours (incl. causeway). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Bahrain visa or eVisa, and a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
        ]
    },
    {
        slug: "riyadh-airport-to-doha",
        title: "Riyadh Airport to Doha Taxi | Direct from KKIA (RUH)",
        description: "Direct private taxi from King Khalid International Airport (RUH) to Doha via Salwa / Abu Samra border. Meet & greet in arrivals, flight tracking. About 600 km.",
        h1: "Riyadh Airport to Doha Taxi",
        distance: "About 600 km",
        duration: "6 - 7 hours (incl. border)",
        content: "Travel from Riyadh Airport to Doha in a private car with your own driver. We pick you up from the arrivals hall at King Khalid International Airport (RUH) and drive you directly to Doha, crossing at the Salwa (Saudi) / Abu Samra (Qatar) border. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 600 km and usually takes 6 - 7 hours (incl. border), depending on border queues. Your driver tracks your flight and meets you in arrivals with a name sign, so you can go straight from the plane to the border without a stop in the city. Every passenger needs valid travel documents for Qatar.",
        pricing: [
            { vehicle: "GMC Yukon / Chevrolet Tahoe", price: "From 2,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Mid-size SUV", price: "From 1,500 SAR", capacity: "4 Pax", luggage: "3 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh Airport to Doha?", answer: "The journey is about 600 km and usually takes 6 - 7 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the Salwa (Saudi) / Abu Samra (Qatar) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Qatar visa or visa waiver, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
        ]
    },
    {
        slug: "riyadh-airport-to-dubai",
        title: "Riyadh Airport to Dubai Taxi | Direct from KKIA (RUH)",
        description: "Direct private taxi from King Khalid International Airport (RUH) to Dubai via Al Batha / Ghuwaifat border. Meet & greet in arrivals, flight tracking. About 1,030 km.",
        h1: "Riyadh Airport to Dubai Taxi",
        distance: "About 1,030 km",
        duration: "10 - 11 hours (incl. border)",
        content: "Travel from Riyadh Airport to Dubai in a private car with your own driver. We pick you up from the arrivals hall at King Khalid International Airport (RUH) and drive you directly to Dubai, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 1,030 km and usually takes 10 - 11 hours (incl. border), depending on border queues. Your driver tracks your flight and meets you in arrivals with a name sign, so you can go straight from the plane to the border without a stop in the city. On this long journey we plan rest, meal and prayer stops. Every passenger needs valid travel documents for the UAE.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "From 4,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh Airport to Dubai?", answer: "The journey is about 1,030 km and usually takes 10 - 11 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
        ]
    },
    {
        slug: "riyadh-airport-to-abu-dhabi",
        title: "Riyadh Airport to Abu Dhabi Taxi | Direct from KKIA (RUH)",
        description: "Direct private taxi from King Khalid International Airport (RUH) to Abu Dhabi via Al Batha / Ghuwaifat border. Meet & greet in arrivals, flight tracking. About 880 km.",
        h1: "Riyadh Airport to Abu Dhabi Taxi",
        distance: "About 880 km",
        duration: "9 - 10 hours (incl. border)",
        content: "Travel from Riyadh Airport to Abu Dhabi in a private car with your own driver. We pick you up from the arrivals hall at King Khalid International Airport (RUH) and drive you directly to Abu Dhabi, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 880 km and usually takes 9 - 10 hours (incl. border), depending on border queues. Your driver tracks your flight and meets you in arrivals with a name sign, so you can go straight from the plane to the border without a stop in the city. Every passenger needs valid travel documents for the UAE.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "From 3,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh Airport to Abu Dhabi?", answer: "The journey is about 880 km and usually takes 9 - 10 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
        ]
    },
    {
        slug: "riyadh-airport-to-kuwait",
        title: "Riyadh Airport to Kuwait Taxi | Direct from KKIA (RUH)",
        description: "Direct private taxi from King Khalid International Airport (RUH) to Kuwait via Al Raqai or Al Khafji border. Meet & greet in arrivals, flight tracking. About 640 km.",
        h1: "Riyadh Airport to Kuwait Taxi",
        distance: "About 640 km",
        duration: "7 - 8 hours (incl. border)",
        content: "Travel from Riyadh Airport to Kuwait in a private car with your own driver. We pick you up from the arrivals hall at King Khalid International Airport (RUH) and drive you directly to Kuwait, crossing at the Al Raqai (Saudi) / Al Salmi (Kuwait) border via Hafr Al Batin, or the Al Khafji / Nuwaiseeb border via the Eastern Province. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 640 km and usually takes 7 - 8 hours (incl. border), depending on border queues. Your driver tracks your flight and meets you in arrivals with a name sign, so you can go straight from the plane to the border without a stop in the city. Every passenger needs valid travel documents for Kuwait.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh Airport to Kuwait?", answer: "The journey is about 640 km and usually takes 7 - 8 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the Al Raqai (Saudi) / Al Salmi (Kuwait) border via Hafr Al Batin, or the Al Khafji / Nuwaiseeb border via the Eastern Province." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Kuwait visa, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
        ]
    },
    {
        slug: "riyadh-to-sharjah",
        title: "Riyadh to Sharjah Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Riyadh to Sharjah via Al Batha / Ghuwaifat border. Door to door, fixed quote, experienced cross-border drivers. About 1,020 km.",
        h1: "Riyadh to Sharjah Taxi Service",
        distance: "About 1,020 km",
        duration: "10 - 11 hours (incl. border)",
        content: "Travel from Riyadh to Sharjah in a private car with your own driver. We pick you up from your home, hotel or office anywhere in Riyadh and drive you directly to Sharjah, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 1,020 km and usually takes 10 - 11 hours (incl. border), depending on border queues. On this long journey we plan rest, meal and prayer stops. Every passenger needs valid travel documents for the UAE.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Sharjah?", answer: "The journey is about 1,020 km and usually takes 10 - 11 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "sharjah-to-riyadh",
        title: "Sharjah to Riyadh Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Sharjah to Riyadh via Al Batha / Ghuwaifat border. Door to door, fixed quote, experienced cross-border drivers. About 1,020 km.",
        h1: "Sharjah to Riyadh Taxi Service",
        distance: "About 1,020 km",
        duration: "10 - 11 hours (incl. border)",
        content: "Travel from Sharjah to Riyadh in a private car with your own driver. We pick you up from your home, hotel or office in Sharjah and drive you directly to Riyadh, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 1,020 km and usually takes 10 - 11 hours (incl. border), depending on border queues. On this long journey we plan rest, meal and prayer stops. Every passenger needs valid travel documents for Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Sharjah to Riyadh?", answer: "The journey is about 1,020 km and usually takes 10 - 11 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "riyadh-to-al-ain",
        title: "Riyadh to Al Ain Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Riyadh to Al Ain via Al Batha / Ghuwaifat border. Door to door, fixed quote, experienced cross-border drivers. About 950 km.",
        h1: "Riyadh to Al Ain Taxi Service",
        distance: "About 950 km",
        duration: "10 - 11 hours (incl. border)",
        content: "Travel from Riyadh to Al Ain in a private car with your own driver. We pick you up from your home, hotel or office anywhere in Riyadh and drive you directly to Al Ain, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 950 km and usually takes 10 - 11 hours (incl. border), depending on border queues. Every passenger needs valid travel documents for the UAE.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Al Ain?", answer: "The journey is about 950 km and usually takes 10 - 11 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "riyadh-to-ras-al-khaimah",
        title: "Riyadh to Ras Al Khaimah Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Riyadh to Ras Al Khaimah via Al Batha / Ghuwaifat border. Door to door, fixed quote, experienced cross-border drivers. About 1,100 km.",
        h1: "Riyadh to Ras Al Khaimah Taxi Service",
        distance: "About 1,100 km",
        duration: "11 - 12 hours (incl. border)",
        content: "Travel from Riyadh to Ras Al Khaimah in a private car with your own driver. We pick you up from your home, hotel or office anywhere in Riyadh and drive you directly to Ras Al Khaimah, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 1,100 km and usually takes 11 - 12 hours (incl. border), depending on border queues. On this long journey we plan rest, meal and prayer stops. Every passenger needs valid travel documents for the UAE.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Ras Al Khaimah?", answer: "The journey is about 1,100 km and usually takes 11 - 12 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "riyadh-to-ibri",
        title: "Riyadh to Ibri Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Riyadh to Ibri via Empty Quarter crossing. Door to door, fixed quote, experienced cross-border drivers. About 1,030 km.",
        h1: "Riyadh to Ibri Taxi Service",
        distance: "About 1,030 km",
        duration: "11 - 12 hours (incl. border)",
        content: "Travel from Riyadh to Ibri in a private car with your own driver. We pick you up from your home, hotel or office anywhere in Riyadh and drive you directly to Ibri, crossing at the Empty Quarter (Rub al Khali) crossing, Ramlat Khaila on the Omani side. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 1,030 km and usually takes 11 - 12 hours (incl. border), depending on border queues. Ibri is the first major Omani town after the Empty Quarter crossing. On this long journey we plan rest, meal and prayer stops. Every passenger needs valid travel documents for Oman.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Ibri?", answer: "The journey is about 1,030 km and usually takes 11 - 12 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the Empty Quarter (Rub al Khali) crossing, Ramlat Khaila on the Omani side." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Oman visa or eVisa, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "riyadh-to-sohar",
        title: "Riyadh to Sohar Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Riyadh to Sohar via Empty Quarter crossing. Door to door, fixed quote, experienced cross-border drivers. About 1,200 km.",
        h1: "Riyadh to Sohar Taxi Service",
        distance: "About 1,200 km",
        duration: "12 - 13 hours (incl. border)",
        content: "Travel from Riyadh to Sohar in a private car with your own driver. We pick you up from your home, hotel or office anywhere in Riyadh and drive you directly to Sohar, crossing at the Empty Quarter (Rub al Khali) crossing, Ramlat Khaila on the Omani side. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 1,200 km and usually takes 12 - 13 hours (incl. border), depending on border queues. The route continues from the Empty Quarter crossing via Ibri to Sohar on the Batinah coast. On this long journey we plan rest, meal and prayer stops. Every passenger needs valid travel documents for Oman.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Sohar?", answer: "The journey is about 1,200 km and usually takes 12 - 13 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the Empty Quarter (Rub al Khali) crossing, Ramlat Khaila on the Omani side." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Oman visa or eVisa, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "riyadh-to-bahrain-airport",
        title: "Riyadh to Bahrain Airport Taxi | Private Transfer for Your Flight",
        description: "Private taxi from Riyadh to Bahrain Airport via King Fahd Causeway, timed for your departure. Door to door. About 470 km.",
        h1: "Riyadh to Bahrain Airport Taxi Service",
        distance: "About 470 km",
        duration: "4.5 - 5 hours (incl. causeway)",
        content: "Travel from Riyadh to Bahrain Airport in a private car with your own driver. We pick you up from your home, hotel or office anywhere in Riyadh and drive you directly to Bahrain Airport, crossing at the King Fahd Causeway. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 470 km and usually takes 4.5 - 5 hours (incl. causeway), depending on border queues. We drop you at Bahrain International Airport (BAH) in Muharraq, timed around your flight. Every passenger needs valid travel documents for Bahrain.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 1,250 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "From 1,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Bahrain Airport?", answer: "The journey is about 470 km and usually takes 4.5 - 5 hours (incl. causeway). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Bahrain visa or eVisa, and a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "How early should we leave Riyadh?", answer: "Allow the full 4.5 - 5 hours (incl. causeway) drive plus extra time for the border and airport check-in. We will suggest a departure time when you share your flight." },
        ]
    },
    {
        slug: "riyadh-to-doha-airport",
        title: "Riyadh to Doha Airport Taxi | Private Transfer for Your Flight",
        description: "Private taxi from Riyadh to Doha Airport via Salwa / Abu Samra border, timed for your departure. Door to door. About 600 km.",
        h1: "Riyadh to Doha Airport Taxi Service",
        distance: "About 600 km",
        duration: "6 - 7 hours (incl. border)",
        content: "Travel from Riyadh to Doha Airport in a private car with your own driver. We pick you up from your home, hotel or office anywhere in Riyadh and drive you directly to Doha Airport, crossing at the Salwa (Saudi) / Abu Samra (Qatar) border. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 600 km and usually takes 6 - 7 hours (incl. border), depending on border queues. We drop you at Hamad International Airport (DOH), timed around your flight. Every passenger needs valid travel documents for Qatar.",
        pricing: [
            { vehicle: "GMC Yukon / Chevrolet Tahoe", price: "From 2,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Mid-size SUV", price: "From 1,500 SAR", capacity: "4 Pax", luggage: "3 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Doha Airport?", answer: "The journey is about 600 km and usually takes 6 - 7 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the Salwa (Saudi) / Abu Samra (Qatar) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Qatar visa or visa waiver, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "How early should we leave Riyadh?", answer: "Allow the full 6 - 7 hours (incl. border) drive plus extra time for the border and airport check-in. We will suggest a departure time when you share your flight." },
        ]
    },
    {
        slug: "riyadh-to-dubai-airport",
        title: "Riyadh to Dubai Airport Taxi | Private Transfer for Your Flight",
        description: "Private taxi from Riyadh to Dubai Airport via Al Batha / Ghuwaifat border, timed for your departure. Door to door. About 1,000 km.",
        h1: "Riyadh to Dubai Airport Taxi Service",
        distance: "About 1,000 km",
        duration: "10 - 11 hours (incl. border)",
        content: "Travel from Riyadh to Dubai Airport in a private car with your own driver. We pick you up from your home, hotel or office anywhere in Riyadh and drive you directly to Dubai Airport, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. Your driver knows the border procedure and will guide you through passport and vehicle checks. The trip is about 1,000 km and usually takes 10 - 11 hours (incl. border), depending on border queues. We drop you at Dubai International Airport (DXB), at the terminal for your flight. On this long journey we plan rest, meal and prayer stops. Every passenger needs valid travel documents for the UAE.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "From 4,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Dubai Airport?", answer: "The journey is about 1,000 km and usually takes 10 - 11 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "Which border do you cross?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid UAE visa or visa-on-arrival eligibility, plus a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "How early should we leave Riyadh?", answer: "Allow the full 10 - 11 hours (incl. border) drive plus extra time for the border and airport check-in. We will suggest a departure time when you share your flight." },
        ]
    },
    {
        slug: "qatif-to-bahrain",
        title: "Qatif to Bahrain Taxi | Private Transfer via King Fahd Causeway",
        description: "Private taxi from Qatif to Bahrain across the King Fahd Causeway. Door to door, fixed quote, experienced cross-border drivers. About 90 km.",
        h1: "Qatif to Bahrain Taxi Service",
        distance: "About 90 km",
        duration: "1.5 - 2 hours (incl. causeway)",
        content: "Travel from Qatif to Bahrain in a private car with your own driver. We pick you up from your home or hotel anywhere in Qatif, Saihat, Safwa or Tarout and drive you directly to your destination, crossing at the King Fahd Causeway. Your driver knows the causeway procedure and will guide you through passport and vehicle checks. The trip is about 90 km and usually takes 1.5 - 2 hours (incl. causeway), depending on causeway queues, which are longest on Thursday evenings, Fridays and public holidays. Every passenger needs valid travel documents for Bahrain.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Qatif to Bahrain?", answer: "The journey is about 90 km and usually takes 1.5 - 2 hours (incl. causeway). Causeway queues are longest on Thursday evenings, Fridays and public holidays." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway, the bridge linking Saudi Arabia's Eastern Province with Bahrain." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Bahrain visa or eVisa, and a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "bahrain-to-qatif",
        title: "Bahrain to Qatif Taxi | Private Transfer via King Fahd Causeway",
        description: "Private taxi from Bahrain to Qatif across the King Fahd Causeway. Door to door, fixed quote, experienced cross-border drivers. About 90 km.",
        h1: "Bahrain to Qatif Taxi Service",
        distance: "About 90 km",
        duration: "1.5 - 2 hours (incl. causeway)",
        content: "Travel from Bahrain to Qatif in a private car with your own driver. We pick you up from your hotel, home or Bahrain International Airport and drive you directly to your destination, crossing at the King Fahd Causeway. Your driver knows the causeway procedure and will guide you through passport and vehicle checks. The trip is about 90 km and usually takes 1.5 - 2 hours (incl. causeway), depending on causeway queues, which are longest on Thursday evenings, Fridays and public holidays. Every passenger needs valid travel documents for Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Bahrain to Qatif?", answer: "The journey is about 90 km and usually takes 1.5 - 2 hours (incl. causeway). Causeway queues are longest on Thursday evenings, Fridays and public holidays." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway, the bridge linking Saudi Arabia's Eastern Province with Bahrain." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
        ]
    },
    {
        slug: "bahrain-to-al-ahsa",
        title: "Bahrain to Al Ahsa Taxi | Private Transfer via King Fahd Causeway",
        description: "Private taxi from Bahrain to Al Ahsa across the King Fahd Causeway. Door to door, fixed quote, experienced cross-border drivers. About 210 km.",
        h1: "Bahrain to Al Ahsa Taxi Service",
        distance: "About 210 km",
        duration: "2.5 - 3 hours (incl. causeway)",
        content: "Travel from Bahrain to Al Ahsa in a private car with your own driver. We pick you up from your hotel, home or Bahrain International Airport and drive you directly to your destination, crossing at the King Fahd Causeway. Your driver knows the causeway procedure and will guide you through passport and vehicle checks. The trip is about 210 km and usually takes 2.5 - 3 hours (incl. causeway), depending on causeway queues, which are longest on Thursday evenings, Fridays and public holidays. We drop you anywhere in Al Ahsa, including Hofuf, Al Mubarraz and the Al Ahsa train station. Every passenger needs valid travel documents for Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Bahrain to Al Ahsa?", answer: "The journey is about 210 km and usually takes 2.5 - 3 hours (incl. causeway). Causeway queues are longest on Thursday evenings, Fridays and public holidays." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway, the bridge linking Saudi Arabia's Eastern Province with Bahrain." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
        ]
    },
    {
        slug: "dammam-railway-station-to-bahrain",
        title: "Dammam Railway Station to Bahrain Taxi | Train Station Transfer via Causeway",
        description: "Private taxi from Dammam Railway Station to Bahrain across the King Fahd Causeway. Door to door, fixed quote, experienced cross-border drivers. About 75 km.",
        h1: "Dammam Railway Station to Bahrain Taxi Service",
        distance: "About 75 km",
        duration: "1 - 1.5 hours (incl. causeway)",
        content: "Travel from Dammam Railway Station to Bahrain in a private car with your own driver. We pick you up from Dammam Railway Station as you step off the train from Riyadh or Al Ahsa and drive you directly to your destination, crossing at the King Fahd Causeway. Your driver knows the causeway procedure and will guide you through passport and vehicle checks. The trip is about 75 km and usually takes 1 - 1.5 hours (incl. causeway), depending on causeway queues, which are longest on Thursday evenings, Fridays and public holidays. Share your train number and the driver will wait at the station exit with a name sign, even if the train runs late. Every passenger needs valid travel documents for Bahrain.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dammam Railway Station to Bahrain?", answer: "The journey is about 75 km and usually takes 1 - 1.5 hours (incl. causeway). Causeway queues are longest on Thursday evenings, Fridays and public holidays." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway, the bridge linking Saudi Arabia's Eastern Province with Bahrain." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Bahrain visa or eVisa, and a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "What if my train is late?", answer: "Share your train number when booking. The driver follows the arrival time and waits for you at the station exit." },
        ]
    },
    {
        slug: "bahrain-to-dammam-railway-station",
        title: "Bahrain to Dammam Railway Station Taxi | Train Station Transfer via Causeway",
        description: "Private taxi from Bahrain to Dammam Railway Station across the King Fahd Causeway. Door to door, fixed quote, experienced cross-border drivers. About 75 km.",
        h1: "Bahrain to Dammam Railway Station Taxi Service",
        distance: "About 75 km",
        duration: "1 - 1.5 hours (incl. causeway)",
        content: "Travel from Bahrain to Dammam Railway Station in a private car with your own driver. We pick you up from your hotel, home or Bahrain International Airport and drive you directly to your destination, crossing at the King Fahd Causeway. Your driver knows the causeway procedure and will guide you through passport and vehicle checks. The trip is about 75 km and usually takes 1 - 1.5 hours (incl. causeway), depending on causeway queues, which are longest on Thursday evenings, Fridays and public holidays. We time the pickup so you reach Dammam Railway Station with enough margin for your train to Riyadh or Al Ahsa. Every passenger needs valid travel documents for Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Bahrain to Dammam Railway Station?", answer: "The journey is about 75 km and usually takes 1 - 1.5 hours (incl. causeway). Causeway queues are longest on Thursday evenings, Fridays and public holidays." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway, the bridge linking Saudi Arabia's Eastern Province with Bahrain." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
        ]
    },
    {
        slug: "dammam-airport-to-bahrain",
        title: "Dammam Airport to Bahrain Taxi | Direct from KFIA via Causeway",
        description: "Private taxi from Dammam Airport to Bahrain across the King Fahd Causeway. Door to door, fixed quote, experienced cross-border drivers. About 100 km.",
        h1: "Dammam Airport to Bahrain Taxi Service",
        distance: "About 100 km",
        duration: "1.5 - 2 hours (incl. causeway)",
        content: "Travel from Dammam Airport to Bahrain in a private car with your own driver. We pick you up from the arrivals hall at King Fahd International Airport (KFIA / DMM) and drive you directly to your destination, crossing at the King Fahd Causeway. Your driver knows the causeway procedure and will guide you through passport and vehicle checks. The trip is about 100 km and usually takes 1.5 - 2 hours (incl. causeway), depending on causeway queues, which are longest on Thursday evenings, Fridays and public holidays. Your driver tracks your flight and meets you in arrivals with a name sign, so you go straight from the plane to the causeway. Every passenger needs valid travel documents for Bahrain.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dammam Airport to Bahrain?", answer: "The journey is about 100 km and usually takes 1.5 - 2 hours (incl. causeway). Causeway queues are longest on Thursday evenings, Fridays and public holidays." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway, the bridge linking Saudi Arabia's Eastern Province with Bahrain." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Bahrain visa or eVisa, and a valid Saudi exit/re-entry if they live in Saudi Arabia." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
        ]
    },
    {
        slug: "bahrain-to-dammam-airport",
        title: "Bahrain to Dammam Airport Taxi | Transfer to KFIA via Causeway",
        description: "Private taxi from Bahrain to Dammam Airport across the King Fahd Causeway. Door to door, fixed quote, experienced cross-border drivers. About 100 km.",
        h1: "Bahrain to Dammam Airport Taxi Service",
        distance: "About 100 km",
        duration: "1.5 - 2 hours (incl. causeway)",
        content: "Travel from Bahrain to Dammam Airport in a private car with your own driver. We pick you up from your hotel, home or office in Bahrain and drive you directly to your destination, crossing at the King Fahd Causeway. Your driver knows the causeway procedure and will guide you through passport and vehicle checks. The trip is about 100 km and usually takes 1.5 - 2 hours (incl. causeway), depending on causeway queues, which are longest on Thursday evenings, Fridays and public holidays. We time the pickup around your flight from King Fahd International Airport (KFIA / DMM), allowing for causeway queues. Every passenger needs valid travel documents for Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Bahrain to Dammam Airport?", answer: "The journey is about 100 km and usually takes 1.5 - 2 hours (incl. causeway). Causeway queues are longest on Thursday evenings, Fridays and public holidays." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway, the bridge linking Saudi Arabia's Eastern Province with Bahrain." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
        ]
    },
    {
        slug: "dhahran-to-bahrain",
        title: "Dhahran to Bahrain Taxi | Private Transfer via King Fahd Causeway",
        description: "Private taxi from Dhahran to Bahrain across the King Fahd Causeway. Door to door, fixed quote, experienced cross-border drivers. About 55 km.",
        h1: "Dhahran to Bahrain Taxi Service",
        distance: "About 55 km",
        duration: "1 - 1.5 hours (incl. causeway)",
        content: "Travel from Dhahran to Bahrain in a private car with your own driver. We pick you up from your home, hotel or compound in Dhahran, including the Aramco and KFUPM areas and drive you directly to your destination, crossing at the King Fahd Causeway. Your driver knows the causeway procedure and will guide you through passport and vehicle checks. The trip is about 55 km and usually takes 1 - 1.5 hours (incl. causeway), depending on causeway queues, which are longest on Thursday evenings, Fridays and public holidays. Every passenger needs valid travel documents for Bahrain.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dhahran to Bahrain?", answer: "The journey is about 55 km and usually takes 1 - 1.5 hours (incl. causeway). Causeway queues are longest on Thursday evenings, Fridays and public holidays." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway, the bridge linking Saudi Arabia's Eastern Province with Bahrain." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Bahrain visa or eVisa, and a valid Saudi exit/re-entry if they live in Saudi Arabia." },
        ]
    },
    {
        slug: "madinah-airport-to-makkah",
        title: "Madinah Airport to Makkah Taxi | Meet & Greet Transfer",
        description: "Private taxi from Prince Mohammad bin Abdulaziz International Airport to Makkah. Meet & greet in arrivals, flight tracking, fixed price. About 450 km.",
        h1: "Madinah Airport to Makkah Taxi Service",
        distance: "About 450 km",
        duration: "4.5 - 5 hours",
        content: "Arrive at Prince Mohammad bin Abdulaziz International Airport (MED) and travel straight to Makkah in a private car. Your driver tracks your flight, meets you in the arrivals hall with a name sign and helps with your luggage. The trip is about 450 km and usually takes 4.5 - 5 hours. Before Makkah the driver stops at the Miqat, Dhul Hulaifah (Abyar Ali), so you can enter Ihram.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 450 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "From 550 SAR", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah Airport to Makkah?", answer: "The journey is about 450 km and usually takes 4.5 - 5 hours, depending on traffic." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Where will the driver meet me?", answer: "In the arrivals hall, holding a sign with your name. You receive the driver's contact on WhatsApp before you land." },
            { question: "Will the driver stop at the Miqat?", answer: "Yes. On this route the driver stops at Dhul Hulaifah (Abyar Ali) so you can enter Ihram before Makkah." },
            { question: "Do I need an Umrah permit?", answer: "Yes. Book your Umrah permit on the Nusuk app before travelling." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "madinah-airport-to-madinah-hotel",
        title: "Madinah Airport to Madinah Hotel Taxi | Meet & Greet Transfer",
        description: "Private taxi from Prince Mohammad bin Abdulaziz International Airport to Madinah Hotel. Meet & greet in arrivals, flight tracking, fixed price. About 20 km.",
        h1: "Madinah Airport to Madinah Hotel Taxi Service",
        distance: "About 20 km",
        duration: "25 - 35 minutes",
        content: "Arrive at Prince Mohammad bin Abdulaziz International Airport (MED) and travel straight to Madinah Hotel in a private car. Your driver tracks your flight, meets you in the arrivals hall with a name sign and helps with your luggage. The trip is about 20 km and usually takes 25 - 35 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 150 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon", price: "From 350 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah Airport to Madinah Hotel?", answer: "The journey is about 20 km and usually takes 25 - 35 minutes, depending on traffic." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Where will the driver meet me?", answer: "In the arrivals hall, holding a sign with your name. You receive the driver's contact on WhatsApp before you land." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "makkah-to-madinah-airport",
        title: "Makkah to Madinah Airport Taxi | Transfer for Your Flight",
        description: "Private taxi from Makkah to Prince Mohammad bin Abdulaziz International Airport, timed for your departure. Door to door, fixed price. About 440 km.",
        h1: "Makkah to Madinah Airport Taxi Service",
        distance: "About 440 km",
        duration: "4.5 - 5 hours",
        content: "Reach Prince Mohammad bin Abdulaziz International Airport (MED) on time in a private car. We pick you up from your hotel, home or office in Makkah and time the trip around your flight, with enough margin for check-in. The trip is about 440 km and usually takes 4.5 - 5 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 450 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "From 550 SAR", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Madinah Airport?", answer: "The journey is about 440 km and usually takes 4.5 - 5 hours, depending on traffic." },
            { question: "How early should I be picked up?", answer: "Share your flight time and we will suggest a pickup time that covers the 4.5 - 5 hours drive plus check-in." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jeddah-airport-to-madinah",
        title: "Jeddah Airport to Madinah Taxi | Meet & Greet Transfer",
        description: "Private taxi from King Abdulaziz International Airport to Madinah. Meet & greet in arrivals, flight tracking, fixed price. About 410 km.",
        h1: "Jeddah Airport to Madinah Taxi Service",
        distance: "About 410 km",
        duration: "4 - 4.5 hours",
        content: "Arrive at King Abdulaziz International Airport (JED) and travel straight to Madinah in a private car. Your driver tracks your flight, meets you in the arrivals hall with a name sign and helps with your luggage. The trip is about 410 km and usually takes 4 - 4.5 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 400 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah Airport to Madinah?", answer: "The journey is about 410 km and usually takes 4 - 4.5 hours, depending on traffic." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Where will the driver meet me?", answer: "In the arrivals hall, holding a sign with your name. You receive the driver's contact on WhatsApp before you land." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jeddah-airport-to-jeddah-hotel",
        title: "Jeddah Airport to Jeddah Hotel Taxi | Meet & Greet Transfer",
        description: "Private taxi from King Abdulaziz International Airport to Jeddah Hotel. Meet & greet in arrivals, flight tracking, fixed price. About 25 - 35 km.",
        h1: "Jeddah Airport to Jeddah Hotel Taxi Service",
        distance: "About 25 - 35 km",
        duration: "30 - 45 minutes",
        content: "Arrive at King Abdulaziz International Airport (JED) and travel straight to Jeddah Hotel in a private car. Your driver tracks your flight, meets you in the arrivals hall with a name sign and helps with your luggage. The trip is about 25 - 35 km and usually takes 30 - 45 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 200 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon", price: "From 300 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah Airport to Jeddah Hotel?", answer: "The journey is about 25 - 35 km and usually takes 30 - 45 minutes, depending on traffic." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Where will the driver meet me?", answer: "In the arrivals hall, holding a sign with your name. You receive the driver's contact on WhatsApp before you land." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "taif-airport-to-makkah",
        title: "Taif Airport to Makkah Taxi | Meet & Greet Transfer",
        description: "Private taxi from Taif International Airport to Makkah. Meet & greet in arrivals, flight tracking, fixed price. About 100 km.",
        h1: "Taif Airport to Makkah Taxi Service",
        distance: "About 100 km",
        duration: "1.5 - 2 hours",
        content: "Arrive at Taif International Airport (TIF) and travel straight to Makkah in a private car. Your driver tracks your flight, meets you in the arrivals hall with a name sign and helps with your luggage. The trip is about 100 km and usually takes 1.5 - 2 hours. Before Makkah the driver stops at the Miqat, Qarn al-Manazil (As-Sayl al-Kabir), so you can enter Ihram.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Taif Airport to Makkah?", answer: "The journey is about 100 km and usually takes 1.5 - 2 hours, depending on traffic." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Where will the driver meet me?", answer: "In the arrivals hall, holding a sign with your name. You receive the driver's contact on WhatsApp before you land." },
            { question: "Will the driver stop at the Miqat?", answer: "Yes. On this route the driver stops at Qarn al-Manazil (As-Sayl al-Kabir) so you can enter Ihram before Makkah." },
            { question: "Do I need an Umrah permit?", answer: "Yes. Book your Umrah permit on the Nusuk app before travelling." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "riyadh-airport-to-riyadh-city",
        title: "Riyadh Airport to Riyadh City Taxi | Meet & Greet Transfer",
        description: "Private taxi from King Khalid International Airport to Riyadh City. Meet & greet in arrivals, flight tracking, fixed price. About 35 km.",
        h1: "Riyadh Airport to Riyadh City Taxi Service",
        distance: "About 35 km",
        duration: "30 - 45 minutes",
        content: "Arrive at King Khalid International Airport (RUH) and travel straight to Riyadh City in a private car. Your driver tracks your flight, meets you in the arrivals hall with a name sign and helps with your luggage. The trip is about 35 km and usually takes 30 - 45 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh Airport to Riyadh City?", answer: "The journey is about 35 km and usually takes 30 - 45 minutes, depending on traffic." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Where will the driver meet me?", answer: "In the arrivals hall, holding a sign with your name. You receive the driver's contact on WhatsApp before you land." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "riyadh-airport-to-makkah",
        title: "Riyadh Airport to Makkah Taxi | Meet & Greet Transfer",
        description: "Private taxi from King Khalid International Airport to Makkah. Meet & greet in arrivals, flight tracking, fixed price. About 900 km.",
        h1: "Riyadh Airport to Makkah Taxi Service",
        distance: "About 900 km",
        duration: "9 - 10 hours",
        content: "Arrive at King Khalid International Airport (RUH) and travel straight to Makkah in a private car. Your driver tracks your flight, meets you in the arrivals hall with a name sign and helps with your luggage. The trip is about 900 km and usually takes 9 - 10 hours. Before Makkah the driver stops at the Miqat, Qarn al-Manazil (As-Sayl al-Kabir), so you can enter Ihram.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh Airport to Makkah?", answer: "The journey is about 900 km and usually takes 9 - 10 hours, depending on traffic." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Where will the driver meet me?", answer: "In the arrivals hall, holding a sign with your name. You receive the driver's contact on WhatsApp before you land." },
            { question: "Will the driver stop at the Miqat?", answer: "Yes. On this route the driver stops at Qarn al-Manazil (As-Sayl al-Kabir) so you can enter Ihram before Makkah." },
            { question: "Do I need an Umrah permit?", answer: "Yes. Book your Umrah permit on the Nusuk app before travelling." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "riyadh-airport-to-madinah",
        title: "Riyadh Airport to Madinah Taxi | Meet & Greet Transfer",
        description: "Private taxi from King Khalid International Airport to Madinah. Meet & greet in arrivals, flight tracking, fixed price. About 870 km.",
        h1: "Riyadh Airport to Madinah Taxi Service",
        distance: "About 870 km",
        duration: "9 - 10 hours",
        content: "Arrive at King Khalid International Airport (RUH) and travel straight to Madinah in a private car. Your driver tracks your flight, meets you in the arrivals hall with a name sign and helps with your luggage. The trip is about 870 km and usually takes 9 - 10 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh Airport to Madinah?", answer: "The journey is about 870 km and usually takes 9 - 10 hours, depending on traffic." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Where will the driver meet me?", answer: "In the arrivals hall, holding a sign with your name. You receive the driver's contact on WhatsApp before you land." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "riyadh-airport-to-dammam",
        title: "Riyadh Airport to Dammam Taxi | Meet & Greet Transfer",
        description: "Private taxi from King Khalid International Airport to Dammam. Meet & greet in arrivals, flight tracking, fixed price. About 420 km.",
        h1: "Riyadh Airport to Dammam Taxi Service",
        distance: "About 420 km",
        duration: "4 - 4.5 hours",
        content: "Arrive at King Khalid International Airport (RUH) and travel straight to Dammam in a private car. Your driver tracks your flight, meets you in the arrivals hall with a name sign and helps with your luggage. The trip is about 420 km and usually takes 4 - 4.5 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 500 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh Airport to Dammam?", answer: "The journey is about 420 km and usually takes 4 - 4.5 hours, depending on traffic." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Where will the driver meet me?", answer: "In the arrivals hall, holding a sign with your name. You receive the driver's contact on WhatsApp before you land." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "dammam-airport-to-dammam",
        title: "Dammam Airport to Dammam Taxi | Meet & Greet Transfer",
        description: "Private taxi from King Fahd International Airport to Dammam. Meet & greet in arrivals, flight tracking, fixed price. About 45 km.",
        h1: "Dammam Airport to Dammam Taxi Service",
        distance: "About 45 km",
        duration: "35 - 45 minutes",
        content: "Arrive at King Fahd International Airport (DMM) and travel straight to Dammam in a private car. Your driver tracks your flight, meets you in the arrivals hall with a name sign and helps with your luggage. The trip is about 45 km and usually takes 35 - 45 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dammam Airport to Dammam?", answer: "The journey is about 45 km and usually takes 35 - 45 minutes, depending on traffic." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Where will the driver meet me?", answer: "In the arrivals hall, holding a sign with your name. You receive the driver's contact on WhatsApp before you land." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "dammam-airport-to-khobar",
        title: "Dammam Airport to Khobar Taxi | Meet & Greet Transfer",
        description: "Private taxi from King Fahd International Airport to Khobar. Meet & greet in arrivals, flight tracking, fixed price. About 50 km.",
        h1: "Dammam Airport to Khobar Taxi Service",
        distance: "About 50 km",
        duration: "40 - 50 minutes",
        content: "Arrive at King Fahd International Airport (DMM) and travel straight to Khobar in a private car. Your driver tracks your flight, meets you in the arrivals hall with a name sign and helps with your luggage. The trip is about 50 km and usually takes 40 - 50 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dammam Airport to Khobar?", answer: "The journey is about 50 km and usually takes 40 - 50 minutes, depending on traffic." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Where will the driver meet me?", answer: "In the arrivals hall, holding a sign with your name. You receive the driver's contact on WhatsApp before you land." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "dammam-airport-to-jubail",
        title: "Dammam Airport to Jubail Taxi | Meet & Greet Transfer",
        description: "Private taxi from King Fahd International Airport to Jubail. Meet & greet in arrivals, flight tracking, fixed price. About 75 km.",
        h1: "Dammam Airport to Jubail Taxi Service",
        distance: "About 75 km",
        duration: "50 - 60 minutes",
        content: "Arrive at King Fahd International Airport (DMM) and travel straight to Jubail in a private car. Your driver tracks your flight, meets you in the arrivals hall with a name sign and helps with your luggage. The trip is about 75 km and usually takes 50 - 60 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dammam Airport to Jubail?", answer: "The journey is about 75 km and usually takes 50 - 60 minutes, depending on traffic." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Where will the driver meet me?", answer: "In the arrivals hall, holding a sign with your name. You receive the driver's contact on WhatsApp before you land." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "dammam-airport-to-riyadh",
        title: "Dammam Airport to Riyadh Taxi | Meet & Greet Transfer",
        description: "Private taxi from King Fahd International Airport to Riyadh. Meet & greet in arrivals, flight tracking, fixed price. About 420 km.",
        h1: "Dammam Airport to Riyadh Taxi Service",
        distance: "About 420 km",
        duration: "4 - 4.5 hours",
        content: "Arrive at King Fahd International Airport (DMM) and travel straight to Riyadh in a private car. Your driver tracks your flight, meets you in the arrivals hall with a name sign and helps with your luggage. The trip is about 420 km and usually takes 4 - 4.5 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 500 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dammam Airport to Riyadh?", answer: "The journey is about 420 km and usually takes 4 - 4.5 hours, depending on traffic." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Where will the driver meet me?", answer: "In the arrivals hall, holding a sign with your name. You receive the driver's contact on WhatsApp before you land." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "dammam-to-dammam-airport",
        title: "Dammam to Dammam Airport Taxi | Transfer for Your Flight",
        description: "Private taxi from Dammam to King Fahd International Airport, timed for your departure. Door to door, fixed price. About 45 km.",
        h1: "Dammam to Dammam Airport Taxi Service",
        distance: "About 45 km",
        duration: "35 - 45 minutes",
        content: "Reach King Fahd International Airport (DMM) on time in a private car. We pick you up from your hotel, home or office in Dammam and time the trip around your flight, with enough margin for check-in. The trip is about 45 km and usually takes 35 - 45 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dammam to Dammam Airport?", answer: "The journey is about 45 km and usually takes 35 - 45 minutes, depending on traffic." },
            { question: "How early should I be picked up?", answer: "Share your flight time and we will suggest a pickup time that covers the 35 - 45 minutes drive plus check-in." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "khobar-to-dammam-airport",
        title: "Khobar to Dammam Airport Taxi | Transfer for Your Flight",
        description: "Private taxi from Khobar to King Fahd International Airport, timed for your departure. Door to door, fixed price. About 50 km.",
        h1: "Khobar to Dammam Airport Taxi Service",
        distance: "About 50 km",
        duration: "40 - 50 minutes",
        content: "Reach King Fahd International Airport (DMM) on time in a private car. We pick you up from your hotel, home or office in Khobar and time the trip around your flight, with enough margin for check-in. The trip is about 50 km and usually takes 40 - 50 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Khobar to Dammam Airport?", answer: "The journey is about 50 km and usually takes 40 - 50 minutes, depending on traffic." },
            { question: "How early should I be picked up?", answer: "Share your flight time and we will suggest a pickup time that covers the 40 - 50 minutes drive plus check-in." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jubail-to-dammam-airport",
        title: "Jubail to Dammam Airport Taxi | Transfer for Your Flight",
        description: "Private taxi from Jubail to King Fahd International Airport, timed for your departure. Door to door, fixed price. About 75 km.",
        h1: "Jubail to Dammam Airport Taxi Service",
        distance: "About 75 km",
        duration: "50 - 60 minutes",
        content: "Reach King Fahd International Airport (DMM) on time in a private car. We pick you up from your hotel, home or office in Jubail and time the trip around your flight, with enough margin for check-in. The trip is about 75 km and usually takes 50 - 60 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jubail to Dammam Airport?", answer: "The journey is about 75 km and usually takes 50 - 60 minutes, depending on traffic." },
            { question: "How early should I be picked up?", answer: "Share your flight time and we will suggest a pickup time that covers the 50 - 60 minutes drive plus check-in." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "riyadh-to-dammam-airport",
        title: "Riyadh to Dammam Airport Taxi | Transfer for Your Flight",
        description: "Private taxi from Riyadh to King Fahd International Airport, timed for your departure. Door to door, fixed price. About 420 km.",
        h1: "Riyadh to Dammam Airport Taxi Service",
        distance: "About 420 km",
        duration: "4 - 4.5 hours",
        content: "Reach King Fahd International Airport (DMM) on time in a private car. We pick you up from your hotel, home or office in Riyadh and time the trip around your flight, with enough margin for check-in. The trip is about 420 km and usually takes 4 - 4.5 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 500 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Dammam Airport?", answer: "The journey is about 420 km and usually takes 4 - 4.5 hours, depending on traffic." },
            { question: "How early should I be picked up?", answer: "Share your flight time and we will suggest a pickup time that covers the 4 - 4.5 hours drive plus check-in." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "khobar-to-makkah",
        title: "Khobar to Makkah Taxi | Private Intercity Transfer",
        description: "Private taxi from Khobar to Makkah, door to door with a professional driver. Fixed price, 24/7. About 1,300 km.",
        h1: "Khobar to Makkah Taxi Service",
        distance: "About 1,300 km",
        duration: "13 - 14 hours",
        content: "Travel from Khobar to Makkah in a private car with your own driver. We pick you up from your home, hotel or airport in Khobar and drive you directly to your address in Makkah, with no shared rides or changes. The trip is about 1,300 km and usually takes 13 - 14 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request. Before Makkah the driver stops at the Miqat, Qarn al-Manazil (As-Sayl al-Kabir), so you can enter Ihram.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Khobar to Makkah?", answer: "The journey is about 1,300 km and usually takes 13 - 14 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Will the driver stop at the Miqat?", answer: "Yes. On this route the driver stops at Qarn al-Manazil (As-Sayl al-Kabir) so you can enter Ihram before Makkah." },
            { question: "Do I need an Umrah permit?", answer: "Yes. Book your Umrah permit on the Nusuk app before travelling." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "makkah-to-khobar",
        title: "Makkah to Khobar Taxi | Private Intercity Transfer",
        description: "Private taxi from Makkah to Khobar, door to door with a professional driver. Fixed price, 24/7. About 1,300 km.",
        h1: "Makkah to Khobar Taxi Service",
        distance: "About 1,300 km",
        duration: "13 - 14 hours",
        content: "Travel from Makkah to Khobar in a private car with your own driver. We pick you up from your home, hotel or airport in Makkah and drive you directly to your address in Khobar, with no shared rides or changes. The trip is about 1,300 km and usually takes 13 - 14 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Khobar?", answer: "The journey is about 1,300 km and usually takes 13 - 14 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "khobar-to-madinah",
        title: "Khobar to Madinah Taxi | Private Intercity Transfer",
        description: "Private taxi from Al Khobar to Madinah, door to door. About 1,240 km and 10–12 hours of driving. Camry, Staria or GMC Yukon XL, fixed quote on WhatsApp.",
        h1: "Khobar to Madinah Taxi Service",
        distance: "About 1,240 km",
        duration: "10 - 12 hours (driving)",
        content: "Travel from Khobar to Madinah in a private car with your own driver. We pick you up from your home, hotel or airport in Khobar and drive you directly to your address in Madinah, with no shared rides or changes. The trip is about 1,240 km, with about 10 to 12 hours of driving before stops. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Khobar to Madinah?", answer: "The journey is about 1,240 km, with about 10 to 12 hours of driving. Allow extra time for rest, meal and prayer stops, traffic and road conditions." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "madinah-to-khobar",
        title: "Madinah to Khobar Taxi | Private Intercity Transfer",
        description: "Private taxi from Madinah to Al Khobar, door to door. About 1,240 km and 10–12 hours of driving. Camry, Staria or GMC Yukon XL, fixed quote on WhatsApp.",
        h1: "Madinah to Khobar Taxi Service",
        distance: "About 1,240 km",
        duration: "10 - 12 hours (driving)",
        content: "Travel from Madinah to Khobar in a private car with your own driver. We pick you up from your home, hotel or airport in Madinah and drive you directly to your address in Khobar, with no shared rides or changes. The trip is about 1,240 km, with about 10 to 12 hours of driving before stops. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah to Khobar?", answer: "The journey is about 1,240 km, with about 10 to 12 hours of driving. Allow extra time for rest, meal and prayer stops, traffic and road conditions." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jubail-to-makkah",
        title: "Jubail to Makkah Taxi | Private Intercity Transfer",
        description: "Private taxi from Jubail to Makkah, door to door with a professional driver. Fixed price, 24/7. About 1,350 km.",
        h1: "Jubail to Makkah Taxi Service",
        distance: "About 1,350 km",
        duration: "13.5 - 14.5 hours",
        content: "Travel from Jubail to Makkah in a private car with your own driver. We pick you up from your home, hotel or airport in Jubail and drive you directly to your address in Makkah, with no shared rides or changes. The trip is about 1,350 km and usually takes 13.5 - 14.5 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request. Before Makkah the driver stops at the Miqat, Qarn al-Manazil (As-Sayl al-Kabir), so you can enter Ihram.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jubail to Makkah?", answer: "The journey is about 1,350 km and usually takes 13.5 - 14.5 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Will the driver stop at the Miqat?", answer: "Yes. On this route the driver stops at Qarn al-Manazil (As-Sayl al-Kabir) so you can enter Ihram before Makkah." },
            { question: "Do I need an Umrah permit?", answer: "Yes. Book your Umrah permit on the Nusuk app before travelling." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "makkah-to-jubail",
        title: "Makkah to Jubail Taxi | Private Intercity Transfer",
        description: "Private taxi from Makkah to Jubail, door to door with a professional driver. Fixed price, 24/7. About 1,350 km.",
        h1: "Makkah to Jubail Taxi Service",
        distance: "About 1,350 km",
        duration: "13.5 - 14.5 hours",
        content: "Travel from Makkah to Jubail in a private car with your own driver. We pick you up from your home, hotel or airport in Makkah and drive you directly to your address in Jubail, with no shared rides or changes. The trip is about 1,350 km and usually takes 13.5 - 14.5 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Jubail?", answer: "The journey is about 1,350 km and usually takes 13.5 - 14.5 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jubail-to-madinah",
        title: "Jubail to Madinah Taxi | Private Intercity Transfer",
        description: "Private taxi from Jubail to Madinah, door to door with a professional driver. Fixed price, 24/7. About 1,250 km.",
        h1: "Jubail to Madinah Taxi Service",
        distance: "About 1,250 km",
        duration: "12.5 - 13.5 hours",
        content: "Travel from Jubail to Madinah in a private car with your own driver. We pick you up from your home, hotel or airport in Jubail and drive you directly to your address in Madinah, with no shared rides or changes. The trip is about 1,250 km and usually takes 12.5 - 13.5 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jubail to Madinah?", answer: "The journey is about 1,250 km and usually takes 12.5 - 13.5 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "madinah-to-jubail",
        title: "Madinah to Jubail Taxi | Private Intercity Transfer",
        description: "Private taxi from Madinah to Jubail, door to door with a professional driver. Fixed price, 24/7. About 1,250 km.",
        h1: "Madinah to Jubail Taxi Service",
        distance: "About 1,250 km",
        duration: "12.5 - 13.5 hours",
        content: "Travel from Madinah to Jubail in a private car with your own driver. We pick you up from your home, hotel or airport in Madinah and drive you directly to your address in Jubail, with no shared rides or changes. The trip is about 1,250 km and usually takes 12.5 - 13.5 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah to Jubail?", answer: "The journey is about 1,250 km and usually takes 12.5 - 13.5 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jubail-to-jeddah",
        title: "Jubail to Jeddah Taxi | Private Intercity Transfer",
        description: "Private taxi from Jubail to Jeddah, door to door with a professional driver. Fixed price, 24/7. About 1,350 km.",
        h1: "Jubail to Jeddah Taxi Service",
        distance: "About 1,350 km",
        duration: "13.5 - 14.5 hours",
        content: "Travel from Jubail to Jeddah in a private car with your own driver. We pick you up from your home, hotel or airport in Jubail and drive you directly to your address in Jeddah, with no shared rides or changes. The trip is about 1,350 km and usually takes 13.5 - 14.5 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jubail to Jeddah?", answer: "The journey is about 1,350 km and usually takes 13.5 - 14.5 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jeddah-to-jubail",
        title: "Jeddah to Jubail Taxi | Private Intercity Transfer",
        description: "Private taxi from Jeddah to Jubail, door to door with a professional driver. Fixed price, 24/7. About 1,350 km.",
        h1: "Jeddah to Jubail Taxi Service",
        distance: "About 1,350 km",
        duration: "13.5 - 14.5 hours",
        content: "Travel from Jeddah to Jubail in a private car with your own driver. We pick you up from your home, hotel or airport in Jeddah and drive you directly to your address in Jubail, with no shared rides or changes. The trip is about 1,350 km and usually takes 13.5 - 14.5 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Jubail?", answer: "The journey is about 1,350 km and usually takes 13.5 - 14.5 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "al-ahsa-to-makkah",
        title: "Al Ahsa to Makkah Taxi | Private Intercity Transfer",
        description: "Private taxi from Al Ahsa to Makkah, door to door with a professional driver. Fixed price, 24/7. About 1,200 km.",
        h1: "Al Ahsa to Makkah Taxi Service",
        distance: "About 1,200 km",
        duration: "12 - 13 hours",
        content: "Travel from Al Ahsa to Makkah in a private car with your own driver. We pick you up from your home, hotel or airport in Al Ahsa and drive you directly to your address in Makkah, with no shared rides or changes. The trip is about 1,200 km and usually takes 12 - 13 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request. Before Makkah the driver stops at the Miqat, Qarn al-Manazil (As-Sayl al-Kabir), so you can enter Ihram.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Al Ahsa to Makkah?", answer: "The journey is about 1,200 km and usually takes 12 - 13 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Will the driver stop at the Miqat?", answer: "Yes. On this route the driver stops at Qarn al-Manazil (As-Sayl al-Kabir) so you can enter Ihram before Makkah." },
            { question: "Do I need an Umrah permit?", answer: "Yes. Book your Umrah permit on the Nusuk app before travelling." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "makkah-to-al-ahsa",
        title: "Makkah to Al Ahsa Taxi | Private Intercity Transfer",
        description: "Private taxi from Makkah to Al Ahsa, door to door with a professional driver. Fixed price, 24/7. About 1,200 km.",
        h1: "Makkah to Al Ahsa Taxi Service",
        distance: "About 1,200 km",
        duration: "12 - 13 hours",
        content: "Travel from Makkah to Al Ahsa in a private car with your own driver. We pick you up from your home, hotel or airport in Makkah and drive you directly to your address in Al Ahsa, with no shared rides or changes. The trip is about 1,200 km and usually takes 12 - 13 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Al Ahsa?", answer: "The journey is about 1,200 km and usually takes 12 - 13 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "al-ahsa-to-madinah",
        title: "Al Ahsa to Madinah Taxi | Private Intercity Transfer",
        description: "Private taxi from Al Ahsa to Madinah, door to door with a professional driver. Fixed price, 24/7. About 1,180 km.",
        h1: "Al Ahsa to Madinah Taxi Service",
        distance: "About 1,180 km",
        duration: "12 - 13 hours",
        content: "Travel from Al Ahsa to Madinah in a private car with your own driver. We pick you up from your home, hotel or airport in Al Ahsa and drive you directly to your address in Madinah, with no shared rides or changes. The trip is about 1,180 km and usually takes 12 - 13 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Al Ahsa to Madinah?", answer: "The journey is about 1,180 km and usually takes 12 - 13 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "madinah-to-al-ahsa",
        title: "Madinah to Al Ahsa Taxi | Private Intercity Transfer",
        description: "Private taxi from Madinah to Al Ahsa, door to door with a professional driver. Fixed price, 24/7. About 1,180 km.",
        h1: "Madinah to Al Ahsa Taxi Service",
        distance: "About 1,180 km",
        duration: "12 - 13 hours",
        content: "Travel from Madinah to Al Ahsa in a private car with your own driver. We pick you up from your home, hotel or airport in Madinah and drive you directly to your address in Al Ahsa, with no shared rides or changes. The trip is about 1,180 km and usually takes 12 - 13 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah to Al Ahsa?", answer: "The journey is about 1,180 km and usually takes 12 - 13 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "al-ahsa-to-jeddah",
        title: "Al Ahsa to Jeddah Taxi | Private Intercity Transfer",
        description: "Private taxi from Al Ahsa to Jeddah, door to door with a professional driver. Fixed price, 24/7. About 1,280 km.",
        h1: "Al Ahsa to Jeddah Taxi Service",
        distance: "About 1,280 km",
        duration: "13 - 14 hours",
        content: "Travel from Al Ahsa to Jeddah in a private car with your own driver. We pick you up from your home, hotel or airport in Al Ahsa and drive you directly to your address in Jeddah, with no shared rides or changes. The trip is about 1,280 km and usually takes 13 - 14 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Al Ahsa to Jeddah?", answer: "The journey is about 1,280 km and usually takes 13 - 14 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jeddah-to-al-ahsa",
        title: "Jeddah to Al Ahsa Taxi | Private Intercity Transfer",
        description: "Private taxi from Jeddah to Al Ahsa, door to door with a professional driver. Fixed price, 24/7. About 1,280 km.",
        h1: "Jeddah to Al Ahsa Taxi Service",
        distance: "About 1,280 km",
        duration: "13 - 14 hours",
        content: "Travel from Jeddah to Al Ahsa in a private car with your own driver. We pick you up from your home, hotel or airport in Jeddah and drive you directly to your address in Al Ahsa, with no shared rides or changes. The trip is about 1,280 km and usually takes 13 - 14 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Al Ahsa?", answer: "The journey is about 1,280 km and usually takes 13 - 14 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "riyadh-to-jazan",
        title: "Riyadh to Jazan Taxi | Private Intercity Transfer",
        description: "Private taxi from Riyadh to Jazan, door to door with a professional driver. Fixed price, 24/7. About 1,100 km.",
        h1: "Riyadh to Jazan Taxi Service",
        distance: "About 1,100 km",
        duration: "11 - 12 hours",
        content: "Travel from Riyadh to Jazan in a private car with your own driver. We pick you up from your home, hotel or airport in Riyadh and drive you directly to your address in Jazan, with no shared rides or changes. The trip is about 1,100 km and usually takes 11 - 12 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Jazan?", answer: "The journey is about 1,100 km and usually takes 11 - 12 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jazan-to-riyadh",
        title: "Jazan to Riyadh Taxi | Private Intercity Transfer",
        description: "Private taxi from Jazan to Riyadh, door to door with a professional driver. Fixed price, 24/7. About 1,100 km.",
        h1: "Jazan to Riyadh Taxi Service",
        distance: "About 1,100 km",
        duration: "11 - 12 hours",
        content: "Travel from Jazan to Riyadh in a private car with your own driver. We pick you up from your home, hotel or airport in Jazan and drive you directly to your address in Riyadh, with no shared rides or changes. The trip is about 1,100 km and usually takes 11 - 12 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jazan to Riyadh?", answer: "The journey is about 1,100 km and usually takes 11 - 12 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jeddah-to-jazan",
        title: "Jeddah to Jazan Taxi | Private Intercity Transfer",
        description: "Private taxi from Jeddah to Jazan, door to door with a professional driver. Fixed price, 24/7. About 720 km.",
        h1: "Jeddah to Jazan Taxi Service",
        distance: "About 720 km",
        duration: "7 - 8 hours",
        content: "Travel from Jeddah to Jazan in a private car with your own driver. We pick you up from your home, hotel or airport in Jeddah and drive you directly to your address in Jazan, with no shared rides or changes. The trip is about 720 km and usually takes 7 - 8 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Jazan?", answer: "The journey is about 720 km and usually takes 7 - 8 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jazan-to-jeddah",
        title: "Jazan to Jeddah Taxi | Private Intercity Transfer",
        description: "Private taxi from Jazan to Jeddah, door to door with a professional driver. Fixed price, 24/7. About 720 km.",
        h1: "Jazan to Jeddah Taxi Service",
        distance: "About 720 km",
        duration: "7 - 8 hours",
        content: "Travel from Jazan to Jeddah in a private car with your own driver. We pick you up from your home, hotel or airport in Jazan and drive you directly to your address in Jeddah, with no shared rides or changes. The trip is about 720 km and usually takes 7 - 8 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jazan to Jeddah?", answer: "The journey is about 720 km and usually takes 7 - 8 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "makkah-to-jazan",
        title: "Makkah to Jazan Taxi | Private Intercity Transfer",
        description: "Private taxi from Makkah to Jazan, door to door with a professional driver. Fixed price, 24/7. About 680 km.",
        h1: "Makkah to Jazan Taxi Service",
        distance: "About 680 km",
        duration: "7 - 7.5 hours",
        content: "Travel from Makkah to Jazan in a private car with your own driver. We pick you up from your home, hotel or airport in Makkah and drive you directly to your address in Jazan, with no shared rides or changes. The trip is about 680 km and usually takes 7 - 7.5 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Jazan?", answer: "The journey is about 680 km and usually takes 7 - 7.5 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jazan-to-makkah",
        title: "Jazan to Makkah Taxi | Private Intercity Transfer",
        description: "Private taxi from Jazan to Makkah, door to door with a professional driver. Fixed price, 24/7. About 680 km.",
        h1: "Jazan to Makkah Taxi Service",
        distance: "About 680 km",
        duration: "7 - 7.5 hours",
        content: "Travel from Jazan to Makkah in a private car with your own driver. We pick you up from your home, hotel or airport in Jazan and drive you directly to your address in Makkah, with no shared rides or changes. The trip is about 680 km and usually takes 7 - 7.5 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request. Before Makkah the driver stops at the Miqat, Yalamlam (As-Sa'diyah), so you can enter Ihram.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jazan to Makkah?", answer: "The journey is about 680 km and usually takes 7 - 7.5 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Will the driver stop at the Miqat?", answer: "Yes. On this route the driver stops at Yalamlam (As-Sa'diyah) so you can enter Ihram before Makkah." },
            { question: "Do I need an Umrah permit?", answer: "Yes. Book your Umrah permit on the Nusuk app before travelling." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "hail-to-makkah",
        title: "Hail to Makkah Taxi | Private Intercity Transfer",
        description: "Private taxi from Hail to Makkah, door to door with a professional driver. Fixed price, 24/7. About 900 km.",
        h1: "Hail to Makkah Taxi Service",
        distance: "About 900 km",
        duration: "9 - 10 hours",
        content: "Travel from Hail to Makkah in a private car with your own driver. We pick you up from your home, hotel or airport in Hail and drive you directly to your address in Makkah, with no shared rides or changes. The trip is about 900 km and usually takes 9 - 10 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Hail to Makkah?", answer: "The journey is about 900 km and usually takes 9 - 10 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Do I need an Umrah permit?", answer: "Yes. Book your Umrah permit on the Nusuk app before travelling." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "makkah-to-hail",
        title: "Makkah to Hail Taxi | Private Intercity Transfer",
        description: "Private taxi from Makkah to Hail, door to door with a professional driver. Fixed price, 24/7. About 900 km.",
        h1: "Makkah to Hail Taxi Service",
        distance: "About 900 km",
        duration: "9 - 10 hours",
        content: "Travel from Makkah to Hail in a private car with your own driver. We pick you up from your home, hotel or airport in Makkah and drive you directly to your address in Hail, with no shared rides or changes. The trip is about 900 km and usually takes 9 - 10 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Hail?", answer: "The journey is about 900 km and usually takes 9 - 10 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "hail-to-jeddah",
        title: "Hail to Jeddah Taxi | Private Intercity Transfer",
        description: "Private taxi from Hail to Jeddah, door to door with a professional driver. Fixed price, 24/7. About 900 km.",
        h1: "Hail to Jeddah Taxi Service",
        distance: "About 900 km",
        duration: "9 - 10 hours",
        content: "Travel from Hail to Jeddah in a private car with your own driver. We pick you up from your home, hotel or airport in Hail and drive you directly to your address in Jeddah, with no shared rides or changes. The trip is about 900 km and usually takes 9 - 10 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Hail to Jeddah?", answer: "The journey is about 900 km and usually takes 9 - 10 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jeddah-to-hail",
        title: "Jeddah to Hail Taxi | Private Intercity Transfer",
        description: "Private taxi from Jeddah to Hail, door to door with a professional driver. Fixed price, 24/7. About 900 km.",
        h1: "Jeddah to Hail Taxi Service",
        distance: "About 900 km",
        duration: "9 - 10 hours",
        content: "Travel from Jeddah to Hail in a private car with your own driver. We pick you up from your home, hotel or airport in Jeddah and drive you directly to your address in Hail, with no shared rides or changes. The trip is about 900 km and usually takes 9 - 10 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Hail?", answer: "The journey is about 900 km and usually takes 9 - 10 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "buraidah-to-jeddah",
        title: "Buraidah to Jeddah Taxi | Private Intercity Transfer",
        description: "Private taxi from Buraidah to Jeddah, door to door with a professional driver. Fixed price, 24/7. About 950 km.",
        h1: "Buraidah to Jeddah Taxi Service",
        distance: "About 950 km",
        duration: "9.5 - 10.5 hours",
        content: "Travel from Buraidah to Jeddah in a private car with your own driver. We pick you up from your home, hotel or airport in Buraidah and drive you directly to your address in Jeddah, with no shared rides or changes. The trip is about 950 km and usually takes 9.5 - 10.5 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Buraidah to Jeddah?", answer: "The journey is about 950 km and usually takes 9.5 - 10.5 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jeddah-to-buraidah",
        title: "Jeddah to Buraidah Taxi | Private Intercity Transfer",
        description: "Private taxi from Jeddah to Buraidah, door to door with a professional driver. Fixed price, 24/7. About 950 km.",
        h1: "Jeddah to Buraidah Taxi Service",
        distance: "About 950 km",
        duration: "9.5 - 10.5 hours",
        content: "Travel from Jeddah to Buraidah in a private car with your own driver. We pick you up from your home, hotel or airport in Jeddah and drive you directly to your address in Buraidah, with no shared rides or changes. The trip is about 950 km and usually takes 9.5 - 10.5 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Buraidah?", answer: "The journey is about 950 km and usually takes 9.5 - 10.5 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jeddah-to-najran",
        title: "Jeddah to Najran Taxi | Private Intercity Transfer",
        description: "Private taxi from Jeddah to Najran, door to door with a professional driver. Fixed price, 24/7. About 900 km.",
        h1: "Jeddah to Najran Taxi Service",
        distance: "About 900 km",
        duration: "9 - 10 hours",
        content: "Travel from Jeddah to Najran in a private car with your own driver. We pick you up from your home, hotel or airport in Jeddah and drive you directly to your address in Najran, with no shared rides or changes. The trip is about 900 km and usually takes 9 - 10 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Najran?", answer: "The journey is about 900 km and usually takes 9 - 10 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "najran-to-jeddah",
        title: "Najran to Jeddah Taxi | Private Intercity Transfer",
        description: "Private taxi from Najran to Jeddah, door to door with a professional driver. Fixed price, 24/7. About 900 km.",
        h1: "Najran to Jeddah Taxi Service",
        distance: "About 900 km",
        duration: "9 - 10 hours",
        content: "Travel from Najran to Jeddah in a private car with your own driver. We pick you up from your home, hotel or airport in Najran and drive you directly to your address in Jeddah, with no shared rides or changes. The trip is about 900 km and usually takes 9 - 10 hours. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be arranged on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Najran to Jeddah?", answer: "The journey is about 900 km and usually takes 9 - 10 hours, depending on traffic." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops are planned into the trip, and we can arrange an overnight stop on request." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jeddah-to-khamis-mushait",
        title: "Jeddah to Khamis Mushait Taxi | Private Intercity Transfer",
        description: "Private taxi from Jeddah to Khamis Mushait, door to door with a driver. About 630–640 km, around 7–8.5 hours. Quote for the whole vehicle.",
        h1: "Jeddah to Khamis Mushait Taxi Service",
        distance: "About 630–640 km",
        duration: "7 - 8.5 hours",
        content: "Travel from Jeddah to Khamis Mushait in a private car with your own driver. We pick you up from your home, hotel or airport in Jeddah and drive you directly to your address in Khamis Mushait, with no shared rides or changes. The trip is about 630–640 km and usually takes around 7–8.5 hours, depending on traffic and stops. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be requested in advance.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Khamis Mushait?", answer: "The journey is about 630–640 km and usually takes around 7–8.5 hours, depending on traffic, road conditions and stops." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops can be planned into the trip. An overnight stop can be requested in advance and affects the quote." },
            { question: "Is the fare per person or per vehicle?", answer: "Per vehicle. You receive a quote for the whole vehicle before booking, and the quote states what is included." },
        ]
    },
    {
        slug: "khamis-mushait-to-jeddah",
        title: "Khamis Mushait to Jeddah Taxi | Private Intercity Transfer",
        description: "Private taxi from Khamis Mushait to Jeddah, door to door with a driver. About 630–640 km, around 7–8.5 hours. Quote for the whole vehicle.",
        h1: "Khamis Mushait to Jeddah Taxi Service",
        distance: "About 630–640 km",
        duration: "7 - 8.5 hours",
        content: "Travel from Khamis Mushait to Jeddah in a private car with your own driver. We pick you up from your home, hotel or airport in Khamis Mushait and drive you directly to your address in Jeddah, with no shared rides or changes. The trip is about 630–640 km and usually takes around 7–8.5 hours, depending on traffic and stops. On this long journey we plan rest, meal and prayer stops, and an overnight stop can be requested in advance.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Khamis Mushait to Jeddah?", answer: "The journey is about 630–640 km and usually takes around 7–8.5 hours, depending on traffic, road conditions and stops." },
            { question: "Can we stop on the way?", answer: "Yes. Rest, meal and prayer stops can be planned into the trip. An overnight stop can be requested in advance and affects the quote." },
            { question: "Is the fare per person or per vehicle?", answer: "Per vehicle. You receive a quote for the whole vehicle before booking, and the quote states what is included." },
        ]
    },
    {
        slug: "tabuk-to-neom",
        title: "Tabuk to NEOM Taxi | Private Intercity Transfer",
        description: "Private taxi from Tabuk to NEOM, door to door with a professional driver. Fixed price, 24/7. About 150–150–220 km.",
        h1: "Tabuk to NEOM Taxi Service",
        distance: "About 150–150–220 km",
        duration: "2 - 3 hours",
        content: "Travel from Tabuk to NEOM in a private car with your own driver. We pick you up from your home, hotel or airport in Tabuk and drive you directly to your address in NEOM, with no shared rides or changes. The trip is about 150–150–220 km and usually takes 2.5 - 3 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Tabuk to NEOM?", answer: "The journey is about 150–150–220 km and usually takes 2.5 - 3 hours, depending on traffic." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "neom-to-tabuk",
        title: "NEOM to Tabuk Taxi | Private Intercity Transfer",
        description: "Private taxi from NEOM to Tabuk, door to door with a professional driver. Fixed price, 24/7. About 150–150–220 km.",
        h1: "NEOM to Tabuk Taxi Service",
        distance: "About 150–150–220 km",
        duration: "2 - 3 hours",
        content: "Travel from NEOM to Tabuk in a private car with your own driver. We pick you up from your home, hotel or airport in NEOM and drive you directly to your address in Tabuk, with no shared rides or changes. The trip is about 150–150–220 km and usually takes 2.5 - 3 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from NEOM to Tabuk?", answer: "The journey is about 150–150–220 km and usually takes 2.5 - 3 hours, depending on traffic." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "makkah-to-badr",
        title: "Makkah to Badr Taxi | Ziyarat to the Battlefield of Badr",
        description: "Private car from Makkah to Badr to visit the site of the Battle of Badr and the Martyrs of Badr. Return trip available. About 320 km.",
        h1: "Makkah to Badr Ziyarat Taxi",
        distance: "About 320 km",
        duration: "3.5 - 4 hours",
        content: "Visit Badr, the site of the first great battle of Islam in 2 AH, by private car from Makkah. Your driver takes you to the battlefield area, the graveyard of the martyrs of Badr and Masjid al-Areesh, and waits while you visit. The drive is about 320 km each way and takes 3.5 - 4 hours. Most guests book a return trip on the same day.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Badr?", answer: "The journey is about 320 km and usually takes 3.5 - 4 hours, depending on traffic." },
            { question: "Can I book a return trip on the same day?", answer: "Yes. The driver waits at Badr while you visit and brings you back to your hotel." },
            { question: "Which places do we visit in Badr?", answer: "The battlefield area, the graveyard of the martyrs of Badr and Masjid al-Areesh. The driver can suggest timings." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "madinah-to-badr",
        title: "Madinah to Badr Taxi | Ziyarat to the Battlefield of Badr",
        description: "Private car from Madinah to Badr to visit the site of the Battle of Badr and the Martyrs of Badr. Return trip available. About 150 km.",
        h1: "Madinah to Badr Ziyarat Taxi",
        distance: "About 150 km",
        duration: "1.5 - 2 hours",
        content: "Visit Badr, the site of the first great battle of Islam in 2 AH, by private car from Madinah. Your driver takes you to the battlefield area, the graveyard of the martyrs of Badr and Masjid al-Areesh, and waits while you visit. The drive is about 150 km each way and takes 1.5 - 2 hours. Most guests book a return trip on the same day.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah to Badr?", answer: "The journey is about 150 km and usually takes 1.5 - 2 hours, depending on traffic." },
            { question: "Can I book a return trip on the same day?", answer: "Yes. The driver waits at Badr while you visit and brings you back to your hotel." },
            { question: "Which places do we visit in Badr?", answer: "The battlefield area, the graveyard of the martyrs of Badr and Masjid al-Areesh. The driver can suggest timings." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "makkah-to-qassim",
        title: "Makkah to Qassim Taxi | Private Transfer",
        description: "Private taxi from Makkah to Qassim. Door to door to Buraidah, Unaizah or Ar Rass. About 740–930 km depending on your Qassim address. Fixed quote on WhatsApp.",
        h1: "Makkah to Qassim Taxi Service",
        distance: "About 740–930 km",
        duration: "8.5 - 10 hours (driving)",
        content: "Travel from Makkah to Qassim in a private car with your own driver. We pick you up from your hotel, home or office in Makkah and drive you directly to Qassim. The distance is about 740–930 km depending on whether you are going to Ar Rass, Unaizah or Buraidah, with about 8.5 to 10 hours of driving before stops.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Qassim?", answer: "About 740–930 km depending on your Qassim destination, with roughly 8.5 to 10 hours of driving. Allow extra time for breaks." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "riyadh-to-hafr",
        title: "Riyadh to Hafr Al Batin Taxi | Private Transfer",
        description: "Private taxi from Riyadh to Hafr Al Batin. Door to door, fixed price, professional driver. 500 km.",
        h1: "Riyadh to Hafr Al Batin Taxi Service",
        distance: "500 km",
        duration: "5 hours",
        content: "Travel from Riyadh to Hafr Al Batin in a private car with your own driver. We pick you up from your hotel, home or office in Riyadh and drive you directly to Hafr Al Batin. The trip is about 500 km and usually takes 5 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Hafr Al Batin?", answer: "The journey is about 500 km and usually takes 5 hours." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "makkah-to-dammam-airport",
        title: "Makkah to Dammam Airport Taxi | Private Transfer",
        description: "Private taxi from Makkah to Dammam Airport. Door to door, fixed price, professional driver. 1,250 km.",
        h1: "Makkah to Dammam Airport Taxi Service",
        distance: "1,250 km",
        duration: "12 - 13 hours",
        content: "Travel from Makkah to Dammam Airport in a private car with your own driver. We pick you up from your hotel, home or office in Makkah and drive you directly to Dammam Airport. The trip is about 1,250 km and usually takes 12 - 13 hours. We time the pickup around your flight, with enough margin for check-in.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
            { vehicle: "Toyota Coaster", price: "Get Quote", capacity: "17 Pax", luggage: "15 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Dammam Airport?", answer: "The journey is about 1,250 km and usually takes 12 - 13 hours." },
            { question: "How early should I be picked up?", answer: "Share your flight time and we will suggest a pickup time that covers the drive plus check-in." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "madinah-to-dammam-airport",
        title: "Madinah to Dammam Airport Taxi | Private Transfer",
        description: "Private taxi from Madinah to Dammam Airport. Door to door, fixed price, professional driver. 1,200 km.",
        h1: "Madinah to Dammam Airport Taxi Service",
        distance: "1,200 km",
        duration: "11 - 12 hours",
        content: "Travel from Madinah to Dammam Airport in a private car with your own driver. We pick you up from your hotel, home or office in Madinah and drive you directly to Dammam Airport. The trip is about 1,200 km and usually takes 11 - 12 hours. We time the pickup around your flight, with enough margin for check-in.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah to Dammam Airport?", answer: "The journey is about 1,200 km and usually takes 11 - 12 hours." },
            { question: "How early should I be picked up?", answer: "Share your flight time and we will suggest a pickup time that covers the drive plus check-in." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "yanbu-to-jeddah-airport",
        title: "Yanbu to Jeddah Airport Taxi | Private Transfer",
        description: "Private taxi from Yanbu to Jeddah Airport. Door to door, fixed price, professional driver. 330 km.",
        h1: "Yanbu to Jeddah Airport Taxi Service",
        distance: "330 km",
        duration: "3.5 hours",
        content: "Travel from Yanbu to Jeddah Airport in a private car with your own driver. We pick you up from your hotel, home or office in Yanbu and drive you directly to Jeddah Airport. The trip is about 330 km and usually takes 3.5 hours. We time the pickup around your flight, with enough margin for check-in.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Yanbu to Jeddah Airport?", answer: "The journey is about 330 km and usually takes 3.5 hours." },
            { question: "How early should I be picked up?", answer: "Share your flight time and we will suggest a pickup time that covers the drive plus check-in." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "yanbu-to-madinah-airport",
        title: "Yanbu to Madinah Airport Taxi | Private Transfer",
        description: "Private taxi from Yanbu to Madinah Airport. Door to door, fixed price, professional driver. 230 km.",
        h1: "Yanbu to Madinah Airport Taxi Service",
        distance: "230 km",
        duration: "2.5 hours",
        content: "Travel from Yanbu to Madinah Airport in a private car with your own driver. We pick you up from your hotel, home or office in Yanbu and drive you directly to Madinah Airport. The trip is about 230 km and usually takes 2.5 hours. We time the pickup around your flight, with enough margin for check-in.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Yanbu to Madinah Airport?", answer: "The journey is about 230 km and usually takes 2.5 hours." },
            { question: "How early should I be picked up?", answer: "Share your flight time and we will suggest a pickup time that covers the drive plus check-in." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "doha-to-khobar",
        title: "Doha to Khobar Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Doha to Khobar via Salwa (Saudi) / Abu Samra (Qatar) border. Door to door, fixed price, professional driver. About 390 km.",
        h1: "Doha to Khobar Taxi Service",
        distance: "About 390 km",
        duration: "4.5 - 6 hours (incl. border)",
        content: "Travel from Doha to Khobar in a private car with your own driver. We pick you up from your hotel, home or office in Doha and drive you directly to Khobar, crossing at the Salwa (Saudi) / Abu Samra (Qatar) border. The trip is about 390 km and usually takes 4.5 - 6 hours (incl. border). Your driver knows the border procedure and will guide you through passport and vehicle checks. Every passenger needs valid documents to enter Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Doha to Khobar?", answer: "The journey is about 390 km and usually takes 4.5 - 6 hours (incl. border)." },
            { question: "Which border do you cross?", answer: "We cross at the Salwa (Saudi) / Abu Samra (Qatar) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "dubai-to-khobar",
        title: "Dubai to Khobar Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Dubai to Khobar via Al Batha (Saudi) / Ghuwaifat (UAE) border. Door to door, fixed price, professional driver. About 890 km.",
        h1: "Dubai to Khobar Taxi Service",
        distance: "About 890 km",
        duration: "9 - 11 hours (incl. border)",
        content: "Travel from Dubai to Khobar in a private car with your own driver. We pick you up from your hotel, home or office in Dubai and drive you directly to Khobar, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. The trip is about 890 km and usually takes 9 - 11 hours (incl. border). Your driver knows the border procedure and will guide you through passport and vehicle checks. Every passenger needs valid documents to enter Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dubai to Khobar?", answer: "The journey is about 890 km and usually takes 9 - 11 hours (incl. border)." },
            { question: "Which border do you cross?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "madinah-to-kuwait",
        title: "Madinah to Kuwait Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Madinah to Kuwait via Al Raqai (Saudi) / Al Salmi (Kuwait) border. Door to door, fixed price, professional driver. About 1,150 km.",
        h1: "Madinah to Kuwait Taxi Service",
        distance: "About 1,150 km",
        duration: "12 - 13 hours (incl. border)",
        content: "Travel from Madinah to Kuwait in a private car with your own driver. We pick you up from your hotel, home or office in Madinah and drive you directly to Kuwait, crossing at the Al Raqai (Saudi) / Al Salmi (Kuwait) border. The trip is about 1,150 km and usually takes 12 - 13 hours (incl. border). Your driver knows the border procedure and will guide you through passport and vehicle checks. Every passenger needs valid documents to enter Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah to Kuwait?", answer: "The journey is about 1,150 km and usually takes 12 - 13 hours (incl. border)." },
            { question: "Which border do you cross?", answer: "We cross at the Al Raqai (Saudi) / Al Salmi (Kuwait) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "bahrain-to-dhahran",
        title: "Bahrain to Dhahran Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Bahrain to Dhahran via King Fahd Causeway. Door to door, fixed price, professional driver. About 55 km.",
        h1: "Bahrain to Dhahran Taxi Service",
        distance: "About 55 km",
        duration: "1 - 1.5 hours (incl. causeway)",
        content: "Travel from Bahrain to Dhahran in a private car with your own driver. We pick you up from your hotel, home or office in Bahrain and drive you directly to Dhahran, crossing at the King Fahd Causeway. The trip is about 55 km and usually takes 1 - 1.5 hours (incl. causeway). Your driver knows the border procedure and will guide you through passport and vehicle checks. Every passenger needs valid documents to enter Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Bahrain to Dhahran?", answer: "The journey is about 55 km and usually takes 1 - 1.5 hours (incl. causeway)." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "al-ain-to-riyadh",
        title: "Al Ain to Riyadh Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Al Ain to Riyadh via Al Batha (Saudi) / Ghuwaifat (UAE) border. Door to door, fixed price, professional driver. About 950 km.",
        h1: "Al Ain to Riyadh Taxi Service",
        distance: "About 950 km",
        duration: "10 - 11 hours (incl. border)",
        content: "Travel from Al Ain to Riyadh in a private car with your own driver. We pick you up from your hotel, home or office in Al Ain and drive you directly to Riyadh, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. The trip is about 950 km and usually takes 10 - 11 hours (incl. border). Your driver knows the border procedure and will guide you through passport and vehicle checks. Every passenger needs valid documents to enter Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Al Ain to Riyadh?", answer: "The journey is about 950 km and usually takes 10 - 11 hours (incl. border)." },
            { question: "Which border do you cross?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "ras-al-khaimah-to-riyadh",
        title: "Ras Al Khaimah to Riyadh Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Ras Al Khaimah to Riyadh via Al Batha (Saudi) / Ghuwaifat (UAE) border. Door to door, fixed price, professional driver. About 1,100 km.",
        h1: "Ras Al Khaimah to Riyadh Taxi Service",
        distance: "About 1,100 km",
        duration: "11 - 12 hours (incl. border)",
        content: "Travel from Ras Al Khaimah to Riyadh in a private car with your own driver. We pick you up from your hotel, home or office in Ras Al Khaimah and drive you directly to Riyadh, crossing at the Al Batha (Saudi) / Ghuwaifat (UAE) border. The trip is about 1,100 km and usually takes 11 - 12 hours (incl. border). Your driver knows the border procedure and will guide you through passport and vehicle checks. Every passenger needs valid documents to enter Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Ras Al Khaimah to Riyadh?", answer: "The journey is about 1,100 km and usually takes 11 - 12 hours (incl. border)." },
            { question: "Which border do you cross?", answer: "We cross at the Al Batha (Saudi) / Ghuwaifat (UAE) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "ibri-to-riyadh",
        title: "Ibri to Riyadh Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Ibri to Riyadh via Empty Quarter (Rub al Khali) crossing. Door to door, fixed price, professional driver. About 1,030 km.",
        h1: "Ibri to Riyadh Taxi Service",
        distance: "About 1,030 km",
        duration: "11 - 12 hours (incl. border)",
        content: "Travel from Ibri to Riyadh in a private car with your own driver. We pick you up from your hotel, home or office in Ibri and drive you directly to Riyadh, crossing at the Empty Quarter (Rub al Khali) crossing. The trip is about 1,030 km and usually takes 11 - 12 hours (incl. border). Your driver knows the border procedure and will guide you through passport and vehicle checks. Every passenger needs valid documents to enter Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Ibri to Riyadh?", answer: "The journey is about 1,030 km and usually takes 11 - 12 hours (incl. border)." },
            { question: "Which border do you cross?", answer: "We cross at the Empty Quarter (Rub al Khali) crossing." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "sohar-to-riyadh",
        title: "Sohar to Riyadh Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Sohar to Riyadh via Empty Quarter (Rub al Khali) crossing. Door to door, fixed price, professional driver. About 1,200 km.",
        h1: "Sohar to Riyadh Taxi Service",
        distance: "About 1,200 km",
        duration: "12 - 13 hours (incl. border)",
        content: "Travel from Sohar to Riyadh in a private car with your own driver. We pick you up from your hotel, home or office in Sohar and drive you directly to Riyadh, crossing at the Empty Quarter (Rub al Khali) crossing. The trip is about 1,200 km and usually takes 12 - 13 hours (incl. border). Your driver knows the border procedure and will guide you through passport and vehicle checks. Every passenger needs valid documents to enter Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Sohar to Riyadh?", answer: "The journey is about 1,200 km and usually takes 12 - 13 hours (incl. border)." },
            { question: "Which border do you cross?", answer: "We cross at the Empty Quarter (Rub al Khali) crossing." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jordan-border-to-tabuk",
        title: "Jordan Border to Tabuk Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Jordan Border to Tabuk via Halat Ammar border crossing. Door to door, fixed price, professional driver. 110–120 km.",
        h1: "Jordan Border to Tabuk Taxi Service",
        distance: "About 110–120 km",
        duration: "About 1.5 hours",
        content: "Travel from Jordan Border to Tabuk in a private car with your own driver. We pick you up from your hotel, home or office in Jordan Border and drive you directly to Tabuk, crossing at the Halat Ammar border crossing. The trip is about 110–120 km and usually takes about 1.5 hours. Your driver knows the border procedure and will guide you through passport and vehicle checks. Every passenger needs valid documents to enter Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jordan Border to Tabuk?", answer: "The journey is about 110–120 km and usually takes about 1.5 hours." },
            { question: "Which border do you cross?", answer: "We cross at the Halat Ammar border crossing." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "unayzah-to-buraidah",
        title: "Unayzah to Buraidah Taxi | Private Transfer",
        description: "Private taxi from Unayzah to Buraidah. Door to door, fixed price, professional driver. 30 km.",
        h1: "Unayzah to Buraidah Taxi Service",
        distance: "30 km",
        duration: "30 minutes",
        content: "Travel from Unayzah to Buraidah in a private car with your own driver. We pick you up from your hotel, home or office in Unayzah and drive you directly to Buraidah. The trip is about 30 km and usually takes 30 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Unayzah to Buraidah?", answer: "The journey is about 30 km and usually takes 30 minutes." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "jubbah-to-hail",
        title: "Jubbah to Hail Taxi | Private Transfer",
        description: "Private taxi from Jubbah to Hail. Door to door, fixed price, professional driver. 100 km.",
        h1: "Jubbah to Hail Taxi Service",
        distance: "100 km",
        duration: "1 hour",
        content: "Travel from Jubbah to Hail in a private car with your own driver. We pick you up from your hotel, home or office in Jubbah and drive you directly to Hail. The trip is about 100 km and usually takes 1 hour.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jubbah to Hail?", answer: "The journey is about 100 km and usually takes 1 hour." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "kuwait-border-to-hafr",
        title: "Kuwait Border to Hafr Al Batin Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Kuwait Border to Hafr Al Batin via Al Raqai (Saudi) / Al Salmi (Kuwait) border. Door to door, fixed price, professional driver. 100 km.",
        h1: "Kuwait Border to Hafr Al Batin Taxi Service",
        distance: "100 km",
        duration: "1 hour",
        content: "Travel from Kuwait Border to Hafr Al Batin in a private car with your own driver. We pick you up from your hotel, home or office in Kuwait Border and drive you directly to Hafr Al Batin, crossing at the Al Raqai (Saudi) / Al Salmi (Kuwait) border. The trip is about 100 km and usually takes 1 hour. Your driver knows the border procedure and will guide you through passport and vehicle checks. Every passenger needs valid documents to enter Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Kuwait Border to Hafr Al Batin?", answer: "The journey is about 100 km and usually takes 1 hour." },
            { question: "Which border do you cross?", answer: "We cross at the Al Raqai (Saudi) / Al Salmi (Kuwait) border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "kuwait-to-khafji",
        title: "Kuwait to Khafji Taxi | Private Cross-Border Transfer",
        description: "Private taxi from Kuwait to Khafji via Al Khafji / Nuwaiseeb border. Door to door, fixed price, professional driver. 110 km.",
        h1: "Kuwait to Khafji Taxi Service",
        distance: "110 km",
        duration: "1 hour 30 minutes",
        content: "Travel from Kuwait to Khafji in a private car with your own driver. We pick you up from your hotel, home or office in Kuwait and drive you directly to Khafji, crossing at the Al Khafji / Nuwaiseeb border. The trip is about 110 km and usually takes 1 hour 30 minutes. Your driver knows the border procedure and will guide you through passport and vehicle checks. Every passenger needs valid documents to enter Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Kuwait to Khafji?", answer: "The journey is about 110 km and usually takes 1 hour 30 minutes." },
            { question: "Which border do you cross?", answer: "We cross at the Al Khafji / Nuwaiseeb border." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
            { question: "Is the price fixed?", answer: "Yes. You receive a fixed quote before booking, for the whole vehicle, with no meter and no hidden charges." },
        ]
    },
    {
        slug: "riyadh-to-edge-of-the-world",
        title: "Riyadh to Edge of the World Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Riyadh to Edge of the World. The driver waits while you explore and brings you back. About 100 km, 1.5 - 2 hours each way.",
        h1: "Riyadh to Edge of the World Taxi Service",
        distance: "About 100 km",
        duration: "1.5 - 2 hours",
        content: "Edge of the World (Jebel Fihrayn) is a line of dramatic cliffs on the Tuwaiq escarpment, with views across an ancient seabed. It is the most popular day trip from Riyadh, best at sunset. The final stretch is an unpaved desert track, so we use an SUV, and access can be closed on some days for safety, especially in extreme heat or after rain. We drive you from your hotel in Riyadh to Edge of the World in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 100 km each way and takes 1.5 - 2 hours.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Edge of the World?", answer: "It is about 100 km each way and takes 1.5 - 2 hours." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Do I need a 4x4?", answer: "The last part of the road is an unpaved track. We use an SUV for this trip, and we check access conditions before you set off." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "riyadh-to-diriyah",
        title: "Riyadh to Diriyah Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Riyadh to Diriyah. The driver waits while you explore and brings you back. About 20 km, 25 - 40 minutes each way.",
        h1: "Riyadh to Diriyah Taxi Service",
        distance: "About 20 km",
        duration: "25 - 40 minutes",
        content: "Diriyah is the birthplace of the first Saudi state and home to At-Turaif, a UNESCO World Heritage Site of mud-brick palaces, plus the Bujairi Terrace restaurants overlooking Wadi Hanifah. We drive you from your hotel in Riyadh to Diriyah in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 20 km each way and takes 25 - 40 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Diriyah?", answer: "It is about 20 km each way and takes 25 - 40 minutes." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "riyadh-airport-to-diriyah",
        title: "Riyadh Airport to Diriyah Taxi | Airport Transfer with Meet & Greet",
        description: "Private transfer from King Khalid International Airport to Diriyah. Meet & greet in arrivals, flight tracking, fixed price. About 40 km.",
        h1: "Riyadh Airport to Diriyah Taxi Service",
        distance: "About 40 km",
        duration: "35 - 45 minutes",
        content: "Diriyah is home to At-Turaif, a UNESCO World Heritage Site, and a growing number of hotels and restaurants around Bujairi Terrace. Your driver tracks your flight, meets you in the arrivals hall at King Khalid International Airport (RUH) with a name sign and drives you straight to your hotel in Diriyah. The trip is about 40 km and takes 35 - 45 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh Airport to Diriyah?", answer: "It is about 40 km and takes 35 - 45 minutes." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "riyadh-to-ushaiger",
        title: "Riyadh to Ushaiger Heritage Village Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Riyadh to Ushaiger Heritage Village. The driver waits while you explore and brings you back. About 200 km, 2 - 2.5 hours each way.",
        h1: "Riyadh to Ushaiger Heritage Village Taxi Service",
        distance: "About 200 km",
        duration: "2 - 2.5 hours",
        content: "Ushaiger is one of the best preserved traditional Najdi villages, with mud-brick houses, narrow lanes, palm groves and a small heritage museum. We drive you from your hotel in Riyadh to Ushaiger Heritage Village in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 200 km each way and takes 2 - 2.5 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Ushaiger Heritage Village?", answer: "It is about 200 km each way and takes 2 - 2.5 hours." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "alula-airport-to-alula",
        title: "AlUla Airport to AlUla Taxi | Airport Transfer with Meet & Greet",
        description: "Private transfer from AlUla International Airport to AlUla. Meet & greet in arrivals, flight tracking, fixed price. About 30 - 45 km.",
        h1: "AlUla Airport to AlUla Taxi Service",
        distance: "About 30 - 45 km",
        duration: "35 - 45 minutes",
        content: "AlUla is home to Hegra, Saudi Arabia's first UNESCO World Heritage Site, the Old Town, Elephant Rock and a collection of desert resorts. Your driver tracks your flight, meets you in the arrivals hall at AlUla International Airport (ULH) with a name sign and drives you straight to your hotel in AlUla. The trip is about 30 - 45 km and takes 35 - 45 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from AlUla Airport to AlUla?", answer: "It is about 30 - 45 km and takes 35 - 45 minutes." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "alula-to-hegra",
        title: "AlUla to Hegra Taxi | Private Day Trip with Driver",
        description: "Private car with driver from AlUla to Hegra. The driver waits while you explore and brings you back. About 22 km, 25 - 30 minutes each way.",
        h1: "AlUla to Hegra Taxi Service",
        distance: "About 22 km",
        duration: "25 - 30 minutes",
        content: "Hegra (Mada'in Salih) is Saudi Arabia's first UNESCO World Heritage Site, with more than 100 monumental Nabataean tombs carved into sandstone. Entry is by timed ticket, so book your Hegra visit first and we will time the pickup around it. We drive you from your hotel in AlUla to Hegra in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 22 km each way and takes 25 - 30 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from AlUla to Hegra?", answer: "It is about 22 km each way and takes 25 - 30 minutes." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Do I need a ticket for Hegra?", answer: "Yes. Hegra is visited on timed tickets booked through Experience AlUla. Share your ticket time and we will plan the pickup." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "madinah-airport-to-alula",
        title: "Madinah Airport to AlUla Taxi | Private Transfer",
        description: "Private transfer from Prince Mohammad bin Abdulaziz International Airport (MED) to your hotel, resort or address in AlUla. About 330–354 km, 3.5–4 hours. Quote per vehicle.",
        h1: "Madinah Airport to AlUla Taxi Service",
        distance: "About 330–354 km",
        duration: "3.5 - 4 hours",
        content: "AlUla is home to Hegra, Saudi Arabia's first UNESCO World Heritage Site, the Old Town and Elephant Rock. Many visitors fly into Madinah and continue by road. We arrange a private car from Prince Mohammad bin Abdulaziz International Airport (MED) to your hotel, resort or address in AlUla. Share your flight number, passengers, bags and exact destination; the meeting point is confirmed on WhatsApp before you travel. The drive is approximately 330–354 km and takes around 3.5–4 hours, depending on the destination and stops.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah Airport to AlUla?", answer: "Approximately 330–354 km, or around 3.5–4 hours of driving, depending on where in AlUla you are going and any stops." },
            { question: "What if my flight is delayed?", answer: "Send the new arrival time on WhatsApp as soon as you know it and we will adjust the pickup where possible. Waiting terms are confirmed with your quote." },
            { question: "Can non-Muslim visitors use Madinah Airport?", answer: "Yes. The airport is open to all travellers. The central area around the Prophet's Mosque is reserved for Muslims, and this route goes directly from the airport to AlUla." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "English-speaking drivers are available on request. Mention it when you book and we will confirm." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "alula-to-khaybar",
        title: "AlUla to Khaybar Taxi | Private Day Trip with Driver",
        description: "Private car with driver from AlUla to Khaybar. The driver waits while you explore and brings you back. About 160 - 185 km, 2 - 2.5 hours each way.",
        h1: "AlUla to Khaybar Taxi Service",
        distance: "About 160 - 185 km",
        duration: "2 - 2.5 hours",
        content: "Khaybar is a historic oasis with an old fortress, basalt lava fields and ancient walled settlements, a rewarding day trip from AlUla. We drive you from your hotel in AlUla to Khaybar in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 160 - 185 km each way and takes 2 - 2.5 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from AlUla to Khaybar?", answer: "It is about 160 - 185 km each way and takes 2 - 2.5 hours." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "alula-to-tayma",
        title: "AlUla to Tayma Taxi | Private Day Trip with Driver",
        description: "Private car with driver from AlUla to Tayma. The driver waits while you explore and brings you back. About 250 km, 2.5 - 3 hours each way.",
        h1: "AlUla to Tayma Taxi Service",
        distance: "About 250 km",
        duration: "2.5 - 3 hours",
        content: "Tayma is one of the oldest oasis towns in Arabia, known for the Haddaj Well, ancient city walls and inscriptions linked to the Babylonian king Nabonidus. We drive you from your hotel in AlUla to Tayma in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 250 km each way and takes 2.5 - 3 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from AlUla to Tayma?", answer: "It is about 250 km each way and takes 2.5 - 3 hours." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "jeddah-to-umluj",
        title: "Jeddah to Umluj Taxi | Private Transfer with Driver",
        description: "Private taxi from Jeddah to Umluj, door to door with a professional driver. Fixed price. About 560 km.",
        h1: "Jeddah to Umluj Taxi Service",
        distance: "About 560 km",
        duration: "5.5 - 6 hours",
        content: "Umluj, often called the Maldives of Saudi Arabia, has turquoise water, white sand islands and some of the best snorkelling on the Red Sea coast. We pick you up from your hotel or home in Jeddah and drive you directly to Umluj in a private car. The trip is about 560 km and takes 5.5 - 6 hours. Rest and meal stops are planned along the way.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Umluj?", answer: "It is about 560 km and takes 5.5 - 6 hours." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "yanbu-to-umluj",
        title: "Yanbu to Umluj Taxi | Private Transfer with Driver",
        description: "Private taxi from Yanbu to Umluj, door to door with a professional driver. Fixed price. About 150 km.",
        h1: "Yanbu to Umluj Taxi Service",
        distance: "About 150 km",
        duration: "1.5 - 2 hours",
        content: "Umluj, often called the Maldives of Saudi Arabia, has turquoise water, white sand islands and excellent snorkelling and boat trips. We pick you up from your hotel or home in Yanbu and drive you directly to Umluj in a private car. The trip is about 150 km and takes 1.5 - 2 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Yanbu to Umluj?", answer: "It is about 150 km and takes 1.5 - 2 hours." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "red-sea-airport-to-umluj",
        title: "Red Sea Airport to Umluj Taxi | Airport Transfer with Meet & Greet",
        description: "Private transfer from Red Sea International Airport to Umluj. Meet & greet in arrivals, flight tracking, fixed price. About 78 km.",
        h1: "Red Sea Airport to Umluj Taxi Service",
        distance: "About 78 km",
        duration: "1 - 1.5 hours",
        content: "Red Sea International Airport (RSI) serves the Red Sea resort coast. Umluj, to the south, is known for its islands, beaches and boat trips. Your driver tracks your flight, meets you in the arrivals hall at Red Sea International Airport (RSI) with a name sign and drives you straight to your hotel in Umluj. The trip is about 78 km and takes 1 - 1.5 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Red Sea Airport to Umluj?", answer: "It is about 78 km and takes 1 - 1.5 hours." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "alula-to-red-sea-airport",
        title: "AlUla to Red Sea Airport Taxi | Private Transfer with Driver",
        description: "Private taxi from AlUla to Red Sea Airport, door to door with a professional driver. Fixed price. About 380 km.",
        h1: "AlUla to Red Sea Airport Taxi Service",
        distance: "About 380 km",
        duration: "4 - 4.5 hours",
        content: "Combine AlUla and the Red Sea in one trip: we drive you from your AlUla hotel to Red Sea International Airport (RSI) for your flight or resort transfer. We pick you up from your hotel or home in AlUla and drive you directly to Red Sea Airport in a private car. The trip is about 380 km and takes 4 - 4.5 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from AlUla to Red Sea Airport?", answer: "It is about 380 km and takes 4 - 4.5 hours." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "jeddah-to-al-wahbah-crater",
        title: "Jeddah to Al Wahbah Crater Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Jeddah to Al Wahbah Crater. The driver waits while you explore and brings you back. About 270 km, 3.5 - 4 hours each way.",
        h1: "Jeddah to Al Wahbah Crater Taxi Service",
        distance: "About 270 km",
        duration: "3.5 - 4 hours",
        content: "Al Wahbah is a huge volcanic crater about 2 km wide and 250 m deep, with a white salt flat at the bottom. The last part of the trip is on a desert track, and the hike down and back takes a few hours, so start early. We drive you from your hotel in Jeddah to Al Wahbah Crater in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 270 km each way and takes 3.5 - 4 hours.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Al Wahbah Crater?", answer: "It is about 270 km each way and takes 3.5 - 4 hours." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can we hike into the crater?", answer: "Yes, there is a trail to the bottom. Allow two to three hours for the walk down and back, and bring water and sun protection." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "jeddah-to-al-lith",
        title: "Jeddah to Al Lith Taxi | Private Transfer with Driver",
        description: "Private taxi from Jeddah to Al Lith, door to door with a professional driver. Fixed price. About 200 km.",
        h1: "Jeddah to Al Lith Taxi Service",
        distance: "About 200 km",
        duration: "2 - 2.5 hours",
        content: "Al Lith is a quiet coastal town south of Jeddah, known for diving and snorkelling trips to nearby islands and for natural hot springs inland. We pick you up from your hotel or home in Jeddah and drive you directly to Al Lith in a private car. The trip is about 200 km and takes 2 - 2.5 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Al Lith?", answer: "It is about 200 km and takes 2 - 2.5 hours." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "abha-to-rijal-almaa",
        title: "Abha to Rijal Almaa Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Abha to Rijal Almaa. The driver waits while you explore and brings you back. About 50 km, 1 hour each way.",
        h1: "Abha to Rijal Almaa Taxi Service",
        distance: "About 50 km",
        duration: "1 hour",
        content: "Rijal Almaa is a colourful stone heritage village in the Asir mountains with a museum of local history. The road descends a steep, scenic mountain pass. We drive you from your hotel in Abha to Rijal Almaa in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 50 km each way and takes 1 hour.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Abha to Rijal Almaa?", answer: "It is about 50 km each way and takes 1 hour." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "abha-to-habala",
        title: "Abha to Habala Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Abha to Habala. The driver waits while you explore and brings you back. About 60 km, 1 hour each way.",
        h1: "Abha to Habala Taxi Service",
        distance: "About 60 km",
        duration: "1 hour",
        content: "Habala is a historic village on a cliff edge in the Asir mountains, reached by cable car, with sweeping views over the valley below. We drive you from your hotel in Abha to Habala in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 60 km each way and takes 1 hour.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Abha to Habala?", answer: "It is about 60 km each way and takes 1 hour." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "abha-to-al-soudah",
        title: "Abha to Al Soudah Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Abha to Al Soudah. The driver waits while you explore and brings you back. About 25 km, 30 - 40 minutes each way.",
        h1: "Abha to Al Soudah Taxi Service",
        distance: "About 25 km",
        duration: "30 - 40 minutes",
        content: "Al Soudah is home to some of the highest peaks in Saudi Arabia, with cool weather, juniper forests, mountain viewpoints and a cable car. We drive you from your hotel in Abha to Al Soudah in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 25 km each way and takes 30 - 40 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Abha to Al Soudah?", answer: "It is about 25 km each way and takes 30 - 40 minutes." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "tabuk-to-wadi-disah",
        title: "Tabuk to Wadi Disah Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Tabuk to Wadi Disah. The driver waits while you explore and brings you back. About 250–260 km, about 3 hours each way.",
        h1: "Tabuk to Wadi Disah Taxi Service",
        distance: "About 250–260 km",
        duration: "About 3 hours",
        content: "Wadi Disah is a spectacular canyon of towering sandstone cliffs, palm trees and freshwater springs, one of the most photographed landscapes in northern Saudi Arabia. We drive you from your hotel in Tabuk to Wadi Disah in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 250–260 km each way and takes about 3 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Tabuk to Wadi Disah?", answer: "It is about 250–260 km each way and takes about 3 hours." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can we drive into the canyon?", answer: "Part of the canyon floor is sandy. We use an SUV and stay on accessible tracks; tell us if you want to arrange a local 4x4 for the deeper sections." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "tabuk-to-haql",
        title: "Tabuk to Haql Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Tabuk to Haql. The driver waits while you explore and brings you back. About 225–230 km, 3 hours each way.",
        h1: "Tabuk to Haql Taxi Service",
        distance: "About 225–230 km",
        duration: "2.5 - 3 hours",
        content: "Haql sits on the Gulf of Aqaba, with views across to Jordan and Egypt, a long seafront and the Georgios G shipwreck just offshore. We drive you from your hotel in Tabuk to Haql in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 225–230 km each way and takes 3 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Tabuk to Haql?", answer: "It is about 225–230 km each way and takes 3 hours." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "tabuk-to-maqna",
        title: "Tabuk to Maqna Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Tabuk to Maqna. The driver waits while you explore and brings you back. About 240 km, 3 hours each way.",
        h1: "Tabuk to Maqna Taxi Service",
        distance: "About 240 km",
        duration: "3 hours",
        content: "Maqna on the Gulf of Aqaba is known for the springs of Moses (Uyun Musa), palm groves and quiet beaches facing the Sinai mountains. We drive you from your hotel in Tabuk to Maqna in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 240 km each way and takes 3 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Tabuk to Maqna?", answer: "It is about 240 km each way and takes 3 hours." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "al-jouf-airport-to-dumat-al-jandal",
        title: "Al Jouf Airport to Dumat al-Jandal Taxi | Airport Transfer with Meet & Greet",
        description: "Private transfer from Al Jouf Airport to Dumat al-Jandal. Meet & greet in arrivals, flight tracking, fixed price. About 50 km.",
        h1: "Al Jouf Airport to Dumat al-Jandal Taxi Service",
        distance: "About 50 km",
        duration: "45 minutes",
        content: "Dumat al-Jandal is an ancient oasis town with Marid Castle, the Omar bin Al-Khattab Mosque and a large lake surrounded by desert. Your driver tracks your flight, meets you in the arrivals hall at Al Jouf Airport (AJF) with a name sign and drives you straight to your hotel in Dumat al-Jandal. The trip is about 50 km and takes 45 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Al Jouf Airport to Dumat al-Jandal?", answer: "It is about 50 km and takes 45 minutes." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "jazan-to-fayfa",
        title: "Jazan to Fayfa Mountains Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Jazan to Fayfa Mountains. The driver waits while you explore and brings you back. About 100 km, 2 hours each way.",
        h1: "Jazan to Fayfa Mountains Taxi Service",
        distance: "About 100 km",
        duration: "2 hours",
        content: "The Fayfa mountains rise steeply from the Jazan plain, with terraced coffee farms, stone houses and cool mountain air. The last section is a steep, winding mountain road. We drive you from your hotel in Jazan to Fayfa Mountains in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 100 km each way and takes 2 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jazan to Fayfa Mountains?", answer: "It is about 100 km each way and takes 2 hours." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "jazan-to-wadi-lajab",
        title: "Jazan to Wadi Lajab Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Jazan to Wadi Lajab. The driver waits while you explore and brings you back. About 120 km, 2 hours each way.",
        h1: "Jazan to Wadi Lajab Taxi Service",
        distance: "About 120 km",
        duration: "2 hours",
        content: "Wadi Lajab is a narrow canyon with high rock walls, natural pools and greenery, a hidden gem in the Jazan region. We drive you from your hotel in Jazan to Wadi Lajab in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 120 km each way and takes 2 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jazan to Wadi Lajab?", answer: "It is about 120 km each way and takes 2 hours." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "al-ahsa-to-al-uqair",
        title: "Al Ahsa to Al Uqair Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Al Ahsa to Al Uqair. The driver waits while you explore and brings you back. About 70 km, 1 hour each way.",
        h1: "Al Ahsa to Al Uqair Taxi Service",
        distance: "About 70 km",
        duration: "1 hour",
        content: "Al Uqair is the historic first seaport of the region, with an old fort, customs house and a quiet beach on the Arabian Gulf. We drive you from your hotel in Al Ahsa to Al Uqair in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 70 km each way and takes 1 hour.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Al Ahsa to Al Uqair?", answer: "It is about 70 km each way and takes 1 hour." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "dammam-to-half-moon-bay",
        title: "Dammam to Half Moon Bay Taxi | Private Day Trip with Driver",
        description: "Private car with driver from Dammam to Half Moon Bay. The driver waits while you explore and brings you back. About 50 km, 45 minutes each way.",
        h1: "Dammam to Half Moon Bay Taxi Service",
        distance: "About 50 km",
        duration: "45 minutes",
        content: "Half Moon Bay is the most popular beach in the Eastern Province, with calm shallow water, beach resorts and desert dunes nearby. We drive you from your hotel in Dammam to Half Moon Bay in a private car, wait while you explore, and bring you back, so you can travel at your own pace. The drive is about 50 km each way and takes 45 minutes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dammam to Half Moon Bay?", answer: "It is about 50 km each way and takes 45 minutes." },
            { question: "Will the driver wait and bring me back?", answer: "Yes. Book a return day trip and the driver waits while you visit, then drives you back to your hotel. One-way transfers are also available." },
            { question: "Can I travel on a Saudi tourist visa?", answer: "Yes. Holders of the Saudi tourist eVisa or visa on arrival can travel freely to this destination by private car." },
            { question: "Do you have English-speaking drivers?", answer: "Yes. English-speaking drivers are available. Mention it when you book and we will assign one for your trip." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash. You receive a fixed quote for the whole vehicle before booking." },
        ]
    },
    {
        slug: "haram-to-masjid-aisha",
        title: "Taxi from Haram to Masjid Aisha (Taneem) | Umrah Miqat Fare & Return",
        description: "Private taxi from Masjid al-Haram to Masjid Aisha (Al Taneem) for Ihram, with the driver waiting and returning you to the Haram. About 7.5 km, 15–25 minutes. Fixed fare on WhatsApp.",
        h1: "Haram to Masjid Aisha (Taneem) Taxi",
        distance: "About 7.5 km",
        duration: "15–25 minutes",
        content: "Masjid Aisha, also called Masjid al-Taneem, is the nearest Miqat point for people already in Makkah who want to perform another Umrah. It is about 7.5 km north of Masjid al-Haram, and the drive takes 15 to 25 minutes depending on traffic. Our driver picks you up from your hotel near the Haram, takes you to Masjid Aisha, waits while you change into Ihram and pray, then brings you back to the Haram to perform your Umrah. Book one-way or return, for yourself or the whole family. The fare is fixed and confirmed on WhatsApp before the trip.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 130 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon", price: "From 250 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "What is the taxi fare from the Haram to Masjid Aisha?", answer: "Fares depend on the vehicle and whether you want one-way or return with waiting. Send us your hotel name and group size on WhatsApp and we confirm a fixed fare straight away. Card and cash are accepted." },
            { question: "How far is Masjid Aisha from Masjid al-Haram?", answer: "About 7.5 km. The drive takes 15 to 25 minutes, and longer at peak times such as after Isha, Fridays and Ramadan." },
            { question: "Will the driver wait while I put on Ihram?", answer: "Yes. With a return booking the driver waits at Masjid Aisha while you change, make your intention and pray, then drives you back to the Haram." },
            { question: "Who uses Masjid Aisha as a Miqat?", answer: "People who are already inside Makkah (residents and visitors staying in the city) and want to perform an additional Umrah go outside the Haram boundary to Al Taneem to enter Ihram." },
            { question: "Can you pick up from any Makkah hotel?", answer: "Yes. We pick up from hotels around the Haram, Aziziyah, Al Awali and other Makkah districts." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Taxi to Ji'ranah Miqat", href: "/routes/haram-to-jiranah" },
            { label: "Makkah Taxi Service", href: "/locations/makkah" },
            { label: "Masjid al-Haram Guide", href: "/locations/makkah/masjid-al-haram" },
            { label: "Makkah Ziyarat Tour", href: "/routes/makkah-ziyarat-tour" },
        ],
    },
    {
        slug: "haram-to-jiranah",
        title: "Taxi from Haram to Masjid Ji'ranah | Umrah Miqat Fare & Return",
        description: "Private taxi from Masjid al-Haram to Masjid al-Ji'ranah for Ihram, with waiting and return to the Haram. About 25 km, 30–40 minutes. Fixed fare confirmed on WhatsApp.",
        h1: "Haram to Masjid Ji'ranah Taxi",
        distance: "About 25 km",
        duration: "30–40 minutes",
        content: "Masjid al-Ji'ranah is a historic Miqat northeast of Makkah, where the Prophet ﷺ entered Ihram for Umrah after the Battle of Hunayn. Many pilgrims staying in Makkah choose it for an additional Umrah. It is about 25 km from Masjid al-Haram, and the drive takes 30 to 40 minutes depending on traffic. Our driver collects you from your hotel, waits at Ji'ranah while you change into Ihram and pray, then brings you back to the Haram. You can also combine it with a Makkah Ziyarat tour. The fare is fixed and agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 150 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "GMC Yukon", price: "From 300 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "What is the taxi fare from the Haram to Masjid Ji'ranah?", answer: "Fares depend on the vehicle and whether you book one-way or return with waiting. Share your hotel and group size on WhatsApp for an instant fixed fare. Card and cash are accepted." },
            { question: "How far is Ji'ranah from Masjid al-Haram?", answer: "About 25 km, which takes 30 to 40 minutes by car. Allow extra time on Fridays and during Ramadan." },
            { question: "Will the driver wait for me at Ji'ranah?", answer: "Yes. On a return booking the driver waits while you enter Ihram and pray, then takes you straight back to the Haram for your Umrah." },
            { question: "Is Ji'ranah or Masjid Aisha better for Umrah from Makkah?", answer: "Both are valid Miqat points for people already in Makkah. Masjid Aisha (Taneem) is closer, about 7.5 km. Ji'ranah is further but quieter and has historic significance." },
            { question: "Can I combine Ji'ranah with Ziyarat?", answer: "Yes. Ask for a Ziyarat plus Ji'ranah package and the driver will plan the stops around your Umrah." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Taxi to Masjid Aisha (Taneem)", href: "/routes/haram-to-masjid-aisha" },
            { label: "Makkah Taxi Service", href: "/locations/makkah" },
            { label: "Makkah Ziyarat Tour", href: "/routes/makkah-ziyarat-tour" },
        ],
    },
    {
        slug: "jazan-to-dammam",
        title: "Jazan to Dammam Taxi | ~1,500 km, 15–16 Hours by Car",
        description: "Private long-distance taxi from Jazan to Dammam and Al Khobar. About 1,500 km, 15 to 16 hours by car via Riyadh. Two drivers on request, fixed price, card or cash.",
        h1: "Jazan to Dammam Taxi",
        distance: "About 1,500 km",
        duration: "15–16 hours",
        content: "How many hours is it from Jazan to Dammam by car? The drive is about 1,500 km and takes 15 to 16 hours with rest stops, usually via Abha or Bisha and then Riyadh before the final stretch to the Eastern Province. Our private taxi picks you up anywhere in Jazan and drives you door to door to Dammam, Al Khobar or Dhahran. For a trip this long we can provide two drivers who take turns, so you can travel overnight safely. Choose a Camry, Staria or GMC Yukon XL for families and luggage. The price is fixed and agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How many hours is Jazan to Dammam by car?", answer: "About 15 to 16 hours, including stops for prayer, fuel and food. The distance is roughly 1,500 km." },
            { question: "Which way does the driver go?", answer: "Usually inland via Abha or Bisha and then Riyadh, joining the Riyadh–Dammam highway. Your driver picks the fastest safe route on the day." },
            { question: "Can you provide two drivers?", answer: "Yes. For this route we recommend two drivers who share the driving, especially for overnight trips." },
            { question: "Can we break the journey in Riyadh?", answer: "Yes. You can stop overnight in Riyadh and continue the next day. Ask for a two-day quote." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Jazan to Riyadh", href: "/routes/jazan-to-riyadh" },
            { label: "Riyadh to Dammam", href: "/routes/riyadh-to-dammam" },
            { label: "Jazan Taxi", href: "/locations/jazan" },
            { label: "Dammam Taxi", href: "/locations/dammam" },
        ],
    },
    {
        slug: "haradh-to-dammam",
        title: "Haradh to Dammam Taxi | Distance ~300 km, About 3 Hours",
        description: "Private taxi from Haradh to Dammam, Al Khobar and King Fahd Airport. About 300 km and 3 hours via Al Ahsa. Fixed price for the whole car, card or cash.",
        h1: "Haradh to Dammam Taxi",
        distance: "About 300 km",
        duration: "About 3 hours",
        content: "The Haradh to Dammam distance is about 300 km, and the drive takes around 3 hours via Al Ahsa (Hofuf) on the main Eastern Province highways. We pick up from Haradh town, camps and work sites and drive you directly to Dammam, Al Khobar, Dhahran or King Fahd International Airport. The route is popular with oil and gas workers on rotation and families visiting the Eastern Province. Private vehicle only, fixed price agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "What is the distance from Haradh to Dammam?", answer: "About 300 km. The drive takes roughly 3 hours with a short stop." },
            { question: "Can you pick up from a camp or work site in Haradh?", answer: "Yes. Share the site location pin on WhatsApp. If the site needs a gate pass, please arrange it before pickup." },
            { question: "Do you go to King Fahd International Airport?", answer: "Yes. We can drive you from Haradh straight to King Fahd International Airport (DMM). Share your flight time and we plan the pickup." },
            { question: "Can I book a crew transfer for a group?", answer: "Yes. A Toyota Hiace carries up to 11 passengers with luggage. Regular rotation bookings can be arranged." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Al Ahsa to Dammam", href: "/routes/al-ahsa-to-dammam" },
            { label: "Dammam Taxi", href: "/locations/dammam" },
        ],
    },
    {
        slug: "bahrain-to-riyadh-airport",
        title: "Bahrain to Riyadh Airport Taxi | Direct to KKIA (RUH)",
        description: "Private taxi from Bahrain straight to King Khalid International Airport (RUH), Riyadh, via the King Fahd Causeway. About 470 km, 4.5 - 5 hours (incl. causeway). Fixed price, card or cash.",
        h1: "Bahrain to Riyadh Airport Taxi",
        distance: "About 470 km",
        duration: "4.5 - 5 hours (incl. causeway)",
        content: "Catching a flight from Riyadh? We pick you up from Manama, Juffair, Seef, Muharraq or anywhere in Bahrain and drive you directly to King Khalid International Airport (RUH), dropping you at the terminal for your flight. The route crosses the King Fahd Causeway, and your driver guides you through the exit and entry checks. The trip is about 470 km and usually takes 4.5 - 5 hours (incl. causeway), depending on border queues. Share your flight time when you book and we will plan a departure time with enough buffer for the border and airport check-in. Private vehicle only, fixed price agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 1,250 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "From 1,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Bahrain to Riyadh Airport?", answer: "About 470 km, which usually takes 4.5 - 5 hours (incl. causeway). Border waiting times vary with the season, weekends and time of day." },
            { question: "How early should I leave Bahrain for my flight?", answer: "Allow the full drive time plus at least 3 hours for the border and airport check-in. Share your flight details and we will suggest a pickup time." },
            { question: "Do you cross the King Fahd Causeway?", answer: "Yes. We cross the King Fahd Causeway, the bridge linking Bahrain with Saudi Arabia. Exit and entry formalities usually take 30 to 60 minutes, longer on Thursday and Friday evenings." },
            { question: "Do I need a visa to enter Saudi Arabia?", answer: "GCC nationals enter with their national ID. Other nationalities need a valid Saudi visa, such as the tourist eVisa or visa on arrival where eligible. Share your nationality when booking and we will advise, but please confirm the latest rules before you travel." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
            { question: "Do your drivers speak English?", answer: "Yes. English-speaking drivers are available on our cross-border routes. Mention it when you book." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Bahrain to Riyadh", href: "/routes/bahrain-to-riyadh" },
            { label: "Riyadh Airport to Bahrain", href: "/routes/riyadh-airport-to-bahrain" },
            { label: "Riyadh Taxi Service", href: "/locations/riyadh" },
        ],
    },
    {
        slug: "doha-to-riyadh-airport",
        title: "Doha to Riyadh Airport Taxi | Direct to KKIA (RUH)",
        description: "Private taxi from Doha straight to King Khalid International Airport (RUH), Riyadh, via the Abu Samra (Qatar) / Salwa (Saudi) border. About 600 km, 6 - 7 hours (incl. border). Fixed price, card or cash.",
        h1: "Doha to Riyadh Airport Taxi",
        distance: "About 600 km",
        duration: "6 - 7 hours (incl. border)",
        content: "Catching a flight from Riyadh? We pick you up from any hotel, home or office in Doha, The Pearl, Lusail or West Bay and drive you directly to King Khalid International Airport (RUH), dropping you at the terminal for your flight. The route crosses the Abu Samra (Qatar) / Salwa (Saudi) border, and your driver guides you through the exit and entry checks. The trip is about 600 km and usually takes 6 - 7 hours (incl. border), depending on border queues. Share your flight time when you book and we will plan a departure time with enough buffer for the border and airport check-in. Private vehicle only, fixed price agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "GMC Yukon / Chevrolet Tahoe", price: "From 2,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Mid-size SUV", price: "From 1,500 SAR", capacity: "4 Pax", luggage: "3 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Doha to Riyadh Airport?", answer: "About 600 km, which usually takes 6 - 7 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "How early should I leave Doha for my flight?", answer: "Allow the full drive time plus at least 3 hours for the border and airport check-in. Share your flight details and we will suggest a pickup time." },
            { question: "Which border do you cross?", answer: "We cross at Abu Samra on the Qatari side and Salwa on the Saudi side, the only land border between Qatar and Saudi Arabia." },
            { question: "Do I need a visa to enter Saudi Arabia?", answer: "GCC nationals enter with their national ID. Other nationalities need a valid Saudi visa, such as the tourist eVisa or visa on arrival where eligible. Share your nationality when booking and we will advise, but please confirm the latest rules before you travel." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
            { question: "Do your drivers speak English?", answer: "Yes. English-speaking drivers are available on our cross-border routes. Mention it when you book." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Doha to Riyadh", href: "/routes/doha-to-riyadh" },
            { label: "Riyadh Airport to Doha", href: "/routes/riyadh-airport-to-doha" },
            { label: "Riyadh Taxi Service", href: "/locations/riyadh" },
        ],
    },
    {
        slug: "dubai-to-riyadh-airport",
        title: "Dubai to Riyadh Airport Taxi | Direct to KKIA (RUH)",
        description: "Private taxi from Dubai straight to King Khalid International Airport (RUH), Riyadh, via the Ghuwaifat (UAE) / Al Batha (Saudi) border. About 1,030 km, 10 - 11 hours (incl. border). Fixed price, card or cash.",
        h1: "Dubai to Riyadh Airport Taxi",
        distance: "About 1,030 km",
        duration: "10 - 11 hours (incl. border)",
        content: "Catching a flight from Riyadh? We pick you up from any hotel, home or office in Dubai and drive you directly to King Khalid International Airport (RUH), dropping you at the terminal for your flight. The route crosses the Ghuwaifat (UAE) / Al Batha (Saudi) border, and your driver guides you through the exit and entry checks. The trip is about 1,030 km and usually takes 10 - 11 hours (incl. border), depending on border queues. Share your flight time when you book and we will plan a departure time with enough buffer for the border and airport check-in. Private vehicle only, fixed price agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "From 4,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dubai to Riyadh Airport?", answer: "About 1,030 km, which usually takes 10 - 11 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "How early should I leave Dubai for my flight?", answer: "Allow the full drive time plus at least 3 hours for the border and airport check-in. Share your flight details and we will suggest a pickup time." },
            { question: "Which border do you cross?", answer: "We cross at Ghuwaifat on the UAE side and Al Batha on the Saudi side, the main land border between the UAE and Saudi Arabia." },
            { question: "Do I need a visa to enter Saudi Arabia?", answer: "GCC nationals enter with their national ID. Other nationalities need a valid Saudi visa, such as the tourist eVisa or visa on arrival where eligible. Share your nationality when booking and we will advise, but please confirm the latest rules before you travel." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
            { question: "Do your drivers speak English?", answer: "Yes. English-speaking drivers are available on our cross-border routes. Mention it when you book." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Dubai to Riyadh", href: "/routes/dubai-to-riyadh" },
            { label: "Riyadh Airport to Dubai", href: "/routes/riyadh-airport-to-dubai" },
            { label: "Riyadh Taxi Service", href: "/locations/riyadh" },
        ],
    },
    {
        slug: "abu-dhabi-to-riyadh-airport",
        title: "Abu Dhabi to Riyadh Airport Taxi | Direct to KKIA (RUH)",
        description: "Private taxi from Abu Dhabi straight to King Khalid International Airport (RUH), Riyadh, via the Ghuwaifat (UAE) / Al Batha (Saudi) border. About 880 km, 9 - 10 hours (incl. border). Fixed price, card or cash.",
        h1: "Abu Dhabi to Riyadh Airport Taxi",
        distance: "About 880 km",
        duration: "9 - 10 hours (incl. border)",
        content: "Catching a flight from Riyadh? We pick you up from any hotel, home or office in Abu Dhabi and drive you directly to King Khalid International Airport (RUH), dropping you at the terminal for your flight. The route crosses the Ghuwaifat (UAE) / Al Batha (Saudi) border, and your driver guides you through the exit and entry checks. The trip is about 880 km and usually takes 9 - 10 hours (incl. border), depending on border queues. Share your flight time when you book and we will plan a departure time with enough buffer for the border and airport check-in. Private vehicle only, fixed price agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "From 3,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Abu Dhabi to Riyadh Airport?", answer: "About 880 km, which usually takes 9 - 10 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "How early should I leave Abu Dhabi for my flight?", answer: "Allow the full drive time plus at least 3 hours for the border and airport check-in. Share your flight details and we will suggest a pickup time." },
            { question: "Which border do you cross?", answer: "We cross at Ghuwaifat on the UAE side and Al Batha on the Saudi side, the main land border between the UAE and Saudi Arabia." },
            { question: "Do I need a visa to enter Saudi Arabia?", answer: "GCC nationals enter with their national ID. Other nationalities need a valid Saudi visa, such as the tourist eVisa or visa on arrival where eligible. Share your nationality when booking and we will advise, but please confirm the latest rules before you travel." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
            { question: "Do your drivers speak English?", answer: "Yes. English-speaking drivers are available on our cross-border routes. Mention it when you book." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Abu Dhabi to Riyadh", href: "/routes/abu-dhabi-to-riyadh" },
            { label: "Riyadh Airport to Abu Dhabi", href: "/routes/riyadh-airport-to-abu-dhabi" },
            { label: "Riyadh Taxi Service", href: "/locations/riyadh" },
        ],
    },
    {
        slug: "kuwait-to-riyadh-airport",
        title: "Kuwait to Riyadh Airport Taxi | Direct to KKIA (RUH)",
        description: "Private taxi from Kuwait straight to King Khalid International Airport (RUH), Riyadh, via the Kuwait–Saudi border. About 640 km, 7 - 8 hours (incl. border). Fixed price, card or cash.",
        h1: "Kuwait to Riyadh Airport Taxi",
        distance: "About 640 km",
        duration: "7 - 8 hours (incl. border)",
        content: "Catching a flight from Riyadh? We pick you up from Kuwait City, Salmiya, Hawally, Fahaheel or anywhere in Kuwait and drive you directly to King Khalid International Airport (RUH), dropping you at the terminal for your flight. The route crosses the Kuwait–Saudi border, and your driver guides you through the exit and entry checks. The trip is about 640 km and usually takes 7 - 8 hours (incl. border), depending on border queues. Share your flight time when you book and we will plan a departure time with enough buffer for the border and airport check-in. Private vehicle only, fixed price agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Kuwait to Riyadh Airport?", answer: "About 640 km, which usually takes 7 - 8 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "How early should I leave Kuwait for my flight?", answer: "Allow the full drive time plus at least 3 hours for the border and airport check-in. Share your flight details and we will suggest a pickup time." },
            { question: "Which border do you cross?", answer: "We cross at Al Salmi (Kuwait) / Al Raqai (Saudi) via Hafr Al Batin, or at Nuwaiseeb / Al Khafji via the Eastern Province, whichever is faster on the day." },
            { question: "Do I need a visa to enter Saudi Arabia?", answer: "GCC nationals enter with their national ID. Other nationalities need a valid Saudi visa, such as the tourist eVisa or visa on arrival where eligible. Share your nationality when booking and we will advise, but please confirm the latest rules before you travel." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
            { question: "Do your drivers speak English?", answer: "Yes. English-speaking drivers are available on our cross-border routes. Mention it when you book." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Kuwait to Riyadh", href: "/routes/kuwait-to-riyadh" },
            { label: "Riyadh Airport to Kuwait", href: "/routes/riyadh-airport-to-kuwait" },
            { label: "Riyadh Taxi Service", href: "/locations/riyadh" },
        ],
    },
    {
        slug: "bahrain-airport-to-riyadh",
        title: "Bahrain Airport to Riyadh Taxi | BAH to Riyadh by Private Car",
        description: "Private taxi from Bahrain International Airport (BAH) to Riyadh with meet and greet in arrivals and flight tracking. About 470 km, 4.5 - 5 hours (incl. causeway), via the King Fahd Causeway. Fixed price, card or cash.",
        h1: "Bahrain Airport to Riyadh Taxi",
        distance: "About 470 km",
        duration: "4.5 - 5 hours (incl. causeway)",
        content: "Landing at Bahrain International Airport (BAH) and heading to Riyadh? Your driver tracks your flight and meets you in arrivals with a name sign, then drives you directly to your home, hotel or office in Riyadh. The route crosses the King Fahd Causeway, and your driver guides you through the exit and entry checks. The trip is about 470 km and usually takes 4.5 - 5 hours (incl. causeway), depending on border queues. Private vehicle only, fixed price agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 1,250 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "From 1,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Bahrain Airport to Riyadh?", answer: "About 470 km, which usually takes 4.5 - 5 hours (incl. causeway). Border waiting times vary with the season, weekends and time of day." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Do you cross the King Fahd Causeway?", answer: "Yes. We cross the King Fahd Causeway, the bridge linking Bahrain with Saudi Arabia. Exit and entry formalities usually take 30 to 60 minutes, longer on Thursday and Friday evenings." },
            { question: "Do I need a visa to enter Saudi Arabia?", answer: "GCC nationals enter with their national ID. Other nationalities need a valid Saudi visa, such as the tourist eVisa or visa on arrival where eligible. Share your nationality when booking and we will advise, but please confirm the latest rules before you travel." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
            { question: "Do your drivers speak English?", answer: "Yes. English-speaking drivers are available on our cross-border routes. Mention it when you book." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Bahrain to Riyadh", href: "/routes/bahrain-to-riyadh" },
            { label: "Riyadh to Bahrain Airport", href: "/routes/riyadh-to-bahrain-airport" },
            { label: "Riyadh Taxi Service", href: "/locations/riyadh" },
        ],
    },
    {
        slug: "doha-airport-to-riyadh",
        title: "Doha Airport to Riyadh Taxi | DOH to Riyadh by Private Car",
        description: "Private taxi from Hamad International Airport (DOH) to Riyadh with meet and greet in arrivals and flight tracking. About 600 km, 6 - 7 hours (incl. border), via the Abu Samra (Qatar) / Salwa (Saudi) border. Fixed price, card or cash.",
        h1: "Doha Airport to Riyadh Taxi",
        distance: "About 600 km",
        duration: "6 - 7 hours (incl. border)",
        content: "Landing at Hamad International Airport (DOH) and heading to Riyadh? Your driver tracks your flight and meets you in arrivals with a name sign, then drives you directly to your home, hotel or office in Riyadh. The route crosses the Abu Samra (Qatar) / Salwa (Saudi) border, and your driver guides you through the exit and entry checks. The trip is about 600 km and usually takes 6 - 7 hours (incl. border), depending on border queues. Private vehicle only, fixed price agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "GMC Yukon / Chevrolet Tahoe", price: "From 2,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Mid-size SUV", price: "From 1,500 SAR", capacity: "4 Pax", luggage: "3 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Doha Airport to Riyadh?", answer: "About 600 km, which usually takes 6 - 7 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Which border do you cross?", answer: "We cross at Abu Samra on the Qatari side and Salwa on the Saudi side, the only land border between Qatar and Saudi Arabia." },
            { question: "Do I need a visa to enter Saudi Arabia?", answer: "GCC nationals enter with their national ID. Other nationalities need a valid Saudi visa, such as the tourist eVisa or visa on arrival where eligible. Share your nationality when booking and we will advise, but please confirm the latest rules before you travel." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
            { question: "Do your drivers speak English?", answer: "Yes. English-speaking drivers are available on our cross-border routes. Mention it when you book." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Doha to Riyadh", href: "/routes/doha-to-riyadh" },
            { label: "Riyadh to Doha Airport", href: "/routes/riyadh-to-doha-airport" },
            { label: "Riyadh Taxi Service", href: "/locations/riyadh" },
        ],
    },
    {
        slug: "dubai-airport-to-riyadh",
        title: "Dubai Airport to Riyadh Taxi | DXB to Riyadh by Private Car",
        description: "Private taxi from Dubai International Airport (DXB) to Riyadh with meet and greet in arrivals and flight tracking. About 1,000 km, 10 - 11 hours (incl. border), via the Ghuwaifat (UAE) / Al Batha (Saudi) border. Fixed price, card or cash.",
        h1: "Dubai Airport to Riyadh Taxi",
        distance: "About 1,000 km",
        duration: "10 - 11 hours (incl. border)",
        content: "Landing at Dubai International Airport (DXB) and heading to Riyadh? Your driver tracks your flight and meets you in arrivals with a name sign, then drives you directly to your home, hotel or office in Riyadh. The route crosses the Ghuwaifat (UAE) / Al Batha (Saudi) border, and your driver guides you through the exit and entry checks. The trip is about 1,000 km and usually takes 10 - 11 hours (incl. border), depending on border queues. On this long journey we plan rest, meal and prayer stops. Private vehicle only, fixed price agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "From 4,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dubai Airport to Riyadh?", answer: "About 1,000 km, which usually takes 10 - 11 hours (incl. border). Border waiting times vary with the season, weekends and time of day." },
            { question: "What if my flight is delayed?", answer: "We track your flight and adjust the pickup time, so the driver is waiting when you land." },
            { question: "Which border do you cross?", answer: "We cross at Ghuwaifat on the UAE side and Al Batha on the Saudi side, the main land border between the UAE and Saudi Arabia." },
            { question: "Do I need a visa to enter Saudi Arabia?", answer: "GCC nationals enter with their national ID. Other nationalities need a valid Saudi visa, such as the tourist eVisa or visa on arrival where eligible. Share your nationality when booking and we will advise, but please confirm the latest rules before you travel." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
            { question: "Do your drivers speak English?", answer: "Yes. English-speaking drivers are available on our cross-border routes. Mention it when you book." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Dubai to Riyadh", href: "/routes/dubai-to-riyadh" },
            { label: "Riyadh to Dubai Airport", href: "/routes/riyadh-to-dubai-airport" },
            { label: "Riyadh Taxi Service", href: "/locations/riyadh" },
        ],
    },
    {
        slug: "doha-to-al-ahsa",
        title: "Doha to Al Ahsa Taxi | Qatar to Hofuf, ~245 km, 3–3.5 Hours",
        description: "Private taxi from Doha to Al Ahsa (Hofuf, Mubarraz) via the Abu Samra / Salwa border. About 245 km, 3 to 3.5 hours. Fixed price, card or cash, WhatsApp booking.",
        h1: "Doha to Al Ahsa Taxi",
        distance: "About 245 km",
        duration: "3 - 3.5 hours (incl. border)",
        content: "Travel from Doha to Al Ahsa in a private car with your own driver. We pick you up from any hotel, home or office in Doha, The Pearl, Lusail or West Bay and drive you to Hofuf, Mubarraz or any address in the Al Ahsa oasis. The route crosses at Abu Samra (Qatar) and Salwa (Saudi Arabia); from Doha to the border is about 95 km, then roughly 150 km to Hofuf. The whole trip usually takes 3 to 3.5 hours including border formalities. Popular with families visiting relatives, business travellers and visitors to the Al Ahsa UNESCO oasis. Fixed price agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How far is Al Ahsa from Doha?", answer: "About 245 km: around 95 km from Doha to the Abu Samra border and about 150 km from Salwa to Hofuf. Allow 3 to 3.5 hours including the border." },
            { question: "Which border do you cross?", answer: "We cross at Abu Samra on the Qatari side and Salwa on the Saudi side, the only land border between Qatar and Saudi Arabia." },
            { question: "Do I need a visa to enter Saudi Arabia?", answer: "GCC nationals enter with their national ID. Other nationalities need a valid Saudi visa, such as the tourist eVisa or visa on arrival where eligible. Share your nationality when booking and we will advise, but please confirm the latest rules before you travel." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
            { question: "Do your drivers speak English?", answer: "Yes. English-speaking drivers are available on our cross-border routes. Mention it when you book." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Al Ahsa to Qatar Border", href: "/routes/al-ahsa-to-qatar" },
            { label: "Doha to Riyadh", href: "/routes/doha-to-riyadh" },
            { label: "Salwa Border Guide", href: "/locations/salwa" },
        ],
    },
    {
        slug: "dubai-to-al-ahsa",
        title: "Dubai to Al Ahsa Taxi | UAE to Hofuf by Private Car",
        description: "Private taxi from Dubai to Al Ahsa (Hofuf, Mubarraz) via the Ghuwaifat / Al Batha border. About 800 km, 8 to 9 hours with stops. Fixed price, card or cash.",
        h1: "Dubai to Al Ahsa Taxi",
        distance: "About 800 km",
        duration: "8 - 9 hours (incl. border)",
        content: "Travel from Dubai to Al Ahsa in a private car with your own driver. We pick you up from any hotel, home or office in Dubai and drive you to Hofuf, Mubarraz or any address in the Al Ahsa governorate. The route runs west through Abu Dhabi emirate to the Ghuwaifat (UAE) / Al Batha (Saudi) border, then on to Al Ahsa. The trip is about 800 km and usually takes 8 to 9 hours including the border and rest, meal and prayer stops. Fixed price agreed on WhatsApp before you travel.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How far is Al Ahsa from Dubai?", answer: "About 800 km by road, which takes 8 to 9 hours including the border crossing and rest stops." },
            { question: "Which border do you cross?", answer: "We cross at Ghuwaifat on the UAE side and Al Batha on the Saudi side, the main land border between the UAE and Saudi Arabia." },
            { question: "Do I need a visa to enter Saudi Arabia?", answer: "GCC nationals enter with their national ID. Other nationalities need a valid Saudi visa, such as the tourist eVisa or visa on arrival where eligible. Share your nationality when booking and we will advise, but please confirm the latest rules before you travel." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
            { question: "Do your drivers speak English?", answer: "Yes. English-speaking drivers are available on our cross-border routes. Mention it when you book." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Al Ahsa to UAE Border", href: "/routes/al-ahsa-to-uae" },
            { label: "Dubai to Riyadh", href: "/routes/dubai-to-riyadh" },
        ],
    },
    {
        slug: "jubail-to-riyadh",
        title: "Jubail to Riyadh Taxi | Private Car from Jubail Industrial City",
        description: "Direct taxi from Jubail Industrial City to Riyadh. About 460 km, 4.5–5 hours. Price per car confirmed before pickup.",
        h1: "Jubail to Riyadh Taxi Service",
        distance: "About 460 km",
        duration: "4.5 - 5 hours",
        content: "We provide specialized private transfers connecting Jubail Industrial City with Riyadh. Ideal for corporate delegates, engineers, and medical travelers requiring a direct, uninterrupted journey to King Khalid Airport (RUH) or Riyadh's business districts like KAFD or King Fahd Medical City. Vehicles range from a Toyota Camry sedan to a Toyota Hiace for groups, subject to availability.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Do you pick up from Jubail Royal Commission compounds?", answer: "Yes, we pick up across Jubail Industrial City and residential compounds. Share a location pin and any gate or access instructions when you book." },
            { question: "How far is Jubail from Riyadh by car?", answer: "Jubail to Riyadh is approximately 460 km and takes 4.5-5 hours by private taxi." }
        ]
    },
    {
        slug: "madinah-to-tabuk",
        title: "Madinah to Tabuk Taxi Service | Intercity Transfer",
        description: "Long-distance taxi from Madinah to Tabuk. Reliable booking for families and individuals traveling the northern route.",
        h1: "Madinah to Tabuk Taxi Transfer",
        distance: "About 620–630 km",
        duration: "6.5 - 8 hours",
        content: "Travel safely along the western route from the Holy City of Madinah straight to Tabuk. Our drivers are trained for ultra-long-haul intercity journeys, ensuring the highest standards of safety, vehicle maintenance, and passenger comfort. This route passes through the stunning Hejaz and Tabuk highland landscapes, making it an impressive journey as well as a practical one. We serve those heading to Tabuk city, NEOM projects, or connections to the northwest.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah to Tabuk?", answer: "The journey is approximately 620–630 km and takes around 6.5–8 hours via the Hejaz highway." },
            { question: "Can I book a Madinah to Tabuk taxi for a group?", answer: "Yes, we have the Hyundai Staria (7 passengers) and GMC Yukon XL (7 passengers) available for group transfers." }
        ]
    },
    {
        slug: "tabuk-to-alula",
        title: "Tabuk to AlUla Taxi | Premium Tourist Transfer",
        description: "Private taxi connecting Tabuk Airport or City with the ancient sites of AlUla. Luxury transfer.",
        h1: "Tabuk to AlUla Taxi Service",
        distance: "About 295–300 km",
        duration: "3.5 - 4.5 hours",
        content: "The easiest way to reach the stunning landscapes and ancient heritage of AlUla from the Tabuk region. Our premium SUVs, such as the GMC Yukon, are perfect for the desert highway, offering maximum comfort and luggage capacity for tourists and VIPs. We pick up from Tabuk City, Prince Sultan Airport (TUU), or any NEOM-area accommodation and drive you directly to AlUla's resorts and heritage sites in approximately 3.5–4.5 hours.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Do you pick up from Tabuk Airport for AlUla?", answer: "Yes, we provide meet and greet from Prince Sultan Airport in Tabuk and drive you directly to any AlUla resort or tour destination." },
            { question: "How long is the drive from Tabuk to AlUla?", answer: "The journey is approximately 295–300 km and takes around 3.5–4.5 hours via the Hejaz highway." }
        ]
    },
    {
        slug: "alula-to-tabuk",
        title: "AlUla to Tabuk Taxi | Heritage Valley to Northwest Gateway — 295–300 km",
        description: "Private taxi from AlUla to Tabuk — 295–300 km northwest via Route 375, 3.5–4.5 hours. Resort pickups, ULH Airport pickups, Tabuk city and TUU Airport drops. Fixed rate.",
        h1: "AlUla to Tabuk Taxi Transfer",
        distance: "About 295–300 km",
        duration: "3.5 - 4.5 hours",
        content: "Private taxi from AlUla to Tabuk — 295–300 km northwest via the Hejaz highway (Route 375). Pickup from any AlUla resort, heritage site, or ULH Airport. Drop to Tabuk city, Tabuk Airport (TUU), or onward to NEOM and the Jordan border. Fixed rate confirmed on WhatsApp.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from AlUla to Tabuk?", answer: "Approximately 295–300 km northwest — about 3.5–4.5 hours via Route 375 (the Hejaz highway north). The drive is straightforward on divided highway with desert scenery." },
            { question: "Can you pick me up from my AlUla resort?", answer: "Yes — we pickup from all AlUla resorts including Habitas, Banyan Tree, Shaden, and Hegra-area camps. Confirm your resort name and preferred departure time when booking." },
            { question: "Can I be dropped at Tabuk Airport (TUU)?", answer: "Yes — we drop at Prince Sultan bin Abdulaziz Airport (TUU) in Tabuk for connecting flights. Confirm your flight time so we plan the AlUla departure accordingly." },
            { question: "Can I continue from Tabuk to NEOM or Jordan?", answer: "Yes — Tabuk is the gateway for NEOM (roughly 150–220 km, depending on destination) and the Halat Ammar border crossing (about 110–120 km). We can extend the AlUla–Tabuk transfer to include an onward leg. Confirm the full itinerary when booking." },
            { question: "Is there a direct flight from AlUla to Tabuk?", answer: "Flights between ULH (AlUla) and TUU (Tabuk) are limited — check current airline schedules. The private taxi at 3.5–4.5 hours is often more practical than the flight connection with airport transfers at both ends." }
        ]
    },
    {
        slug: "taif-to-madinah",
        title: "Taif to Madinah Taxi | Direct Intercity Travel",
        description: "Avoid Makkah traffic with a direct private taxi from Taif to Madinah. Fast and comfortable.",
        h1: "Taif to Madinah Taxi Transfer",
        distance: "430 km",
        duration: "4.5 hours",
        content: "A highly requested route for residents and pilgrims wanting to travel from the high-altitude city of Taif straight to the Prophet's City, bypassing central Makkah traffic. We offer safe, air-conditioned transfers for individuals and large families.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Taif to Madinah?",
                            "answer": "The journey is approximately 430 km and takes around 4.5 hours by private taxi, bypassing central Makkah."
                  },
                  {
                            "question": "Does the Taif to Madinah taxi avoid Makkah?",
                            "answer": "Yes, our route avoids central Makkah traffic, making it faster for non-pilgrims and those without Makkah permits."
                  },
                  {
                            "question": "What vehicles are available for the Taif to Madinah route?",
                            "answer": "We offer Toyota Camry for individuals and Toyota Hiace or GMC Yukon for families and groups."
                  }
        ]
    },
    {
        slug: "jeddah-to-al-baha",
        title: "Jeddah to Al Baha Taxi | Mountain Region Transfer",
        description: "Private transfer from Jeddah Airport to the cooler climates of Al Baha. Secure mountain driving experts.",
        h1: "Jeddah to Al Baha Taxi Service",
        distance: "390 km",
        duration: "4.5 hours",
        content: "Whether arriving at King Abdulaziz Airport (JED) or leaving from central Jeddah, our experienced mountain drivers provide a safe ascent to the scenic city of Al Baha. Trust our well-maintained vehicles for the challenging terrain and long highway stretch.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Jeddah to Al Baha?",
                            "answer": "The journey is approximately 390 km and takes around 4.5 hours, including the mountain ascent into Al Baha."
                  },
                  {
                            "question": "Is the mountain road to Al Baha safe?",
                            "answer": "Yes, our drivers are experienced on the Al Baha mountain highway and prioritize safety on all winding roads."
                  },
                  {
                            "question": "Do you pick up from Jeddah Airport for Al Baha?",
                            "answer": "Yes, we provide meet and greet from King Abdulaziz Airport for direct transfer to Al Baha."
                  }
        ]
    },
    {
        slug: "jeddah-to-riyadh",
        title: "Jeddah to Riyadh Taxi | VIP Intercity Transfer",
        description: "Private VIP taxi from Jeddah to Riyadh. Skip the airport and travel in luxury across Saudi Arabia.",
        h1: "Jeddah to Riyadh Taxi Service",
        distance: "950 km",
        duration: "9 - 10 hours",
        content: "Travel across the Kingdom between the commercial hub of Jeddah and the capital, Riyadh. Our ultra-long-distance taxi service utilizes premium GMC Yukons to ensure pure comfort over the 950km journey. Perfect for families moving between cities or executives taking the scenic route.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Jeddah to Riyadh?",
                            "answer": "The journey is approximately 950 km and takes 9–10 hours by private taxi."
                  },
                  {
                            "question": "Why choose a taxi over flying from Jeddah to Riyadh?",
                            "answer": "A private taxi offers door-to-door convenience without airport queues, perfect for families with heavy luggage."
                  },
                  {
                            "question": "Is a rest stop included on the Jeddah to Riyadh journey?",
                            "answer": "Yes, our driver will make scheduled rest, prayer, and refreshment stops during the journey."
                  }
        ]
    },
    {
        slug: "riyadh-to-abha",
        title: "Riyadh to Abha Taxi | Premium Mountain Transfer",
        description: "Book a direct taxi from Riyadh to the beautiful mountains of Abha. Safe and reliable chauffeurs.",
        h1: "Riyadh to Abha Taxi Service",
        distance: "950–970 km",
        duration: "10 - 12 hours",
        content: "Escape the heat of the capital and travel to the cool mountain heights of Abha. Our drivers are highly experienced in long-haul driving and mountain terrain, making your 1000+ kilometer journey safe, smooth, and incredibly relaxing.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Riyadh to Abha?",
                            "answer": "The journey is approximately 950–970 km and takes 10–12 hours, including the scenic mountain ascent to Abha."
                  },
                  {
                            "question": "What is the best vehicle for Riyadh to Abha?",
                            "answer": "We recommend the GMC Yukon for this long-haul mountain route — maximum comfort and space."
                  },
                  {
                            "question": "Does the Riyadh to Abha taxi make stops along the way?",
                            "answer": "Yes, our driver will make prayer, comfort, and meal stops during this long-haul journey."
                  }
        ]
    },
    {
        slug: "dammam-to-madinah",
        title: "Dammam to Madinah Taxi | VIP Pilgrim Transport",
        description: "Direct taxi from Dammam and Al Khobar to Madinah. Comfortable travel for Ziyarat directly from the Eastern Province.",
        h1: "Dammam to Madinah Taxi Transfer",
        distance: "1,200 km",
        duration: "12 hours",
        content: "A direct long-distance route connecting the Eastern Province to the Prophet's City. Skip the hassle of connecting flights; enjoy door-to-door service from Dammam or Khobar straight to your Madinah hotel with extensive luggage space available.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Dammam to Madinah?",
                            "answer": "The journey is approximately 1,200 km and takes around 12 hours by private taxi."
                  },
                  {
                            "question": "Is the Dammam to Madinah taxi good for Umrah?",
                            "answer": "Yes, this is a popular pilgrim route. We offer door-to-door service from your Dammam home to your Madinah hotel."
                  },
                  {
                            "question": "What vehicles can handle Dammam to Madinah luggage?",
                            "answer": "We recommend the GMC Yukon XL or Hyundai Staria for their large boot space on this long-distance route."
                  }
        ]
    },
    {
        slug: "qassim-to-makkah",
        title: "Qassim to Makkah Taxi | Buraidah & Unaizah Umrah Transfer, ~740–930 km",
        description: "Private taxi from Al Qassim (Buraidah, Unaizah, Ar Rass) to your Makkah hotel. About 740–930 km, 8.5–10 hours of driving, Miqat stop for Ihram. Fixed price, card or cash.",
        h1: "Qassim to Makkah Taxi Service",
        distance: "About 740–930 km",
        duration: "8.5 - 10 hours (driving)",
        content: "Travelling from Al Qassim for Umrah? We drive you from Buraidah, Unaizah, Ar Rass or any Qassim town straight to your hotel in Makkah. The distance is about 740 to 930 km depending on your pickup town and the road taken, with about 8.5 to 10 hours of driving before stops with prayer and rest stops. Your driver stops at the Miqat on your route so you can enter Ihram before reaching the Haram. Choose a Camry for up to 4 passengers, or a GMC Yukon XL or Hyundai Staria for families with luggage. Long overnight trips can be arranged with two drivers on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How far is Qassim from Makkah?", answer: "About 740 to 930 km: roughly 740–750 km from Ar Rass and 820–930 km from Buraidah depending on the highway, with Unaizah in between. Your exact route is confirmed when you book." },
            { question: "How long is the drive from Qassim to Makkah?", answer: "About 8.5 to 10 hours of driving depending on your pickup town and route, plus time for prayer, meal and Miqat stops." },
            { question: "Will the driver stop at the Miqat?", answer: "Yes. The driver stops at the Miqat on your route so you can change into Ihram and pray before continuing to Makkah. Tell us when booking if you are travelling for Umrah." },
            { question: "Can I book a return trip or a Makkah to Madinah leg?", answer: "Yes. Many Qassim families book Qassim to Makkah, then Makkah to Madinah, and back to Qassim. Ask for a multi-leg quote on WhatsApp." },
            { question: "Can you pick up from Qassim Airport?", answer: "Yes. We pick up from Prince Naif bin Abdulaziz Airport (ELQ) in Buraidah as well as homes and hotels anywhere in Al Qassim." },
            { question: "Can I pay by card?", answer: "Yes. We accept card payments as well as cash (SAR)." },
        ],
        showPilgrimTips: true,
        contextualLinks: [
            { label: "Buraidah Taxi", href: "/locations/buraidah" },
            { label: "Makkah to Madinah", href: "/routes/makkah-to-madinah" },
            { label: "Umrah Taxi Service", href: "/services/umrah-taxi" },
        ],
    },
    {
        slug: "dammam-to-riyadh",
        title: "Dammam to Riyadh Taxi | Private Car, Door to Door",
        description: "Private taxi from Dammam or King Fahd Airport directly to Riyadh. About 400 km, around 4 hours. Sedan from SAR 500.",
        h1: "Dammam to Riyadh Taxi Service",
        distance: "About 400 km",
        duration: "4 hours",
        content: "The reverse route of one of Saudi Arabia's busiest business corridors. Whether returning from a business trip in Dammam to Riyadh, or traveling from Eastern Province to King Khalid Airport, we offer private door-to-door cars — one way, same-day return or a return on another day.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 500 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Dammam to Riyadh?",
                            "answer": "The journey is approximately 400 km and takes around 4 hours by private taxi."
                  },
                  {
                            "question": "Do you pick up from King Fahd International Airport in Dammam?",
                            "answer": "Yes, we can collect you at DMM Airport and drive directly to Riyadh. Share your flight number when you book."
                  },
                  {
                            "question": "Can I be dropped at Riyadh Airport?",
                            "answer": "Yes, we drop off at King Khalid International Airport (RUH) and all Riyadh destinations."
                  }
        ]
    },
    {
        slug: "riyadh-to-neom-city",
        title: "Riyadh to Neom City Taxi | Mega Project Corporate Transfer",
        description: "Book a long-distance private taxi from Riyadh to Neom City. VIP transport for executives and engineers.",
        h1: "Riyadh to Neom City Taxi Service",
        distance: "1,500 km",
        duration: "14 - 15 hours",
        content: "Our most exclusive ultra-long-haul service. We transport VIP guests, engineers, and corporate teams directly from Riyadh to the heart of the Neom City mega-project. Experience business-class road travel in our GMC Yukon XL.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
                  {
                            "question": "How long is the drive from Riyadh to NEOM?",
                            "answer": "The journey is approximately 1,500 km and takes 14–15 hours. We recommend an overnight rest stop for VIP passengers."
                  },
                  {
                            "question": "What vehicle is used for the Riyadh to NEOM transfer?",
                            "answer": "We exclusively use the GMC Yukon XL for this ultra-long-haul executive route."
                  },
                  {
                            "question": "Can I book a Riyadh to NEOM transfer for a corporate team?",
                            "answer": "Yes, we specialize in corporate and executive transfers to NEOM and can accommodate multiple vehicles for delegations."
                  }
        ]
    },
    {
        slug: "dammam-airport-to-makkah",
        title: "Dammam Airport (DMM) to Makkah Taxi | Direct Long-Distance Transfer",
        description: "Private taxi from King Fahd International Airport (DMM), Dammam to Makkah. Comfortable door-to-door service for Umrah pilgrims and families.",
        h1: "Dammam Airport to Makkah Taxi Transfer",
        distance: "1,250 km",
        duration: "12 - 13 hours",
        content: "Arriving at King Fahd International Airport (DMM) and heading directly to Makkah for Umrah? We provide dedicated private taxi transfers from Dammam Airport all the way to your hotel in Makkah — whether that's the Clock Tower, Ajyad, or Aziziyah area. Our experienced long-haul drivers ensure maximum comfort throughout the 12+ hour journey with modern, spacious vehicles. Avoid connecting flights and go straight to the Holy City from the moment you land. Stops for prayer, meals, and rest are accommodated at your request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
            { vehicle: "Toyota Coaster", price: "Get Quote", capacity: "17 Pax", luggage: "15 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Dammam Airport to Makkah?", answer: "The journey is approximately 1,250 km and takes around 12-13 hours. Our drivers are experienced in long-haul driving and ensure rest stops along the way." },
            { question: "Do you provide pickup from King Fahd Airport (DMM) arrivals?", answer: "Yes, our driver will meet you at the arrivals hall with a name sign. We track your flight to adjust for any delays at no extra charge." },
            { question: "Can we stop for prayer and meals?", answer: "Absolutely. Your driver will accommodate breaks for Salah, meals, and rest at convenient stops along the route." }
        ]
    },
    {
        slug: "dammam-airport-to-madinah",
        title: "Dammam Airport to Madinah Taxi | VIP Pilgrim Transfer",
        description: "Direct private taxi from King Fahd International Airport (DMM) Dammam to Madinah. Comfortable transfer for Umrah groups and families.",
        h1: "Dammam Airport to Madinah Taxi Service",
        distance: "1,200 km",
        duration: "11 - 12 hours",
        content: "Starting your Umrah or Ziyarat journey from Dammam Airport and heading to the City of the Prophet? We offer a premium direct taxi service from King Fahd International Airport (DMM) straight to your hotel in Madinah, near Masjid Nabawi. Our long-distance fleet consists of spacious, well-maintained vehicles that ensure a comfortable overnight or daytime journey. No transfers, no waiting — just direct, private, door-to-door service.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "Is this a direct route from Dammam to Madinah?", answer: "Yes, this is a fully private, non-stop transfer. There are no shared passengers or detours — only prayer and meal breaks you request." },
            { question: "How do I book a taxi from Dammam Airport to Madinah?", answer: "Simply WhatsApp us your flight details and hotel address in Madinah. We confirm your booking and have your driver ready at arrivals." }
        ]
    },
    {
        slug: "makkah-to-dammam",
        title: "Makkah to Dammam Taxi | Long-Distance Intercity Transfer",
        description: "Book a private taxi from Makkah hotel to Dammam or Khobar. Direct 12-hour intercity service for families after Umrah.",
        h1: "Makkah to Dammam Taxi Service",
        distance: "1,250 km",
        duration: "12 - 13 hours",
        content: "Completing your Umrah and heading home to the Eastern Province? We offer a reliable direct taxi from your Makkah hotel (Clock Tower, Aziziyah, or any other area) all the way to Dammam, Khobar, or Dhahran. Our spacious long-haul vehicles are equipped for maximum comfort over this 1,250km journey. Your driver will plan the route with appropriate rest stops.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Coaster", price: "Get Quote", capacity: "17 Pax", luggage: "15 Bags" },
        ],
        faqs: [
            { question: "Do you drop off anywhere in Dammam and Khobar?", answer: "Yes, we provide door-to-door service to any address in Dammam, Al Khobar, or Dhahran." },
            { question: "How much does a taxi from Makkah to Dammam cost?", answer: "Prices vary by vehicle type. WhatsApp us for a competitive and transparent quote before you commit." }
        ]
    },
    {
        slug: "madinah-to-dammam",
        title: "Madinah to Dammam Taxi | Eastern Province Direct Transfer",
        description: "Private taxi from Madinah hotel to Dammam and Al Khobar. Comfortable 11-hour long-distance service after Ziyarat.",
        h1: "Madinah to Dammam Taxi Service",
        distance: "1,200 km",
        duration: "11 - 12 hours",
        content: "Returning to the Eastern Province after visiting Madinah? Our private taxi service covers the full 1,200km from your Madinah hotel directly to your home or office in Dammam, Khobar, or Dhahran. Our vehicles are prepared for long-haul comfort with ample luggage space and experienced drivers who know the route well.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "Can you pick me up from my Madinah hotel?", answer: "Yes, we pick up directly from your hotel lobby in Madinah — including hotels near Masjid Nabawi — at your schedule time." },
            { question: "Do you serve Dhahran and Jubail as well?", answer: "Yes, our Eastern Province drop-off covers Dammam, Al Khobar, Dhahran, Jubail, and surrounding areas." }
        ]
    },
    {
        slug: "jeddah-airport-to-taif",
        title: "Jeddah Airport to Taif Taxi | Direct Mountain Transfer",
        description: "Private taxi from King Abdulaziz Airport (KAIA) Jeddah to Taif. Experienced mountain-road drivers for a safe scenic transfer.",
        h1: "Jeddah Airport to Taif Taxi Service",
        distance: "250 km",
        duration: "2.5 hours",
        content: "Arriving at Jeddah Airport and heading to the Rose City of Taif? Our drivers are specifically experienced in the mountain passes and highways connecting KAIA to Taif. Enjoy a scenic 2.5-hour journey that takes you from the coastal heat of Jeddah to the cool mountain air of Taif. We provide meet and greet service at arrivals with full luggage assistance.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah Airport to Taif?", answer: "The drive takes approximately 2.5 hours via the Al-Hada mountain road or the Taif expressway." },
            { question: "Is the mountain drive to Taif safe?", answer: "Yes. Our drivers are fully experienced with the Al-Hada and Al-Shafa mountain routes and drive these roads regularly." }
        ]
    },
    {
        slug: "taif-to-jeddah-airport",
        title: "Taif to Jeddah Airport Taxi | Reliable Departure Transfer",
        description: "Book a timely taxi from Taif to King Abdulaziz International Airport (KAIA). Professional mountain-route drivers.",
        h1: "Taif to Jeddah Airport Taxi Transfer",
        distance: "250 km",
        duration: "2.5 hours",
        content: "Don't miss your flight from Jeddah! Book our reliable taxi from anywhere in Taif — including Al-Hawiya, Al-Shafa, or central Taif — directly to King Abdulaziz International Airport. We recommend departing at least 4-5 hours before your flight to account for mountain traffic. Our vehicles are punctual, clean, and equipped for family-sized luggage.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How early should I leave Taif for Jeddah Airport?", answer: "We recommend booking a pickup at least 4-5 hours before your flight. Mountain traffic can occasionally add time to the journey." },
            { question: "Do you serve Al-Shafa and Al-Hawiya areas in Taif?", answer: "Yes, we pick up from all residential and resort areas in and around Taif including Al-Shafa, Al-Hawiya, Al-Hada, and central Taif." }
        ]
    },
    {
        slug: "riyadh-to-taif",
        title: "Riyadh to Taif Taxi | Direct Intercity Transfer",
        description: "Private taxi from Riyadh to the mountain city of Taif. Comfortable 8-hour intercity road trip.",
        h1: "Riyadh to Taif Taxi Service",
        distance: "850 km",
        duration: "8 - 9 hours",
        content: "Escape the Riyadh heat and travel to the cooler mountain resort city of Taif. Our private taxis provide a comfortable 8-9 hour journey from any point in Riyadh (including King Khalid Airport) directly to your hotel or residence in Taif, Al-Hawiya, or the Al-Shafa highlands. Our drivers are experienced in both the open highway and mountain road approaches.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "What is the best vehicle for a Riyadh to Taif long trip?", answer: "We recommend the GMC Yukon XL or Hyundai Staria for 4+ passengers to ensure maximum comfort, luggage space, and a smooth highway experience." },
            { question: "Can I book a Riyadh to Taif taxi for a round trip?", answer: "Yes, we offer round-trip bookings with a discount. WhatsApp us to arrange a custom round-trip schedule." }
        ]
    },
    {
        slug: "jeddah-to-tabuk",
        title: "Jeddah to Tabuk Taxi | Northern Saudi Intercity Transfer",
        description: "Long-distance private taxi from Jeddah to Tabuk. Comfortable and safe 14-hour road transfer.",
        h1: "Jeddah to Tabuk Taxi Service",
        distance: "About 950–980 km",
        duration: "10 - 13 hours",
        content: "Traveling from the coastal city of Jeddah to the northern city of Tabuk for business or tourism? Our ultra-long-distance taxi service covers the full 950–980 km with experienced drivers who plan the journey with appropriate rest stops. This is an ideal option for those who prefer to avoid multiple flights and transfers, particularly for large families with significant luggage.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How many hours is Jeddah to Tabuk by car?", answer: "The drive from Jeddah to Tabuk is approximately 950–980 km and takes 13-10–13 hours depending on traffic and rest stops." },
            { question: "Do your drivers handle ultra-long haul journeys like this?", answer: "Absolutely. All our drivers for long-haul routes are specifically screened for endurance, experience on the route, and medical fitness." }
        ]
    },
    {
        slug: "alula-to-jeddah",
        title: "AlUla to Jeddah Taxi | Airport & City Transfer",
        description: "Private taxi from AlUla resorts and airport to Jeddah. Direct long-distance transfer for tourists and business travelers.",
        h1: "AlUla to Jeddah Taxi Service",
        distance: "680 km",
        duration: "7 hours",
        content: "Finished your heritage tour in AlUla and heading to Jeddah? We provide convenient direct private taxis from AlUla's resorts, city center, or AlUla Regional Airport all the way to Jeddah. Whether you need a drop-off at KAIA (Jeddah Airport), a hotel in Al-Balad, or anywhere else in the city, our service is fully door-to-door.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Can you pick me up from an AlUla resort for a Jeddah transfer?", answer: "Yes, we pick up from all AlUla hotels and resorts including Shaden, Habitas, and Banyan Tree, and provide direct transfers to Jeddah." },
            { question: "How long is the drive from AlUla to Jeddah?", answer: "The journey is approximately 680 km and takes around 7 hours via the main highway." }
        ]
    },
    {
        slug: "jeddah-to-alula",
        title: "Jeddah to AlUla Taxi | Heritage Tourism Transfer",
        description: "Private taxi from Jeddah or KAIA Airport to AlUla resorts. Premium tourism transfer for Hegra and Dadan visitors.",
        h1: "Jeddah to AlUla Taxi Service",
        distance: "680 km",
        duration: "7 hours",
        content: "Planning a heritage trip to AlUla straight from Jeddah? We provide a premium private taxi transfer from anywhere in Jeddah or KAIA Airport directly to your AlUla resort or the AlUla city center. Perfect for tourists, photography enthusiasts, and business travelers attending events at the ancient Nabataean sites.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "Is there a direct road from Jeddah to AlUla?", answer: "Yes, the route uses well-maintained Saudi highways. The 7-hour drive is smooth and comfortable in our premium vehicles." },
            { question: "Do you meet guests at Jeddah Airport for AlUla trips?", answer: "Yes, we provide a full meet and greet at KAIA (Jeddah Airport) for all AlUla-bound transfers." }
        ]
    },
    {
        slug: "makkah-to-riyadh",
        title: "Makkah to Riyadh Taxi | Post-Umrah Capital Transfer",
        description: "Book a direct taxi from Makkah to Riyadh after your Umrah. Premium private intercity service.",
        h1: "Makkah to Riyadh Taxi Service",
        distance: "870 km",
        duration: "8 - 9 hours",
        content: "Completed your Umrah in Makkah and ready to return to Riyadh? Our private 8-9 hour taxi transfer takes you directly from your Makkah hotel to any address in Riyadh, including King Khalid Airport (RUH), KAFD, or residential districts. Our spacious vehicles make the long journey comfortable for all family sizes.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How much does a Makkah to Riyadh taxi cost?", answer: "Fares vary based on vehicle type. Contact us on WhatsApp for an instant competitive quote." },
            { question: "Do you drop off at Riyadh Airport (RUH) from Makkah?", answer: "Yes, we provide direct airport drop-offs at King Khalid International Airport from Makkah." }
        ]
    },
    {
        slug: "madinah-to-riyadh",
        title: "Madinah to Riyadh Taxi | Direct Long-Haul Transfer",
        description: "Private taxi from Madinah to Riyadh. Comfortable door-to-door 8-hour intercity service for families and business travelers.",
        h1: "Madinah to Riyadh Taxi Service",
        distance: "870 km",
        duration: "8 - 9 hours",
        content: "Returning to Riyadh from the Prophet's City of Madinah? We provide a seamless direct private taxi covering the 870km route. Your driver will pick you up from any Madinah hotel — from those near Masjid Nabawi to those in the Al-Wurood district — and drop you off at any Riyadh destination, including KAFD, Olaya, or RUH Airport.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah to Riyadh?", answer: "The journey is approximately 870 km and takes 8-9 hours via the main highway." },
            { question: "Can I book a Madinah to Riyadh taxi for an overnight trip?", answer: "Yes, we have experienced drivers for overnight long-haul runs. The vehicle will be comfortable for sleeping passengers." }
        ]
    },
    {
        slug: "riyadh-to-jubail",
        title: "Riyadh to Jubail Taxi | Corporate Industrial Transfer",
        description: "Private taxi from Riyadh to Jubail Industrial City. Reliable executive transport for business travelers and engineers.",
        h1: "Riyadh to Jubail Taxi Service",
        distance: "460 km",
        duration: "4.5 - 5 hours",
        content: "Connecting Riyadh's business districts with the industrial heart of the Eastern Province. Our Riyadh to Jubail executive taxi service is trusted by engineers, contractors, and corporate teams needing reliable, private transport to Jubail Industrial City. We pick up from King Khalid Airport (RUH) or any Riyadh address and deliver you directly to Jubail's Royal Commission or residential compounds.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Do you serve the Jubail Royal Commission area?", answer: "Yes, we drop off at all areas of Jubail Industrial City including the Royal Commission compounds and residential areas." },
            { question: "Can I get a pickup from Riyadh Airport for a Jubail transfer?", answer: "Yes, we offer 24/7 meet and greet service from King Khalid Airport (RUH) for direct Jubail transfers." }
        ]
    },
    {
        slug: "makkah-to-bahrain",
        title: "Makkah to Bahrain Taxi | Cross-Border VIP Transfer",
        description: "Private taxi from Makkah to Manama, Bahrain. Long-distance cross-border transfer via King Fahd Causeway.",
        h1: "Makkah to Bahrain Taxi Service",
        distance: "1,350 km",
        duration: "13 hours",
        content: "Need to travel from Makkah all the way to Bahrain after your Umrah or Hajj? Our ultra-long-haul private taxi service covers the entire 1,350km journey from Makkah directly to Manama, Bahrain, via the King Fahd Causeway. Our drivers are experienced in cross-border procedures. Leave directly from your Makkah hotel and arrive at your Bahrain destination without any hassle.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Is a Makkah to Bahrain taxi journey possible?", answer: "Yes, we handle this ultra-long route regularly for families traveling between the Holy Cities and Bahrain." },
            { question: "How long does it take from Makkah to Bahrain by car?", answer: "The journey is approximately 1,350 km and takes around 13 hours with planned stops." }
        ]
    },
    {
        slug: "madinah-to-bahrain",
        title: "Madinah to Bahrain Taxi | Cross-Border Direct Transfer",
        description: "Private taxi from Madinah to Manama, Bahrain via King Fahd Causeway. Long-distance safe transfer after Ziyarat.",
        h1: "Madinah to Bahrain Taxi Service",
        distance: "1,200 km",
        duration: "12 hours",
        content: "Returning to Bahrain after your Ziyarat in Madinah? We offer a complete door-to-door private taxi from your Madinah hotel directly to any address in Manama or anywhere in Bahrain. Our long-haul drivers handle the 12-hour journey professionally, crossing the King Fahd Causeway border efficiently.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Do your drivers handle the King Fahd Causeway border?", answer: "Yes, our drivers are fully experienced with the Saudi-Bahrain King Fahd Causeway border crossing and all its requirements." },
            { question: "Can I book a return Madinah to Bahrain trip?", answer: "Yes, we offer both one-way and round-trip bookings. WhatsApp us for a round-trip package quote." }
        ]
    },
    {
        slug: "bahrain-to-makkah",
        title: "Bahrain to Makkah Taxi | Cross-Border Umrah Transfer",
        description: "Private taxi from Manama, Bahrain to Makkah. Cross the King Fahd Causeway and arrive at the Holy City directly.",
        h1: "Bahrain to Makkah Taxi Service",
        distance: "1,350 km",
        duration: "13 hours",
        content: "Embarking on Umrah from Bahrain? We offer the most convenient travel option — a private door-to-door taxi from anywhere in Bahrain, crossing the King Fahd Causeway, straight to your Makkah hotel. No airline connections, no airport queues. Our experienced cross-border drivers make the journey safe and spiritually focused.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "Can I book an Umrah taxi from Bahrain to Makkah?", answer: "Yes. We provide 24/7 private taxi from Bahrain to Makkah, including hotel pickup and hotel drop-off." },
            { question: "What documents do I need for the King Fahd Causeway crossing?", answer: "You will need a valid passport and Saudi visa. Our driver will guide you through the border process." }
        ]
    },
    {
        slug: "bahrain-to-madinah",
        title: "Bahrain to Madinah Taxi | Ziyarat Direct Transfer",
        description: "Private taxi from Manama, Bahrain to Madinah. Long-distance Umrah transfer via Saudi border.",
        h1: "Bahrain to Madinah Taxi Service",
        distance: "1,200 km",
        duration: "12 hours",
        content: "Travel from Bahrain directly to the Prophet's Mosque in Madinah for Ziyarat. Our private cross-border taxi picks you up from any location in Bahrain and delivers you to your Madinah hotel near Masjid Nabawi. The King Fahd Causeway crossing is handled smoothly by our experienced drivers, ensuring no disruption to your pilgrimage plans.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How far is it from Bahrain to Madinah by car?", answer: "The distance is approximately 1,200 km including the crossing via the King Fahd Causeway. The journey takes around 12 hours." },
            { question: "Do you provide a pickup from Bahrain airport for Madinah transfers?", answer: "Yes, we provide pickups from Bahrain International Airport for direct Madinah transfers." }
        ]
    },
    {
        slug: "jeddah-to-makkah",
        title: "Jeddah City to Makkah Taxi | Private Hotel Transfer",
        description: "Private taxi from Jeddah hotels or city to Makkah. Fast and hassle-free transfer for Umrah pilgrims.",
        h1: "Jeddah to Makkah Taxi Service",
        distance: "100 km",
        duration: "1 hour 15 minutes",
        content: "Staying in Jeddah and heading to Makkah for Umrah? We provide private taxi transfers from any Jeddah hotel, residence, or the corniche directly to your Makkah hotel. All our drivers are highly familiar with the KAIA highway and avoid congested city roads for the fastest possible journey. 24/7 availability, no hidden fees.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long does it take from Jeddah to Makkah?", answer: "The drive from central Jeddah to Makkah takes approximately 1 hour 15 minutes via the KAIA highway." },
            { question: "Can non-Muslims join the ride?", answer: "For Makkah transfers, only Muslim passengers are allowed as per Saudi regulations. All our drivers confirm passenger eligibility." }
        ]
    },
    {
        slug: "makkah-to-jeddah",
        title: "Makkah to Jeddah City Taxi | Hotel Transfer After Umrah",
        description: "Private taxi from Makkah hotel to Jeddah city hotels, corniche, or shopping districts. Fast post-Umrah transfer.",
        h1: "Makkah to Jeddah City Taxi Service",
        distance: "100 km",
        duration: "1 hour 15 minutes",
        content: "Completed your Umrah and heading to Jeddah for sightseeing, shopping, or to catch a flight? Our private taxi takes you from your Makkah hotel directly to any Jeddah destination including the Corniche, Al-Balad (Old Town), malls, or hotels. Comfortable, air-conditioned vehicles available 24/7.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Can I go from Makkah to Jeddah Corniche after Umrah?", answer: "Yes, we provide drop-offs anywhere in Jeddah including the Corniche, Al-Balad, malls, and all hotel districts." }
        ]
    },
    {
        slug: "makkah-to-taif",
        title: "Makkah to Taif Taxi | Mountain Resort Transfer",
        description: "Private taxi from Makkah hotel to Taif. Scenic mountain transfer after Umrah for families visiting the Rose City.",
        h1: "Makkah to Taif Taxi Service",
        distance: "90 km",
        duration: "1.5 hours",
        content: "After completing Umrah in Makkah, many pilgrims take a short trip to the beautiful mountain city of Taif. We provide comfortable and reliable private taxis from your Makkah hotel to Taif, Al-Hawiya, or Al-Shafa highlands. Enjoy the scenic drive through the mountains as temperatures drop and the scenery transforms.",
        pricingNote: "Prices shown are for a Makkah–Taif return trip (there and back the same day). One-way trips are quoted on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 500 SAR", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "5 Bags" },
        ],
        faqs: [
            { question: "How far is Taif from Makkah?", answer: "Taif is approximately 90 km from Makkah and the drive takes around 1.5 hours via the mountain highway." },
            { question: "Can we stop at cable car or any Taif attraction?", answer: "Yes, your driver can plan stops along the way including Al-Hada cable car and any Taif attraction you wish to visit." }
        ]
    },
    {
        slug: "taif-to-makkah",
        title: "Taif to Makkah Taxi | Direct Umrah Transfer",
        description: "Book a private taxi from Taif to Makkah. Smooth mountain-to-city transfer for pilgrims and residents.",
        h1: "Taif to Makkah Taxi Service",
        distance: "90 km",
        duration: "1.5 hours",
        content: "Heading from the cool heights of Taif to Makkah for Umrah or Hajj? Our experienced mountain-route drivers provide a safe and smooth 1.5-hour transfer from any location in Taif — including Al-Shafa, Al-Hawiya, or central Taif — directly to your Makkah hotel. 24/7 availability for your Miqat-timing needs.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "Can I book a Taif to Makkah taxi at midnight?", answer: "Yes, we operate 24/7 and can accommodate late-night or early-morning pickups from Taif to Makkah for Fajr Umrah." },
            { question: "Is Taif a Miqat point?", answer: "Yes, Al-Sa'adiyah (near Taif) is one of the designated Miqat points for pilgrims entering Ihram from the eastern direction." }
        ]
    },
    {
        slug: "riyadh-to-jeddah",
        title: "Riyadh to Jeddah Taxi | Private Car Service — 950km Direct Transfer",
        description: "Book a private taxi from Riyadh to Jeddah. 950km direct transfer via King Abdulaziz Highway — fixed rate, no stops, door-to-door. Ideal for business travel and families. 24/7 WhatsApp booking.",
        h1: "Riyadh to Jeddah Private Taxi — 950km Direct Transfer",
        distance: "950 km",
        duration: "9–10 hours",
        content: "The Riyadh to Jeddah corridor is one of Saudi Arabia's most-travelled intercity routes, connecting the Kingdom's capital to its commercial and cultural gateway on the Red Sea. Our private taxi covers the full 950km via King Abdulaziz Highway (Route 40), passing through the Taif highlands, with a comfortable rest and prayer stop at a well-lit service station mid-route. Whether you are travelling for business to Jeddah's Al-Hamdaniyah district, catching a flight from King Abdulaziz International Airport (KAIA), or visiting family in North Jeddah, we offer a door-to-door, fixed-rate service that eliminates the hassle of stopovers and schedule uncertainty. Choose from a premium Camry for solo or couple travel, a GMC Yukon XL for families with heavy luggage, or a Toyota Staria for groups. All vehicles are 2022–2025 model year, fully air-conditioned, and equipped for long-distance comfort. Departure from anywhere in Riyadh — King Abdullah Financial District (KAFD), Olaya, Diplomatic Quarter, or directly from King Khalid International Airport (KKIA/RUH) for connecting passengers.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 1,500 SAR", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "From 2,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long does the Riyadh to Jeddah drive take by private taxi?", answer: "The Riyadh to Jeddah journey is approximately 950km and takes 9–10 hours via King Abdulaziz Highway (Route 40). We include one scheduled rest and prayer stop. Departure time and traffic conditions can affect the arrival window by 30–60 minutes." },
            { question: "What is the price of a taxi from Riyadh to Jeddah?", answer: "We provide fixed-rate quotes agreed in full before you travel — the price on WhatsApp is the exact amount you pay. Fares depend on the vehicle type (Camry, Yukon XL, or Hiace) and your specific pickup and drop-off addresses. Message us on WhatsApp for an instant quote." },
            { question: "Can I book a taxi from Riyadh Airport (KKIA) to Jeddah Airport (KAIA)?", answer: "Yes. We provide airport-to-airport transfers from King Khalid International Airport in Riyadh directly to King Abdulaziz International Airport in Jeddah. This is popular for passengers with connecting journeys or whose schedules don't align with flight times. Provide both flight numbers and we coordinate both pickups." },
            { question: "Which highway connects Riyadh to Jeddah?", answer: "The primary route is King Abdulaziz Highway (Route 40), which runs west from Riyadh to Jeddah via the Taif bypass. The total distance is approximately 950km. Our drivers are experienced on this long-haul corridor and know the best rest stop locations." },
            { question: "Is the Riyadh to Jeddah road safe at night?", answer: "Yes. Route 40 is a modern dual carriageway with lighting and petrol station facilities throughout. Our drivers are specifically selected for long-distance intercity routes and are not permitted to drive more than their regulated hours without a rest stop." },
            { question: "Can I book a Riyadh to Jeddah taxi for a large group?", answer: "Yes. For groups of 8 or more, we can arrange multiple vehicles or a Toyota Hiace (11 seats). We can coordinate convoy-style travel so the group arrives together. Contact us on WhatsApp for multi-vehicle group quotes." },
            { question: "Is there a faster way from Riyadh to Jeddah than a taxi?", answer: "Riyadh to Jeddah flights take approximately 1.5 hours, but when you add airport check-in (2hrs early), baggage claim, and transfers to/from both airports, the total door-to-door time for short-notice travel is often comparable to a private taxi — especially for families. A taxi also offers no luggage restrictions and no schedule dependency." }
        ]
    },
    {
        slug: "riyadh-to-madinah",
        title: "Riyadh to Madinah Taxi | Private Umrah & Ziyarat Transfer — 840km",
        description: "Book a trusted private taxi from Riyadh to Madinah (Al Madinah Al Munawwarah). 840km door-to-door transfer for Umrah pilgrims and Ziyarat visits — fixed rate, 24/7, WhatsApp booking. No pre-payment.",
        h1: "Riyadh to Madinah Private Taxi — Umrah & Ziyarat Transfer",
        distance: "840 km",
        duration: "8–9 hours",
        content: "Travelling from Riyadh to the Prophet's City — Al Madinah Al Munawwarah — is a journey of faith and intention. Our private taxi covers the 840km route via the Riyadh–Madinah Expressway (Route 60/65), passing through the central Najd plateau and into the Hejaz region. This is the preferred mode of travel for families and Umrah groups from Riyadh who want to arrive directly at their Madinah hotel — whether in the Central Area (Al Markaziyah), near Masjid Al-Nabawi, or in the outer residential zones — without transfers or shared schedules. We include scheduled prayer and rest stops on this long-distance route, and all drivers are trained for overnight intercity travel. Departures available from any Riyadh district: King Abdullah Financial District (KAFD), Olaya, Diplomatic Quarter, King Khalid International Airport (RUH), or any hotel. Drop-off at all Madinah hotels, Prince Mohammad Bin Abdulaziz Airport (MED), or the Haramain High Speed Railway Station.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Madinah by private taxi?", answer: "The Riyadh to Madinah journey is approximately 840km and takes 8–9 hours via Route 65. We include scheduled prayer and rest stops. For overnight travel (recommended to avoid daytime heat), we recommend departing after Isha prayer and arriving in Madinah before Fajr." },
            { question: "Can I book a Riyadh to Madinah taxi for Umrah?", answer: "Yes — this is one of our most requested routes for Riyadh-based pilgrims performing Umrah. We provide direct, door-to-door transfer from your Riyadh address to your Madinah hotel. Families with children, elderly pilgrims, and those with heavy luggage find a private taxi far more comfortable than the bus or train alternatives." },
            { question: "What is the cheapest way to travel from Riyadh to Madinah?", answer: "The SAPTCO bus is the cheapest option at approximately SAR 100–150 per person. The Haramain Train from Riyadh's King Abdulaziz Station connects via Qassim but is not a direct Riyadh–Madinah service. A private taxi is priced per vehicle, making it cost-effective for families of 4–7 when split per head." },
            { question: "Can I be dropped off directly at Masjid Al-Nabawi in Madinah?", answer: "Our drivers drop you at the closest permitted vehicle access point to your specific hotel in Madinah. If your hotel is within the Markaziyah zone near the Prophet's Mosque, you will be within a very short walk of the mosque entrance." },
            { question: "Is there a Riyadh to Madinah train?", answer: "There is no direct train from Riyadh to Madinah currently. The Haramain High Speed Rail connects Madinah to Makkah, Jeddah, and KAEC — but not directly to Riyadh. A private taxi remains the most direct, flexible door-to-door option from Riyadh." },
            { question: "Can you pick me up from King Khalid Airport (KKIA) and drop me at Madinah Airport (MED)?", answer: "Yes. We provide airport-to-airport transfers between KKIA (RUH) in Riyadh and Prince Mohammad Bin Abdulaziz Airport (MED) in Madinah. We track both flights and coordinate departure timing accordingly." },
            { question: "What time should I depart Riyadh to reach Madinah before Fajr?", answer: "For Fajr timing in Madinah, we recommend departing Riyadh no later than 10pm. A 9-hour drive with one rest stop brings you to Madinah around 7am. For overnight Umrah departures, many pilgrims choose to leave after Isha prayer (approx. 9:30–10pm) to arrive fresh for morning prayers at Masjid Al-Nabawi." }
        ]
    },
    {
        slug: "riyadh-to-khobar",
        title: "Riyadh to Al Khobar Taxi | Private Transfer to Eastern Province — 400km",
        description: "Book a private taxi from Riyadh to Al Khobar, Saudi Arabia. 400km direct transfer via Route 40 — Aramco HQ, Al Khobar Corniche, King Fahad Causeway access. Fixed rate, 24/7, WhatsApp booking.",
        h1: "Riyadh to Al Khobar Private Taxi — Eastern Province Transfer",
        distance: "400 km",
        duration: "4–4.5 hours",
        content: "The Riyadh to Al Khobar route is one of the Kingdom's primary business corridors, connecting the capital to the heart of the Eastern Province — home to Saudi Aramco, the King Fahad Causeway gateway to Bahrain, the Al Khobar Corniche, and the twin city of Dammam. Our private taxi covers the full 400km via King Abdulaziz Highway (Route 40), with no stops required. This route is popular among business travellers commuting between Riyadh's KAFD or King Fahad Road and Al Khobar's Aramco compound, Half Moon Bay, Prince Turki Road, and Thuqbah district. For families, the Al Khobar area is the Eastern Province's most vibrant commercial hub — and a private taxi with no luggage limits is far more comfortable than the SAPTCO bus. We can also extend any Al Khobar transfer to Dammam, Dhahran, Bahrain (King Fahad Causeway), Jubail, or Ras Tanura at no extra coordination cost — simply message us your final destination.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long does it take to drive from Riyadh to Al Khobar?", answer: "The Riyadh to Al Khobar drive is approximately 400km and takes 4–4.5 hours via King Abdulaziz Highway (Route 40) under normal traffic conditions. No rest stop is required on this route, though we can make a brief fuel stop if needed." },
            { question: "What is the price of a Riyadh to Al Khobar taxi?", answer: "We provide fixed-rate quotes via WhatsApp before you travel. The fare depends on your vehicle choice (Camry or Yukon XL) and exact pickup/drop-off addresses in Riyadh and Al Khobar. Message us for an instant quote — the number you receive is the exact amount you pay." },
            { question: "Can I book a Riyadh to Al Khobar taxi for Aramco business travel?", answer: "Yes. We have significant experience serving corporate clients travelling between Riyadh and the Saudi Aramco compound in Dhahran/Al Khobar. We provide meet & greet at KKIA, professional drivers, and can arrange corporate account billing for regular routes." },
            { question: "Is Al Khobar the same as Dammam?", answer: "Al Khobar and Dammam are separate cities located approximately 20km apart in the Eastern Province. We serve both — if your final destination is Dammam, Dhahran, or anywhere in the Eastern Province including Jubail, we can route your transfer accordingly. Simply mention your exact address when booking." },
            { question: "Can the Riyadh to Al Khobar taxi continue to Bahrain?", answer: "Yes. Many passengers request a Riyadh–Al Khobar–Bahrain transfer in a single booking. We can take you across the King Fahad Causeway to Manama, Bahrain. Cross-border passengers need a valid Saudi exit permit and Bahraini entry visa. We handle the crossing paperwork coordination." },
            { question: "Is there an alternative to a taxi for Riyadh to Al Khobar?", answer: "Saudi Railways (SAR) operates a Riyadh–Dammam train that stops near Al Khobar (Hadiqa Station). The journey takes 3.5 hours but requires transit to/from both stations. A private taxi provides door-to-door service with no station transfers, no luggage restrictions, and 24/7 departure flexibility — making it the preferred option for business travel and families." }
        ]
    }
,
    {
        slug: "khobar-to-riyadh",
        title: "Al Khobar to Riyadh Taxi | Private Transfer Eastern Province to Capital — 400km",
        description: "Book a private Al Khobar to Riyadh taxi. Fixed rate, door-to-door, 4–4.5 hours via Route 40. Corporate Aramco transfers, families and groups.",
        h1: "Al Khobar to Riyadh Private Taxi — 400km Direct Transfer",
        distance: "400 km",
        duration: "4–4.5 hours",
        content: "The Al Khobar to Riyadh route is the Eastern Province's primary business corridor. Covering 400km via King Abdulaziz Highway (Route 40), this is one of Saudi Arabia's most-travelled intercity roads — used daily by Aramco executives, government officials, and families commuting between the Eastern Province and the capital. Our private taxi offers fixed-rate, door-to-door service with no surge pricing and no station transfers. Vehicle options range from Toyota Camry for business solo travel to GMC Yukon XL for families and groups.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Al Khobar to Riyadh?", answer: "The Al Khobar to Riyadh drive is approximately 400km and takes 4–4.5 hours via Route 40 under normal conditions. No rest stop is required, though we can stop for fuel or prayers on request." },
            { question: "What is the taxi fare from Al Khobar to Riyadh?", answer: "We provide a fixed fare via WhatsApp before you travel — no surprises. The rate depends on your vehicle type and exact pickup/drop-off addresses. Message us for an instant quote." },
            { question: "Can I get a taxi from Al Khobar to KKIA Airport in Riyadh?", answer: "Yes. We regularly transfer passengers from Al Khobar and Dhahran directly to King Khalid International Airport (KKIA). We track your flight and ensure you arrive with ample check-in time." },
            { question: "Does the Al Khobar to Riyadh taxi go through Dammam?", answer: "Depending on your exact pickup address, the route may pass near Dammam on Route 40. We can make a pickup stop in Dammam if needed — just mention it when booking." },
            { question: "Can I book a return trip Al Khobar–Riyadh–Al Khobar?", answer: "Yes. Many clients book a round trip. We can schedule the return leg for the same day or a different date — both are confirmed with a fixed rate at booking time." }
        ]
    },
    {
        slug: "taif-to-riyadh",
        title: "Taif to Riyadh Taxi | Private Transfer from City of Roses — 900km",
        description: "Book a private Taif to Riyadh taxi. Fixed rate, door-to-door, approximately 8.5–9 hours via Route 15 and Route 65 through Makkah bypass.",
        h1: "Taif to Riyadh Private Taxi — 900km Direct Transfer",
        distance: "900 km",
        duration: "8.5–9 hours",
        content: "The Taif to Riyadh corridor connects the cool mountain city of Taif — renowned for its roses, honey, and temperate climate — with the Saudi capital. The 900km journey travels via Route 15 descending from the Hejaz Highlands, bypassing Makkah, then joining Route 65 across the Najd plateau to Riyadh. This is a popular route for Taif residents travelling to Riyadh for business, government appointments, medical treatment at King Faisal Specialist Hospital, or onward international travel from KKIA.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Taif to Riyadh?", answer: "The Taif to Riyadh drive is approximately 900km and takes 8.5–9 hours. One scheduled prayer and rest stop is included. Your driver departs at your preferred time — no fixed schedule." },
            { question: "What is the best route from Taif to Riyadh?", answer: "The standard route goes from Taif via Route 15 northwest toward Makkah, then joins Route 65 heading northeast across the Najd plateau to Riyadh. Non-Muslim passengers use the designated bypass around the Makkah restricted zone." },
            { question: "Is there a direct bus from Taif to Riyadh?", answer: "SAPTCO operates a Taif–Riyadh service but it takes significantly longer with multiple stops and luggage restrictions. A private taxi provides door-to-door service, departure at your chosen time, and is more practical for families and groups." },
            { question: "Can the Taif to Riyadh taxi stop at a Miqat?", answer: "Yes. Passengers wishing to enter Ihram can request a stop at Qarn Al Manazil (Miqat of Taif) en route. This adds approximately 20–30 minutes. Please mention this when booking." },
            { question: "Can I travel Taif to Riyadh overnight?", answer: "Yes. Many passengers prefer an overnight departure to arrive in Riyadh in the early morning. Your driver is experienced with night travel on Saudi highways. One rest stop at a fuel station is standard on overnight trips." }
        ]
    },
    {
        slug: "abha-to-riyadh",
        title: "Abha to Riyadh Taxi | Private Transfer from Asir to Capital — 950–970 km",
        description: "Book a private Abha to Riyadh taxi. Fixed rate, door-to-door, approximately 10–12 hours via Route 15 and Route 10 through the Asir highlands.",
        h1: "Abha to Riyadh Private Taxi — 950–970 km Direct Transfer",
        distance: "950–970 km",
        duration: "10 - 12 hours",
        content: "Abha, the capital of the Asir Region and one of Saudi Arabia's top domestic tourism destinations, sits at 2,200m elevation in the Asir Mountains. The Abha to Riyadh route covers approximately 950–970 km via Route 15 north through the highlands before descending to the Najd plateau. This journey is one of Saudi Arabia's most scenic road routes — passing terraced mountains, ancient villages, and the Asir National Park. The drive is popular with Asiri families travelling to Riyadh for business, education, and medical appointments.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long does it take to drive from Abha to Riyadh?", answer: "The Abha to Riyadh drive is approximately 950–970 km and takes 10–12 hours via Route 15 and Route 10. One scheduled rest stop is included. The Asir mountain section requires careful driving and an experienced driver." },
            { question: "Is the Abha to Riyadh road safe?", answer: "Yes. Route 15 through the Asir highlands is a well-maintained dual carriageway. The mountain section between Abha and Khamis Mushait requires an experienced driver familiar with the gradient and curves — all our Asir-route drivers are." },
            { question: "What is the cheapest way to get from Abha to Riyadh?", answer: "Saudi Airlines and flynas both operate Abha–Riyadh flights in under 2 hours. A private taxi is better for groups of 4+ splitting the cost, families with significant luggage, or travellers with flexible departure times and no airport transfer hassle." },
            { question: "Can we make a stop in Khamis Mushait on the way to Riyadh?", answer: "Yes. Khamis Mushait is immediately adjacent to Abha. If you need a pickup or stop in Khamis Mushait, simply mention it when booking — no extra charge for the short diversion." },
            { question: "Can I book Abha to Riyadh and return?", answer: "Yes. Round trips are available at a discounted combined rate. The return can be scheduled for any date — we hold your driver preference." }
        ]
    },
    {
        slug: "riyadh-to-yanbu",
        title: "Riyadh to Yanbu Taxi | Private Transfer to Red Sea Industrial City — 1100km",
        description: "Book a private Riyadh to Yanbu taxi. Fixed rate, door-to-door, approximately 10–11 hours. Serving Aramco, SABIC, and petrochemical industry workers.",
        h1: "Riyadh to Yanbu Private Taxi — 1100km Red Sea Transfer",
        distance: "1100 km",
        duration: "10–11 hours",
        content: "Yanbu Al Bahr (Yanbu) is Saudi Arabia's second-largest industrial city on the Red Sea coast — home to major Aramco and SABIC refineries, NEOM's southern gateway, and a growing tourism scene at Yanbu Corniche. The 1,100km Riyadh to Yanbu route travels via Route 65 northwest through Al Majmaah and Al Qassim region before turning west through the Hejaz to the coast. This corridor serves petrochemical industry workers, government contractors, and increasingly, Red Sea tourism travellers.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Riyadh to Yanbu?", answer: "The Riyadh to Yanbu drive is approximately 1,100km and takes 10–11 hours via Route 65. Two scheduled prayer and rest stops are included — typically at Al Majmaah and near Al Hanakiyah." },
            { question: "Is there a direct flight from Riyadh to Yanbu?", answer: "Yes, Saudia and flynas operate Riyadh–Yanbu flights (approx. 1.5 hours). A private taxi is better for groups, families with luggage, petrochemical workers with equipment, or travellers needing door-to-compound delivery." },
            { question: "Can the Riyadh to Yanbu taxi go to the Aramco/SABIC industrial complex?", answer: "Yes. We have extensive experience delivering workers to the Yanbu Industrial City (YIC) and Royal Commission compounds. Provide your exact gate/compound address when booking." },
            { question: "Can we stop in Madinah on the way from Riyadh to Yanbu?", answer: "The standard route does not pass through Madinah (which is further north). A Madinah diversion adds approximately 1.5 hours but is possible for Ziyarat. Please mention this when booking." },
            { question: "What vehicles are available for Riyadh to Yanbu?", answer: "For 10+ hour routes we strongly recommend GMC Yukon XL or Toyota Staria for comfort. Toyota Camry is available for solo or duo travel on a budget. For groups of 8–11, Toyota Hiace is available." }
        ]
    },
    {
        slug: "riyadh-to-khamis-mushait",
        title: "Riyadh to Khamis Mushait Taxi | Private Transfer to Asir Region — 850km",
        description: "Book a private Riyadh to Khamis Mushait taxi. Fixed rate, door-to-door, approximately 8–9 hours. Serving Asir tourism, King Khalid Airport, and military city.",
        h1: "Riyadh to Khamis Mushait Private Taxi — 850km Asir Transfer",
        distance: "850 km",
        duration: "8–9 hours",
        content: "Khamis Mushait is the Eastern gateway to the Asir Region and home to King Khalid Airport (AHB) — the main aviation hub for Abha and the surrounding mountains. The 850km Riyadh to Khamis Mushait route covers the Najd plateau via Route 10 southwest before ascending into the Asir highlands. This corridor is used by Asiri families returning home, tourists heading to Abha and the Asir National Park, and government/military personnel serving at Khamis Mushait Military City.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long does it take to drive from Riyadh to Khamis Mushait?", answer: "Riyadh to Khamis Mushait is approximately 850km and takes 8–9 hours via Route 10. One scheduled rest stop is included. The final section ascending into the Asir mountains is scenic but requires an experienced driver." },
            { question: "What is the fare for a Riyadh to Khamis Mushait taxi?", answer: "We quote a fixed rate via WhatsApp — no meter, no surge pricing. The fare depends on your vehicle type and pickup/drop-off addresses. Message us for an instant quote." },
            { question: "Can the taxi drop me at King Khalid Airport (AHB) near Khamis Mushait?", answer: "Yes. King Khalid Airport is approximately 20km from Khamis Mushait city centre. We drop directly at departures — provide your flight time and we ensure you arrive with ample check-in time." },
            { question: "Is Khamis Mushait the same as Abha?", answer: "Khamis Mushait and Abha are twin cities approximately 25km apart in the Asir Region. King Khalid Airport serves both cities. We serve both — if your destination is Abha, the transfer continues at no additional routing charge." },
            { question: "Are there rest stops on the Riyadh to Khamis Mushait route?", answer: "Yes. We schedule one stop at a fuel station and rest area approximately halfway through the journey. Prayer stops are accommodated on request throughout the route." }
        ]
    },
    {
        slug: "riyadh-to-tabuk",
        title: "Riyadh to Tabuk Taxi | Private Transfer to NEOM Gateway — 1350km",
        description: "Book a private Riyadh to Tabuk taxi. Fixed rate, door-to-door, approximately 12–13 hours. NEOM gateway, AlUla, and northwest Saudi Arabia access.",
        h1: "Riyadh to Tabuk Private Taxi — 1350km Northwest Transfer",
        distance: "About 1,350 km",
        duration: "13 - 15 hours",
        content: "Tabuk is the gateway to northwest Saudi Arabia — connecting NEOM, AlUla, Hegra (Mada'in Saleh), and the Red Sea coastline. The 1,350km Riyadh to Tabuk journey crosses the entire width of the Arabian Peninsula, travelling via Route 65 through Al Qassim, then Route 80 northwest through Hail and the Nefud Desert. This long-haul route serves NEOM project workers, AlUla tourism travellers, government contractors, and increasing numbers of adventure tourists exploring Saudi Arabia's northwest.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long does it take to drive from Riyadh to Tabuk?", answer: "Riyadh to Tabuk is approximately 1,350km and takes 12–13 hours. Two scheduled rest stops are included. An overnight departure from Riyadh (after Isha) arrives in Tabuk by early morning." },
            { question: "Is there a train from Riyadh to Tabuk?", answer: "There is no passenger rail service between Riyadh and Tabuk as of 2026. A private taxi is the most direct door-to-door option. Flights operate Riyadh–Tabuk in approximately 2 hours but require airport transfers at both ends." },
            { question: "Can the taxi take me from Riyadh to NEOM via Tabuk?", answer: "Yes. From Tabuk we can continue to NEOM Bay Airport (NEOM), The Line construction site, or Sharma. NEOM leg adds approximately 2.5–3 hours from Tabuk city centre. Book as a single journey." },
            { question: "Can we stop at AlUla on the way from Riyadh to Tabuk?", answer: "AlUla is approximately 300km south of Tabuk via Route 375. A Riyadh–AlUla–Tabuk routing is possible and adds approximately 3 hours. Many travellers use this to visit Hegra (Mada'in Saleh) en route — mention it when booking." },
            { question: "What vehicle is best for Riyadh to Tabuk?", answer: "For 12+ hour routes we recommend GMC Yukon XL or Toyota Staria for passenger comfort. Toyota Hiace for groups of 8–11. Minimum two rest stops are included on all Tabuk transfers." }
        ]
    }
,
    {
        slug: "riyadh-to-alula",
        title: "Riyadh to AlUla Taxi | Private Car to Saudi Arabia's #1 Tourism Destination — 1100km",
        description: "Book a private Riyadh to AlUla taxi. Fixed rate, door-to-door, approximately 10–11 hours via Route 65 and Route 375. Hegra, Old Town, and Maraya Concert Hall transfers.",
        h1: "Riyadh to AlUla Private Taxi — 1100km Direct Transfer",
        distance: "1100 km",
        duration: "10–11 hours",
        content: "AlUla is Saudi Arabia's most significant tourism destination under Vision 2030 — home to Hegra (Mada'in Saleh), Saudi Arabia's first UNESCO World Heritage Site, the old walled city, Dadan, and the iconic Maraya Concert Hall. The 1,100km journey from Riyadh travels northwest via Route 65 through Al Majmaah and Qassim, then joins Route 375 westward through the Hejaz highlands before descending into the AlUla Valley. The landscape transforms dramatically along this route — from the flat Najd plateau to the dramatic sandstone canyons and rock formations of AlUla. This is one of Saudi Arabia's most scenic road journeys. Our private taxi provides door-to-hotel delivery at AlUla Old Town, Hegra, or your resort, with two scheduled rest stops and a comfortable, modern vehicle.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long does it take to drive from Riyadh to AlUla?", answer: "Riyadh to AlUla is approximately 1,100km and takes 10–11 hours via Route 65 and Route 375. Two scheduled rest stops are included. An overnight departure from Riyadh arrives in AlUla in the early morning." },
            { question: "Is there a direct flight from Riyadh to AlUla?", answer: "Saudia and flynas operate Riyadh–AlUla (RJAO) flights in approximately 1.5 hours. A private taxi is better for groups, families with luggage, and travellers wanting to experience the dramatic landscape between Riyadh and AlUla — one of Saudi Arabia's most scenic drives." },
            { question: "Can the taxi drop me at Hegra (Mada'in Saleh) directly?", answer: "Yes. Hegra is approximately 20km north of AlUla city. We deliver you directly to the Hegra visitor centre, your resort near the site, or AlUla Old Town — door to door." },
            { question: "What is the best time to travel Riyadh to AlUla?", answer: "AlUla's desert climate means cooler months (October–March) are ideal. Overnight departure from Riyadh after Isha (10pm) delivers you to AlUla around 8–9am — morning light in the valley is spectacular and ideal for photography at Hegra." },
            { question: "Can we stop at Madinah on the way from Riyadh to AlUla?", answer: "Madinah is approximately 200km east of the standard Riyadh–AlUla route. A Madinah detour for Ziyarat adds approximately 2.5 hours. Many travellers combine a Riyadh–Madinah–AlUla multi-day journey — we can route accordingly." },
            { question: "What is the Maraya Concert Hall and can I get a taxi there?", answer: "Maraya is the world's largest mirrored building, located in the Ashar Valley near AlUla — famous for international concerts and the MDL Beast festival. We deliver directly to the venue entrance. Pre-book your return pickup for after the event." }
        ]
    }
,
    {
        slug: "bahrain-to-riyadh",
        title: "Bahrain to Riyadh Taxi | Private Transfer via King Fahad Causeway",
        description: "Book a private Bahrain to Riyadh taxi. Door-to-door via the King Fahd Causeway and the Riyadh–Dammam highway, about 460 km. Manama, Muharraq, and all Bahrain areas served.",
        h1: "Bahrain to Riyadh Private Taxi via King Fahd Causeway",
        distance: "About 460 km",
        duration: "5 - 6.5 hours (incl. border checks)",
        content: "The Bahrain to Riyadh route crosses the King Fahad Causeway — the 25km bridge connecting Bahrain to Saudi Arabia's Eastern Province — then continues 400km west via Route 40 to Riyadh. This is a popular business corridor connecting Manama's financial district with KAFD, the Saudi government ministries, and Aramco's Dhahran compound. Our private taxi provides door-to-door transfer. Passengers must hold valid Saudi entry visas and Bahrain exit clearance.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 1,250 SAR", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon", price: "From 1,500 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long does it take to drive from Bahrain to Riyadh?", answer: "Bahrain to Riyadh is about 470 km and takes 4.5–5 hours via the King Fahad Causeway and Route 40. Border crossing time at King Fahad Causeway varies — allow 30–60 minutes extra during peak weekends (Thursday–Friday evenings)." },
            { question: "Do I need a visa to travel from Bahrain to Saudi Arabia by taxi?", answer: "Yes. You need a valid Saudi entry visa (or eVisa) and your passport must be valid for at least 6 months. Saudi nationals and GCC residents have streamlined crossing procedures. Your driver will guide you through the Causeway immigration process." },
            { question: "What is the King Fahad Causeway and how long does it take to cross?", answer: "The King Fahad Causeway is a 25km bridge-and-causeway complex linking Bahrain to Saudi Arabia's Eastern Province. Border crossing (exit Bahrain, enter Saudi) takes 20–60 minutes depending on traffic. It is significantly busier on Thursday and Friday evenings." },
            { question: "Can the taxi pick me up from Manama city centre?", answer: "Yes. We pick up from your hotel, office, or residence in Manama, Muharraq, Juffair, or anywhere in Bahrain and deliver directly to your Riyadh destination." },
        ]
    },
    {
        slug: "yanbu-to-riyadh",
        title: "Yanbu to Riyadh Taxi | Private Transfer from Red Sea Industrial City — 1100km",
        description: "Book a private Yanbu to Riyadh taxi. Fixed rate, door-to-door, approximately 10–11 hours. Serving Aramco workers, SABIC staff, and Red Sea travellers.",
        h1: "Yanbu to Riyadh Private Taxi — 1100km Direct Transfer",
        distance: "1100 km",
        duration: "10–11 hours",
        content: "Yanbu to Riyadh covers 1,100km via Route 15 east through the Hejaz highlands before joining Route 65 southeast across the Najd plateau to Riyadh. This corridor serves petrochemical workers returning from Yanbu Industrial City rotations, business travellers, and families. Our private taxi provides fixed-rate, door-to-door transfer with two scheduled rest stops.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Yanbu to Riyadh?", answer: "Yanbu to Riyadh is approximately 1,100km and takes 10–11 hours via Route 15 and Route 65. Two scheduled prayer and rest stops are included." },
            { question: "Can I get a taxi from Yanbu Industrial City directly to Riyadh?", answer: "Yes. We pick up from Yanbu Industrial City (YIC) compounds, port areas, and hotels in central Yanbu and deliver door-to-door in Riyadh. Provide your exact compound or building address when booking." },
            { question: "Is there a flight from Yanbu to Riyadh?", answer: "Yes, Saudia and flynas operate Yanbu–Riyadh flights in approximately 1.5 hours. A private taxi is preferred by groups, families, workers with equipment, and those needing door-to-door delivery without airport transfers at both ends." }
        ]
    },
    {
        slug: "khamis-mushait-to-riyadh",
        title: "Khamis Mushait to Riyadh Taxi | Private Transfer from Asir Region — 850km",
        description: "Book a private Khamis Mushait to Riyadh taxi. Fixed rate, door-to-door, approximately 8–9 hours. King Khalid Airport pickups, Asir families, and military city transfers.",
        h1: "Khamis Mushait to Riyadh Private Taxi — 850km Direct Transfer",
        distance: "850 km",
        duration: "8–9 hours",
        content: "Khamis Mushait to Riyadh covers 850km via Route 10 northeast across the Asir highlands and Najd plateau to the capital. This is one of Saudi Arabia's most scenic intercity routes — descending from the cool Asir mountains through dramatic escarpment landscapes before reaching the flat Najd. The journey serves Asiri families travelling to Riyadh for government appointments, medical treatment, education, and KKIA international connections.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long does it take to drive from Khamis Mushait to Riyadh?", answer: "Khamis Mushait to Riyadh is approximately 850km and takes 8–9 hours via Route 10. One scheduled rest stop is included. The Asir highlands section is scenic but requires an experienced driver familiar with the mountain roads." },
            { question: "Can I get a taxi from King Khalid Airport (AHB) near Khamis Mushait to Riyadh?", answer: "Yes. King Khalid Airport is approximately 20km from Khamis Mushait. We meet you at arrivals and provide direct transfer to Riyadh — approximately 8–9 hours. Book in advance with your flight number for flight-tracked pickup." },
            { question: "Is Khamis Mushait the same as Abha?", answer: "Khamis Mushait and Abha are twin cities approximately 25km apart. If your origin is Abha, we pick up from there — no additional charge for the short diversion. Both cities share King Khalid Airport (AHB)." }
        ]
    },
    {
        slug: "tabuk-to-riyadh",
        title: "Tabuk to Riyadh Taxi | Private Transfer from Northwest Saudi Arabia — 1350km",
        description: "Book a private Tabuk to Riyadh taxi. Fixed rate, door-to-door, approximately 12–13 hours. NEOM workers, AlUla visitors, and northwest Saudi Arabia transfers.",
        h1: "Tabuk to Riyadh Private Taxi — 1350km Northwest Transfer",
        distance: "About 1,350 km",
        duration: "13 - 15 hours",
        content: "Tabuk to Riyadh covers 1,350km via Route 80 southeast through the Nefud Desert and Hail region, then Route 65 south to Riyadh. This long-haul corridor serves NEOM project workers completing rotations, AlUla tourists returning to Riyadh, government contractors, and Tabuk residents travelling to the capital for medical or government appointments. Two scheduled rest stops are included.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long does it take to drive from Tabuk to Riyadh?", answer: "Tabuk to Riyadh is approximately 1,350km and takes 12–13 hours via Route 80 and Route 65. Two scheduled rest stops are included. An overnight departure from Tabuk arrives in Riyadh in the early morning." },
            { question: "Is there a direct flight from Tabuk to Riyadh?", answer: "Yes, Saudia and flynas operate Tabuk–Riyadh flights in approximately 2 hours. A private taxi is preferred by NEOM workers with equipment, groups splitting costs, and travellers needing door-to-door delivery." },
            { question: "Can the Tabuk to Riyadh taxi pick up from NEOM?", answer: "Yes. If your origin is NEOM Bay, The Line site, or Sharma, we pick up from there and route via Tabuk to Riyadh. NEOM to Riyadh adds approximately 2.5–3 hours to the Tabuk leg. Book as a single journey." }
        ]
    },
    {
        slug: "alula-to-riyadh",
        title: "AlUla to Riyadh Taxi | Private Transfer from UNESCO Heritage to Capital — 1100km",
        description: "Book a private AlUla to Riyadh taxi. Fixed rate, door-to-door, approximately 10–11 hours via Route 375 and Route 65. Hotel pickups at Hegra, Old Town, and all AlUla resorts.",
        h1: "AlUla to Riyadh Private Taxi — 1100km Direct Transfer",
        distance: "1100 km",
        duration: "10–11 hours",
        content: "AlUla to Riyadh covers 1,100km via Route 375 east through the Hejaz highlands and Nefud Desert edge, then Route 65 southeast to Riyadh. This is one of Saudi Arabia's most dramatic road journeys — leaving AlUla's sandstone canyon valley, crossing vast desert plateaus, and arriving in the Saudi capital. The journey serves tourists completing their AlUla visit, NEOM-adjacent workers, and government contractors.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long does it take to drive from AlUla to Riyadh?", answer: "AlUla to Riyadh is approximately 1,100km and takes 10–11 hours via Route 375 and Route 65. Two scheduled rest stops are included. An overnight departure from AlUla arrives in Riyadh in the early morning." },
            { question: "Can I fly back from AlUla to Riyadh instead of taking a taxi?", answer: "Yes. AlUla has a regional airport (RJAO) with Saudia and flynas flights to Riyadh in approximately 1.5 hours. Many visitors drive one-way with us to AlUla and fly back — or vice versa. We handle either direction." },
            { question: "Can the taxi pick me up at my resort or Hegra directly?", answer: "Yes. We pick up from all AlUla hotels, Hegra visitor area, Old Town, and Dadan. Provide your exact resort or accommodation name when booking." }
        ]
    },
    {
        slug: "neom-city-to-riyadh",
        title: "NEOM to Riyadh Taxi | Private Transfer from The Line & NEOM Bay — 1600km",
        description: "Book a private NEOM to Riyadh taxi. Fixed rate, door-to-door, approximately 14–15 hours. NEOM Bay Airport pickups, The Line site, and Sharma transfers.",
        h1: "NEOM to Riyadh Private Taxi — 1600km Direct Transfer",
        distance: "1600 km",
        duration: "14–15 hours",
        content: "NEOM to Riyadh is one of Saudi Arabia's longest intercity taxi routes — covering approximately 1,600km from the NEOM construction zone in Tabuk Province southeast through the Hejaz and Najd to Riyadh. This corridor serves NEOM project workers completing rotations, contractors, and government personnel. The route travels via Tabuk, then Route 80 through the Nefud, then Route 65 south to Riyadh. An overnight departure is strongly recommended.",
        pricing: [
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How far is NEOM from Riyadh?", answer: "NEOM is approximately 1,600km from Riyadh — one of the longest intercity routes in Saudi Arabia. By private taxi the journey takes 14–15 hours with two scheduled rest stops. Most NEOM workers fly via NEOM Bay Airport (NUM) or Tabuk Airport." },
            { question: "Is there a flight from NEOM to Riyadh?", answer: "NEOM Bay Airport (NUM) operates connections to Riyadh via Saudia and flynas. The flight is approximately 2.5 hours. A private taxi is used by workers with significant equipment, groups, or those needing door-to-compound delivery at NEOM sites." },
            { question: "Can the taxi pick up from The Line site or NEOM Bay?", answer: "Yes. We pick up from NEOM Bay, The Line construction zone, Sharma, and Gayal. Provide your site address or accommodation and we coordinate the pickup." }
        ]
    },
    {
        slug: "al-ahsa-to-riyadh",
        title: "Al-Ahsa to Riyadh Taxi | Private Transfer from Eastern Province — 350km",
        description: "Book a private Al-Ahsa to Riyadh taxi. Fixed rate, door-to-door, approximately 3.5–4 hours. Al Hofuf, Mubarraz, and all Al-Ahsa districts served.",
        h1: "Al-Ahsa to Riyadh Private Taxi — 350km Direct Transfer",
        distance: "350 km",
        duration: "3.5–4 hours",
        content: "Al-Ahsa (Al-Hasa) is Saudi Arabia's largest governorate by area and home to the historic oases of Al Hofuf and Mubarraz. The 350km journey to Riyadh via Route 10 west is one of the Eastern Province's busiest intercity corridors — used by Al-Ahsa residents travelling to the capital for government services, medical treatment at Riyadh hospitals, education, and business. No rest stop is required for this relatively short journey.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Al-Ahsa to Riyadh?", answer: "Al-Ahsa (Al Hofuf) to Riyadh is approximately 350km via Route 10 and takes 3.5–4 hours under normal traffic conditions. No scheduled rest stop is required." },
            { question: "Can the taxi pick up from Al Hofuf city centre?", answer: "Yes. We pick up from Al Hofuf, Mubarraz, and all Al-Ahsa districts. Provide your exact address and we deliver directly to your Riyadh destination." },
            { question: "Is there a direct bus from Al-Ahsa to Riyadh?", answer: "SAPTCO operates an Al-Ahsa–Riyadh intercity bus service. A private taxi provides door-to-door flexibility, no fixed schedule, and is competitive for groups of 3–4 passengers sharing the cost." }
        ]
    },
    {
        slug: "dammam-to-al-ahsa",
        title: "Dammam to Al-Ahsa Taxi | Eastern Province to UNESCO Oasis — 135km",
        description: "Private taxi from Dammam to Al-Ahsa (Hofuf) — 135km, approximately 1.5 hours via Abqaiq. UNESCO oasis, Al-Qara Mountain caves, Jawatha Mosque. Popular day-trip corridor from the Eastern Province.",
        h1: "Dammam to Al-Ahsa Taxi — 135km Eastern Province Transfer",
        distance: "135 km",
        duration: "1.5 hours",
        content: "Dammam to Al-Ahsa (Hofuf) is the Eastern Province's most popular day-trip corridor — 135km via Route 605 through Abqaiq, approximately 1.5 hours. Al-Ahsa (Al-Hasa) is the largest governorate by area in Saudi Arabia and home to the UNESCO World Heritage Al-Ahsa Oasis (2018) — 2.5 million date palms, 32 natural springs, and the world's largest oasis system. From Dammam, the standard day circuit: Al-Qara Mountain (cool caves at 18°C, 15km from Hofuf) + Jawatha Mosque (oldest mosque in Eastern Arabia, 7th century CE) + Qasr Ibrahim Ottoman fortress + Al-Qaysariyya traditional souq. Return to Dammam by evening. An Al-Uqair coastal addition (80km east of Hofuf) is better suited to a 2-day trip.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How far is Dammam from Al-Ahsa (Hofuf)?", answer: "Dammam to Al-Ahsa is approximately 135km via Route 605 through Abqaiq — about 1.5 hours. Al-Ahsa is one of the most popular day trips from Dammam and Al-Khobar, particularly in summer when Al-Qara Mountain's cool caves provide dramatic relief from Eastern Province heat." },
            { question: "What are the main things to see on a Dammam–Al-Ahsa day trip?", answer: "The standard day circuit from Dammam: Al-Qara Mountain caves (18°C inside, year-round cool) + Jawatha Mosque (7th-century CE, oldest mosque in Eastern Arabia) + Qasr Ibrahim (16th-century Ottoman fortress) + Al-Qaysariyya traditional market. A well-paced day trip departing Dammam at 8am returns by 7–8pm." },
            { question: "Can I go directly from Dammam to Al-Qara Mountain?", answer: "Yes — direct Dammam to Al-Qara Mountain is approximately 155km (under 2 hours). Many visitors book a Dammam-to-Al-Qara direct transfer and then tour Al-Ahsa sites before returning. Confirm your routing and driver waiting requirements when booking." }
        ]
    },
    {
        slug: "al-ahsa-to-dammam",
        title: "Al-Ahsa to Dammam Taxi | UNESCO Oasis to Eastern Province — 135km",
        description: "Private taxi from Al-Ahsa (Hofuf) to Dammam — 135km, approximately 1.5 hours via Abqaiq. Hotel pickups in Hofuf, Al-Mubarraz. Fixed rate, early morning available.",
        h1: "Al-Ahsa to Dammam Taxi — 135km Return Transfer",
        distance: "135 km",
        duration: "1.5 hours",
        content: "Al-Ahsa to Dammam is the return corridor of the Eastern Province's most popular intercity day-trip route — 135km via Route 605 through Abqaiq, approximately 1.5 hours. We pick up from anywhere in the Al-Ahsa governorate: Hofuf, Al-Mubarraz, Kilabiyah, and the oasis area. Drivers are available for early morning departures to connect with Dammam–Jubail industrial area morning shifts, or later departures for those who need the full Al-Ahsa day. Al-Khobar is a further 20km beyond Dammam (total approximately 155km).",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Al-Ahsa to Dammam?", answer: "Al-Ahsa (Hofuf) to Dammam is approximately 135km via Route 605 through Abqaiq — about 1.5 hours under normal traffic conditions. Al-Khobar is a further 20km beyond Dammam." },
            { question: "Can I book a taxi from Al-Ahsa to Dammam for an early morning departure?", answer: "Yes — early morning departures from Al-Ahsa are available for industrial workers heading to Jubail and Dammam facilities. Confirm departure time when booking. Driver picks up from your Al-Ahsa location." },
            { question: "Do you pick up from Al-Mubarraz as well as Hofuf?", answer: "Yes — we serve all Al-Ahsa districts including Al Hofuf, Al Mubarraz, Kilabiyah, and the oasis farming areas. Provide your exact address when booking." }
        ]
    },
    {
        slug: "jeddah-to-taif",
        title: "Jeddah to Taif Taxi | City Center to Mountain Transfer — 170km",
        description: "Private taxi from Jeddah city center to Taif. Escape the coastal heat for the cool Taif highlands. Fixed rate, approximately 2.5 hours, all Jeddah areas served.",
        h1: "Jeddah to Taif Taxi — 170km Mountain Transfer",
        distance: "170 km",
        duration: "2.5 hours",
        content: "Escape the intense Jeddah summer heat by booking a private taxi to the cool mountain city of Taif. The 170km journey from central Jeddah to Taif takes approximately 2.5 hours via the mountain highway, climbing from sea level to 1,800m elevation. Popular with Jeddah families heading to Al Hada resorts, Shafa highlands, and Taif rose farms. This route is distinct from Jeddah Airport to Taif — we pick up from any Jeddah address including Al Hamra, Al Rawdah, Al Zahra, Corniche hotels, and all residential districts.",
        pricingNote: "Prices shown are for a Jeddah–Taif return trip (there and back the same day). One-way trips are quoted on request.",
        pricing: [
            { vehicle: "Toyota Camry", price: "From 650 SAR", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon", price: "From 1,000 SAR", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Taif?", answer: "Jeddah to Taif city center is approximately 170km and takes 2.5 hours via the mountain highway. Al Hada mountain resort takes an additional 30 minutes, and Shafa highlands adds approximately 45 minutes to the total." },
            { question: "What is the best vehicle for Jeddah to Taif with a family?", answer: "The GMC Yukon XL is ideal for families of up to 7 with luggage — spacious, powerful enough for the mountain climb, and air-conditioned. For larger families of 8–11, the Toyota Hiace minibus is the best option." },
            { question: "Do you pick up from all Jeddah areas?", answer: "Yes. We pick up from all Jeddah areas including Al Hamra, Al Rawdah, Al Zahra, North Jeddah, South Jeddah, Al Corniche, Obhur, and all residential districts and hotels." },
            { question: "Can I book a Jeddah to Taif round trip?", answer: "Yes. Round-trip packages with a discounted return are available. WhatsApp us with your Jeddah address, Taif accommodation, and travel dates for a combined fixed quote." }
        ]
    },
    {
        slug: "taif-to-khobar",
        title: "Taif to Al Khobar Taxi | Private Long-Distance Transfer",
        description: "Private taxi from Taif to Al Khobar, Dhahran or Dammam. About 1,200 km and 11–12 hours of driving, with stops planned around you. Quote per vehicle.",
        h1: "Taif to Al Khobar Private Taxi Service",
        distance: "About 1,200 km",
        duration: "11 - 12 hours (driving)",
        content: "Taif to Al Khobar is one of the longest intercity journeys in Saudi Arabia, crossing from the Hejaz mountains to the Gulf coast. The drive is about 1,200 km; the usual road route passes Riyadh roughly two-thirds of the way, and driving time is around 11–12 hours before stops. Prayer, meal and rest breaks are planned with you when you book, so total travel time is usually a full day. We can drop you in Al Khobar, Dhahran or Dammam, with Jubail quoted separately.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the Taif to Al Khobar drive?", answer: "About 1,200 km, or around 11–12 hours of driving before stops. With prayer, meal and rest breaks, expect a full day on the road." },
            { question: "Can the taxi continue to Dammam or Dhahran?", answer: "Yes. Dhahran and Dammam are next to Al Khobar. Give us the exact address and the fare is quoted for that destination." },
            { question: "Can I be picked up or dropped at a residential compound?", answer: "Compounds control their own access. Tell us when you book; access must be arranged in advance, otherwise the pickup or drop-off is at the gate." }
        ]
    },
    {
        slug: "khobar-to-taif",
        title: "Al Khobar to Taif Taxi | Private Long-Distance Transfer",
        description: "Private taxi from Al Khobar, Dhahran or Dammam to Taif. About 1,200 km and 11–12 hours of driving, with stops planned around you. Quote per vehicle.",
        h1: "Al Khobar to Taif Private Taxi Service",
        distance: "About 1,200 km",
        duration: "11 - 12 hours (driving)",
        content: "Travel from Al Khobar and the Eastern Province to the mountain city of Taif, popular with families escaping the summer humidity of the coast. The drive is about 1,200 km; the usual road route passes Riyadh roughly a third of the way, and driving time is around 11–12 hours before stops. Prayer, meal and rest breaks are planned with you when you book. Pickup can also be arranged from Dhahran, Dammam or Jubail, each quoted for the actual address.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the Al Khobar to Taif drive?", answer: "About 1,200 km, or around 11–12 hours of driving before stops. With prayer, meal and rest breaks, expect a full day on the road." },
            { question: "Can I be dropped at Al Hada or Al Shafa?", answer: "Yes. Give us your exact accommodation in Taif, Al Hada or Al Shafa and the drop-off is arranged there." },
            { question: "Can I be picked up in Dammam, Dhahran or Jubail?", answer: "Yes, subject to confirmation. Each pickup address is quoted separately. If you are inside a residential compound, access must be arranged in advance." }
        ]
    },
    {
        slug: "taif-to-yanbu",
        title: "Taif to Yanbu Taxi | Red Sea Industrial City Transfer — 350km",
        description: "Private taxi from Taif to Yanbu. Direct transfer via Route 15 north and coastal highway. Fixed rate, approximately 4 hours.",
        h1: "Taif to Yanbu Private Taxi — 350km Direct Transfer",
        distance: "350 km",
        duration: "4 hours",
        content: "Taif to Yanbu connects the Hejaz highland city with the Red Sea industrial port and petrochemical hub. The 350km journey takes approximately 4 hours via Route 15 north toward Madinah, then west on the coastal highway to Yanbu. Used by Yanbu refinery and petrochemical plant workers who holiday in Taif or visit family in the Makkah Region, and by Taif residents with connections to the Red Sea coast.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the Taif to Yanbu drive?", answer: "Taif to Yanbu is approximately 350km and takes 4 hours. No rest stop is typically required, though we can arrange a prayer stop on request." },
            { question: "Which route does the Taif to Yanbu taxi use?", answer: "We use Route 15 north from Taif toward Madinah, then branch west on the Red Sea coastal highway toward Yanbu. This avoids passing through any restricted zones." },
            { question: "Do you serve Yanbu Industrial City and Yanbu Al Bahr?", answer: "Yes. We serve both Yanbu Al Sinaiyah (industrial city) and Yanbu Al Bahr (coastal residential area). Provide your compound gate or address when booking." }
        ]
    },
    {
        slug: "taif-to-tabuk",
        title: "Taif to Tabuk Taxi | Northern Saudi Transfer — 1,100km",
        description: "Private taxi from Taif to Tabuk. Long-haul intercity transfer via Route 15 and Route 65 north. Fixed rate, approximately 11 hours, two rest stops.",
        h1: "Taif to Tabuk Private Taxi — 1,100km Long-Haul Transfer",
        distance: "1,100 km",
        duration: "11 hours",
        content: "Taif to Tabuk is a long-haul intercity route connecting the Hejaz highland city with the northwest Saudi gateway to NEOM, AlUla, and the Jordan border. The 1,100km journey follows Route 15 north toward Madinah then continues north on Route 65 (Hijaz Road) to Tabuk — approximately 11 hours with two scheduled prayer and rest stops. Popular for NEOM and Tabuk project workers travelling from the Makkah Region, and for travelers connecting to Jordan via Haql and Aqaba.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the Taif to Tabuk drive?", answer: "Taif to Tabuk is approximately 1,100km via Route 15 and Route 65 north. The journey takes around 11 hours with two scheduled rest stops." },
            { question: "Can I continue to NEOM or Haql from Tabuk?", answer: "Yes. Tabuk is the regional hub for NEOM (130km northwest), Haql (230km northwest for the Jordan crossing), and AlUla (350km south). We can arrange a door-to-destination transfer from Taif to any northwest Saudi location." },
            { question: "Is an overnight stop needed for Taif to Tabuk?", answer: "An 11-hour journey can be completed in a single day with two rest stops if you depart early morning (5–6am). Alternatively, we can arrange an overnight stop in Madinah and continue to Tabuk the next morning." }
        ]
    },
    {
        slug: "taif-to-abha",
        title: "Taif to Abha Taxi | Mountain Highway Transfer — 530–560 km",
        description: "Private taxi from Taif to Abha. Scenic mountain highway Route 15 south through the Hejaz and Asir highlands. Fixed rate, door-to-door, approximately 6–7 hours.",
        h1: "Taif to Abha Private Taxi — 530–560 km Mountain Highway",
        distance: "530–560 km",
        duration: "6 - 7 hours",
        content: "The Taif to Abha corridor follows Route 15 south through the dramatic Hejaz and Asir mountain ranges — one of the most scenic intercity drives in Saudi Arabia. From the rose city of Taif at 1,800m elevation, the road descends and climbs through mountain passes before reaching Abha, the capital of Asir Province at 2,270m. This is a popular route for families connecting between the two highland resort cities, and for visitors combining Taif's rose season with Abha's cultural festivals. One scheduled prayer stop is included. Allow extra time during summer peak season when the mountain road attracts high traffic.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Taif to Abha?", answer: "Taif to Abha is approximately 530–560 km via Route 15 south and takes around 6–7 hours. The mountain highway is well-maintained but involves winding sections — our drivers are experienced on this route." },
            { question: "Which route does the Taif to Abha taxi use?", answer: "We use Route 15 south (the Hejaz-Asir highland highway), passing through Al Baha and continuing south to Abha. This is the most direct and scenic mountain route connecting the two highland cities." },
            { question: "Can I stop in Al Baha on the way from Taif to Abha?", answer: "Yes. Al Baha is approximately 220km south of Taif — roughly halfway to Abha. We can include a stop in Al Baha for a meal or sightseeing. Inform us when booking and we will plan the schedule accordingly." },
            { question: "Do you pick up from Al Hada or Shafa for the Taif to Abha route?", answer: "Yes. We pick up from any Taif location including Al Hada mountain resort, Shafa, Al Hawiya, and all city center hotels." }
        ]
    },
    {
        slug: "taif-to-al-baha",
        title: "Taif to Al Baha Taxi | Private Transfer",
        description: "Private taxi from Taif to Al Baha through the western highlands. About 220–240 km, around 2.5–3 hours. Camry, GMC Yukon XL or Staria — quote per vehicle.",
        h1: "Taif to Al Baha Private Taxi",
        distance: "About 220–240 km",
        duration: "2.5 - 3 hours",
        content: "Taif to Al Baha runs south through the western highlands, usually on Route 15. Al Baha is known for its cool climate, forests and stone villages. The drive is about 220–240 km and usually takes around 2.5–3 hours, depending on your exact addresses, the weather and any stops. Prayer or coffee stops can be arranged on request, and destinations outside Al Baha city, such as Baljurashi, are confirmed before booking.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Taif to Al Baha?", answer: "About 220–240 km, usually around 2.5–3 hours of driving. Weather, traffic and stops can make it longer." },
            { question: "Is the journey affected by mountain weather?", answer: "It can be. Fog, rain and reduced visibility sometimes slow travel in the highlands, so allow some flexibility in your arrival time." },
            { question: "Can I book a return trip?", answer: "Yes. The return is quoted separately and its pickup time agreed in advance. Driver waiting in Al Baha is only arranged if agreed." },
            { question: "Can I travel to Baljurashi or other Al Baha towns?", answer: "You can request it. Destinations outside Al Baha city are confirmed before booking and quoted for the exact address." }
        ]
    },
    {
        slug: "al-baha-to-taif",
        title: "Al Baha to Taif Taxi | Mountain Transfer — 220km",
        description: "Private taxi from Al Baha to Taif. Scenic Route 15 mountain highway north through the Hejaz highlands. Fixed rate, approximately 3 hours.",
        h1: "Al Baha to Taif Private Taxi — 220km Direct Transfer",
        distance: "About 220–240 km",
        duration: "2.5 - 3 hours",
        content: "Travel from the Al Baha highlands north to Taif, usually on Route 15. Many visitors combine Al Baha's forests and stone villages with Taif's rose farms and mountain resorts. The drive is about 220–240 km and usually takes around 2.5–3 hours, depending on the exact addresses, weather and stops. Pickups from Al Baha city are standard; other towns such as Baljurashi are confirmed before booking.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Al Baha to Taif?", answer: "About 220–240 km, usually around 2.5–3 hours of driving. Weather, traffic and stops can make it longer." },
            { question: "Can I continue from Taif to Makkah or Jeddah Airport?", answer: "You can request an onward journey to Makkah or Jeddah Airport. The full route is quoted together before you book." },
            { question: "Do you pick up outside Al Baha city?", answer: "You can request pickups from towns such as Baljurashi. Availability and the fare are confirmed for the exact address before booking." }
        ]
    },
    {
        slug: "abha-to-taif",
        title: "Abha to Taif Taxi | Mountain Highway Transfer — 530–560 km",
        description: "Private taxi from Abha to Taif. Scenic Route 15 north through the Asir and Hejaz highlands. Fixed rate, approximately 6–7 hours, all Abha areas served.",
        h1: "Abha to Taif Private Taxi — 530–560 km Mountain Highway",
        distance: "530–560 km",
        duration: "6 - 7 hours",
        content: "Travel from Abha, Asir Province's highland capital, north to the rose city of Taif along Route 15. The reverse of one of Saudi Arabia's most scenic mountain highway routes, this 530–560 km corridor connects two of the Kingdom's premier highland resort destinations. Popular for families and visitors connecting mountain holiday areas. One prayer stop is included. We pick up from all Abha areas including Abha city, Khamis Mushait, and Soudah.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the Abha to Taif drive?", answer: "Abha to Taif is approximately 530–560 km via Route 15 north and takes around 6–7 hours with one prayer stop. Mountain conditions and seasonal traffic may add time during summer peak season." },
            { question: "Do you serve Khamis Mushait and Soudah?", answer: "Yes. We pick up from Abha city, Khamis Mushait, Soudah Peak area, and all Asir Province locations for the Taif transfer." },
            { question: "Can I continue from Taif to Makkah?", answer: "Yes. We offer seamless transfers from Abha through Taif and onward to Makkah for one fixed price. The total journey Abha to Makkah via Taif is approximately 6.5–7 hours." }
        ]
    },
    {
        slug: "madinah-to-taif",
        title: "Madinah to Taif Taxi | Direct Transfer Bypassing Makkah — 430km",
        description: "Private taxi from Madinah to Taif. Direct 4.5-hour transfer via Route 60/15 bypassing Makkah city. Fixed rate, door-to-door, all Taif districts served.",
        h1: "Madinah to Taif Private Taxi — 430km Direct Transfer",
        distance: "430 km",
        duration: "4.5 hours",
        content: "Travel from the Prophet's City of Madinah directly to the cool mountain resort city of Taif without passing through central Makkah. The 430km journey takes approximately 4.5 hours via Route 60 south to the Makkah bypass, then Route 15 east up into the Hejaz highlands to Taif. This is a popular route for pilgrims completing Ziyarat in Madinah who wish to visit Taif's rose farms, Al Hada cable car, and mountain resorts before connecting onward to Makkah or flying from Taif Regional Airport (TIF). We pick up from all Madinah hotels, including those near Masjid Al-Nabawi, Prince Mohammad Bin Abdulaziz Airport (MED), and the Haramain Train Station. Drop-off at all Taif locations including Al Hada, Shafa, Al Hawiya, and city center.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah to Taif?", answer: "Madinah to Taif is approximately 430km and takes around 4.5 hours by private taxi. The route uses the Makkah bypass so non-Muslim passengers and those without Makkah entry permission can travel directly without entering the restricted zone." },
            { question: "Does the Madinah to Taif taxi pass through Makkah?", answer: "No. Our route uses the designated Makkah bypass (Route 15 east), allowing passengers to travel from Madinah to Taif without passing through the Makkah restricted zone. Non-Muslim passengers can therefore complete this journey." },
            { question: "Can I book from Madinah Airport to Taif?", answer: "Yes. We provide pickups from Prince Mohammad Bin Abdulaziz Airport (MED) in Madinah for direct transfer to Taif. Provide your flight number and we will track your arrival and have a driver ready." },
            { question: "Can I continue from Taif to Makkah after arriving from Madinah?", answer: "Yes. We offer seamless door-to-door transfers from Madinah through Taif and onward to Makkah as a single booking. The Taif to Makkah leg adds approximately 1.5 hours. Contact us on WhatsApp for a combined route quote." },
            { question: "What vehicles are available for Madinah to Taif?", answer: "We offer Toyota Camry for individuals and couples, GMC Yukon XL for families with luggage, Toyota Staria for groups up to 7, and Toyota Hiace for groups of 8–11. All vehicles are modern, air-conditioned, and fully maintained." }
        ]
    },
    {
        slug: "yanbu-to-taif",
        title: "Yanbu to Taif Taxi | Red Sea to Highland Transfer — 350km",
        description: "Private taxi from Yanbu to Taif. Direct transfer via coastal highway and Route 15. Fixed rate, approximately 4 hours, Yanbu Industrial City and residential areas served.",
        h1: "Yanbu to Taif Private Taxi — 350km Direct Transfer",
        distance: "350 km",
        duration: "4 hours",
        content: "Travel from Yanbu — Saudi Arabia's Red Sea industrial port and petrochemical hub — east into the cool Hejaz highlands to Taif. The 350km route follows the Red Sea coastal highway east, then joins Route 15 southeast ascending into the mountains to Taif. Popular with Yanbu refinery and SABIC workers holidaying in Taif's mountain resorts, and with Taif residents working rotations at Yanbu Industrial City (YIC). We pick up from Yanbu Al Sinaiyah (industrial city), Yanbu Al Bahr (coastal residential), and Yanbu Airport (YNB). Drop-off at all Taif locations including Al Hada, Shafa, Al Hawiya, and city center.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Yanbu to Taif?", answer: "Yanbu to Taif is approximately 350km and takes around 4 hours. No rest stop is typically required for this duration, though we can arrange a prayer break on request." },
            { question: "Do you pick up from Yanbu Industrial City (YIC)?", answer: "Yes. We pick up from all Yanbu Industrial City compounds, port areas, and residential areas, as well as Yanbu Al Bahr and Yanbu Airport (YNB)." },
            { question: "Can I be dropped at Al Hada or Shafa resort from Yanbu?", answer: "Yes. We deliver to any Taif location including Al Hada mountain resort, Shafa highlands, Al Hawiya, Wadi Naaman rose farms, and all city center hotels. Provide your exact accommodation when booking." },
            { question: "Is there a direct road from Yanbu to Taif?", answer: "Yes. The route uses the Red Sea coastal highway east to Route 15, which climbs into the Hejaz highlands toward Taif. The ascent into the mountains is scenic and the roads are well-maintained." }
        ]
    },
    {
        slug: "tabuk-to-taif",
        title: "Tabuk to Taif Taxi | Northwest Saudi to Hejaz Highlands — 1,100km",
        description: "Private taxi from Tabuk to Taif. Long-haul intercity transfer via Route 65 and Route 15 south. Fixed rate, approximately 11 hours, two rest stops.",
        h1: "Tabuk to Taif Private Taxi — 1,100km Long-Haul Transfer",
        distance: "1,100 km",
        duration: "11 hours",
        content: "Travel from the northwest Saudi city of Tabuk — gateway to NEOM, AlUla, and the Jordan border — south to the Hejaz highland city of Taif. The 1,100km route follows Route 65 (Hijaz Road) south through the Nefud Desert toward Madinah, then continues south on Route 15 through the highlands to Taif — approximately 11 hours with two scheduled prayer and rest stops. This corridor is used by NEOM and Tabuk project workers connecting to the Makkah Region for Umrah, and by Taif residents travelling north for work assignments or Jordan border crossings. We pick up from Tabuk city, Prince Sultan Airport (TUU), and all NEOM-area accommodations.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Tabuk to Taif?", answer: "Tabuk to Taif is approximately 1,100km via Route 65 south and Route 15. The journey takes around 11 hours with two scheduled rest stops. An early morning departure from Tabuk arrives in Taif by evening." },
            { question: "Can I stop in Madinah on the way from Tabuk to Taif?", answer: "Yes. Madinah is approximately mid-route between Tabuk and Taif. We can plan a Ziyarat stop in Madinah — typically 2–3 hours — before continuing south to Taif. Mention this when booking for an adjusted itinerary." },
            { question: "Do you pick up from NEOM for a Taif transfer?", answer: "Yes. If your origin is NEOM Bay, The Line site, or Sharma, we pick up from there and route via Tabuk south to Taif. NEOM to Taif adds approximately 2.5–3 hours to the Tabuk leg." },
            { question: "Is an overnight stop needed for Tabuk to Taif?", answer: "An 11-hour journey can be completed in a single day with two rest stops if departing early morning (5–6am). Alternatively, we can plan an overnight stop in Madinah and continue to Taif the next morning — ideal for pilgrims wanting to pray at Masjid Al-Nabawi." }
        ]
    },
    {
        slug: "taif-to-jeddah",
        title: "Taif to Jeddah Taxi | Highland to Red Sea City Transfer — 170km",
        description: "Private taxi from Taif to Jeddah city. Scenic mountain descent to the Red Sea coast. Fixed rate, approximately 2.5 hours, all Taif districts and Jeddah areas served.",
        h1: "Taif to Jeddah Taxi — 170km City Transfer",
        distance: "170 km",
        duration: "2.5 hours",
        content: "Travel from the cool Hejaz highlands of Taif down to the vibrant Red Sea city of Jeddah. The 170km journey descends approximately 1,800m from Taif's mountain plateau to sea level in Jeddah — a scenic drive taking around 2.5 hours. Popular with Taif families heading to Jeddah for shopping, Al Balad sightseeing, Corniche dining, or to catch a domestic flight. This route is distinct from the Taif to Jeddah Airport transfer — we drop off at any Jeddah address including Al Hamra, Al Rawdah, Al Zahra, the Corniche, North Jeddah, and all residential and hotel districts. We pick up from all Taif areas including Al Hada, Shafa, Al Hawiya, Wadi Naaman, and city center.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Taif to Jeddah city?", answer: "Taif to Jeddah city center is approximately 170km and takes 2.5 hours via the mountain highway. The descent from Taif's highlands to Jeddah's coast is one of the most scenic drives in the Hejaz region." },
            { question: "What is the difference between Taif to Jeddah city and Taif to Jeddah Airport?", answer: "The Taif to Jeddah city transfer drops you at any Jeddah address — hotel, residential, Corniche, or mall. The Taif to Jeddah Airport (KAIA) transfer is specifically for flight departures. If you are catching a flight, book the airport route; for sightseeing or shopping in Jeddah, book this city transfer." },
            { question: "Do you pick up from Al Hada and Shafa for the Jeddah city transfer?", answer: "Yes. We pick up from all Taif areas including Al Hada mountain resort, Shafa highlands, Al Hawiya, and all Taif city center hotels. Simply provide your pickup location when booking." },
            { question: "Can I book a return Taif–Jeddah–Taif round trip?", answer: "Yes. We offer round-trip bookings with a discounted combined rate. WhatsApp us with your Taif address, Jeddah destination, and travel dates for a fixed round-trip quote." },
            { question: "Do you drop off at Al Balad (Jeddah Old Town) and the Corniche?", answer: "Yes. We deliver to all Jeddah areas including Al Balad (Historic Jeddah), the Corniche, Al Hamra, Al Rawdah, Al Zahra, Obhur, and North Jeddah. Provide your exact address when booking." }
        ]
    },
    {
        slug: "jeddah-to-abha",
        title: "Jeddah to Abha Taxi | Red Sea to Asir Mountains Transfer — 610–650 km",
        description: "Private taxi from Jeddah to Abha, capital of Asir Province. Scenic Hejaz to Asir highlands transfer — 610–650 km, approximately 7–8.5 hours. Fixed rate, all Jeddah and Abha areas.",
        h1: "Jeddah to Abha Taxi — 610–650 km Highland Transfer",
        distance: "610–650 km",
        duration: "7 - 8.5 hours",
        content: "Travel from Jeddah's Red Sea coast deep into the Asir highlands to Abha — Saudi Arabia's highland garden city sitting at 2,200m above sea level. The 610–650 km journey usually follows the coastal highway via Al Qunfudhah before climbing the Asir escarpment to Abha. Abha is one of Saudi Arabia's most visited domestic tourism destinations, known for its cool climate, Al Soudah cable car, Habala village, Asir National Park, and vibrant weekend markets. A popular route for Jeddah families seeking a highland escape during the summer months. We pick up from all Jeddah districts including KAIA airport, Al Hamra, Al Rawdah, North Jeddah, and the Corniche. We deliver to all Abha areas including city center, Green Mountain (Jabal Al Akhdar), Al Soudah, Khamis Mushait, and all Asir tourism sites.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Abha?", answer: "Jeddah to Abha is approximately 610–650 km and takes 7–8.5 hours, depending on the road chosen. The route passes through Al Qunfudhah and climbs dramatically up the Asir escarpment into the highlands. Scenery is spectacular on the final mountain ascent section." },
            { question: "What is there to do in Abha?", answer: "Abha is Saudi Arabia's premier highland tourism destination. Key attractions include Al Soudah Cable Car, Habala (the hanging village), Asir National Park, Green Mountain viewpoint, Rijal Almaa heritage village, and weekend markets. The cool summer climate (18–25°C vs 40°C in Jeddah) is the main draw for Saudi families." },
            { question: "Can I book Jeddah to Abha and then continue to Al Baha?", answer: "Yes. We can plan a multi-city itinerary — Jeddah to Al Baha (midway) with a stop, then continue to Abha, or reverse. WhatsApp us for a multi-leg itinerary with a combined fixed rate." },
            { question: "Is the Jeddah to Abha route scenic?", answer: "Yes. The Asir escarpment section — approximately the last 80km approaching Abha — is one of the most dramatic mountain roads in Saudi Arabia. The road climbs from near sea level to 2,200m through terraced hillsides, mist, and mountain villages." },
            { question: "Do you serve Khamis Mushait near Abha?", answer: "Yes. Khamis Mushait is just 30km from Abha and is the larger commercial city in the Asir Region. We drop off at all Khamis Mushait locations including hotels, hospitals, and residential areas." }
        ]
    },
    {
        slug: "abha-to-jeddah",
        title: "Abha to Jeddah Taxi | Asir Mountains to Red Sea City Transfer — 610–650 km",
        description: "Private taxi from Abha to Jeddah. Asir highlands to the Red Sea coast — 610–650 km, 7–8.5 hours. Pick up from all Abha areas, Khamis Mushait, and Asir tourism sites.",
        h1: "Abha to Jeddah Taxi — 610–650 km Asir to Hejaz Transfer",
        distance: "610–650 km",
        duration: "7 - 8.5 hours",
        content: "Travel from the cool Asir highlands of Abha back to the Red Sea city of Jeddah — descending from 2,200m down through the dramatic Asir escarpment to the Hejaz coast. The 610–650 km route usually follows the coastal highway via Al Qunfudhah, arriving in Jeddah approximately 7–8.5 hours later. We pick up from all Abha areas including Al Soudah, Green Mountain (Jabal Al Akhdar), city center, Khamis Mushait, and all Asir tourism sites. We deliver to all Jeddah addresses including KAIA airport, Al Hamra, Corniche, Al Balad, North Jeddah, and all hotels. Early morning departures from Abha arriving in Jeddah by early afternoon are recommended for KAIA flight connections.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Abha to Jeddah?", answer: "Abha to Jeddah is approximately 610–650 km and takes 7–8.5 hours, depending on the road chosen. The descent from Abha's 2,200m altitude to Jeddah's sea-level coast includes spectacular mountain scenery on the Asir escarpment section." },
            { question: "What time should I leave Abha to catch a Jeddah flight?", answer: "For a KAIA Jeddah Airport departure, add your travel time (7–8.5 hours) plus at least 2 hours check-in buffer. For a 2pm flight, plan to leave Abha in the very early hours. We can arrange very early morning pickups — just WhatsApp your flight details when booking." },
            { question: "Do you pick up from Al Soudah and Habala for the Jeddah transfer?", answer: "Yes. We pick up from Al Soudah Cable Car area, Habala village, Rijal Almaa, and all Asir tourism sites within reasonable distance of Abha. Mention your exact pickup location when booking for accurate scheduling." },
            { question: "Can you drop me at Jeddah Al Balad (Historic Jeddah) instead of a hotel?", answer: "Yes. We drop off at any Jeddah address — Al Balad old town, Corniche hotels, Al Hamra, North Jeddah compounds, or KAIA airport. Provide your exact destination when booking." }
        ]
    },
    {
        slug: "jeddah-to-yanbu",
        title: "Jeddah to Yanbu Taxi | Red Sea Coast North Transfer — 350km",
        description: "Private taxi from Jeddah to Yanbu city. 350km coastal highway, approximately 3.5 hours. Yanbu Al Bahr dive resort area and Yanbu industrial zone served. Fixed rate.",
        h1: "Jeddah to Yanbu Taxi — 350km Red Sea Coast Transfer",
        distance: "350 km",
        duration: "3.5 hours",
        content: "Travel north from Jeddah along the Red Sea coast to Yanbu — the second-largest port city on Saudi Arabia's western coast. The 350km route follows the coastal highway northward, passing through Rabigh and KAEC before arriving in Yanbu approximately 3.5 hours later. Yanbu has two distinct areas: Yanbu Al Bahr (Old Town and dive resort area) and Yanbu Al Sinaiyah (the vast industrial port complex). We serve both. Popular with dive tourism visitors heading to Yanbu's world-class Red Sea reefs, and business travelers connecting to the industrial zone's factories and port operations. We pick up from all Jeddah districts.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Jeddah to Yanbu?", answer: "Jeddah to Yanbu city is approximately 350km along the coastal highway and takes 3–3.5 hours. The route passes through Rabigh and the King Abdullah Economic City (KAEC) area along the Red Sea coast." },
            { question: "What is Yanbu Al Bahr?", answer: "Yanbu Al Bahr is the historic old town and coastal resort area of Yanbu. It is known for its coral reefs, dive sites, corniche, and traditional architecture. It is approximately 10km from Yanbu Al Sinaiyah (the industrial port area)." },
            { question: "Is Yanbu a good diving destination?", answer: "Yes. Yanbu is often called the City of Flowers and Divers. Its Red Sea reefs are considered among the best beginner-to-intermediate dive sites on the Red Sea's northern coast, with warm water, good visibility, and abundant marine life." },
            { question: "Can I travel from Jeddah to Yanbu and then continue to Madinah?", answer: "Yes. Yanbu to Madinah is approximately 220km and 2.5 hours east via Route 60. We can plan a Jeddah → Yanbu → Madinah multi-leg transfer. WhatsApp us for a combined itinerary and fixed rate." }
        ]
    },
    {
        slug: "yanbu-to-jeddah",
        title: "Yanbu to Jeddah Taxi | Red Sea Coast South Transfer — 350km",
        description: "Private taxi from Yanbu to Jeddah. 350km Red Sea coastal highway, 3.5 hours. Pick up from Yanbu Al Bahr, Yanbu industrial zone, and all Yanbu addresses. KAIA airport connections.",
        h1: "Yanbu to Jeddah Taxi — 350km Coastal Transfer",
        distance: "350 km",
        duration: "3.5 hours",
        content: "Travel south from Yanbu along the Red Sea coast to Jeddah — the 350km coastal highway takes approximately 3.5 hours via Rabigh and KAEC. Popular for divers and tourists finishing a Yanbu Red Sea itinerary and heading to Jeddah for KAIA flight departures or onward travel to Makkah and Madinah. We pick up from all Yanbu areas including Yanbu Al Bahr (dive resort area), Yanbu Al Sinaiyah (industrial port), and all residential areas. We deliver to all Jeddah addresses and KAIA airport.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Yanbu to Jeddah?", answer: "Yanbu to Jeddah is approximately 350km and takes 3–3.5 hours via the Red Sea coastal highway." },
            { question: "Can I connect from Yanbu to KAIA Jeddah Airport for a flight?", answer: "Yes. Allow 3.5 hours travel time plus 2 hours airport check-in buffer — depart Yanbu at least 5.5 hours before your flight departure time." },
            { question: "Do you pick up from the Yanbu dive resort area?", answer: "Yes. We pick up from all Yanbu Al Bahr addresses including dive centres, hotels, the waterfront Corniche, and residential areas. Also from Yanbu Al Sinaiyah and all industrial zone facilities." }
        ]
    },
    {
        slug: "madinah-to-jeddah",
        title: "Madinah to Jeddah Taxi | Holy City to Red Sea City Transfer — 400km",
        description: "Private taxi from Madinah to Jeddah. 400km via Hijrah Highway, approximately 4 hours. Hajj-permitted for Makkah connections. From all Madinah hotels and Masjid Al-Nabawi area.",
        h1: "Madinah to Jeddah Taxi — 400km Hijrah Highway Transfer",
        distance: "400 km",
        duration: "4 hours",
        content: "Travel from the blessed city of Madinah to Jeddah's Red Sea metropolis — 400km via the Hijrah Highway taking approximately 4 hours. This is one of the most-travelled pilgrimage routes in Saudi Arabia, used by pilgrims completing Ziyarat in Madinah before flying home from KAIA Jeddah Airport, and by Umrah visitors moving between the two holy cities via Jeddah. We pick up from all Madinah areas including Masjid Al-Nabawi hotels, Quba area, and all central Madinah addresses. We deliver to all Jeddah addresses including KAIA airport and all Jeddah hotels. If you require onward connection from Jeddah to Makkah, we have Hajj-permitted vehicles for the full Madinah → Jeddah → Makkah itinerary.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah to Jeddah?", answer: "Madinah to Jeddah is approximately 400km and takes 4 hours via the Hijrah Highway (Route 60 west). The route is a fast, well-maintained dual carriageway through the Hejaz desert." },
            { question: "Can I go from Madinah to Jeddah Airport (KAIA) for a flight?", answer: "Yes. We offer direct Madinah to KAIA airport transfers. Allow 4 hours travel time plus 2 hours airport buffer — depart Madinah at least 6 hours before your flight departure time." },
            { question: "Is the Haramain Express Train faster than a taxi from Madinah to Jeddah?", answer: "The Haramain High Speed Railway connects Madinah to KAIA Jeddah Airport in about 2 hours at much lower cost. For solo travellers, the train is generally preferable. For families with heavy luggage, elderly passengers, or groups requiring door-to-door service, a private taxi is more practical." },
            { question: "Do you offer Madinah to Jeddah to Makkah three-city transfer?", answer: "Yes. Madinah → Jeddah → Makkah is a popular Umrah itinerary. We offer the full three-city route with Hajj-permitted vehicles for Makkah entry. WhatsApp us for a combined fixed rate." }
        ]
    },
    {
        slug: "al-baha-to-jeddah",
        title: "Al Baha to Jeddah Taxi | Hejaz Highlands to Red Sea City — 390km",
        description: "Private taxi from Al Baha to Jeddah. Hejaz highlands to Red Sea coast — 390km, approximately 4.5 hours. All Al Baha districts and Jeddah areas served. Fixed rate.",
        h1: "Al Baha to Jeddah Taxi — 390km Highlands to Coast",
        distance: "390 km",
        duration: "4.5 hours",
        content: "Travel from Al Baha's cool Hejaz highlands down to Jeddah's Red Sea coast — a 390km journey descending from 1,700m altitude to sea level in approximately 4.5 hours. Al Baha Province is one of Saudi Arabia's most beautiful highland regions, known for ancient stone villages, pomegranate orchards, and forested mountains. The route follows Route 15 north through the Hejaz escarpment, passing through Al Qunfudhah before reaching Jeddah. We pick up from all Al Baha areas including Al Baha city, Al Aqiq, Baljurashi, Dhee Ayn (the marble village), and Al Sarat highlands. We deliver to all Jeddah addresses and KAIA airport.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Al Baha to Jeddah?", answer: "Al Baha to Jeddah is approximately 390km and takes 4–4.5 hours via Route 15 north through the Hejaz highlands. The route is scenic — especially the section descending from Al Baha's mountain plateau." },
            { question: "What is Al Baha famous for?", answer: "Al Baha Province is known for ancient stone villages (Dhee Ayn, Al Ain), pomegranate orchards, cedar forests on the Al Sarat plateau, and traditional Hejazi highland architecture. It is a popular domestic tourism destination for Saudi families escaping the summer heat." },
            { question: "Do you pick up from Dhee Ayn marble village for the Jeddah transfer?", answer: "Yes. We pick up from Dhee Ayn, Al Aqiq, Baljurashi, and all Al Baha Province locations. Provide your exact address when booking." }
        ]
    },
    {
        slug: "riyadh-to-al-baha",
        title: "Riyadh to Al-Baha Taxi | Capital to Hejaz Highlands — 660km Private Transfer",
        description: "Private taxi from Riyadh to Al-Baha. 660km, approximately 7 hours via Taif and Route 15 south. Al-Baha highland destination: Dhee Ain marble village, Raghadan Forest, ABT Airport. Fixed rate.",
        h1: "Riyadh to Al-Baha Taxi — 660km Capital to Hejaz Highlands",
        distance: "660 km",
        duration: "7 hours",
        content: "Private taxi from Riyadh to the highland city of Al-Baha — a 660km journey taking approximately 7 hours via the main highway west to Taif, then south on Route 15 descending to the Al-Baha plateau. Al-Baha is one of Saudi Arabia's most scenically dramatic highland destinations: Dhee Ain (the white marble village), Raghadan Forest Park (cedar forest and cable car), and traditional Zahrani heritage villages. The city sits at 1,700m altitude — one of the coolest in Saudi Arabia in summer. Popular weekend escape from Riyadh's heat (May–September) and for leisure travel in the highland spring and autumn.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is Riyadh to Al-Baha by taxi?", answer: "Approximately 660km — about 7 hours driving time. The route goes west from Riyadh through Taif (~440km, 4.5 hours) then south on Route 15 to Al-Baha (~220km more, 2.5 hours). One scheduled rest stop is recommended on this journey." },
            { question: "What is the route from Riyadh to Al-Baha?", answer: "Riyadh → Taif via the main dual carriageway (~440km), then Route 15 south from Taif through the Hejaz highlands toward Al-Baha. The second half of the journey (Taif to Al-Baha) passes through some of the most scenic mountain terrain in the Hejaz escarpment — traditional villages, terraced hillsides, and dramatic valley views." },
            { question: "Is Al-Baha worth the drive from Riyadh?", answer: "Yes — Al-Baha is one of Saudi Arabia's most underrated highland destinations. Dhee Ain marble village, Raghadan Forest cable car, and the stone tower-house architecture of Zahran village are genuinely impressive. The 7-hour drive is best done as part of a 2-3 day trip. Riyadh to Al-Baha is popular for summer weekends when Al-Baha at 1,700m is significantly cooler than Riyadh." }
        ]
    },
    {
        slug: "al-baha-to-riyadh",
        title: "Al-Baha to Riyadh Taxi | Hejaz Highlands to Capital — 660km Private Transfer",
        description: "Private taxi from Al-Baha to Riyadh. 660km, approximately 7 hours via Route 15 north and Taif. All Al-Baha pickup points: city hotels, ABT Airport, Dhee Ain, Raghadan Forest. Fixed rate.",
        h1: "Al-Baha to Riyadh Taxi — 660km Hejaz Highlands to Capital",
        distance: "660 km",
        duration: "7 hours",
        content: "Private taxi from Al-Baha to Riyadh — 660km, approximately 7 hours via Route 15 north to Taif, then east to Riyadh. We pick up from all Al-Baha locations: city hotels, ABT Airport, Dhee Ain marble village, Raghadan Forest, Zahran Heritage Village, and Baljurashi. We deliver to all Riyadh addresses including King Khalid International Airport (RUH). Al-Baha Airport (ABT) has limited domestic service — many Al-Baha visitors choose ground transfer to Riyadh rather than domestic connection.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is Al-Baha to Riyadh by taxi?", answer: "Approximately 660km — about 7 hours driving time via Route 15 north through the Hejaz highlands to Taif, then east across the plateau to Riyadh. One scheduled rest stop recommended." },
            { question: "Can you pick up from Al-Baha Airport (ABT) for the Riyadh transfer?", answer: "Yes — we pick up from ABT Airport arrivals and drive directly to Riyadh. Pre-booking is essential as ABT has very limited on-demand transport. Confirm your flight arrival time when booking." },
            { question: "Can I get a taxi from Dhee Ain or Raghadan to Riyadh directly?", answer: "Yes — we do end-of-visit pickups from heritage sites. Common routing: last morning at Dhee Ain marble village → pickup at noon → arrive Riyadh evening. WhatsApp us with your itinerary." }
        ]
    },
    {
        slug: "tabuk-to-jeddah",
        title: "Tabuk to Jeddah Taxi | Northwest Saudi to Red Sea City — 950–980 km",
        description: "Long-distance private taxi from Tabuk to Jeddah. 950–980 km, approximately 10–13 hours. Scheduled rest stops. Fixed rate.",
        h1: "Tabuk to Jeddah Taxi — 950–980 km Northwest to Red Sea",
        distance: "About 950–980 km",
        duration: "10 - 13 hours",
        content: "Long-haul private taxi from Tabuk in northwest Saudi Arabia to the Red Sea city of Jeddah — a 950–980 km journey taking approximately 10–13 hours with two scheduled rest stops. The route depends on road conditions and your addresses; a longer inland routing via Madinah is also possible on request. Overnight or split-day options available. Popular for Tabuk residents and NEOM workers relocating to or from Jeddah, and pilgrims connecting from northwest Saudi Arabia to KAIA airport. We pick up from Tabuk city, Tabuk Airport, NEOM Bay, The Line site, and Al Ula. We deliver to all Jeddah addresses including KAIA airport.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Tabuk to Jeddah?", answer: "Tabuk to Jeddah is approximately 950–980 km and takes around 10–13 hours with two scheduled rest stops. An early morning departure from Tabuk (5–6am) arrives in Jeddah in the early evening." },
            { question: "Can I stop in Madinah on the way from Tabuk to Jeddah?", answer: "Yes, on request. Routing via Madinah makes the journey longer, so mention it when booking and we include it in the quote." },
            { question: "Do you pick up from NEOM for a Jeddah transfer?", answer: "Yes. If your origin is NEOM Bay, The Line site, Sharma, or Gayal, we pick up from there and route via Tabuk south to Jeddah. Add approximately 1.5–2 hours to the journey time." },
            { question: "Is an overnight stop available on Tabuk to Jeddah?", answer: "Yes. We offer an overnight option with a stop in Madinah — departing Tabuk one day, staying overnight in Madinah, then continuing to Jeddah the following morning. Ideal for pilgrims wanting to pray at Masjid Al-Nabawi." }
        ]
    },
    {
        slug: "madinah-to-yanbu",
        title: "Madinah to Yanbu Taxi | Prophet's City to Red Sea Port — 220km",
        description: "Private taxi from Madinah to Yanbu city. 220km west via Route 60, approximately 2.5 hours. Yanbu Al Bahr dive resort and Yanbu industrial zone served. Fixed rate.",
        h1: "Madinah to Yanbu Taxi — 220km Red Sea Coast Transfer",
        distance: "220 km",
        duration: "2.5 hours",
        content: "Travel from Madinah west to Yanbu on the Red Sea coast — a 220km drive taking approximately 2.5 hours via Route 60 through the Hejaz desert. Yanbu is a popular destination for Madinah-based pilgrims and expats heading to the Red Sea for diving, seafood, or connecting to Jeddah via the coastal highway. The route passes through the Hejaz plains before descending to the Red Sea coastal corridor. We pick up from all Madinah hotels and deliver to all Yanbu areas: Yanbu Al Bahr (old town and dive resort area), Yanbu Al Sinaiyah (industrial port), and all residential addresses.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah to Yanbu?", answer: "Madinah to Yanbu is approximately 220km and takes 2–2.5 hours via Route 60 west through the Hejaz plain to the Red Sea coast." },
            { question: "What is Yanbu Al Bahr?", answer: "Yanbu Al Bahr is the historic old town and coastal resort area of Yanbu — known for world-class Red Sea diving, coral reefs, a waterfront corniche, and excellent seafood restaurants. It is distinct from the industrial port area (Yanbu Al Sinaiyah) 10km away." },
            { question: "Can I go from Madinah to Jeddah via Yanbu?", answer: "Yes, though it adds significant distance compared to the direct Madinah–Jeddah Hijrah Highway route. Madinah → Yanbu → Jeddah via the coastal highway is approximately 580km and 6 hours. The direct Madinah → Jeddah route via Route 60 is 415km and 4 hours. The coastal route is scenic but not recommended purely for speed." }
        ]
    },
    {
        slug: "tabuk-to-madinah",
        title: "Tabuk to Madinah Taxi | Northwest Saudi to the Prophet's City — 620–630 km",
        description: "Private taxi from Tabuk to Madinah Al Munawwarah. 620–630 km via Route 65 south, approximately 6.5–8 hours. Scheduled rest stop. Pick up from Tabuk city, Tabuk Airport, NEOM, and Al Ula.",
        h1: "Tabuk to Madinah Taxi — 620–630 km Northwest to Holy City",
        distance: "About 620–630 km",
        duration: "6.5 - 8 hours",
        content: "Private taxi from Tabuk — capital of northwestern Saudi Arabia — south to Madinah Al Munawwarah, City of the Prophet ﷺ. The 620–630 km journey follows Route 65 south through the Hejaz Mountains, passing through Al Ula and its famous Nabataean heritage before arriving in Madinah approximately 6.5–8 hours later. A popular route for Tabuk residents, NEOM workers, and northwest Saudi Arabia pilgrims heading to Madinah for Ziyarat and onward to Makkah for Umrah or Hajj. We pick up from Tabuk city, Tabuk Airport, NEOM Bay/The Line, and Al Ula (Hegra). We deliver to all Madinah hotels.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Tabuk to Madinah?", answer: "Tabuk to Madinah is approximately 620–630 km and takes around 6.5–8 hours with stops via Route 65 south. One rest stop is included. Early morning departures from Tabuk arrive in Madinah by early afternoon." },
            { question: "Can I stop at Al Ula on the way from Tabuk to Madinah?", answer: "Yes. Al Ula (Hegra / Mada'in Saleh) is approximately midway between Tabuk and Madinah on Route 65. We can plan a heritage stop at Al Ula — Hegra Nabataean tombs, Dadan ancient city, or the Al Ula old town — before continuing south to Madinah. Allow an extra 2–3 hours for the Al Ula stop." },
            { question: "Do you pick up from NEOM for a Madinah transfer?", answer: "Yes. We pick up from NEOM Bay, The Line site, Sharma, and the broader Tabuk/northwest area. NEOM to Madinah is approximately 550–600km depending on your specific NEOM location — 6–6.5 hours." }
        ]
    },
    {
        slug: "madinah-to-alula",
        title: "Madinah to Al Ula Taxi | Holy City to Nabataean Heritage — 340km",
        description: "Private taxi from Madinah to Al Ula (Hegra / Mada'in Saleh). 340km north via Route 65, approximately 3.5 hours. Hegra UNESCO site, Dadan, and Al Ula old town served.",
        h1: "Madinah to Al Ula Taxi — 340km Nabataean Heritage Transfer",
        distance: "340 km",
        duration: "3.5 hours",
        content: "Travel from Madinah north to Al Ula — home of Hegra (Mada'in Saleh), Saudi Arabia's first UNESCO World Heritage Site, and one of the most extraordinary archaeological destinations in the world. The 340km journey follows Route 65 north through the Hejaz highland desert, arriving in Al Ula approximately 3.5 hours later. Al Ula has been significantly developed as a tourism destination under Vision 2030, with luxury desert camps, the Maraya Concert Hall (world's largest mirrored building), Hegra Nabataean tombs, and the ancient Dadan civilization site. Popular with pilgrims extending their Madinah visit with a heritage excursion before or after Umrah. We pick up from all Madinah hotels and deliver to all Al Ula locations including Hegra, the old town, and all Al Ula resorts and camps.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah to Al Ula?", answer: "Madinah to Al Ula is approximately 340km and takes 3–3.5 hours via Route 65 north. The road passes through the rocky Hejaz highland desert — an impressive landscape in its own right." },
            { question: "What is Hegra (Mada'in Saleh)?", answer: "Hegra — also called Mada'in Saleh — is a Nabataean city dating from the 1st century BCE, contemporaneous with Petra in Jordan. It features over 100 rock-carved monumental tombs in dramatic sandstone outcrops. It became Saudi Arabia's first UNESCO World Heritage Site in 2008 and is the centrepiece of Al Ula's tourism offering." },
            { question: "Can I do a day trip to Al Ula from Madinah?", answer: "A day trip is possible — departing Madinah at 6am, arriving Al Ula by 9:30am, with 4–5 hours for Hegra and the old town, returning to Madinah by 9pm. However, Al Ula is better experienced with at least one overnight stay. We can arrange the transfer both ways with flexible scheduling." },
            { question: "Is there a Haramain Train from Madinah to Al Ula?", answer: "No. The Haramain High Speed Railway only connects Madinah–KAIA Jeddah–Makkah. There is no rail link from Madinah to Al Ula. Private taxi is the primary transport option for this route." }
        ]
    },
    {
        slug: "madinah-to-abha",
        title: "Madinah to Abha Taxi | Prophet's City to Asir Highlands — 900km",
        description: "Long-distance private taxi from Madinah to Abha, Asir Province. 900km, approximately 9 hours via Taif or Jeddah connection. Scheduled rest stops. Fixed rate.",
        h1: "Madinah to Abha Taxi — 900km Hejaz to Asir Transfer",
        distance: "900 km",
        duration: "9 hours",
        content: "Long-haul private taxi from Madinah Al Munawwarah south to Abha — capital of Asir Province and Saudi Arabia's highland garden city. The 900km journey can be routed via Taif (through the Hejaz highlands) or via Jeddah (coastal highway). The Taif routing adds scenic mountain driving; the Jeddah routing is faster on highway. Either way, the journey takes approximately 9 hours with two scheduled rest stops. An early morning departure from Madinah (5–6am) arrives in Abha by early evening. We pick up from all Madinah hotels. We deliver to all Abha locations including city center, Green Mountain, Al Soudah, and Khamis Mushait.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Madinah to Abha?", answer: "Madinah to Abha is approximately 900km and takes 9–9.5 hours via the most direct route (through Taif or Jeddah). Two rest stops are included. An early morning departure is strongly recommended." },
            { question: "Can I stop in Taif on the way from Madinah to Abha?", answer: "Yes. Taif is on the Madinah–Abha route via the highland highway. A Taif stop — to visit Al Hada, Shubra Palace, or the Taif rose farm area — adds 2–3 hours to the journey. WhatsApp us for a multi-leg itinerary." },
            { question: "Is it possible to do Madinah to Abha in one day?", answer: "Yes, with an early departure (5am). With two rest stops and 9 hours of driving, you arrive in Abha by 3–4pm. For passengers preferring comfort over speed, an overnight stop in Taif or Jeddah is available." }
        ]
    },
    {
        slug: "abha-to-madinah",
        title: "Abha to Madinah Taxi | Asir Highlands to Prophet's City — 900km",
        description: "Long-distance private taxi from Abha to Madinah Al Munawwarah. 900km, approximately 9 hours. Pick up from all Abha areas and Khamis Mushait. Scheduled rest stops.",
        h1: "Abha to Madinah Taxi — 900km Asir to Hejaz Transfer",
        distance: "900 km",
        duration: "9 hours",
        content: "Travel from Abha's cool Asir highlands north to Madinah Al Munawwarah — the City of the Prophet ﷺ. The 900km journey can be routed via Taif (scenic highland route) or via Jeddah (coastal highway) and takes approximately 9 hours with two rest stops. A popular route for Asir residents making Umrah or Hajj pilgrimage via Madinah before proceeding to Makkah. We pick up from all Abha locations including city center, Green Mountain (Jabal Al Akhdar), Al Soudah, and Khamis Mushait. We deliver to all Madinah hotels. For onward connections to Makkah, we can arrange the full Abha → Madinah → Makkah three-city itinerary.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Abha to Madinah?", answer: "Abha to Madinah is approximately 900km and takes 9–9.5 hours with two scheduled rest stops. Departure at 5am from Abha arrives in Madinah by early-to-mid afternoon." },
            { question: "Can I go from Abha to Madinah and then to Makkah for Umrah?", answer: "Yes. Abha → Madinah (9 hrs) → Makkah (4.5 hrs) is a popular two-day Umrah itinerary — arriving in Madinah in the afternoon for Ziyarat and overnight stay, then continuing to Makkah the next morning. We can book the full multi-leg journey at a combined rate." },
            { question: "Do you pick up from Al Soudah for the Madinah transfer?", answer: "Yes. We pick up from Al Soudah resort area, Green Mountain (Jabal Al Akhdar), and all Abha Province tourism sites including Habala village and Rijal Almaa. Provide your exact pickup location when booking." }
        ]
    },
    {
        slug: "makkah-to-yanbu",
        title: "Makkah to Yanbu Taxi | Private Transfer — 350km, 3.5 Hours",
        description: "Private taxi from Makkah to Yanbu Al-Bahr. 350km along the Red Sea coastal highway, approximately 3.5 hours. Fixed rate, Hajj-permitted vehicles available.",
        h1: "Makkah to Yanbu Taxi — 350km Red Sea Coastal Transfer",
        distance: "350 km",
        duration: "3.5 hours",
        content: "Travel from the Holy City of Makkah to Yanbu Al-Bahr — the historic Red Sea port city and Saudi Arabia's petrochemical hub — along the coastal highway north. The 350km journey passes through Jeddah and continues up the Red Sea coast, taking approximately 3.5 hours. Popular for Umrah pilgrims continuing travel northward after their pilgrimage, as well as business travellers connecting to Yanbu's industrial city. Fixed rates from any Makkah hotel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Yanbu?", answer: "Makkah to Yanbu is approximately 350km and takes 3–3.5 hours via the coastal highway through Jeddah." },
            { question: "Does the Makkah to Yanbu route pass through Jeddah?", answer: "Yes — the route passes through or near Jeddah. If you need to make a stop in Jeddah city, we can arrange this at your request." }
        ]
    },
    {
        slug: "yanbu-to-makkah",
        title: "Yanbu to Makkah Taxi | Private Transfer — 350km, 3.5 Hours",
        description: "Private taxi from Yanbu Al-Bahr to Makkah Al-Mukarramah. 350km, approximately 3.5 hours. Direct hotel-to-hotel transfer. Fixed rate, WhatsApp booking.",
        h1: "Yanbu to Makkah Taxi — 350km Red Sea to Holy City Transfer",
        distance: "350 km",
        duration: "3.5 hours",
        content: "Travel from Yanbu Al-Bahr on the Red Sea coast south to Makkah Al-Mukarramah. The 350km journey follows the Red Sea coastal highway south through Jeddah and into Makkah, taking approximately 3.5 hours. Popular with Umrah pilgrims from the Yanbu and Madinah regions and with travellers combining a Red Sea coast visit with an Umrah pilgrimage.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "Do you pick up from Yanbu Industrial City for the Makkah transfer?", answer: "Yes — we serve both Yanbu Al-Bahr (old town) and Yanbu Al-Sinaiyah (Industrial City) for Makkah transfers." },
            { question: "Which Miqat applies when travelling from Yanbu to Makkah for Umrah?", answer: "If departing from Yanbu southward directly toward Makkah, consult a scholar about the applicable Miqat for your specific route. We can plan the transfer accordingly and include any Miqat stop." }
        ]
    },
    {
        slug: "makkah-to-abha",
        title: "Makkah to Abha Taxi | Private Transfer — 600–620 km, 7–8 Hours",
        description: "Private taxi from Makkah to Abha (Asir Region). 600–620 km via Taif and the Asir highland road, approximately 7–8 hours. Scenic mountain route. Fixed rate.",
        h1: "Makkah to Abha Taxi — 600–620 km Holy City to Asir Highlands Transfer",
        distance: "600–620 km",
        duration: "7 - 8 hours",
        content: "Travel from Makkah Al-Mukarramah to Abha — the mountain city capital of Asir Region at 2,200 metres altitude — via the spectacular highland road through Taif and Al Hada. The 600–620 km journey climbs from the Tihama coastal plain through the Asir escarpment to Abha's cool highland altitude. Total journey time is approximately 7–8 hours. Popular with Hajj and Umrah pilgrims from Asir Region returning home after Makkah, and with Makkah-based travellers heading to Abha's famous tourism circuit.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Abha?", answer: "Makkah to Abha is approximately 600–620 km and takes 7–8 hours via Taif and the Asir highland road." },
            { question: "Does the Makkah to Abha route pass through Taif?", answer: "Yes — the most scenic and direct route passes through Taif and then climbs the Asir escarpment via the mountain highway. A brief Taif stop can be included on request." }
        ]
    },
    {
        slug: "abha-to-makkah",
        title: "Abha to Makkah Taxi | Private Transfer — 600–620 km, 7–8 Hours",
        description: "Private taxi from Abha (Asir Region) to Makkah Al-Mukarramah. 600–620 km via Taif highland road, approximately 7–8 hours. Door-to-door service. Fixed rate.",
        h1: "Abha to Makkah Taxi — 600–620 km Asir Highlands to Holy City",
        distance: "600–620 km",
        duration: "7 - 8 hours",
        content: "Travel from Abha — the highland capital of Asir Region — down the spectacular mountain escarpment through Taif to Makkah Al-Mukarramah. The 600–620 km journey takes 7–8 hours via the scenic highland road. We pick up from all Abha locations including Green Mountain, Al Soudah, Khamis Mushait, and Rijal Almaa, and deliver to any Makkah hotel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "Can I go from Abha to Makkah and then to Madinah?", answer: "Yes. Abha → Makkah (7–8 hrs) for Umrah, then Makkah → Madinah (4.5 hrs) for Ziyarat is a classic Umrah itinerary. We can arrange both legs." },
            { question: "Do you pick up from Khamis Mushait?", answer: "Yes — Khamis Mushait is included in our Abha pickup zone at no extra charge. We also cover all Abha Province areas including Al Namas and Bisha." }
        ]
    },
    {
        slug: "makkah-to-al-baha",
        title: "Makkah to Al Baha Taxi | Private Transfer — 340km, 3.5 Hours",
        description: "Private taxi from Makkah to Al Baha (Al Bahah Region). 340km via Taif, approximately 3.5 hours. Fixed rate, door-to-door service.",
        h1: "Makkah to Al Baha Taxi — 340km Holy City to Thee Ain Highlands",
        distance: "340 km",
        duration: "3.5 hours",
        content: "Travel from Makkah to Al Baha — the highland province famous for Thee Ain Historic Village and the Al Bahah escarpment. The 340km route goes via Taif into the Al Baha highlands, taking approximately 3.5 hours. Al Baha is a common origin for Umrah pilgrims from the southwestern highlands of Saudi Arabia.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long is the drive from Makkah to Al Baha?", answer: "Makkah to Al Baha is approximately 340km and takes 3–3.5 hours via Taif and the Al Baha highland road." },
            { question: "Can I stop at Thee Ain Village en route?", answer: "Thee Ain is a short detour from the main Al Baha road. We can include a stop on request — let us know when booking." }
        ]
    },
    {
        slug: "al-baha-to-makkah",
        title: "Al Baha to Makkah Taxi | Private Transfer — 340km, 3.5 Hours",
        description: "Private taxi from Al Baha to Makkah Al-Mukarramah. 340km, approximately 3.5 hours. Door-to-door service. Fixed rate.",
        h1: "Al Baha to Makkah Taxi — 340km Highlands to Holy City Transfer",
        distance: "340 km",
        duration: "3.5 hours",
        content: "Travel from Al Baha province down to Makkah Al-Mukarramah via the Taif highland road. The 340km journey descends the escarpment through dramatic mountain scenery before arriving in Makkah, taking approximately 3.5 hours. We pick up from all Al Baha areas including Thee Ain, Al Mandaq, and Biljurashi.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "Do you pick up from Thee Ain for the Makkah transfer?", answer: "Yes — Thee Ain and surrounding Al Baha villages are in our pickup zone. Provide your exact location when booking." },
            { question: "Can I combine Al Baha to Makkah with a Taif stop?", answer: "Yes — Taif is on the route between Al Baha and Makkah. A stop at Al Hada, Shafa, or central Taif can be included on request." }
        ]
    },
    {
        slug: "makkah-to-tabuk",
        title: "Makkah to Tabuk Taxi | Long Distance Transfer — 1,400km, 13 Hours",
        description: "Long-distance private taxi from Makkah to Tabuk Region. 1,400km via the Red Sea coastal highway north. Scheduled rest stops, two drivers for safety. Fixed rate.",
        h1: "Makkah to Tabuk Taxi — 1,400km Holy City to Northwest Saudi Transfer",
        distance: "1,400 km",
        duration: "13 hours",
        content: "Long-distance private taxi from Makkah Al-Mukarramah to Tabuk — gateway to northwest Saudi Arabia including Neom, Al Ula, and Haql. The 1,400km journey follows the Red Sea coastal highway north through Jeddah, Yanbu, and Al Wajh into Tabuk, taking approximately 13 hours with scheduled rest stops. Popular with Tabuk residents returning home after Hajj or Umrah. We assign two drivers for this distance to ensure safe and comfortable travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long does the Makkah to Tabuk drive take?", answer: "Makkah to Tabuk is approximately 1,400km and takes 13–14 hours via the Red Sea coastal highway through Yanbu and Al Wajh. Scheduled rest stops approximately every 3–4 hours." },
            { question: "Do you assign two drivers for the Makkah to Tabuk journey?", answer: "Yes — for journeys over 10 hours, we assign two drivers who alternate. This ensures safety and that no single driver exceeds regulated driving hours." }
        ]
    },
    {
        slug: "dammam-to-jeddah",
        title: "Dammam to Jeddah Taxi | Eastern Province to Red Sea — 1,100km, 10 Hours",
        description: "Private taxi from Dammam or Al Khobar to Jeddah. 1,100km via Route 40 through Riyadh. Fixed rate, long-distance comfort vehicle, two drivers on request.",
        h1: "Dammam to Jeddah Taxi — Eastern Province to Red Sea Gateway",
        distance: "1,100 km",
        duration: "10 hours",
        content: "Private taxi from Dammam (or Al Khobar) to Jeddah — 1,100km via Route 40 through Riyadh, continuing west on the Riyadh–Makkah–Jeddah highway. A 10-hour journey through the heart of Saudi Arabia, passing the Hejaz escarpment and descending to Jeddah on the Red Sea coast. Popular for expat relocations, business travellers, and families moving between the Eastern Province and the Hejaz. We provide two drivers on request for full-day journeys.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How long does Dammam to Jeddah take by taxi?", answer: "Approximately 10–11 hours depending on traffic through Riyadh and at the Hejaz mountain descent. We schedule a rest stop in Riyadh or Al-Dawadmi (midpoint) for 30 minutes." },
            { question: "Is two drivers available for Dammam to Jeddah?", answer: "Yes — for this long journey, two-driver option is available on request. Drivers alternate every 4 hours. Same fixed price — ask when booking." }
        ]
    },
    {
        slug: "jeddah-to-dammam",
        title: "Jeddah to Dammam Taxi | Red Sea to Eastern Province — 1,100km, 10 Hours",
        description: "Private taxi from Jeddah to Dammam or Al Khobar. 1,100km via Route 40 through Riyadh. Fixed rate, long-distance comfort vehicle.",
        h1: "Jeddah to Dammam Taxi — Red Sea to Eastern Province",
        distance: "1,100 km",
        duration: "10 hours",
        content: "Private taxi from Jeddah to Dammam (Eastern Province). 1,100km via Route 40 — ascending the Hejaz escarpment east of Jeddah, crossing the Najd plateau through Riyadh, then descending to the flat eastern lowlands and the Arabian Gulf coast. Return leg of the Dammam–Jeddah corridor. Pickup from Jeddah hotels, King Abdulaziz Airport (JED), or any Jeddah address.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "Can I be picked up at Jeddah King Abdulaziz Airport for the Dammam journey?", answer: "Yes — we provide flight-tracked pickup at KAIA (JED) arrivals. Confirm your flight number when booking. Name board at arrivals hall exit." },
            { question: "What is the road like from Jeddah to Dammam?", answer: "The Jeddah–Riyadh highway is a well-maintained dual carriageway. The Hejaz mountain section (first 100km east of Jeddah) has winding roads requiring careful driving — all our long-distance drivers are experienced on this route." }
        ]
    },
    {
        slug: "dammam-to-bahrain",
        title: "Dammam to Bahrain Taxi | King Fahd Causeway Transfer to Manama",
        description: "Taxi from Dammam or Al Khobar to Bahrain via King Fahd Causeway. Door-to-door Manama transfer. Border times, documents and a WhatsApp quote.",
        h1: "Dammam to Bahrain Taxi — King Fahd Causeway to Manama",
        distance: "About 70 km",
        duration: "1.5 - 3 hours (incl. border checks)",
        content: "Private taxi from Dammam (or Al Khobar) to Manama, Bahrain via the King Fahd Causeway. Door-to-door service — pickup at your Dammam hotel or address, drop-off at your Bahrain destination. Your driver stays with you through both immigration checkpoints; cross-border eligibility of the vehicle and driver is confirmed with your quote. The Causeway is 25km long — allow 20–90 minutes at checkpoints depending on the day.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Can all nationalities cross the Bahrain Causeway by taxi?", answer: "GCC nationals can cross freely. Non-GCC residents require a valid Bahrain visa (or eVisa). Some nationalities receive Bahrain visa on arrival. Check Bahrain eVisa eligibility before travel." },
            { question: "How long does the Causeway crossing take on a normal day?", answer: "Driving the Causeway: 20–30 minutes. Immigration checkpoints (Saudi exit + Bahrain entry): 15–45 minutes on a weekday. Thursday evening / Friday peak: 1.5–2 hours at checkpoints." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway, the bridge linking Saudi Arabia's Eastern Province with Bahrain." },
            { question: "When are causeway queues longest?", answer: "Queues are longest on Thursday evenings, Fridays and public holidays. Travel early in the day to save time." },
        ]
    },
    {
        slug: "bahrain-to-dammam",
        title: "Bahrain to Dammam Taxi | King Fahd Causeway Return Transfer",
        description: "Taxi from Manama Bahrain to Dammam or Al Khobar via King Fahd Causeway. Drop-off at DMM Airport, hotels or homes. Quote on WhatsApp.",
        h1: "Bahrain to Dammam Taxi — Manama to Eastern Province via Causeway",
        distance: "About 70 km",
        duration: "1.5 - 3 hours (incl. border checks)",
        content: "Return taxi from Manama (or any Bahrain city) to Dammam, Al Khobar, KFAC Airport, or Dhahran via the King Fahd Causeway. Pickup from your Bahrain hotel or address, door-to-door to your Saudi destination. Pre-book the return leg when booking your outward Dammam–Bahrain journey.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Can I be dropped at KFAC Airport from Bahrain?", answer: "Yes — pickup in Manama, Bahrain and drop-off at KFAC Airport (DMM) is a common route. Allow 2–2.5 hours total for normal days — add extra buffer if crossing on Thursday/Friday." },
            { question: "Do I need to pre-book a return from Bahrain?", answer: "Yes — we recommend booking both outward and return at the same time. Pre-booking helps us plan a vehicle for your return regardless of timing." },
            { question: "Which border do you cross?", answer: "We cross at the King Fahd Causeway, the bridge linking Saudi Arabia's Eastern Province with Bahrain." },
            { question: "What documents do I need?", answer: "GCC nationals cross with their ID. Other nationalities need a valid Saudi visa or residency (with exit/re-entry) to enter Saudi Arabia." },
            { question: "When are causeway queues longest?", answer: "Queues are longest on Thursday evenings, Fridays and public holidays. Travel early in the day to save time." },
        ]
    },
    {
        slug: "khobar-to-jeddah",
        title: "Khobar to Jeddah Taxi | Eastern Province to Red Sea — 1,100km",
        description: "Private taxi from Al Khobar to Jeddah. 1,100km via Riyadh and Route 40. Fixed rate, long-distance comfortable vehicle.",
        h1: "Khobar to Jeddah Taxi — Eastern Province to Jeddah",
        distance: "1,100 km",
        duration: "10 hours",
        content: "Private taxi from Al Khobar to Jeddah — same highway as Dammam–Jeddah, departing from Al Khobar. 1,100km via Route 40 west through Riyadh. Pickup from Khobar hotels, the Gulf Corniche area, or Aramco compound.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "Is there a difference between Dammam to Jeddah and Khobar to Jeddah?", answer: "The journey time is similar — Al Khobar is 30km from central Dammam so departure point differs slightly but route and duration are the same. Both cities use Route 40 west." }
        ]
    },
    {
        slug: "jeddah-to-khobar",
        title: "Jeddah to Khobar Taxi | Red Sea to Eastern Province Transfer",
        description: "Private taxi from Jeddah to Al Khobar. 1,100km via Route 40 through Riyadh. Fixed rate, door-to-door.",
        h1: "Jeddah to Khobar Taxi — Red Sea to Eastern Province",
        distance: "1,100 km",
        duration: "10 hours",
        content: "Private taxi from Jeddah to Al Khobar. Return leg of the Khobar–Jeddah corridor. Drop-off to Khobar Corniche hotels, Aramco compound, Dhahran, or anywhere in the Eastern Province. Pickup from Jeddah King Abdulaziz Airport (JED) with flight tracking available.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "Can I be dropped at the Aramco compound in Dhahran from Jeddah?", answer: "Yes — drop-off to Dhahran, Aramco compound, KFUPM campus, or anywhere in the Eastern Province is available. Confirm your specific destination when booking." }
        ]
    },
    {
        slug: "dammam-to-khobar",
        title: "Dammam to Khobar Taxi | Eastern Province Intercity Transfer",
        description: "Taxi from Dammam to Al Khobar. 30km, 30 minutes. Hotel transfers, KFAC Airport connections, business districts. Fixed rate.",
        h1: "Dammam to Khobar Taxi — Eastern Province Intercity",
        distance: "30 km",
        duration: "30 minutes",
        content: "Short intercity taxi from Dammam city to Al Khobar — 30km along the Dammam–Khobar arterial highway, approximately 30 minutes. Common for airport connections (KFAC to Khobar hotels), business meetings, and accessing the Khobar Gulf Corniche from Dammam accommodation.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "What is the best route from Dammam to Khobar?", answer: "The main Dammam–Khobar highway (King Fahd Road) is the standard route — 30km, 25–30 minutes without traffic. King Abdullah Road is an alternative if there are delays." }
        ]
    },
    {
        slug: "khobar-to-dammam",
        title: "Khobar to Dammam Taxi | Eastern Province Intercity Transfer",
        description: "Taxi from Al Khobar to Dammam. 30km, 30 minutes. Hotel pickups, business transfers, KFAC Airport connections.",
        h1: "Khobar to Dammam Taxi — Eastern Province Intercity",
        distance: "30 km",
        duration: "30 minutes",
        content: "Intercity taxi from Al Khobar to Dammam city centre. Return leg of the Dammam–Khobar route. Common for KFAC Airport drop-offs from Khobar hotels, Corniche area pickups, and business district transfers.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Can I get a taxi from the Khobar Corniche to Dammam centre?", answer: "Yes — pickup at any Khobar Corniche hotel or address, drop-off anywhere in Dammam. Fixed rate, 30 minutes on the main highway." }
        ]
    },
    {
        slug: "dammam-to-jubail",
        title: "Dammam to Jubail Taxi | Eastern Province to Jubail Industrial City",
        description: "Taxi from Dammam to Jubail Industrial City. 100km, 1 hour via coastal Highway 5. Contractor transfers, corporate pickups, group vehicles available.",
        h1: "Dammam to Jubail Taxi — Eastern Province to Industrial City",
        distance: "100 km",
        duration: "1 hour",
        content: "Private taxi from Dammam to Jubail Industrial City — 100km north along the Arabian Gulf coastal highway (Route 5). Popular for contractor arrivals at KFAC Airport transiting to Jubail, corporate staff between Dammam and Jubail, and executives visiting SABIC, SADAF, and other Jubail facilities. Group vehicles (4–12 passengers) are available for shift rotations.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "How do I specify which gate or facility in Jubail?", answer: "Jubail Industrial City is vast — tell us the company name and gate number (or facility name) when booking. Our drivers know the major facilities: SABIC, SADAF, SAFCO, National Petrochemical Company, etc." },
            { question: "Do you offer group transport for shift rotations to Jubail?", answer: "Yes — Toyota Hiace (11 passengers) and GMC Yukon XL (7 passengers) are available for group shift transfers. Contact us with group size and shift schedule for a fixed monthly rate." }
        ]
    },
    {
        slug: "abha-to-najran",
        title: "Abha to Najran Taxi | Asir Mountains to Najran — 255–265 km",
        description: "Private taxi from Abha to Najran — 255–265 km, 3–3.5 hours east through the Asir highlands. Fixed rate.",
        h1: "Abha to Najran Taxi — Asir to the Deep South",
        distance: "255–265 km",
        duration: "3 - 3.5 hours",
        content: "Private taxi from Abha east to Najran — Saudi Arabia's southernmost city, near the Yemen border. The 255–265 km journey crosses the Asir highlands on Route 15, descending into the Najran Valley where an ancient oasis city and historical sites (Ukhdood, Najran Old Town) await. A less-travelled but scenically dramatic route.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "What is in Najran that is worth visiting from Abha?", answer: "Najran has Al-Ukhdood (an ancient pre-Islamic archaeological site mentioned in the Quran), Najran Palace Museum, the old mud-brick city, and the Najran Valley with dramatic palm-lined wadis. The Najran Corniche along Wadi Najran is the most scenic area." }
        ]
    },
    {
        slug: "najran-to-abha",
        title: "Najran to Abha Taxi | Southern Saudi to Asir Mountains — 255–265 km",
        description: "Private taxi from Najran to Abha — 255–265 km, 3–3.5 hours through the Asir highlands. Fixed rate.",
        h1: "Najran to Abha Taxi — Southern Saudi to Asir",
        distance: "255–265 km",
        duration: "3 - 3.5 hours",
        content: "Return taxi from Najran west to Abha through the Asir mountain highlands. Pickup from Najran city, hotel, or Najran Airport (EAM) with flight tracking. Drop-off in Abha city or Khamis Mushait.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Can I be picked up at Najran Airport (EAM) for Abha?", answer: "Yes — flight-tracked pickup at Najran Airport (EAM) with name board at arrivals. Direct to Abha city or Khamis Mushait." }
        ]
    },
    {
        slug: "riyadh-to-najran",
        title: "Riyadh to Najran Taxi | Private Car Al-Ukhdood, Bir Hima UNESCO & EAM Airport",
        description: "Private taxi from Riyadh to Najran — 980km, 10 hours. Al-Ukhdood Quranic ruins, Bir Hima UNESCO, EAM Airport. Fixed rate with two rest stops.",
        h1: "Riyadh to Najran Taxi — Al-Ukhdood, Bir Hima UNESCO & Airport Transfer",
        distance: "980 km",
        duration: "10 hours",
        content: "Full-day private taxi from Riyadh south to Najran through Wadi Al-Dawasir and the southern plateau. Overnight or early-morning departures from Riyadh arrive in Najran by morning. Pickup from Riyadh city, airport (RUH), or hotel. Drop-off at Najran hotel, EAM Airport, or direct to Al-Ukhdood archaeological site on arrival.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "How long does Riyadh to Najran take by taxi?", answer: "Approximately 10 hours — 980km via the southern highway through Wadi Al-Dawasir. Two rest stops are standard. An overnight departure from Riyadh arrives in Najran at morning, allowing a full day at Al-Ukhdood and Emara Palace." },
            { question: "Can I go directly to Al-Ukhdood from Riyadh?", answer: "Yes — for early arrivals, the driver can route directly to Al-Ukhdood (5km from Najran city) before hotel check-in, especially useful for morning light at the site." }
        ]
    },
    {
        slug: "najran-to-riyadh",
        title: "Najran to Riyadh Taxi | Private Car from EAM Airport & Heritage Sites",
        description: "Private taxi from Najran to Riyadh — 980km, 10 hours. Pickup from EAM Airport, Al-Ukhdood, hotels. Fixed rate with rest stops.",
        h1: "Najran to Riyadh Taxi — EAM Airport, Al-Ukhdood & Direct Transfer",
        distance: "980 km",
        duration: "10 hours",
        content: "Return private taxi from Najran north to Riyadh. Pickup from Najran city, EAM Airport, or any heritage site in Najran Province. Two scheduled rest stops. Evening departures arrive in Riyadh by early morning.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Can I be picked up at Najran Airport (EAM) for Riyadh?", answer: "Yes — flight-tracked pickup at EAM Airport with name board at arrivals, then direct to Riyadh. Or arrange an evening pickup from your Najran hotel after a full day's sightseeing." }
        ]
    },
    {
        slug: "khamis-mushait-to-abha",
        title: "Khamis Mushait to Abha Taxi | Asir Twin Cities Intercity Transfer",
        description: "Taxi from Khamis Mushait to Abha — 25km, 30 minutes. Twin city intercity transfer. Fixed rate.",
        h1: "Khamis Mushait to Abha Taxi — Asir Twin City Transfer",
        distance: "25 km",
        duration: "30 minutes",
        content: "Short intercity taxi from Khamis Mushait to Abha — the two largest cities in the Asir region, 25km apart. Common for hotel connections, business meetings, and accessing Abha attractions (Green Mountain, Dam Lake, Old Town) from Khamis Mushait accommodation.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Is it better to stay in Abha or Khamis Mushait?", answer: "Abha has more tourist infrastructure (Green Mountain, Dam Lake, cable car, Old Town). Khamis Mushait is closer to the airport and often has more affordable hotels. Many visitors stay in Khamis Mushait and taxi to Abha for sightseeing." }
        ]
    },
    {
        slug: "jubail-to-dammam",
        title: "Jubail to Dammam Taxi | Jubail Industrial City to Eastern Province",
        description: "Taxi from Jubail Industrial City to Dammam or KFAC Airport. 100km, 1 hour. Contractor transfers, KFAC airport drop-offs, return trip booking.",
        h1: "Jubail to Dammam Taxi — Industrial City to Eastern Province",
        distance: "100 km",
        duration: "1 hour",
        content: "Private taxi from Jubail Industrial City to Dammam city or KFAC Airport. Return leg of the Dammam–Jubail contractor corridor. Pickup at Jubail facility gates, guesthouses, or residential areas. Common route for contractors completing rotation and transferring to KFAC for departing flights.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "Can I be picked up at Jubail and dropped at KFAC Airport?", answer: "Yes — Jubail to KFAC Airport is 140km, approximately 1.5 hours. This is a very common route for contractor rotation departures. Book in advance and provide your flight time." }
        ]
    },
    {
        slug: "tabuk-to-makkah",
        title: "Tabuk to Makkah Taxi | Long Distance Transfer — 1,400km, 13 Hours",
        description: "Long-distance private taxi from Tabuk to Makkah Al-Mukarramah. 1,400km via the Red Sea coastal highway south. Overnight transfer with rest stops. Fixed rate.",
        h1: "Tabuk to Makkah Taxi — 1,400km Northwest Saudi to Holy City",
        distance: "1,400 km",
        duration: "13 hours",
        content: "Long-distance private taxi from Tabuk south to Makkah Al-Mukarramah via the Red Sea coastal highway. The 1,400km journey passes through Al Wajh, Yanbu, and Jeddah before arriving in Makkah, taking approximately 13 hours. Popular with Tabuk and northwest Saudi Arabia residents making annual Hajj and Umrah. We provide two drivers for safety on this long route.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "3 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Hyundai Staria", price: "Get Quote", capacity: "7 Pax", luggage: "7 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "11 Pax", luggage: "10 Bags" },
        ],
        faqs: [
            { question: "Where do we stop on the Tabuk to Makkah road?", answer: "Scheduled rest stops approximately every 3–4 hours — typically at Yanbu (midpoint) for a 30-minute break with prayers, plus fuel stops at Al Wajh and near Jeddah." },
            { question: "Can pilgrims from Tabuk use this service for Hajj 2027?", answer: "Yes. The Miqat for pilgrims from the direction of Tabuk is Al-Juhfah (Rabigh) — approximately 187km north of Makkah on the Red Sea coast. We include a Miqat stop at Rabigh mosque on request." }
        ]
    },
    {
        slug: "neom-to-aqaba",
        title: "NEOM to Aqaba Private Transfer | Cross-Border Taxi to Jordan",
        description: "Private car transfer from NEOM to the Saudi side of the Al Durra border crossing near Haql, with straightforward onward access to Aqaba, Jordan. Door-to-door from your NEOM location, fixed booking confirmed on WhatsApp.",
        h1: "NEOM to Aqaba Private Transfer",
        distance: "Regional transfer — exact distance depends on your NEOM pickup point",
        duration: "Confirmed at booking, based on pickup location and current border conditions",
        content: "If you're based in NEOM — whether at NEOM Bay, The Line, Sindalah, or another project site — and need to reach Aqaba, Jordan, we provide a private door-to-door transfer from your NEOM location to the Al Durra (also written Ad-Durrah or Al-Durra) border crossing near Haql, the crossing that connects most directly to Aqaba. This is a private vehicle for you and your group only, with no shared rides and no scheduled departures. Our service takes you comfortably to the Saudi side of the crossing; travel on the Jordanian side into Aqaba itself is arranged separately, since a different set of vehicles and permits operate across the border. This transfer suits NEOM contractors heading to Aqaba for a break, business travelers connecting onward, and tourists planning a Jordan side-trip during their NEOM stay. Because you're departing a NEOM project zone, check with your NEOM sponsor or employer about any exit clearance your specific site requires before booking.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "8–12 Pax", luggage: "8 Bags" },
        ],
        faqs: [
            { question: "Can I book a private transfer from NEOM to Aqaba?", answer: "Yes. We provide a private car and driver from your NEOM pickup point to the Saudi side of the Al Durra border crossing near Haql, which is the crossing closest to Aqaba. Onward travel into Aqaba itself is arranged on the Jordanian side separately." },
            { question: "Does the route cross the Saudi-Jordan border?", answer: "Our vehicle and driver operate on the Saudi side only, taking you to the border crossing. Crossing into Jordan and onward transport into Aqaba is handled separately once you're through passport control." },
            { question: "What do I need for the border crossing?", answer: "Border requirements — passports, visas, exit permits for residents, and current crossing hours — can change, so please verify the latest requirements with the Saudi and Jordanian authorities (or the Jordanian embassy/consulate) before you travel. We're not able to guarantee visa eligibility or border operating hours." },
            { question: "Can families travel with luggage?", answer: "Yes. Our GMC Yukon and Toyota Hiace options are chosen for family groups with more luggage than a standard sedan can carry — let us know your group size and luggage when booking so we send the right vehicle." },
            { question: "Which vehicles are available for this route?", answer: "Toyota Camry for individuals or couples, GMC Yukon for families needing extra space, and Toyota Hiace for larger groups — the same vehicles we use for NEOM's other intercity and cross-border transfers." },
            { question: "Can I request a one-way or return transfer?", answer: "Both are available. For a return trip, let us know your planned crossing-back date when booking so a vehicle can be arranged for pickup at the border on your way back to NEOM." },
            { question: "Can you pick me up from a NEOM hotel or work site?", answer: "Yes — tell us your exact NEOM location (hotel, camp, or site address) when booking and we'll confirm pickup details on WhatsApp." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "NEOM Transport Hub", href: "/locations/tabuk/neom" },
            { label: "Haql & Border Crossing Guide", href: "/locations/tabuk/haql" },
            { label: "GMC Yukon", href: "/fleet/gmc-yukon" },
            { label: "Toyota Hiace (Groups)", href: "/fleet/toyota-hiace" },
            { label: "Aqaba to NEOM (Return Journey)", href: "/routes/aqaba-to-neom" },
        ],
    },
    {
        slug: "aqaba-to-neom",
        title: "Aqaba to NEOM Private Transfer | Cross-Border Taxi from Jordan",
        description: "Private car pickup from the Saudi side of the Al Durra border crossing near Haql, for onward transfer to your NEOM destination. Suits contractors, business travelers, and tourists arriving from Jordan.",
        h1: "Aqaba to NEOM Private Transfer",
        distance: "Regional transfer — exact distance depends on your NEOM destination",
        duration: "Confirmed at booking, based on destination and current border conditions",
        content: "Arriving in Saudi Arabia from Aqaba, Jordan, and heading to NEOM? Once you've crossed at the Al Durra (Ad-Durrah) border near Haql and cleared Saudi passport control, we provide a private car and driver for the onward journey to your NEOM destination — NEOM Bay, The Line, Sindalah, or another project site. This is the return leg of our NEOM-Aqaba service, and the main practical difference is on the Saudi entry side: NEOM is a controlled development zone, so if you're heading to a NEOM work site rather than the public NEOM Bay waterfront area, confirm your NEOM-issued permit or visitor pass is arranged before you travel, since our driver cannot take you into restricted construction zones without it. This service is used by NEOM contractors returning from time off in Jordan, business travelers connecting through Aqaba, and visitors combining a Jordan trip with a NEOM visit.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "8–12 Pax", luggage: "8 Bags" },
        ],
        faqs: [
            { question: "Can I travel from Aqaba to NEOM by private car?", answer: "Yes — once you've crossed the border into Saudi Arabia at the Al Durra crossing near Haql and cleared passport control, we pick you up on the Saudi side for the private transfer to your NEOM destination." },
            { question: "Do I need a permit to enter NEOM?", answer: "If your destination is a NEOM work site or construction zone, yes — NEOM is a controlled development zone requiring a permit from NEOM LLC or your sponsoring employer. Public areas like the NEOM Bay waterfront may be more accessible, but always confirm current access rules with your NEOM host before travel." },
            { question: "Where exactly will the driver meet me?", answer: "At the Saudi side of the Al Durra border crossing, after you've cleared passport control. We'll coordinate the exact meeting point with you on WhatsApp once your crossing time is confirmed." },
            { question: "How should I prepare for the border crossing?", answer: "Border and visa requirements can change, so verify current entry requirements — passport validity, Saudi visa or entry permissions, and crossing hours — with the relevant Saudi authorities before traveling. We're not able to guarantee entry eligibility or border hours." },
            { question: "Can groups or families travel together?", answer: "Yes — GMC Yukon and Toyota Hiace options are available for families and small groups traveling together with luggage." },
            { question: "Can I book a one-way transfer only?", answer: "Yes, one-way bookings are available in either direction — you don't need to book a round trip." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "NEOM Transport Hub", href: "/locations/tabuk/neom" },
            { label: "Haql & Border Crossing Guide", href: "/locations/tabuk/haql" },
            { label: "GMC Yukon", href: "/fleet/gmc-yukon" },
            { label: "Toyota Hiace (Groups)", href: "/fleet/toyota-hiace" },
            { label: "NEOM to Aqaba (Outbound Journey)", href: "/routes/neom-to-aqaba" },
        ],
    },
    {
        slug: "neom-to-durra-border",
        title: "NEOM to Durra Border Transfer | Al Durra / Ad-Durrah Crossing Taxi",
        description: "Private transfer from NEOM directly to the Al Durra (Ad-Durrah) border crossing near Haql — for travelers who need to reach the crossing point itself, without a specific Aqaba stopover.",
        h1: "NEOM to Durra Border Private Transfer",
        distance: "Shorter than the NEOM-Tabuk corridor — exact distance depends on your NEOM pickup point",
        duration: "Confirmed at booking, based on pickup location",
        content: "Some journeys from NEOM don't need a specific Jordanian destination attached — you might be meeting someone at the crossing, have your own transport already arranged on the Jordan side, or simply need to reach the Al Durra (also written Ad-Durrah or Al-Durra) border point itself. This transfer takes you privately from your NEOM location directly to the Saudi side of that crossing, near Haql, without the Aqaba-specific framing of our other border transfer. It's a more direct booking for travelers whose plans on the Jordanian side are already arranged, or who are simply crossing briefly rather than continuing into Aqaba. As with any NEOM departure, check whether your specific project site requires exit clearance from your employer or NEOM sponsor before the vehicle picks you up.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "8–12 Pax", luggage: "8 Bags" },
        ],
        faqs: [
            { question: "What's the difference between this and the NEOM to Aqaba transfer?", answer: "This transfer is framed around reaching the Al Durra border crossing itself — useful if you're meeting someone there, have arranged your own transport in Jordan, or are making a short crossing rather than continuing to Aqaba. Our NEOM to Aqaba page covers the same crossing point framed around continuing into the city." },
            { question: "Is Durra the same as Ad-Durrah or Al-Durra?", answer: "Yes — these are different spellings of the same Saudi-Jordan border crossing near Haql. We use 'Al Durra' as our standard spelling." },
            { question: "Does this include crossing into Jordan?", answer: "No — our driver and vehicle take you to the Saudi side of the crossing. Passport control and anything beyond the border gate is handled separately." },
            { question: "What should I know about the border crossing itself?", answer: "Crossing procedures, required documents, and operating hours can change, so confirm current requirements with the relevant Saudi and Jordanian authorities before travel. We can't guarantee visa eligibility, customs rules, or border hours." },
            { question: "Can I book a group vehicle?", answer: "Yes — Toyota Hiace is available for larger groups, alongside the Toyota Camry and GMC Yukon for smaller parties." },
            { question: "Can I arrange a pickup back from the border afterward?", answer: "Yes — let us know your expected return time when booking, or contact us on WhatsApp once you're ready to be picked up." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "NEOM Transport Hub", href: "/locations/tabuk/neom" },
            { label: "Haql & Jordan Border Guide", href: "/locations/tabuk/haql" },
            { label: "NEOM to Aqaba (Full Journey)", href: "/routes/neom-to-aqaba" },
            { label: "GMC Yukon", href: "/fleet/gmc-yukon" },
        ],
    },
    {
        slug: "durra-border-to-neom",
        title: "Durra Border to NEOM Transfer | Al Durra Crossing Taxi to NEOM",
        description: "Private car from the Saudi side of the Al Durra (Ad-Durrah) border crossing near Haql to your NEOM destination — for travelers crossing from Jordan without a specific Aqaba stopover.",
        h1: "Durra Border to NEOM Private Transfer",
        distance: "Shorter than the Tabuk-NEOM corridor — exact distance depends on your NEOM destination",
        duration: "Confirmed at booking, based on destination",
        content: "If you've crossed into Saudi Arabia at the Al Durra border near Haql and your onward destination is NEOM rather than Tabuk or elsewhere, we provide a private transfer directly from the Saudi side of the crossing to your NEOM location. This suits travelers who crossed the border directly rather than via Aqaba specifically, such as those meeting a pre-arranged pickup, or NEOM personnel re-entering Saudi Arabia this way. The same NEOM entry considerations apply as our Aqaba-to-NEOM service: if your destination is a NEOM work site or construction zone rather than a public area, have your NEOM-issued permit or visitor pass confirmed before travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
            { vehicle: "Toyota Hiace", price: "Get Quote", capacity: "8–12 Pax", luggage: "8 Bags" },
        ],
        faqs: [
            { question: "Can you pick me up right at the border crossing?", answer: "Yes — once you've cleared Saudi passport control at the Al Durra crossing, our driver meets you there for the transfer to NEOM. We'll confirm the exact meeting point on WhatsApp." },
            { question: "Do I need a NEOM permit for this transfer?", answer: "If you're heading to a NEOM work site or construction zone, yes — confirm your NEOM-issued permit or visitor pass with your sponsor before travel. Public areas may have different access rules, so check with your NEOM host." },
            { question: "What's the difference between this and the Aqaba to NEOM transfer?", answer: "This is for travelers crossing directly at the Durra border without an Aqaba-specific stop — for example, meeting a pre-arranged ride at the crossing itself. Our Aqaba to NEOM page is framed for travelers coming specifically from Aqaba city." },
            { question: "What should I verify before crossing?", answer: "Entry requirements, visa rules, and border operating hours can change — confirm the latest information with the relevant Saudi authorities before you travel. We can't guarantee entry eligibility or crossing hours." },
            { question: "Which vehicles can I book?", answer: "Toyota Camry, GMC Yukon, and Toyota Hiace, depending on your group size and luggage." },
            { question: "Can I book this transfer in advance from outside Saudi Arabia?", answer: "Yes — message us on WhatsApp with your expected crossing date and NEOM destination, and we'll confirm the booking ahead of your trip." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "NEOM Transport Hub", href: "/locations/tabuk/neom" },
            { label: "Haql & Jordan Border Guide", href: "/locations/tabuk/haql" },
            { label: "Aqaba to NEOM (Full Journey)", href: "/routes/aqaba-to-neom" },
            { label: "Toyota Hiace (Groups)", href: "/fleet/toyota-hiace" },
        ],
    },
    {
        slug: "alula-to-neom",
        title: "AlUla to NEOM Taxi | Heritage Valley to Vision 2030 Coast",
        description: "Private taxi from AlUla's resorts and heritage sites directly to NEOM — connecting Saudi Arabia's ancient Nabataean valley with its futuristic Red Sea megaproject. Fixed rate, door-to-door.",
        h1: "AlUla to NEOM Private Taxi",
        distance: "450 km",
        duration: "4.5 hours",
        content: "Combining AlUla's Nabataean heritage with a visit to NEOM has become a popular two-stop itinerary for international visitors experiencing both sides of Saudi Arabia's tourism push — ancient rock-cut tombs on one end, Vision 2030's coastal megaproject on the other. We provide a private, door-to-door transfer from your AlUla resort or the AlUla Regional Airport (ULH) directly to your NEOM destination, whether that's NEOM Bay, Sindalah, or another project site. The drive passes through Tabuk, so a stop there is easy to add if you'd like to break up the journey. If your NEOM destination is a work site or restricted zone rather than the public NEOM Bay waterfront, confirm your NEOM-issued permit is arranged before travel.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Can you pick me up from my AlUla resort for a NEOM transfer?", answer: "Yes — we pick up from all AlUla resorts including Habitas, Banyan Tree, and Shaden, as well as AlUla Regional Airport (ULH), for direct transfer to NEOM." },
            { question: "Do I need a permit to enter NEOM?", answer: "If your destination is a NEOM work site or construction zone, yes — NEOM is a controlled development zone requiring a permit from NEOM LLC or your sponsoring host. Public areas like the NEOM Bay waterfront may be more accessible, but confirm current access rules before travel." },
            { question: "Can we stop in Tabuk on the way?", answer: "Yes — Tabuk sits roughly along the route and is easy to add as a stop, whether for a meal, a prayer break, or a short visit before continuing to NEOM." },
            { question: "Is this a long drive?", answer: "It's a half-day transfer, approximately 4.5 hours — comfortable to do in one sitting, with a rest stop available if needed." },
            { question: "Which vehicles are available?", answer: "Toyota Camry for individuals or couples, and GMC Yukon XL for families or small groups needing extra luggage space." },
            { question: "Can I book this as a one-way transfer?", answer: "Yes — many travelers fly one direction (AlUla and NEOM both have their own airports) and drive the other for the scenery. One-way and return bookings are both available." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "AlUla Heritage Hub", href: "/locations/al-ula" },
            { label: "NEOM Transport Hub", href: "/locations/tabuk/neom" },
            { label: "GMC Yukon", href: "/fleet/gmc-yukon" },
            { label: "NEOM to AlUla (Return Journey)", href: "/routes/neom-to-alula" },
        ],
    },
    {
        slug: "neom-to-alula",
        title: "NEOM to AlUla Taxi | Vision 2030 Coast to Heritage Valley",
        description: "Private taxi from NEOM directly to AlUla's resorts and heritage sites — for NEOM visitors and workers wanting to see Saudi Arabia's flagship UNESCO heritage destination. Fixed rate, door-to-door.",
        h1: "NEOM to AlUla Private Taxi",
        distance: "450 km",
        duration: "4.5 hours",
        content: "If you're based in NEOM and want to see AlUla — Hegra's Nabataean tombs, the Old Town, or Maraya — before you leave the region, we provide a private door-to-door transfer from your NEOM location to your AlUla resort or the AlUla Regional Airport (ULH). This is the return leg of our AlUla-NEOM service and is used by NEOM contractors on time off, business travelers extending their trip, and tourists who flew into NEOM Bay and want to fly out via AlUla (or vice versa) rather than backtracking. Departing a NEOM project site may require exit clearance from your employer or NEOM sponsor — confirm this before booking.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Can I book a private transfer from NEOM to AlUla?", answer: "Yes — we provide a private car and driver from your NEOM location to your AlUla resort or ULH airport." },
            { question: "Can I fly out of AlUla instead of NEOM?", answer: "Yes — many travelers drive one direction for the scenery and fly the other, since both NEOM and AlUla have their own airports. We can plan the transfer around your flight." },
            { question: "What will we see in AlUla?", answer: "Our driver takes you directly to your chosen AlUla destination — Hegra, the Old Town, Elephant Rock, or your resort — but sightseeing itself is arranged separately through AlUla's own tour operators or your resort." },
            { question: "Do I need clearance to leave NEOM?", answer: "If you're departing a NEOM work site, check with your employer or NEOM sponsor about any exit clearance your specific site requires before the vehicle picks you up." },
            { question: "Can groups or families travel together?", answer: "Yes — the GMC Yukon XL suits families or small groups with more luggage than a sedan can carry." },
            { question: "Is a one-way booking available?", answer: "Yes, one-way and return bookings are both available in either direction." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "NEOM Transport Hub", href: "/locations/tabuk/neom" },
            { label: "AlUla Heritage Hub", href: "/locations/al-ula" },
            { label: "GMC Yukon", href: "/fleet/gmc-yukon" },
            { label: "AlUla to NEOM (Outbound Journey)", href: "/routes/alula-to-neom" },
        ],
    },
    {
        slug: "alula-to-umluj",
        title: "AlUla to Umluj Taxi | Heritage Valley to the Red Sea Coast",
        description: "Private taxi from AlUla to Umluj on the Red Sea coast — combining Saudi Arabia's Nabataean heritage sites with the beaches often called the 'Maldives of Saudi Arabia'. Fixed rate, door-to-door.",
        h1: "AlUla to Umluj Private Taxi",
        distance: "Coastal transfer — exact distance confirmed at booking",
        duration: "Confirmed at booking based on your exact AlUla and Umluj locations",
        content: "AlUla's desert heritage and Umluj's Red Sea coastline make a natural pairing for international visitors combining history with beach time — Umluj's turquoise waters and white sand have earned it comparisons to the Maldives, and it's served by its own Red Sea International Airport (RSI). We provide a private, door-to-door transfer from your AlUla resort or ULH airport directly to your Umluj hotel, the port, or RSI. This is a long coastal drive, so let us know if you'd like a stop along the way, and confirm your exact pickup and drop-off points when booking so we can plan the journey properly.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Can you pick me up from my AlUla resort for a transfer to Umluj?", answer: "Yes — we pick up from AlUla resorts and the AlUla Regional Airport (ULH) for direct transfer to Umluj's hotels, port, or Red Sea International Airport (RSI)." },
            { question: "Can I be dropped at Red Sea International Airport instead of a hotel?", answer: "Yes — tell us your exact drop-off point (hotel, port, or RSI) when booking." },
            { question: "Is this a long drive?", answer: "Yes, this is one of our longer coastal transfers. We can discuss timing and whether a stop along the way makes sense when you book." },
            { question: "Can families travel with luggage and beach equipment?", answer: "Yes — the GMC Yukon XL is a good option for families with more luggage than a sedan can carry." },
            { question: "Can I book a one-way transfer only?", answer: "Yes — one-way and return bookings are both available, and this route runs in both directions." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "AlUla Heritage Hub", href: "/locations/al-ula" },
            { label: "Umluj / Red Sea Hub", href: "/locations/umluj" },
            { label: "GMC Yukon", href: "/fleet/gmc-yukon" },
            { label: "Umluj to AlUla (Return Journey)", href: "/routes/umluj-to-alula" },
        ],
    },
    {
        slug: "umluj-to-alula",
        title: "Umluj to AlUla Taxi | Red Sea Coast to Heritage Valley",
        description: "Private taxi from Umluj on the Red Sea coast to AlUla's resorts and heritage sites — for Red Sea visitors wanting to see Saudi Arabia's flagship UNESCO destination. Fixed rate, door-to-door.",
        h1: "Umluj to AlUla Private Taxi",
        distance: "Coastal transfer — exact distance confirmed at booking",
        duration: "Confirmed at booking based on your exact Umluj and AlUla locations",
        content: "If you're staying in Umluj — the Red Sea beach town often compared to the Maldives — and want to see AlUla's Nabataean heritage sites before you leave, we provide a private door-to-door transfer from your Umluj hotel, the port, or Red Sea International Airport (RSI) directly to your AlUla resort or the AlUla Regional Airport (ULH). This is the return leg of our AlUla-Umluj service and suits travelers doing a beach-then-heritage itinerary, or flying into Umluj and out via AlUla rather than backtracking.",
        pricing: [
            { vehicle: "Toyota Camry", price: "Get Quote", capacity: "4 Pax", luggage: "2 Bags" },
            { vehicle: "GMC Yukon XL", price: "Get Quote", capacity: "7 Pax", luggage: "6 Bags" },
        ],
        faqs: [
            { question: "Can I book a private transfer from Umluj to AlUla?", answer: "Yes — we provide a private car and driver from your Umluj hotel, the port, or RSI airport to your AlUla resort or ULH airport." },
            { question: "Can I fly into Umluj and out of AlUla?", answer: "Yes — this is a common pattern since both have their own airports. We can plan the transfer around your flight schedule." },
            { question: "Is this a long drive?", answer: "Yes, this is one of our longer coastal-to-heritage transfers. We can discuss timing when you book." },
            { question: "Can groups or families travel together?", answer: "Yes — the GMC Yukon XL suits families or small groups with more luggage than a sedan can carry." },
            { question: "Is a one-way booking available?", answer: "Yes, one-way and return bookings are both available in either direction." },
        ],
        showPilgrimTips: false,
        contextualLinks: [
            { label: "Umluj / Red Sea Hub", href: "/locations/umluj" },
            { label: "AlUla Heritage Hub", href: "/locations/al-ula" },
            { label: "GMC Yukon", href: "/fleet/gmc-yukon" },
            { label: "AlUla to Umluj (Outbound Journey)", href: "/routes/alula-to-umluj" },
        ],
    }
];