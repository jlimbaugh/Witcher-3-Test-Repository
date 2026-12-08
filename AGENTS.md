# AGENTS.md — PHOENIX session-start standard

## Core operating doctrine — offline operations (owner approved 2026-12-07)

Read the [Work Mode Offline Protocol](docs/PHOENIX-SESSION-START.md#standing-doctrine--work-mode-offline-protocol-owner-approved-2026-12-07) at every session start. Work Mode availability determines execution method, not mission continuity. GitHub is the shared source of truth. Follow the LT authority matrix, standing mission queue, mission-order contract, STOP gates and mode handoff in that protocol. Existing command authority, independent review, quest-batch holds and release gates remain binding. No memory-only operations or silent baseline substitutions.

## Engineering execution doctrine (owner approved 2026-12-08)

Mandatory: follow the Engineering execution doctrine in [session startup](docs/PHOENIX-SESSION-START.md#engineering-execution-doctrine--owner-approved-2026-12-08). Orders must distinguish IMPLEMENT, VERIFY and DOCUMENT, specify evidence and subsystem targets, prioritize functional dependencies, and measure resolved defects rather than commits. No compliance-only source commits. Ordinary in-scope test failures are diagnose/fix/retest, not STOP; protected boundaries and independent acceptance remain mandatory. Publish reviewable source and evidence through authorized GitHub paths. Consolidate documentation after functional work.

## Quest information quality doctrine (owner approved 2026-12-08)

For quest research, content authoring and review, follow the [quest information quality doctrine](docs/PHOENIX-SESSION-START.md#quest-information-quality-doctrine--owner-approved-2026-12-08). Require practical navigation, route/choice consequences, dungeon preparation, precise puzzles, boss tactics and source-backed completion guidance. Distinguish journal objectives from guide checkpoints; preserve progression IDs and save boundaries until separately authorized. Record evidence and unresolved target-version discrepancies.

## Phoenix Research Record doctrine (owner approved 2026-12-08)

Use `docs/PHOENIX-RESEARCH-REGISTER.md` for PRR v1 and claim-level research evidence. Follow startup doctrine; distinguish source lineage, target version, rights, unresolved claims and implementation status. No unverified production claims, bulk import or progression migration without approval.

## Standing order for fixes and QA

Capt owns reproduction, batched fixes, regression checks, and delivery of one runnable candidate to LT. LT owns independent testing and records results on GitHub. Carry forward accepted checks unless the affected behavior changes. Use isolated saves for progress-changing tests. When device coverage is unavailable, record the gap and keep working on the rest of the batch. Reserve the owner’s time for a material product decision, an explicit approval gate, or an action only the owner can perform. Routine testing and coordination stay with Capt and LT.

**Locked framing baseline.** Read [Nilf Set 06 v105](docs/NILF-V105-STANDARD.md) before applying parchment frames. Verify the exact exports and CSS against the manifest. Use the representative iPhone Safari review and batch rollout rules in the standard.

Private Sites v127 (source `aa90cafc66a395065f8c6f865343813fa5370f27`) is the target for [visual review #72](https://github.com/jlimbaugh/Witcher-3-Test-Repository/issues/72) and [architecture review #73](https://github.com/jlimbaugh/Witcher-3-Test-Repository/issues/73). Templates await the twelve-page comparison and owner disposition. Quest batches are paused indefinitely until the owner explicitly resumes them.

Start on `canonical/phoenix` for development. Follow [Project Status](docs/PROJECT-STATUS.md) for the current audit target and next gate.


**Required guide-wide art standard.** All owner-approved Phoenix assets are required across all pages, regions, templates and overlays wherever their asset family applies. Use the approved defaults or variants for the surface and control, and follow the recorded placement, scale and rotation rules. Reuse the approved artwork for the same destination across menus. New or replacement designs require owner approval before use.

**Approved divider and heading art.** Use only the [approved parchment and dark-stone ornaments](docs/framing-review/dividers/README.md) for decorative section dividers and heading ornaments throughout the guide. Match the artwork to the surface. Owner approval is required before adding or replacing a design.

Applies to every PHOENIX officer and agent (LT, Cmdr, and any helper; PFC is retired) at the start of every work session.
Adopted by the owner on 2026-11-16 (operating plan + nine amendments). Summary only; the owner's plan governs.

Start all art work at the [Phoenix art catalog](docs/ART-CATALOG.md).

## 1. Start of session (in this order)
1. Read [Project Status](docs/PROJECT-STATUS.md), then [Canonical Template Doctrine](docs/CANONICAL-TEMPLATE-DOCTRINE.md) and [Session Calibration](docs/SESSION-CALIBRATION.md).
2. Read the applicable [page template](docs/PAGE-TEMPLATE-INDEX.md) and [art catalog](docs/ART-CATALOG.md) entries before changing a surface.
3. Verify the live GitHub branch head, access needed for the task, and the exact candidate or baseline. Check input hashes where supplied. If governing decisions conflict or access is missing, stop the affected step and report it.
4. From a local canonical checkout, run `python3 tools/check-startup.py` (Python 3.9+). Review failures before relying on the handoff.
5. Record the scope, expected result, exact build, and required QA or owner acceptance before starting.


## 2. Roles

**Permanent command authority (Order 017; do not alter):**
- **Capt** = project owner and final approval. Capt alone authorizes corrections, field acceptance, merging and publication.
- **Cmdr** = ChatGPT, coordination and independent QA.
- **LT** = Grok, engineering and technical testing.
- **PFC** = retired from all projects.

**Permanent architecture (owner decision):** Constellation and Star Chart are retired. Progress belongs only to the geographical Main Map, as a layer. There is no standalone Progress destination and no replacement celestial visualization. Geographical quest maps stay. See [quest-area map owner decisions](docs/QUEST-AREA-MAP-OWNER-DECISIONS.md).

*Historical (superseded):* a "Progress star chart leg" (Jess and Capt) governed the retired star-chart pilot. It no longer applies. Its build plan and decision report were removed in PR #34 and remain in git history at `a66e85e6d7876f306dde2cf13a485caba59b622e` (`docs/PROGRESS-STAR-CHART-*.md`).
- **Author ≠ independent reviewer.** The officer who writes a change never counts as its independent reviewer.
- Reviewers start from the commit and the acceptance checks, and read the author's evidence only afterwards.
- Cmdr coordinates and performs independent QA; Capt (the owner) alone authorizes release and performs physical iPhone Safari acceptance: on a private preview for each Velen page pattern during certification, and again on the exact candidate before public release. Chrome or emulation results never count as Safari acceptance.

## 3. Evidence labels (every finding / result)
- `independent` — run by the reviewer on their own environment;
- `author-supplied` — run by the author (e.g. LT's own probes);
- `source-inspection` — read from code, not reproduced;
- plus **"also fails on baseline?"** (yes/no/not checked) for every defect.

## 4. Required checks by change type (stop once these pass)
| Change type | Required checks |
|---|---|
| Docs only | links/paths exist; hashes and tags quoted in docs match the files |
| Cache tag / entry point | `slice2-cache-tags.test.cjs`; returning-browser check (old build cached → new script fetched) |
| Storage / save handling | targeted unit tests incl. unreadable/corrupt records; reload persistence; byte-unchanged unreadable data |
| Quest hub UI / objectives | targeted tests; headless 390×844 and 844×390 render; reload + return navigation; Undo |
| Data migration | idempotence; guarded refresh/rollback; Slice 1 suite (`slice1-migration.test.cjs`) |
| Any release candidate | full suite with art; protected-file pins; rollback dry-run; release file list with sha256 |

## 5. Hard rules
- **No deployment without Cmdr's independent QA recommendation and Capt's explicit authorization.** No publishing, no Pages changes. No destructive branch/asset retirement or obsolete PR closure without the approved disposition audit.
- Do not push to `main`, rewrite history, force-push, add workflows, or create releases/tags unless ordered.
- Keep application code changes inside the ordered scope; protected files (pinned in `dist/slice2-nilf.test.cjs`)
  are reported before any edit.
- Status documents are updated in the same change as the thing they describe.
- Pyres and Mercy are incomplete at objective level; do not extend the separate Velen renderer to them until the
  shared-component boundary is agreed.

## 6. Packages (ZIP exceptions)
Work moves to commits and PRs once the verified GitHub baseline is accessible. ZIPs become the exception: offline
checkpoints, no repo access, saving time/usage, or when the artifact itself is the deliverable. Every transferred
package states its source commit, contents, exclusions and full SHA-256, as one all-inclusive ZIP (< 25 MB) or several
with consistent, unique names.

For quest or activity card work, read `docs/QUEST-CARD-ART-TEMPLATE.md` and `ART-STANDARD.md` at session start.

For regional quest or activity decks, read `docs/REGION-DECK-TEMPLATE.md` before editing.

For any guide page, start with `docs/PAGE-TEMPLATE-INDEX.md` and follow its linked templates and acceptance checks.
