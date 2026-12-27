// Groups the many legacy blog categories into a few clear topics for the
// /blog hub. Checked in order against the post slug + title.
export const TOPICS = [
    { key: 'border', label: 'GCC & cross-border', re: /bahrain|qatar|doha|dubai|\buae\b|abu-dhabi|abu dhabi|kuwait|oman|muscat|jordan|amman|border|causeway|\bgcc\b/i },
    { key: 'airport', label: 'Airports', re: /airport|\bkaia\b|\bkkia\b|\bruh\b|\bjed\b|terminal|flight|arrival/i },
    { key: 'umrah', label: 'Umrah & holy cities', re: /umrah|hajj|ziyarat|miqat|meeqat|ihram|tafweej|nusuk|haram|masjid|ramadan|badr|quba|uhud|makkah|madinah|mecca|medina/i },
    { key: 'vehicles', label: 'Vehicles, prices & booking', re: /gmc|yukon|camry|staria|starex|hiace|coaster|tucson|fleet|sedan|\bsuv\b|\bvan\b|price|fare|cost|budget|book|rates?\b|payment|currency/i },
    { key: 'cities', label: 'Cities & day trips', re: /riyadh|jeddah|taif|abha|tabuk|dammam|khobar|hail|jazan|alula|hegra|najran|baha|ahsa|hofuf|buraidah|qassim|unaizah|yanbu|neom|tour|heritage|trip|desert|mountain/i },
] as const;

export type TopicKey = (typeof TOPICS)[number]['key'] | 'tips';
export const TIPS_LABEL = 'Travel tips';

export function topicOf(slug: string, title: string): TopicKey {
    const s = `${slug} ${title}`;
    return TOPICS.find(t => t.re.test(s))?.key ?? 'tips';
}

export const TOPIC_LABELS: { key: TopicKey; label: string }[] = [
    { key: 'umrah', label: 'Umrah & holy cities' },
    { key: 'airport', label: 'Airports' },
    { key: 'cities', label: 'Cities & day trips' },
    { key: 'border', label: 'GCC & cross-border' },
    { key: 'vehicles', label: 'Vehicles, prices & booking' },
    { key: 'tips', label: TIPS_LABEL },
];
