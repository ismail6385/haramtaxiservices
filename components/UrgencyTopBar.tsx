"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

const WHATSAPP = "966575806733";

const GCC_KEYWORDS: Record<string, string> = {
    bahrain: "Bahrain",
    manama: "Bahrain",
    kuwait: "Kuwait",
    qatar: "Qatar",
    doha: "Qatar",
    uae: "UAE",
    dubai: "UAE",
    "abu-dhabi": "UAE",
    sharjah: "UAE",
    oman: "Oman",
    muscat: "Oman",
};

const NAME_OVERRIDES: Record<string, string> = {
    kaec: "KAEC",
    neom: "NEOM",
    uae: "UAE",
    "al-ula": "AlUla",
    alula: "AlUla",
};

function prettify(slug: string): string {
    if (NAME_OVERRIDES[slug]) return NAME_OVERRIDES[slug];
    return slug
        .split("-")
        .filter(Boolean)
        .map(w => NAME_OVERRIDES[w] ?? w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
}

function findGcc(slug: string): string | null {
    for (const key of Object.keys(GCC_KEYWORDS)) {
        if (new RegExp(`(^|-)${key}(-|$)`).test(slug)) return GCC_KEYWORDS[key];
    }
    return null;
}

type Message = { icon: string; lead: string; rest: string; whatsapp: string };

function getMessage(pathname: string): Message {
    const parts = pathname.split("/").filter(Boolean);
    const [section, slug = ""] = parts;
    const lower = pathname.toLowerCase();

    // Route pages: /routes/jeddah-to-makkah
    if (section === "routes" && slug.includes("-to-")) {
        const [fromSlug, toSlug] = slug.split(/-to-(.+)/);
        const from = prettify(fromSlug);
        const to = prettify(toSlug ?? "");
        const gcc = findGcc(slug);
        if (gcc) {
            return {
                icon: "🌍",
                lead: `${from} → ${to}`,
                rest: "Cross-border GCC private taxi, door to door with border help",
                whatsapp: `Assalamu Alaikum, I need a quote for a cross-border taxi from ${from} to ${to}.`,
            };
        }
        return {
            icon: "🚖",
            lead: `${from} → ${to}`,
            rest: "Fixed price private taxi, 24/7 pickup",
            whatsapp: `Assalamu Alaikum, I need a quote for a taxi from ${from} to ${to}.`,
        };
    }

    // Hourly / chauffeur-by-the-hour pages
    if (lower.includes("hourly")) {
        return {
            icon: "⏱️",
            lead: "Hourly Chauffeur",
            rest: "Book a car with driver by the hour, anywhere in Saudi Arabia",
            whatsapp: "Assalamu Alaikum, I need a quote for an hourly chauffeur.",
        };
    }

    // Umrah, Hajj and Ziyarat pages
    if (/umrah|hajj|ziyarat/.test(lower)) {
        return {
            icon: "🕋",
            lead: "Umrah & Ziyarat Taxi",
            rest: "Makkah, Madinah and Jeddah transfers. Pre-book for fixed prices",
            whatsapp: "Assalamu Alaikum, I need a quote for an Umrah taxi.",
        };
    }

    // City pages: /locations/riyadh
    if (section === "locations" && slug) {
        const city = prettify(slug);
        return {
            icon: "📍",
            lead: `Taxi in ${city}`,
            rest: "Airport transfers, intercity rides and GCC trips from " + city,
            whatsapp: `Assalamu Alaikum, I need a taxi quote in ${city}.`,
        };
    }

    // Other service pages: /services/riyadh-airport-transfer
    if (section === "services" && slug) {
        const gcc = findGcc(slug);
        const name = prettify(slug);
        return {
            icon: gcc ? "🌍" : "🚖",
            lead: name,
            rest: "Private chauffeur, fixed quote on WhatsApp",
            whatsapp: `Assalamu Alaikum, I need a quote for ${name}.`,
        };
    }

    return {
        icon: "🌍",
        lead: "Saudi Arabia & All GCC",
        rest: "Private taxi to Bahrain, Kuwait, Qatar, UAE and Oman. Fixed prices",
        whatsapp: "Assalamu Alaikum, I need a taxi quote.",
    };
}

export default function UrgencyTopBar() {
    const [visible, setVisible] = useState(true);
    const pathname = usePathname() || "/";

    if (!visible) return null;

    const msg = getMessage(pathname);

    return (
        <div className="bg-gradient-to-r from-red-600 via-red-500 to-amber-500 text-white text-center py-2 pl-4 pr-8 text-sm font-semibold relative z-[1001] flex items-center justify-center gap-2 flex-wrap">
            <span>
                {msg.icon} <strong>{msg.lead}</strong>
                <span className="hidden sm:inline"> — {msg.rest}</span>
            </span>
            <a
                href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg.whatsapp)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-red-600 font-black px-3 py-1 rounded-full text-xs hover:bg-yellow-100 transition-colors ml-1"
            >
                Get Quote →
            </a>
            <button
                onClick={() => setVisible(false)}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-white/60 hover:text-white text-lg font-bold"
                aria-label="Close"
            >
                ×
            </button>
        </div>
    );
}
