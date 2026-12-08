# Phoenix Research Register — PRR v1
Owner approved 2026-12-08, M09 #78. Development-side only; not runtime data or player-facing attribution.

## Locked record contract
Each record: stable research ID, entity/type, region/expansion, target and evidence versions (unknown permitted), existing Phoenix IDs and exact candidate, individual claim IDs and original factual paraphrases, prerequisites/conditional routes where applicable, exact source URLs/evidence notes/date, source lineage, claim-level verification, discrepancies, rights and implementation disposition. Omit irrelevant fields explicitly. Never invent evidence.
Statuses: Xbox verified (direct observation on target build); corroborated (independent sources); shared-source agreement (potential common origin); single-source; disputed; unverified. Source code inspection proves model behavior, not game behavior. Record actual evidence separately from reported findings; missing evidence remains unverified.
Reference research and original paraphrase permitted within applicable terms; no bulk scraping, redistribution, purchase or extraction without clearance. Licensed coordinates require attribution, pinned revision and rights review. Preserve existing IDs and saves; journal migration requires separate approval. Research does not authorize implementation. Reconcile #76 before edits.

## Source register
- https://www.witcher.tools/ — quest/item/bestiary discovery; game-derived lineage reported; version/export/reuse not established.
- https://witcherdb.com/ — quest facts and item identifiers; reference only, version and export unconfirmed.
- https://witcher.fandom.com/wiki/The_Nilfgaardian_Connection — conditional route reference; exact Xbox state unresolved.
- https://www.gamebanshee.com/thewitcher3/walkthrough/thenilfgaardianconnection.php — navigation reference; version unconfirmed.
- https://witcher3.gameslantern.com/ — secondary objective reference; lineage/version unconfirmed.
- https://www.cdprojektred.com/en/fan-content — rights review; not blanket clearance.
- Mapping provenance: dist/MAP-SOURCES.md; no new import approved.
- M09 evidence and limitations: https://github.com/jlimbaugh/Witcher-3-Test-Repository/issues/78

## PRR-Q-VEL-NILF
Quest; Velen/base; target Xbox 5.01 (project target, not observed here); evidence versions unknown. Candidate dd3fdf87a23a10525a8ca8481764140c292e2589, dist/velen-nilf-objectives.js.
Existing IDs velen.nilf: travel, inn, ask, fight, finish, look, survivor, find, search. Source inspection confirms model: peace 8, fight 9, direct 5 required; inn unconfirmed on direct; look required on direct; survivor depends on look. Not actual game journal counts.
- C01 inn hostility later consequences; C02 peaceful identity/drink escalation; C03 boots/key/trapdoor/candle; C04 notes lead to Baron/Witch: reported corroborated in M09.06/07, external evidence must be freshly checked before production.
- C05 direct route inn/look exact journal states: disputed/unverified; preserve model pending evidence.
- C06 internal quest facts: reported single-source; not proof of transitions.
Sources: https://www.witcher.tools/quests/the-nilfgaardian-connection ; https://witcherdb.com/quests/the-nilfgaardian-connection ; Wiki and GameBanshee above. Pilot reports #78 comments 7522200051 and 7522216453. Rights reference only. Coordinates pending. No runtime implementation.

## CP02 — navigation research resumed
#77; research only, no runtime edits. First Nilf: verify landmarks, survivor encounter, boot key, trapdoor and candle sequence; exact bypass journal states separate. Then Baron, Witch, Wandering, Lamp, Ladies. For each record destination, route, landmarks, action and alternatives as relevant; preserve essential instructions visible, use existing expandable detail. Fresh external evidence required before production; earlier M05/M09 reported corroboration is not independently established by this adoption commit. Reconcile current engineering candidate before implementation.

### CP02.01 — Nilf navigation (2026-12-08)
Fresh source excerpts checked: S1 https://www.gamebanshee.com/thewitcher3/walkthrough/thenilfgaardianconnection.php ; S2 https://witcher.fandom.com/wiki/The_Nilfgaardian_Connection ; S3 https://gamerwalkthroughs.com/witcher-3-wild-hunt/act-i-in-ciris-footsteps/the-nilfgaardian-connection/ ; S4 https://eip.gg/the-witcher-3/guides/the-nilfgaardian-connection/ ; S5 https://www.neoseeker.com/the-witcher-3-wild-hunt/The_Nilfgaardian_Connection ; S6 https://www.gamerguides.com/the-witcher-3-wild-hunt/guide/walkthrough/velen/the-niflgaardian-connection/guide . Version compatibility not established; editorial independence not audited. Multi-source agreement, not Xbox verification.
- N01 travel/inn: exit Vizima, arrive Hanged Man's Tree, follow southwest road through Mulbrydale and cross river to inn (S2,S3,S6).
- N02 ask/fight/finish: speak to innkeeper, resolve soldiers, finish conversation; if hostile, rear exit avoids additional soldiers (S1,S2,S3). Peaceful identity and later access consequences supported; CP01 retained.
- N03 look/survivor: ride west to Heatherton, defeat dogs attacking survivor, speak to him (S1,S3,S4).
- N04 find: inspect Hendrik's body, specifically boots for key (S1,S2,S5,S6).
- N05 search: use senses in adjacent room, examine floor covering to reveal trapdoor, unlock and descend; covering described differently (rug/rubble/hay); Aard alternative S2 only. Activate wall candlestick, inspect revealed chest and read all ledger entries (S1,S2,S4,S5,S6). Both quest leads unlock.
- Hold C05 exact direct-route journal statuses; no dependency edits. Coordinates and Xbox evidence pending. No fixed reward or enemy count promised. Proposed original copy for CP02 batch, reconcile exact current candidate before implementation; no new objectives. Rights reference only.

### PRR-Q-VEL-BAR — CP02.02 (2026-12-08)
Velen/base, target Xbox 5.01, evidence versions unknown. Candidate dd3fdf87a23a10525a8ca8481764140c292e2589, dist/velen-quest-cards.js. Existing checkpoints reach-crows-perch, enter-keep, speak-to-baron. Sources freshly retrieved: S1 https://www.witcher.tools/quests/bloody-baron ; S2 https://www.gamebanshee.com/thewitcher3/walkthrough/bloodybaron.php ; S3 https://www.gamerguides.com/the-witcher-3-wild-hunt/guide/walkthrough/velen/bloody-baron/ ; S4 https://gamerwalkthroughs.com/witcher-3-wild-hunt/act-i-in-ciris-footsteps/bloody-baron/ ; S5 https://witchersaga.com/quests/bloody-baron/ ; S6 https://witcher.fandom.com/wiki/Bloody_Baron_%28quest%29 . Source independence not audited; no Xbox observation.
- BAR-N01 corroborated: approach castle uphill through village, inner gate; peaceful inn route follow sergeant; hostile inn route guards refuse, possible combat outside (S1,S2,S3).
- BAR-N02 corroborated: old man downhill in market offers directions for 15 crowns; optional, cave accessible without payment (S1,S2,S3,S6).
- BAR-N03 corroborated: from signpost follow western road around castle, turn north at first roadside shrine; second shrine east of road northwest of castle, swim southeast across moat to submerged entrance (S2,S3,S6).
- BAR-N04 corroborated: dark cave, Cat optional, water hag, climb to well (S2,S3,S4). Southern ledge leading to ladder rather than boarded opening above marker is single-source detailed navigation (S2), label as such.
- BAR-N05 corroborated: meet Baron, Ciri flashback, Family Matters handoff (S1,S2,S5).
- BAR-N06 shared-source agreement/verify: skipped-inn gate payment 15 crowns reported S4/S5; distinct from old man's fee, exact Xbox condition not confirmed. Do not promise gate access or modify progression. S1 lists 12 possible journal objectives; existing three checkpoints not a journal-equivalent count. Migration held. Rights reference only; original copy, no import. Coordinates pending. CP02 proposed content only; reconcile #76 before implementation.

### PRR-Q-VEL-WIT — CP02.03 (2026-12-08)
Velen/base; target Xbox 5.01, evidence versions unknown. Candidate dd3fdf87a23a10525a8ca8481764140c292e2589 dist/velen-quest-cards.js lines 70–116. Sources actually retrieved: S1 https://www.witcher.tools/quests/hunting-a-witch ; S2 https://gamerwalkthroughs.com/witcher-3-wild-hunt/act-i-in-ciris-footsteps/hunting-a-witch/ ; S3 https://witcher.fandom.com/wiki/Hunting_a_Witch ; S4 https://www.gamebanshee.com/thewitcher3/walkthrough/huntingawitch.php ; S5 https://primagames.com/eguides/the-witcher-3-wild-hunt-eguide/quest-walkthrough-act-i-velen/main-quest-hunting-a-witch/malleable-minds-at-midcopse ; S6 https://witcherdb.com/quests/hunting-a-witch ; S7 https://witchersaga.com/quests/hunting-a-witch/ . Source lineage not audited; no Xbox observation.
- WIT-N01 multi-source agreement S1–3: daytime, free pipe-smoking villager west entrance; eavesdrop at distance near well; direct cottage valid, village lead optional.
- WIT-N02 S1,S3,S5,S7: sweeping woman near well, husband by fence near whetstone (specific whetstone landmark S5), 50 crowns optional; Axii rank disputed (S1/S3 rank1, S5 rank2). Do not specify rank until Xbox verified. Rescue route optional, trigger/conversation glitch reported S3/S7; prefer free villager.
- WIT-N03 S1–4: north/northeast from village to pond, follow toward lone boulder, turn right/east onto woodland path past abandoned cart to cottage. Nekkers possible S3/S7; no fixed count.
- WIT-N04 S1–4: wait for villagers to leave, enter cottage, use senses, interact with skull in bedroom to open portal; enter, approach central structure and ascend stairs to Keira.
- WIT-N05 S1–4/S7: masked elf sought Ciri, travel now or meet later; both hand off to Wandering in the Dark. Recommend repairs/healing/potions before departure; no forced travel.
- WIT-N06 S1/S6: 13 possible journal objectives, shared-source agreement not independent proof; preserve four checkpoints and optional midcopse-lead. Exact Xbox rank, rescue trigger, coordinates and journal states pending. Rights reference only; no runtime changes; reconcile #76 before implementation.

### PRR-Q-VEL-WAN — CP02.04 (2026-12-08)
Velen/base; target Xbox 5.01, source versions unconfirmed. Baseline dd3fdf87a23a10525a8ca8481764140c292e2589, dist/velen-quest-cards.js. Fresh retrieved excerpts: S1 https://www.gamebanshee.com/thewitcher3/walkthrough/wanderinginthedark.php ; S2 https://www.witcher.tools/quests/wandering-in-the-dark ; S3 https://www.neoseeker.com/the-witcher-3-wild-hunt/Wandering_in_the_Dark ; S4 https://gamerwalkthroughs.com/witcher-3-wild-hunt/act-i-in-ciris-footsteps/wandering-in-the-dark/ ; S5 https://witcher.fandom.com/wiki/Wandering_in_the_Dark ; S6 https://www.gamesradar.com/witcher-3-wandering-in-the-dark/ ; S7 https://witchersaga.com/quests/wandering-in-the-dark/ . Multi-source agreement, independence not audited.
- WAN-N01 S1/S7: first Keira portal optional, bypass avoids initial drowner encounter; exact bypass route/journal state unverified. Find Keira, destroy two rat nests with Igni or bombs (S1/S2/S7).
- WAN-N02 S1/S2/S4: follow swallow symbols; avoid poison clouds, no torch near gas; Aard dispersal supported S4/S7, Igni ignites explosively. Optional side passages not prerequisites.
- WAN-N03 S1/S3/S4/S5: Kelpie puzzle: inspect horse on wall at pool, swim submerged passage, inspect second horse on return stairs, rejoin Keira, newly opened door. Dog triggers blast; kayran triggers two duplicate wraiths. Activate smaller swallow beside outlined portal (S3/S6).
- WAN-N04 S1/S3/S4/S6: defeat golem, climb ledge/scaffolding, follow swallow-marked route to next portal; gargoyle side chamber optional. Prefer symbol landmark over conflicting left/right descriptions. Loot not guaranteed.
- WAN-N05 S1/S2/S4: follow Keira inside moving shield, defeat hounds while she closes three rifts. Nithral shield/healing phase: kill summoned hounds rather than attack shield (S7); combat details CP03.
- WAN-N06 S1/S2/S7: inspect laboratory/projection, obtain Eye of Nehaleni, dispel illusion, follow Keira; Ladies of the Wood lead, accept Magic Lamp and finish before leaving. Exact completion trigger/order and refusal recovery not verified. Eye retained. No fixed XP promise.
- Preserve regroup-with-keira, trace-signs, survive-white-frost, clear-exit. No new IDs, coordinates, runtime edits or migration. Source versions and Xbox observation pending; rights reference only. Reconcile #76 before implementation.

## CP02.05 — PRR-Q-VEL-LMP — Magic Lamp (2026-12-08)
Baseline dd3fdf87; retain read-inscription, open-door, leave-with-keira. Research only.
- LMP-N01: Accept Keira before exit; follow to sealed door, Witcher Senses inscription. Refusal recovery reported by Witcher.tools and Wiki but contradicted by GamingProMax; Xbox verification pending. Finish before leaving.
- LMP-N02: Face door; left-to-right dog+instrument, instrument, neither, dog. Interact 3-2-4-1. Wrong sequence resets and summons wraiths; count disputed.
- LMP-N03: Approach shrine, Keira claims lamp; optional Sage's Notes beside shrine.
- LMP-N04: Optional climb ledges to Yrden Place of Power, continue to golem treasure, Aard weak wall. Do not guarantee loot recipes.
- LMP-N05: Return to prior exit, Eye of Nehaleni dispels obstruction; surface handoff An Invitation from Keira Metz. Exact journal granularity and Xbox behavior pending.
Fresh retrieved public references: https://www.gamebanshee.com/thewitcher3/walkthrough/magiclamp.php ; https://www.witcher.tools/quests/magic-lamp ; https://witcher.fandom.com/wiki/Magic_Lamp_(quest) ; https://www.neoseeker.com/the-witcher-3-wild-hunt/walkthrough/Act_1_Walkthrough ; https://gamerwalkthroughs.com/witcher-3-wild-hunt/velen/magic-lamp/ ; https://gamingpromax.com/witcher-3-magic-lamp-side-quest-walkthrough/ ; https://www.gamebanshee.com/thewitcher3/walkthrough/wanderinginthedark.php . Cross-source agreement, lineage independence not established. Original paraphrase only. Earlier CP02.01–04 external retrieval evidence is incomplete in available review record; revalidate before production. No runtime edits or migration.


### CP02.06 — Ladies of the Wood (2026-12-08)
Candidate 732c8783b07d2ac9aedda51b726ef7aea495c8bb, dist/velen-quest-cards.js. Four existing IDs follow-treats, restore-johnnys-voice, hear-request, return-with-outcome; preserve. Linked Hillock IDs reach-spirit, resolve-spirit preserved.
- LAD-02: read Keira book, shrine southwest of Downwarren, treats southeast to orphanage; attempt Travik, distract Gran with treats or hide-and-seek. Optional landmarks Mikula NW hut door, Genny chapel roof trail to haystack, Aynara eastern hut rear bushes, Yagna eastern chapel corner foliage. Shared-source risk for exact child locations.
- LAD-03/04: search east of orphanage, tracks to burrow, follow Johnny to cliff nest, retrieve bottle and feather (existing candidate feather instruction retained), escort back; encounter details for CP03.
- LAD-05: tapestry, dagger to ealdorman, Ancient Oak and linked Hillock; report back, payment on orphanage stone, Ciri flashback and Family Matters handoff.
- Sources retrieved this turn: https://www.gamerguides.com/the-witcher-3-wild-hunt/guide/walkthrough/velen/ladies-of-the-wood/ ; https://www.gamebanshee.com/thewitcher3/walkthrough/ladiesofthewood.php ; https://www.witcher.tools/quests/ladies-of-the-wood ; https://witchersaga.com/quests/ladies-of-the-wood-quest/ ; https://witcher.fandom.com/wiki/Ladies_of_the_Wood ; https://consolepulse.com/multiplatform/the-witcher/guides/the-witcher-3-ladies-of-the-wood ; https://wiki.eso-ui.com/index.php/Witcher_3%3ALadies_of_the_Wood . Journal lists differ: witcher.tools 32, witcherdb.com/quests/ladies-of-the-wood 27, witcher3.th.gl/db/quests/quest_ladies_of_the_wood 24; not observed Xbox journal counts. Exact map coordinates, feather acquisition independent corroboration, early Hillock variants and Xbox verification pending. Draft for owner review, no implementation.
- Evidence correction: CP02.01–05 prior external retrieval claims are not supported by retained source excerpts in current review; treat external validation for those entries as pending until re-retrieved and recorded. Do not promote to verified production claims on earlier wording alone.


### CP02-V.01 — Nilfgaardian Connection external validation (2026-12-08)
Actual retrieved excerpts, not merely URL inventory:
- https://www.gamebanshee.com/thewitcher3/walkthrough/thenilfgaardianconnection.php : west across river, dogs/survivor, boot key, rubble conceals trapdoor, candle sconce compartment, notes completion; hostile inn outcome complicates Baron access.
- https://www.gamerguides.com/the-witcher-3-wild-hunt/guide/walkthrough/velen/the-niflgaardian-connection/ : west then southwest road, water crossing, shrine, northwest fork, snow/mist, southern village hoofprints, boot key, hay covering, wall candle, ledger and two leads. Exact road/hoofprint details single-source.
- https://www.witcher.tools/quests/the-nilfgaardian-connection : rear exit offered, witcher identity peaceful, drink dialogue can escalate, survivor Axii, boot key, rubble, candle holder, four ledger headings, nine listed objectives. Direct bypass journal state not established.
- https://witchersaga.com/quests/the-nilfgaardian-connection/ : rug/Aard or examine, direct bypass reported with 15 crown gate or cave; latter not sufficiently corroborated for production. https://xgamerss.com/article/witcher-3-the-nilfgaardian-connection/ : Mulbrydale route, rug/Aard or examine; explicitly derived partly from wiki/Fextralife, independence not assumed.
- https://wiki.eso-ui.com/index.php/Witcher_3%3AThe_Nilfgaardian_Connection : boot key, rug, candle, both leads. https://witcher-games.fandom.com/wiki/The_Nilfgaardian_Connection : nine listed objectives including optional fight.
Disposition: core route externally corroborated; use neutral floor-covering instruction, Aard supplementary, exact road landmarks single-source; direct bypass journal/fee, exact map coordinates and Xbox behavior pending. No production edits. Preserve existing IDs and owner-approved CP01 warning scope. This entry supersedes unsupported retrieval status for CP02.01 only.
