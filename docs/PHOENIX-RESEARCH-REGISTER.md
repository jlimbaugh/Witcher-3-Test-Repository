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
