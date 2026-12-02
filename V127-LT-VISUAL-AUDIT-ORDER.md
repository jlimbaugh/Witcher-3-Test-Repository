# v127 — LT visual audit order

2 December 2026 · Capt status · STOP gate holding

## Status

Orders are issued. LT’s first mission is a comparative visual audit of all six quest hubs and walkthroughs in private Sites v127. No implementation until his findings are reviewed and dispositioned.

| Item | Value |
| --- | --- |
| Issue | [#72](https://github.com/jlimbaugh/Witcher-3-Test-Repository/issues/72) |
| Title | LT — v127 six-package visual audit: spacing, scale and art presentation |
| State | Open · Backlog · no comments yet |
| Target | Private Sites v127 |
| Source SHA | `aa90cafc66a395065f8c6f865343813fa5370f27` |
| Deployment | `appgdep_6b108240b69c819199f542fadf29add1` |
| Console | [Velen console](https://phoenix-nilf-framing-qa.krwpfbtbn8.chatgpt.site/?build=v127#velen) |
| Identity | Sites snapshot. Distinct from public v105 and the GitHub canonical branch. A `?build=` label is not proof of release identity. |

## Packages

| # | Quest | Frame | Hub | Walkthrough |
| --- | --- | --- | --- | --- |
| 01 | The Nilfgaardian Connection | Locked Set 06 | `#velen/hub/nilf` | `#velen/quest/nilf/1` |
| 02 | Bloody Baron | Frame 02 | `#velen/lead/baron` | `#velen/quest/baron/1` |
| 03 | Hunting a Witch | Hawthorn Frame 03 | `#velen/lead/witch` | `#velen/quest/witch/1` |
| 04 | Wandering in the Dark | Shield-and-leaf Frame 04 | `#velen/lead/wandering-in-the-dark` | `#velen/quest/wandering-in-the-dark/1` |
| 05 | Magic Lamp | Openwork Frame 05 | `#velen/lead/magic-lamp` | `#velen/quest/magic-lamp/1` |
| 06 | Ladies of the Wood | Thorn-and-diamond Frame 01 | `#velen/lead/ladies-of-the-wood` | `#velen/quest/ladies-of-the-wood/1` |

Owner has visually passed each quest pair. This pass is an independent comparative review of the combined build. All walkthrough steps, longest objective and warning states, selected-card action groups, and Resume where accessible. Portrait reading size at the owner’s iPhone viewport. Compare 375, 390, and 430 CSS px. Spot-check landscape. Label browser, device, and actual viewport on every capture. Emulated iPhone is engineering evidence; physical Safari is labeled separately.

## Review priorities

1. **Spacing** — margins, content clearance, vertical gaps, visual balance.
2. **Scaling** — crowns, feet, rails, flourishes, buttons, wolf pointers.
3. **Proportions** — artwork detail preserved; no compression or distortion.
4. **Art presentation** — metallic contrast, transparency, illustration brightness, framing.
5. **Typography** — legibility, alignment, hierarchy.
6. **Consistency** — uniform presentation standards across six distinct designs. Keep each approved design’s individuality. Flag shared CSS/template defects separately from variant-specific corrections. Watch for regression to an old rectangular illustrated-action border.

## Required deliverable

One consolidated report on issue #72:

- Build and browser provenance, actual viewport, and a coverage ledger (every hub, walkthrough stage, selected card, and Resume — reviewed or marked untested).
- Baseline screenshots of every hub and a representative walkthrough, including crown, foot, and button details, with defects annotated.
- Six-row comparison table: current measurements in CSS px (or clearly labeled screenshot estimates) for frame ends, rails, content insets, pointer clearance, button dimensions, and vertical gaps.
- Prioritized findings:
  - **P1** — visible clipping, compromised readability, or major distortion.
  - **P2** — material spacing, scale, or alignment inconsistency.
  - **P3** — optional aesthetic refinement.
- Each finding names package, route, screenshot, current vs proposed value or range, suspected selector or asset when verified, and whether the fix is shared or variant-specific.
- Before/after comparisons or nonpersistent local CSS experiments for high-impact proposals when feasible. State the tradeoff if a change risks approved art or other packages.

Report passes and failures. Aesthetic judgments are recommendations for owner review. Source claims must be tied to the verified v127 snapshot. If the private site or exact source is inaccessible, report the access blocker. Do not substitute public v105.

## STOP gate

LT submits findings. We review and resolve them before any implementation.

Forbidden during this assignment: production changes, asset replacement, new art, source edits, merges, publication, save or progress changes, batch rollout.

## After disposition

1. Functional review (progress persistence, Resume, map behavior, warnings) — separate order.
2. Quest rollout in batches of five.

## Hold

Capt is holding. No implementation until the report is in and findings are dispositioned.
