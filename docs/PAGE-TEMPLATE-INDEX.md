# Phoenix page templates

**Required guide-wide art standard.** All owner-approved Phoenix assets are required across all pages, regions, templates and overlays wherever their asset family applies. Use the approved defaults or variants for the surface and control, and follow the recorded placement, scale and rotation rules. Reuse the approved artwork for the same destination across menus. New or replacement designs require owner approval before use.

**Approved divider and heading art.** Use only the [approved parchment and dark-stone ornaments](framing-review/dividers/README.md) for decorative section dividers and heading ornaments throughout the guide. Match the artwork to the surface. Owner approval is required before adding or replacing a design.

**Future architecture:** Progress will be an optional layer of the geographical Main Map after Velen lock and White Orchard alignment (owner decision; see [canonical doctrine](CANONICAL-TEMPLATE-DOCTRINE.md) and [quest-area map owner decisions](QUEST-AREA-MAP-OWNER-DECISIONS.md)). There is no standalone Progress page. *Historical:* the retired star-chart decision report and build plan remain in git history at `a66e85e`.

Keep the Velen quest and activity decks and the shared Regional Tools deck scrollable vertically through both sides. Horizontal browsing starts anywhere on the middle card or within 6 CSS px of its edges. Side cards can still be tapped to center them. Use the original deck margins. Vertical finger drags within the deck move the reader at 80% of the drag distance. Outside the deck, scrolling is native.

Historical Regional Tools interaction before the shared Search overlay: swipe or tap a side card to browse, then tap the front card to open its tool. On quest walkthroughs the closing order is guide search, framed Regional Tools, quiet Sources link, then credits. The floating wolf operates independently.

The owner approved two representative page patterns on November 19, 2026, using QA build `1690b41`; full Velen master certification remains pending. Use the Velen region console for region pages and The Nilfgaardian Connection walkthrough for quest walkthroughs. Carry forward each page’s section order, card layout, spacing, framing, controls, navigation and interactions, including the shared Regional Tools deck. Supply the appropriate regional and quest content, artwork, destinations and objectives. Outstanding QA findings stay open.


Historical implementation reference: [Velen v49](RELEASE-VELEN-V49.md); see its [QA checklist](LT-QA-VELEN-V49.md). Current governing direction is [Canonical Template Doctrine](CANONICAL-TEMPLATE-DOCTRINE.md): certify Velen page patterns individually and then the integrated template. White Orchard is a source of approved elements, not a parallel master. Preserve its implementation, content and saves until controlled post-lock migration. Use the table to choose the template before building. A prototype or planned surface requires its own acceptance before becoming a standard.

Companion requirements: [Regional decks](REGION-DECK-TEMPLATE.md), [Quest and activity artwork](QUEST-CARD-ART-TEMPLATE.md), [Illustration standard](../ART-STANDARD.md).

The [forged steel framing standard](../ART-STANDARD.md#forged-steel-framing) governs new framing work. See the [framing review gallery](framing-review/README.md) for approved variants and the status of individual review passes.

Use [session calibration](SESSION-CALIBRATION.md#template-decision-lookup) for the consolidated decision summary and record new approvals in the relevant template as part of the same change.

The [integrated Velen review](https://github.com/jlimbaugh/Witcher-3-Test-Repository/pull/59) records the owner iPhone pass and subsequent polish. Confirm the exact reviewed build before declaring the master locked.

## Shared page contract

- Apply one [standard text-only button design](../ART-STANDARD.md#standard-text-only-buttons) to every standard button on a page. Rotate B1–B10 between pages and keep the assignment stable on return or reload.

- Reuse the region shell, typography, scroll treatment, steel and silver controls, and the existing white-space rhythm. Follow saved font, appearance and reduced-motion preferences. Desktop changes must not remove mobile touch targets.
- Preserve Home, Regions, and wolf navigation where the shell provides them. Give the page one clear title and predictable return actions. A deep link, direct entry, reload, or Back/Forward must resolve the same logical owner and stage. Preserve returning scroll and focus where the existing flow supports them.
- Identify the actual quest, task, location or item with a stable ID. Routes and cross-references use those IDs. Keep sourced facts, estimates, spoilers and unverified details distinguishable. A card uses subject-specific art. Repeated actions use stable icons or illustrations.
- Keep reading, previewing, selection, and completion independent. Progress changes use the existing owner, guarded storage, confirmation when needed, and Undo. Report storage failures without replacing unreadable data. A new page must not silently create a duplicate progress owner.
- On touch: allow vertical travel outside horizontal controls. Horizontal rail controls need legible labels, visible focus and sufficient gutters. Selectable targets should be at least 44 CSS px where practical. Keep fixed controls clear of the safe area and of the last actionable content.
- Test compact phone portrait and landscape, and desktop keyboard. Verify focus, labels, contrast, no page overflow, routes, empty states and content correctness. iPhone Safari acceptance and desktop/browser tests are separate evidence. Check returning-browser cache tags when changing shipped assets.

## Home and region pages

| Surface | Layout and data | Interaction and acceptance | Source |
| --- | --- | --- | --- |
| Main Home | Continue near the top, illustrated region choices, a "View Progress on Main Map" shortcut and field-reference shortcuts where available | Continue follows a valid saved destination. Empty or unsupported state has a safe fallback. Keep regional and activity totals honest | `main-console.js`, `home-ui.js` |
| Region selector | Region choices with stable label, artwork and destination. Expansion entries remain distinct | Swiping or focusing a card never writes progress. Selecting an available region opens its own console. Incomplete regions are labeled | `index.html#regions`, `main-console.js` |
| Region console | Region heading, Continue, illustrated deck, numbered strip below the deck, selected quest briefing and contextual actions | Number strip wraps both ways and selects on scroll settle or tap. Keep Walkthrough and Hub action art fixed and quest art distinct. Verify return to the same card | `velen-r18.js`, `desk-r11.js`, `deck-jump.js` |
| Quest hub or card | Quest title, art, briefing, place, suggested level when sourced, progress ownership, completion rule, walkthrough, nearby or related content | Open the actual quest and its active stage. A tracked hub may change completion through its owner. An informational card exposes the guide and completion rule without granting a mark | `quest-hubs.js`, `velen-r18.js` |
| Quest walkthrough | Compact illustrated header, fixed wolf pointer, warning state, objective rail, instructions, contextual details and choices, related quests, return tools, text Sources link to the quest’s anchor | Native snap lands under the wolf. Checking a box preserves position. Keep optional tasks under their owner and consequential choices by the affected step. Required count and stage position are distinct. Temporary marks are labeled | `shared-walkthrough.js`, `shared-walkthrough.css`, `quest-pages.js` |
| Sources index | Regional list with one stable anchor per quest and links to the verified references | Sources link belongs at the bottom of the user-facing page. Deep link lands on the right entry. Keep credits and guide citations available without expanding navigation copy | `velen-sources.html` |

## Tasks, maps and regional reference

| Surface | Layout and data | Interaction and acceptance | Source |
| --- | --- | --- | --- |
| Activities and discoveries | Parchment framed category rail with centered pointer. Category deck with task cards, numbered jump strip, route order and completed group | Open a category or select a stop directly. Completed stops remain accessible. Art represents the exact camp, nest, treasure, service, or enemy | `exploration-ui.js`, `exploration-data.js`, `visual-system.js` |
| Task detail | Title and specific scene, location, preparation or threat, actions, outcome/reward if sourced, completion definition and parent links | Preserve the owner on return. Mark complete only via explicit progress action. Spot-check threat, route and item conditions against sources | `exploration-ui.js`, `quest-pages.js` |
| Contracts | Use quest card and walkthrough. Include notice or giver, suggested level, actual target, investigation clues, combat preparation, trophy and reward handoff | Card depicts the target. Cover optional tactics and payment choices separately from required objectives. Verify starting location, warning and endpoint | `velen-quest-cards.js` |
| Regional map and cluster map | Legible markers with names, categories, owner, locations, zoom and list access. Browse mode first and temporary progress filtering where supported | Pins open corresponding guide entries. Check empty filtered state, mode reset, zoom, phone gestures and exact return. Unverified pins stay marked pending | `map-ui.js`, `map-data.js` |
| Departure review | Current region and departure milestone, relevant misses, optional opportunities, warnings and next region | Present known cutoff conditions before departure. Separate completed, open and unavailable items. Preserve independent progress and allow review before confirming changes | `departure.js` |

## Field tools and Character

| Surface | Layout and data | Interaction and acceptance | Source |
| --- | --- | --- | --- |
| Field Reference | Direct entry for Merchants & Services, with other built references and clearly marked reserved categories | Visible routes open their intended section. Reserved areas and partial data need explicit scope | `main-console.js`, `home-ui.js` |
| Merchants and services | Location-led cards and detail, service type, verified inventory or capability, timing if sourced, map and region links | Distinguish fixed services and version-dependent stock. Verify exact region, service and return behavior. Missing inventory does not become a claimed price | Regional data and section entries |
| Diagram browser and diagram detail | Search or alphabetical jump, diagram rails, selected item, source and location, level and requirements when verified | Retain filters and selection on return. Test no matches, key terms, links to gear and local map. Reuse the approved alphabetical control for names | `diagrams-ui.js`, `diagrams-compass.js` |
| Character and Build Vault | Equipment and skill planning panels where supported, stat previews with evidence labels, requirement details, named builds and save controls | Separate preview and saved build. Check reload and import/export where available, validation, mobile columns, and supported gear scope. The Inventory preview remains a separate QA item | `character.html`, `character-ui.js`, `character-vault.js`, `character-gear.js` |
| Regional tools | Use the shared component on Home, Regions, regional consoles and walkthroughs. Two cards, Area Map and Merchants & Services, followed by the quiet search field. Area Map uses the locked atlas art shared with the wolf. | Local destinations follow the selected region. Search opens the shared overlay. Verify front-card centering and route return on physical iPhone Safari | `velen-r18.js`, `search-ui.js` |
| Search | Shared results overlay from Region Tools and the wolf, with query state, supported filters and clear empty result text | Escape or Back closes safely. Opening a result reaches its owner, and Return to Search restores query and filters where supported | `search-ui.js`, `search-model.js` |
| Progress and recovery | Existing quest-level progress, safe save feedback, journal and calibration where available. **Future:** optional Progress layer on the geographical Main Map; no standalone Progress page | Protect existing saves, classify alternate branches correctly, keep Undo exact, preview consequential changes. Do not treat the Order 017 White Orchard map prototype as final whole-game Progress. Missed/Failed definitions remain subject to Capt review. Development fixtures use isolated storage | `progression-ui.js`, `progression-engine.js` |
| Warning and wolf overlays | Eight static destination plates in the approved two-column pairs, full-width Search field, distinct contextual warning pointer, acknowledgement and history | Navigation stays distinct from progress. Test warning ordering, focus, dismiss, history, Undo behavior and vertical safe area | `medallion.js`, `warning-center.js`, `shared-walkthrough.js` |
| Empty, error or unsupported view | Explain what is unavailable and present a safe return route | Never assert a feature or record exists based on missing data. Check invalid URLs, unknown IDs, denied storage and interrupted navigation | `index.html`, individual route modules |

## Before copying or extending a page

1. Record the page type, accepted reference route, normalized content fields, owner IDs, entry and return routes, empty state and art source.
2. List every required interaction and which shared module already owns it. Reuse shared components and styling. Record deltas before changing them.
3. Build and check the page on the development branch and use the Safari site for visual acceptance. Keep the published QA baseline available for comparison.
4. Record any owner-approved change here or in the linked template and update session-start guidance when the workflow changes.

Velen coverage, Gwent, advanced build simulation, crafting and other incomplete systems must be scoped from their implemented baseline and outstanding requirements. This index is the standard for extending an accepted page family. It does not certify every listed behavior as shipped or tested.

### Nilf quest hub · approved for the next build

On iPhone, fit the banner, short briefing and full Start/Continue action on the first screen at the approved reading size. Below Quest Cards, place Quest Progress before Preparation & Quest Details. When collapsed, progress shows the count and a short next-objective line. [Owner selections](SESSION-CALIBRATION.md#future-build-questions--round-1).

The shared Regional Tools menu uses the Nilfgaardian forged silver perimeter, staggered side rails and centered lower brace around the card deck. The illustrated cards retain their individual frames. The wolf is independent.

*Retired template (historical):* the Constellation page template (region, quest and task nodes) was retired by owner decision and removed in Order 017. Do not rebuild it.
