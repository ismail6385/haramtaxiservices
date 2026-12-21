# Northwest Saudi Arabia International Tourist Transportation Corridor — Audit

Status: **Audit only. No code changes, no commits, no pushes.**

Scope: AlUla ↔ Tabuk ↔ Wadi Disah ↔ NEOM ↔ Haql ↔ Durra Border ↔ Aqaba/Jordan, plus the AlUla ↔ Red Sea/Umluj ↔ Yanbu ↔ Madinah corridor, evaluated strictly through a **transportation business** lens, not a tourism-content lens.

---

## 1. Existing destination coverage

| Destination | Location page? | Notes |
|---|---|---|
| AlUla | `/locations/al-ula` (hub) + `/al-ula-airport`, `/dadan`, `/elephant-rock`, `/hegra`, `/jabal-ikmah`, `/old-town` (6 nested children) | Very well built out |
| Tabuk | `/locations/tabuk` (hub) + `/neom`, `/haql`, `/tabuk-airport`, `/tabuk-castle`, `/alula`, `/wadi-disah` (6 nested children) | Very well built out — note Tabuk has its **own** `/locations/tabuk/alula` nested page, separate from the main `/locations/al-ula` hub (see Section 13 duplication risk) |
| Wadi Al Disah | `/locations/tabuk/wadi-disah` | Exists as a Tabuk nested location; also a blog post (`wadi-disah-tabuk-canyon-guide`) |
| NEOM | `/locations/tabuk/neom` | Exists, extensively covered (see prior audits this session) |
| Haql | `/locations/tabuk/haql` | Exists, extensively covered |
| Durra Border | No standalone page — correctly handled as a feature of the Haql page + the 4 P1 route pages (per prior audit conclusion, unchanged) | — |
| Aqaba (Jordan) | No location page (correct — it's not a Saudi service area) — covered as a route destination via the 4 P1 pages | — |
| Umluj / Red Sea | `/locations/umluj` | Exists — covers Red Sea International Airport (RSI), Umluj Port, beaches, intercity to Yanbu/Tabuk |
| Yanbu | `/services/yanbu-taxi`, `/services/yanbu-airport-taxi` | Service-level only, no dedicated `/locations/yanbu` hub found |
| Madinah | `/locations/madinah` (major hub, extensively covered elsewhere in this project) | — |
| Wadi Rum | **No page anywhere** — mentioned only as body text in NEOM-Aqaba route FAQs | — |
| Petra | **No page anywhere** — mentioned only in one AlUla blog FAQ as a historical comparison to Hegra, not as a transport destination | — |
| Amman | **Not found anywhere in the codebase** | — |
| Farasan Islands | `/locations/jazan/farasan-islands` + `/services/jazan-farasan-ferry-transfer` | Exists, but geographically unrelated to this corridor (southern Red Sea, near Jazan — not connected to AlUla/NEOM/Tabuk in any existing content) |
| Aseer / Soudah / Rijal Almaa | `/locations/abha/al-soudah`, `/locations/abha/rijal-almaa`, `/locations/abha/asir-national-park` | Already exist as Abha's nested children — also geographically separate (southwest, not northwest) |
| Edge of the World | Mentioned only in blog content and on the Riyadh location page | Near Riyadh — geographically unrelated to this corridor |

**Key finding**: AlUla, Tabuk, Wadi Disah, NEOM, Haql, and Umluj all already have real pages. This is not a greenfield cluster — it's one of the most built-out parts of the entire site. The genuine gaps are specific missing **connections between** these already-existing hubs, not missing hubs themselves.

---

## 2. Existing route coverage

| Route pair | Exists? |
|---|---|
| AlUla ↔ Tabuk | ✅ Both directions (`tabuk-to-alula`, `alula-to-tabuk`) |
| AlUla ↔ Madinah | ✅ Both directions |
| AlUla ↔ Jeddah | ✅ Both directions |
| AlUla ↔ Riyadh | ✅ Both directions |
| AlUla ↔ Hail | ✅ (mentioned as FAQ within Hail↔Tabuk routes) |
| NEOM ↔ Aqaba | ✅ Both directions (P1, already implemented) |
| NEOM ↔ Durra Border | ✅ Both directions (P1, already implemented) |
| Tabuk ↔ NEOM, Tabuk ↔ Haql | ✅ Covered via location-hub content (not standalone route pages, but functionally served) |
| **AlUla ↔ NEOM** | ❌ **Missing** — only mentioned as onward-connection text within Tabuk↔AlUla FAQs ("Tabuk is the gateway for NEOM") |
| **AlUla ↔ Wadi Disah** | ❌ **Missing** entirely — no mention anywhere |
| **AlUla ↔ Umluj/Red Sea** | ❌ **Missing** entirely — no mention anywhere |
| **Tabuk ↔ Wadi Disah** | ❌ Missing as a route page (Wadi Disah is a Tabuk *location* child, but there's no dedicated transfer-pricing route page for it) |
| **NEOM ↔ Wadi Disah** | ❌ Missing entirely |
| **Umluj ↔ Yanbu** | ⚠️ Mentioned only as a keyword in Umluj's metadata (`taxi to Yanbu from Umluj`) — not an actual route page |
| **Umluj ↔ Madinah** | ❌ Missing |
| Tabuk ↔ Riyadh, Makkah, Jeddah, Madinah, Hail, Taif | ✅ All exist, well-developed |

---

## 3. Tier 1 / 2 / 3 / No Page — destination classification

Judged strictly on: *would a foreign leisure traveler realistically search for and book transportation to/from this specific place?*

| Destination | Tier | Reasoning |
|---|---|---|
| **AlUla** | **Tier 1** | Saudi Arabia's flagship international tourism site (Hegra UNESCO, Maraya, luxury resorts). Already proven — 4 route pairs exist and presumably convert. |
| **NEOM** | **Tier 1** | Real booking data already confirmed this in the P1 audit. Not purely "tourist" (mixed contractor/business/leisure) but definitely Tier 1 commercially. |
| **Tabuk** | **Tier 1** | The connective hub for the entire corridor — every other destination here routes through it. |
| **Haql** | **Tier 2** | Real but narrower tourist draw (shipwreck, diving) — already well-covered; supporting role to NEOM/Jordan, not a primary destination in its own right. |
| **Aqaba (Jordan)** | **Tier 1 for the crossing itself** | Already validated by real bookings via the P1 pages. Not a "Tier 1 Saudi destination" since it's not in Saudi Arabia — it's the cross-border commercial opportunity, already captured. |
| **Wadi Al Disah** | **Tier 2** | Genuine, growing tourist destination (canyon, palm oasis) with existing content (location page + blog), but a day-trip/detour rather than a primary hub — supports Tabuk's cluster rather than standing alone. |
| **Umluj / Red Sea** | **Tier 2** | Real destination with its own international airport (RSI) — "Maldives of Saudi Arabia" branding already in use on the site. Genuine transportation intent (airport transfers, intercity to Yanbu/Tabuk), but not yet connected to the AlUla/NEOM corridor at all. |
| **Yanbu** | **Tier 2** | Established service-level coverage already exists; mostly an industrial/transit city with some coastal tourism — supporting role. |
| **Wadi Rum (Jordan)** | **Tier 3** | Real international demand exists (it's one of Jordan's top draws), but it's ~150km+ past the border with real service-delivery questions (see the NEOM-Jordan audit's Section 8 — same reasoning applies here). Informational mention, not a route page, until end-to-end delivery is confirmed as an actual offered service. |
| **Petra (Jordan)** | **Tier 3** | Same reasoning as Wadi Rum, even more pronounced (~280km past the border). |
| **Amman (Jordan)** | **No page** | Effectively the length of Jordan past the crossing — implying we run this as "one of our routes" would overstate the actual service. |
| **Farasan Islands** | **No page for this cluster** | Already has its own page, but it's in the Jazan region — geographically and topically disconnected from the AlUla/NEOM/Tabuk corridor. Not part of this audit's scope. |
| **Aseer / Soudah / Rijal Almaa** | **No page for this cluster** | Same reasoning — already covered under Abha, unrelated region. |
| **Edge of the World** | **No page for this cluster** | Near Riyadh, unrelated region, already has minor existing coverage elsewhere. |

---

## 3. AlUla cluster audit

**Already covers**: Tabuk, Madinah, Jeddah, Riyadh, Hail (all bidirectional), plus 6 nested attraction pages (Hegra, Dadan, Elephant Rock, Jabal Ikmah, Old Town, AlUla Airport).

**Missing, with genuine intent**:
- **AlUla ↔ NEOM**: real gap. A foreign tourist doing "AlUla then NEOM" (or vice versa) as a two-stop Saudi trip is a plausible, marketable itinerary distinct from "AlUla then Tabuk city" — Tier 1/P1 candidate.
- **AlUla ↔ Wadi Disah**: weaker case. Wadi Disah is a Tabuk-side detour, and a tourist wanting both would naturally route through Tabuk anyway (already served by existing AlUla↔Tabuk + Tabuk's own Wadi Disah content). Better as a supporting mention than a dedicated page.
- **AlUla ↔ Umluj/Red Sea**: genuine distinct corridor (the "AlUla ↔ Red Sea" belt named in your brief) — a real, marketable "heritage + beach" combination trip for international leisure travelers. Currently zero connection exists between these two already-built hubs.
- **AlUla ↔ Jeddah**: already exists ✅

**Not justified**: separate pages for each individual AlUla attraction to each individual other city (e.g., "Hegra to Tabuk," "Elephant Rock to Jeddah") — the existing AlUla-level hub-to-hub routes already serve this; attraction-specific pickup is a booking detail, not a distinct page.

---

## 4. Tabuk / Wadi Disah cluster audit

**Already covers**: Tabuk↔AlUla, Tabuk's own NEOM/Haql/Castle/Airport nested pages, and Wadi Disah as a *location* (with real content — canyon, palm oasis, blog post).

**Missing**:
- **Tabuk ↔ Wadi Disah as an actual priced transfer**: the location page exists, but per the requested audit, there's no dedicated route-pricing page — this is a real, short, popular day-trip pattern from Tabuk city (similar structurally to Tabuk↔Haql). **Worth a look, but likely better as a strengthened section on the existing Wadi Disah location page** (adding a booking/pricing element there) rather than a wholly new route URL, since it would otherwise closely mirror the existing Tabuk-Haql pattern.
- **NEOM ↔ Wadi Disah**: weak case. This is a fairly short, local Tabuk-region detour: routing it through Tabuk (already covered) is more natural than a direct NEOM-Wadi Disah page. Supporting mention at most.

**Not justified**: "Wadi Disah to Tabuk" as separate from "Tabuk to Wadi Disah" — legitimate to have both directions if built, but not as two independently-differentiated pages beyond the standard return-route pattern already used sitewide.

---

## 5. NEOM cluster — supporting intent (not re-litigating the 4 existing P1 pages)

| Intent | Recommendation |
|---|---|
| NEOM taxi / private transfer / car with driver / chauffeur | Already served by existing NEOM hub + `tabuk-neom-transfer` service — these are synonyms, not distinct pages |
| NEOM airport transfer | Already served by `neom-bay-transfer`, `neom-airport-taxi` |
| NEOM hotel transfer | Same — fold into existing NEOM content, not a new page |
| **NEOM ↔ AlUla** | **Real gap** — see Section 3, P1 candidate |
| NEOM ↔ Tabuk | Already served via location-hub content |
| **NEOM ↔ Wadi Disah** | Weak — see Section 4, route through Tabuk instead |
| NEOM ↔ Haql | ✅ Already bidirectional (confirmed in the previous P2 pass) |
| **NEOM ↔ Red Sea (Umluj)** | Real but distant (NEOM to Umluj is a long coastal corridor) — genuine but lower-volume; P2/P3 candidate, not P1 |

---

## 6. Haql / Durra / Aqaba supporting routes — classification

Re-confirming and extending the prior audit's conclusion, now explicitly classified per your requested P1/P2/P3/NO PAGE format:

| Route | Classification | Why |
|---|---|---|
| Haql → Aqaba | **NO PAGE** | Haql is ~10km from the crossing — same short local segment as Durra Border, already ruled out in the prior audit. Unchanged conclusion. |
| Aqaba → Haql | **NO PAGE** | Same reasoning, reverse direction. |
| Haql → NEOM | **Already exists** (bidirectional, confirmed working) — not a gap |
| NEOM → Haql | **Already exists** — not a gap |
| Haql → Durra Border | **NO PAGE** | Explicitly ruled out already — trivially short, no standalone intent |
| Durra Border → Haql | **NO PAGE** | Same |
| Aqaba → Durra Border | **NO PAGE** | This is describing arrival at the crossing from the Jordan side — already the implicit first step of "Aqaba to NEOM"; no distinct booking product |
| Durra Border → Aqaba | **NO PAGE** | Same, reverse |

**No changes recommended to this sub-cluster** — the prior audit's conclusions hold up under this fresh pass.

---

## 7. Red Sea / Umluj audit

**Already covers**: Umluj location page (RSI airport, port, beaches, "Maldives of Saudi Arabia" positioning), intercity keyword mention to Yanbu.

**Missing, with genuine intent**:
- **Umluj ↔ Yanbu**: currently just a metadata keyword, not an actual route page — real intent given both are real coastal cities with actual road distance. **P2 candidate.**
- **AlUla ↔ Umluj**: the "AlUla ↔ Red Sea" corridor named explicitly in your brief — genuine international-tourist combination trip, currently completely unconnected. **P1/P2 candidate** (leaning P1 given it directly matches your stated "Red Sea tourism corridor" priority).
- **NEOM ↔ Umluj**: real but a longer, lower-priority coastal connection — **P3**, informational/supporting at most until AlUla↔Umluj proves out.
- **Umluj ↔ Madinah**: plausible (Red Sea beach trip + Madinah Ziyarat combination), but Madinah↔Yanbu-area coverage would need auditing separately — **P3** for now, not enough evidence of real demand pattern yet.

**Not justified**: separate "Red Sea Airport to X" pages distinct from "Umluj to X" — RSI is Umluj's airport, not a separate destination; same pattern as the NEOM-Jordan audit's airport-conflation guidance.

---

## 8. International Jordan tourism — beyond the P1 pages

| Route | Commercially realistic now? |
|---|---|
| NEOM ↔ Aqaba, NEOM ↔ Wadi Rum, NEOM ↔ Petra | Already covered (Aqaba = P1 pages; Wadi Rum/Petra = FAQ mentions only, per the original NEOM-Jordan audit — unchanged) |
| **AlUla ↔ Jordan** (any form) | **Not realistic as a direct page.** AlUla to the Jordan border is a very long haul (600km+, in a completely different direction than the NEOM/Haql corridor) — this would be inventing a route with no existing supporting infrastructure or evidence of demand. **NO PAGE.** |
| Tabuk ↔ Aqaba | **Weak.** Tabuk already reaches the border via its own Haql/Jordan-border content; a Tabuk-to-Aqaba-specifically page would duplicate that existing coverage under a destination-city label rather than a border-crossing label. **NO PAGE** — same reasoning as ruling out Haql↔Aqaba. |
| Haql ↔ Aqaba | Already ruled out (Section 6) |

---

## 9. International tourist transportation intent — mapped, not "things to do"

Every genuine gap identified above already maps to one of these transportation intents, not a generic tourism angle:
- **Airport/hotel pickup**: covered by existing intent patterns, extend to new route pairs as built
- **Private sightseeing driver**: this is what the AlUla/Haql/NEOM content already frames itself as ("driver waits," "day trip") — not a separate intent
- **Long-distance transfer, family/luggage-heavy travel**: already the framing of every existing route page in this corridor
- **Multi-day chauffeur**: not currently a distinct offering anywhere on the site — **flagging as a possible content gap worth a founder-level business decision** (is multi-day chauffeur hire actually offered?) rather than assuming yes and writing content for it

Nothing in this audit recommends a "10 things to do in X" style page — every recommendation below is a transfer/route page or a transportation-framed section.

---

## 10. Tourist route network — evaluated

**Corridor 1**: Jeddah/Madinah → AlUla → Tabuk → Wadi Disah → NEOM → Haql → Durra Border → Aqaba → Wadi Rum → Petra

Already-built segments: Jeddah↔AlUla ✅, Madinah↔AlUla ✅, AlUla↔Tabuk ✅, Tabuk→NEOM/Haql (via hub content) ✅, NEOM↔Aqaba/Durra ✅ (P1).
**Missing links in this chain**: AlUla↔NEOM (Section 3), Tabuk↔Wadi Disah as a real route (Section 4), NEOM↔Wadi Disah (weak, Section 4/5). Wadi Rum/Petra legs: informational only (Section 8, unchanged).

**Corridor 2**: AlUla → Umluj/Red Sea → Yanbu → Madinah

Already-built segments: none of this specific chain exist as routes yet, though AlUla↔Madinah ✅ exists as a direct route bypassing the coast. **This entire coastal corridor is the single biggest genuine gap found in this whole audit** — Umluj and AlUla are both real, built, well-positioned hubs with zero connection between them.

---

## 11. Internal-linking gaps

| Source | Target | Suggested anchor | Reason |
|---|---|---|---|
| `/locations/al-ula` | `/locations/tabuk/neom` | "continuing to NEOM" | No existing link between these two major hubs despite being natural itinerary neighbors |
| `/locations/tabuk/neom` | `/locations/al-ula` | "AlUla, 3 hours south" | Reverse of above — currently zero |
| `/locations/al-ula` | `/locations/umluj` | "the Red Sea coast" | Zero connection between these two hubs currently |
| `/locations/umluj` | `/locations/al-ula` | "AlUla's heritage sites" | Reverse |
| `/locations/tabuk/wadi-disah` | `/locations/tabuk/neom`, `/locations/tabuk/haql` | contextual mention | Wadi Disah currently doesn't link onward to the rest of the Tabuk cluster it's supposed to belong to |
| `/locations/tabuk` (main hub) | `/locations/tabuk/wadi-disah` | check this already exists | (Needs verification — likely already linked given the other 5 Tabuk children are; not confirmed broken, just flagging to check before assuming) |
| `alula-to-tabuk` / `tabuk-to-alula` (route pages) | new `neom-to-alula` page (if built) | "continuing to NEOM" | Currently these two pages already mention NEOM in passing text but don't link to an actual AlUla-NEOM page, because it doesn't exist yet |

---

## 12. Recommended topical map

```
DESTINATION HUBS (all already exist — no new hubs needed)
AlUla · Tabuk · Wadi Disah · NEOM · Haql · Aqaba (route-destination only) · Umluj/Red Sea

CORE ROUTES — NEW (P1)
AlUla ↔ NEOM
AlUla ↔ Umluj/Red Sea

CORE ROUTES — ALREADY EXIST, NO ACTION NEEDED
AlUla ↔ Tabuk · AlUla ↔ Madinah · AlUla ↔ Jeddah · AlUla ↔ Riyadh
NEOM ↔ Aqaba · NEOM ↔ Durra Border (P1, already implemented)
NEOM ↔ Haql (bidirectional, already implemented)

SUPPORTING ROUTES — NEW (P2)
Umluj ↔ Yanbu
Tabuk ↔ Wadi Disah (as a real priced page, upgrading existing location-only coverage)

SUPPORTING — P3 / INFORMATIONAL ONLY
NEOM ↔ Umluj · Umluj ↔ Madinah · NEOM ↔ Wadi Disah

BORDER (unchanged from prior audit)
Al Durra crossing — covered via existing Haql hub + 4 P1 pages, no new pages

AIRPORTS
RSI (Umluj/Red Sea) — already covered on Umluj's own page, no new page needed
ULH (AlUla) — already covered
TUU (Tabuk) — already covered

JORDAN DESTINATIONS (unchanged from prior audit)
Aqaba — P1 (done) · Wadi Rum, Petra — informational/FAQ only · Amman — no coverage

NO PAGE (explicit)
Haql↔Aqaba, Haql↔Durra, Durra↔Aqaba (all directions) — ruled out twice now
Tabuk↔Aqaba direct — duplicates existing Tabuk border coverage
AlUla↔Jordan (any form) — no realistic demand basis
Attraction-specific pages beyond hub-to-hub (e.g. "Hegra to Jeddah") — booking detail, not a page
```

---

## 13. Programmatic SEO control — explicit checks

- **Duplicate risk found**: `/locations/tabuk/alula` (a nested page under Tabuk) and `/locations/al-ula` (the main AlUla hub) both exist and both plausibly target "AlUla" search intent from slightly different angles (one framed as "AlUla from Tabuk," one as the AlUla hub itself). This is very likely fine as-is (similar in spirit to how Haql is framed as a Tabuk-nested page while also being its own topic) but worth your awareness — **not recommending any change**, just flagging it since Part 13 explicitly asks me to surface exactly this kind of thing.
- **Rejecting**: separate "Red Sea Airport" pages distinct from Umluj (same entity)
- **Rejecting**: separate pages per AlUla attraction × per external city (would be 6 attractions × 5+ cities = 30 near-duplicate pages)
- **Rejecting**: Wadi Rum/Petra as bookable route pages until end-to-end service delivery past the border is confirmed as a real offering
- **Rejecting**: Amman entirely — no basis
- **Merge candidate**: none identified this round — the existing pages are each genuinely differentiated, unlike the pre-existing `tabuk-to-jordan-border` duplicate found in the first NEOM-Jordan audit (that one remains unresolved from earlier, not part of this pass)

---

## 14. Priority classification

**P1 (strong commercial opportunity, build next)**
1. AlUla ↔ NEOM (both directions)
2. AlUla ↔ Umluj/Red Sea (both directions)

**P2 (valuable supporting commercial page)**
3. Umluj ↔ Yanbu (both directions)
4. Tabuk ↔ Wadi Disah as a real priced route page (currently location-only)

**P3 (informational/supporting content only, no dedicated route page)**
5. NEOM ↔ Wadi Disah
6. NEOM ↔ Umluj
7. Umluj ↔ Madinah

**INTERNAL LINK ONLY (no new page, just connect what exists)**
8. AlUla ↔ NEOM hub-level cross-links (independent of whether the P1 route pages above get built)
9. Wadi Disah → NEOM/Haql onward links
10. AlUla ↔ Umluj hub-level cross-links

**NO PAGE**
11. Haql↔Aqaba, Haql↔Durra, Durra↔Aqaba (all directions, reconfirmed)
12. Tabuk↔Aqaba direct
13. AlUla↔Jordan (any form)
14. Amman (any form)
15. Wadi Rum, Petra as bookable route pages (informational mention only, unchanged from prior audit)
16. Per-attraction × per-city page combinations

---

## Recommended implementation order (if approved)

1. AlUla ↔ NEOM (P1) — highest-confidence gap, connects two already-proven hubs
2. AlUla ↔ Umluj/Red Sea (P1) — the explicitly-named "Red Sea tourism corridor," currently a complete blank between two built hubs
3. Hub-level internal links (AlUla↔NEOM, AlUla↔Umluj, Wadi Disah→NEOM/Haql) — cheap, high-leverage, should probably happen alongside 1 and 2 rather than as an afterthought
4. Umluj ↔ Yanbu (P2)
5. Tabuk ↔ Wadi Disah upgrade to a real route page (P2)
6. Reassess P3 items only if 1–5 show real traction (matches the same "don't scale before validating" principle from the earlier audits)

Stopping here per your instruction. No pages created, no content modified, nothing committed or pushed. Awaiting your review and next instruction.
