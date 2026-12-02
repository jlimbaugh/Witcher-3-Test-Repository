# LT review — public Phoenix v105

Mission. Two independent verdicts on the live public application. Review only. The live release, the locked Set 06 template, and `canonical/phoenix` were not changed.

Starting ref. `canonical/phoenix` at `e6cc7c8234e0bb7315c57f7ad31c821736733c1a` (`Record public Phoenix v105 release and v50 rollback`). This report is on `review/v105-lt-public` only.

Scope. Public release stability (R1–R4) and Velen template rollout readiness (T1–T3) for the Nilf hub and the Inn walkthrough.

Exclusions. No save writes except disposable browser profiles. No edit to `docs/NILF-V105-STANDARD.md`, `dist/`, or the Sites deployment. Private Nilf QA was not opened.

Definition of done. Both verdicts recorded with build, route, browser, and observed result. Capt’s physical iPhone Safari pass is still required before either verdict is final.

Stop. Technical verdicts are provisional. Do not roll the next Velen pair on this review alone.

## Build identity

Claimed. Public Sites project, v105 application revision 51. Public source `2ecc6068e83240e8b3829e3311390a4526775fd5`. Approved private source `bae2514971ac3c8c0b8f705cba334afd6f2a258e`. Same application tree.

Observed on the public origin `https://phoenix-wo-qa-1c91b66.krwpfbtbn8.chatgpt.site/`:

- `nilf-integrated.css?v=nilf-set-06-joined-2` is SHA-256 `9c8e6638b8829d2d3065c3f5cd35626cd5b14d208c041636e4859ee98930eb4b` (7386 bytes). That is the locked Set 06 stylesheet.
- The four Set 06 WebPs match the lock under `docs/approved-art/frames/nilf-v105/`: crown `76d7b67f3ec37c90ed715fff1fea9e1fd47f9aa2c7d49a82dae17fe6c23dd115`, footer `f1429cf1c0662a6b9f0d96194b6f5fbfe6ef3c61cc94672fa9a16633dedf0963`, left rail `9fa80a96ea0ee04cd398532c168194118270420946861b27cfc1a6865c27fd7b`, right rail `80bb4cbcc18bfdc802e2f4e37462a04a0f64acc9473fc7698ae82db0dcdec76c`.
- Neither source SHA is a commit in this repository. The string “revision 51” is not in the public HTML. The private preview URL returns a sign-in page, so the private deployment was not compared. That blocks a private-to-public tree diff only. It does not block the public checks below.
- `canonical/phoenix` at `e6cc7c82` does not contain `dist/nilf-integrated.css`. Live `index.html`, `app.js`, `velen-r18.js`, and `nilf-forged.css` are not byte-identical to that git `dist/`. The release record’s byte-identity claim against this git HEAD is false. That is a record defect, not a stability failure. The bytes under test are the live origin.

v50 fixture. Git tag `v50-public` points at application commit `e8b818492bbc71450453a69686bf1a7f0d3042ac`. That tree was served on an isolated origin, then the same origin was switched to a reverse proxy of the live public site, same browser profile. The tag does not prove what Sites served for public source `bcc83936e7a830ccc4ca87c71c1ab14314a18546`.

## Environment

Playwright 1.49.1, Chromium 131, headless, mobile emulation, touch. Portrait `393×852`. Landscape `852×393`. User agent iPhone Safari 18.7 on the later probes. This is not Capt’s device.

A first R1 rehearsal is discarded. An open Lilac whole-quest dialog intercepted the inn choice, so only `velen.nilf:travel` was saved. The Resume card then pointed at the next unfinished step, `#velen/quest/nilf/2`. That matches the incomplete-quest Resume rule. It is not the profile used for the verdict.

## Checks

| ID | Build / route | Browser | Expected | Observed | Result |
| --- | --- | --- | --- | --- | --- |
| R1 | v50 tree `e8b81849` on an isolated origin, then live v105 on that same origin. Disposable profile. | Chromium 131, `393×852` | In-progress Nilf, one route choice, White Orchard progress, and Resume survive. Resume opens the recorded step. | Before and after the upgrade, `phoenix.guide.resume.v1` is `#velen/quest/nilf/3`, stage 3, “The Nilfgaardian Connection”. `choices.inn` is `peace`. Objectives `travel`, `inn`, and `ask` are `done`; the quest is not complete. `phoenix.whiteorchard.interaction.v1` keeps `gwent-start: true`. No upgrade dialog. Resume card: “Next objective · Finish talking to the innkeep about the agent called Hendrik.” Open walkthrough href `#velen/quest/nilf/3`. | Pass |
| R2 | Same isolated origin after the discarded rehearsal’s travel seed, then live v105. | Chromium 131, `393×852` | One new completion survives reload. Undo reverses only that completion and the reversal survives reload. Seeded progress and the route choice stay. | Extra objective `velen.nilf:inn` became `done` and survived reload with `travel`. “Undo last progress change” removed only `inn`. After the second reload only `travel` remained. This profile had no committed inn choice, so choice retention across Undo was not observed. R1 already showed the `peace` choice surviving the upgrade. | Pass, with that limit |
| R3 | Live public `#velen` → `#velen/hub/nilf` → `#velen/quest/nilf/3` → Show on Map `#velen/map/nilf/3` → guide Back → browser Back. | Chromium 131, `393×852` | Each route opens the expected view. The map centers on the objective. Return restores the walkthrough. | Visible titles: Velen, then The Nilfgaardian Connection, then the Inn walkthrough. Map chrome is “Velen Map” with Back, Layers, and Recenter. The highlighted inn mug sits in the center of the map pane. Guide Back returns to `#velen/quest/nilf/3` on “The Inn”, objective 3, frame intact. Browser Back returns to `#velen/map/nilf/3`. A raw `h1` query also hits hidden White Orchard headings that stay in the DOM. Those are not the visible title. | Pass |
| R4 | Live public. White Orchard, `#guide-search`, the Inn objective warning, Field Reference. `#search` is the retired “A new beginning” view and was not treated as Search. | Chromium 131, `393×852` | Each surface loads, primary controls respond, and navigation returns. | White Orchard opens `#whiteorchard-tree/hub-arrival/q-lilac` and Back returns to `#whiteorchard`. Search for “Hendrik” returns 1 result, “The Nilfgaardian Connection”, opens `#velen/hub/nilf`, and browser Back returns to `#guide-search` with the query still filled. The objective wolf (“Show warning for this objective (new)”) opens: “Before answering the soldiers: this conversation affects the later approach to Crow’s Perch. It does not block the main story.” Got it does not change progress. Field Reference opens `#economy-merchants`. “Return to Field Reference” returns to `#field-reference`. | Pass |
| T1 | Live public `#velen/hub/nilf` and `#velen/quest/nilf/3`, against locked Set 06 bytes above. | Chromium 131, portrait `393×852` and landscape `852×393` | Illustrated title visible. Curls clear. Corner plates join the rails. Steel and silver finish matches. | Title sits above the parchment in both orientations. Top curl is clear of the hero. Crown plate joins both rails. Ivy is the locked Set 06 steel and silver art. Landscape walk column is narrower than the hub sheet and does not lose the joins. | Pass |
| T2 | Same pair, disclosures closed and open. | Chromium 131, portrait, plus landscape tops | Rails follow content height. Foot stays connected. Frame clears text and controls. | Hub and walk rails lengthen when details open. The foot plate meets both rails and the lower curl stays attached. Parchment text and the disclosure controls sit inside the frame. | Pass |
| T3 | Objective deck, section jump, Show on Map round trip. | Chromium 131, `393×852` | Controls usable, correct content, frame still aligned. | Next-card and Jump to section “Walkthrough” ran without a script error. Show on Map round trip restored the Inn step and the frame. Neighbor cards peek in the deck. That is the carousel, not clipped body text. | Pass |

Release Stability does not fail. No save was lost on the accepted profile, Undo reversed only the new objective, and the core routes opened.

Template Readiness does not fail. The title is present, the frame stays joined, body text is not clipped by the parchment, and the checked controls respond.

## Follow-ups, not fails

| Item | Where | Evidence | Disposition | Next action |
| --- | --- | --- | --- | --- |
| Release record says the deployed tree matches this git HEAD | `docs/NILF-V105-STANDARD.md` on `canonical/phoenix` | Live CSS and WebPs match the lock. Live HTML and several scripts do not match `e6cc7c82` `dist/`. `nilf-integrated.css` is absent from that `dist/`. | Leave the lock file untouched in this review. | Correct the record on a later docs change. Do not treat git HEAD as the rollback recipe for what Sites is serving. |
| Wolf dock covers progress text at phone width | `#velen/hub/nilf`, portrait `393×852` | The medallion covers the right end of “0/8 completed” and the tail of “Next: Travel to Velen.” At the walkthrough foot it covers the right end of Quest cards. The frame underneath stays joined. | Cosmetic follow-up. Not a disconnected frame and not a dead control. | Capt confirms on device. Fix only if Capt calls it a block. |
| R2 route choice was not in the Undo profile | Isolated origin, travel-only seed | Undo behavior itself passed. `peace` was proved only across the R1 upgrade. | Evidence limit. Not incorrect Undo. | Optional retest: seed `peace`, complete one further objective, Undo, confirm `peace` and the earlier objectives remain. |
| Private deployment | Sign-in gated preview | Not opened. | Blocked for a private byte diff only. | Not required to accept the public verdicts. |
| v50 Sites bytes | Tag versus Sites source `bcc83936…` | Rehearsal used git `e8b81849`, then the live origin. | Fixture limit, not a missing fixture. | No retest unless Capt’s real v50 profile disagrees. |

## Verdicts

Both are provisional until Capt’s physical iPhone Safari check.

- Public Release Stability: **Pass**.
- Velen Template Rollout Readiness: **Pass**.

No blocker stops the unaffected checks. The next Velen quest pair stays waiting on Capt.

## Capt iPhone checklist

Device. iPhone Safari, portrait and landscape. Public origin only. Use a disposable or spare profile, not a keeper save.

1. Existing-save upgrade. Start from a v50-era profile that already has an in-progress Nilf quest, one inn choice, one White Orchard completion, and a Resume destination. Open the public v105 URL. Confirm all four are still there and Resume opens the recorded walkthrough step.
2. Undo. Complete one more Nilf objective, reload, Undo, reload. Only that new completion reverses. The choice and the earlier progress stay.
3. Nilf pair. `#velen/hub/nilf` and `#velen/quest/nilf/3`, portrait then landscape. Title visible, curls clear, four joins solid, rails follow open and closed disclosures, foot stays on the rails.
4. Touch. Swipe the objective deck, use section jump, Show on Map, then the guide’s Back. The inn marker is in view. The walkthrough step returns. Browser Back returns to the map.
5. Look once at the wolf over the progress line and over Quest cards. Say whether that overlap blocks acceptance.
