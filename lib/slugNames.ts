const NAME_OVERRIDES: Record<string, string> = {
    kaec: 'KAEC',
    neom: 'NEOM',
    uae: 'UAE',
    kfupm: 'KFUPM',
    kafd: 'KAFD',
    'al-ula': 'AlUla',
    alula: 'AlUla',
};

const SMALL_WORDS = new Set(['of', 'the', 'and']);

/** "jeddah-airport" -> "Jeddah Airport" */
export function prettifySlug(slug: string): string {
    if (NAME_OVERRIDES[slug]) return NAME_OVERRIDES[slug];
    return slug
        .split('-')
        .filter(Boolean)
        .map((w, i) => NAME_OVERRIDES[w] ?? (i > 0 && SMALL_WORDS.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
        .join(' ');
}

/** "jeddah-airport-to-makkah" -> { from: "Jeddah Airport", to: "Makkah" }; null if no "-to-". */
export function routeEndpoints(slug: string): { from: string; to: string } | null {
    const m = slug.match(/^(.+?)-to-(.+)$/);
    if (!m) return null;
    return { from: prettifySlug(m[1]), to: prettifySlug(m[2]) };
}
