# Phoenix art catalog

This is the starting point for art decisions. Use the catalog on the canonical development branch. GitHub is the default home for approved references, production exports, guidelines and archive records. Capture private-chat or local approvals in GitHub with the exact source or approved variant so another project session and LT can retrieve it.

## Status and evidence

| Status | Meaning |
| --- | --- |
| Pending | A named decision, exact source, export, iPhone pass or integration is outstanding |
| Active | The exact source, production export and approved use are recorded, with a representative iPhone pass |
| Withdrawn | The owner pulled the asset from use. Remove it from active assignments immediately |
| Archived | Superseded or retired material retained for traceability |

Each entry records the source and variant, production path, allowed component and placement, sizing, crop or rotation where relevant, and the exact iPhone-tested build and route. Approval covers that asset and use. An adaptation outside that scope needs review. A source without an export or review remains Pending. The master template takes only verified exports after the representative physical iPhone pass.

At session start, open this catalog and the applicable family entry. When a live build, historical sheet, or newer explicit approval conflicts with the catalog, hold the affected art change and reconcile the evidence. Continue independent work within scope.

## Velen art lock and application gate

Record the owner decision separately from production readiness. A family is ready to apply to the master template when its exact approved variant and export are pinned, its component and placement rules are documented, and the representative implementation has passed owner iPhone review. Capture unresolved families in the recovery queue. Use the [page template index](PAGE-TEMPLATE-INDEX.md) to assign each export to its applicable surfaces.

| Family or placement | Locked evidence | Application scope |
| --- | --- | --- |
| Wolf Map and Warnings | Owner accepted the wide crops in the November 30 Nilf review. [Map export](https://github.com/jlimbaugh/Witcher-3-Test-Repository/blob/8b6bed62421ae5dc113ed9bc3ab694658f13c1a2/dist/navigation-art-v26/wolf-atlas.webp) and [Warnings export](https://github.com/jlimbaugh/Witcher-3-Test-Repository/blob/8b6bed62421ae5dc113ed9bc3ab694658f13c1a2/dist/navigation-art-v26/wolf-dispatch.webp). | Apply to the wolf plates in the approved wide placement. Portrait Area Map placement has its own verification. See the separate Show on Map entry for the accepted artwork. |
| Show on Map | The owner confirmed the artwork decision is settled. The [walkthrough pilot](PROJECT-STATUS.md#historical-acceptance-evidence-private-preview-before-order-017--shared-velen-map) records the accepted forged plate in the Selected Objective block and the navigation pass. | Carry the accepted artwork forward. Use the [v93 locked placement](NILF-V93-STANDARD.md#visual-and-interaction-contract), including a dedicated walkthrough row at 480 CSS px and below. |
| Standard text controls | Color-free Set 01 variants 01–06 are owner-approved. [Variant 02](https://github.com/jlimbaugh/Witcher-3-Test-Repository/blob/8b6bed62421ae5dc113ed9bc3ab694658f13c1a2/dist/visual-art/standard-text/set-01/02.webp) is the Nilf walkthrough example recorded in [PR #64](https://github.com/jlimbaugh/Witcher-3-Test-Repository/pull/64). | One stable frame per page for routine actions and secondary navigation, with live labels. Confirm other representative placements before treating the rollout as complete. |
| Nilf parchment and ivy frame | Owner locked the [inset frame layout](#nilf-inset-parchment-frame--locked-design) on December 1, 2026. The earlier [`8b6bed6`](https://github.com/jlimbaugh/Witcher-3-Test-Repository/commit/8b6bed62421ae5dc113ed9bc3ab694658f13c1a2) pass is evidence for text clearance. | Use the inset layout on the Nilf hub and walkthrough. [Private v93](NILF-V93-STANDARD.md) is the owner-locked hub and walkthrough standard. |
| Search, framing families and disclosures | The lighthouse, revised framing families and disclosure concepts have owner decisions recorded below and in the inventory. | Recover or verify the exact exports and placement before applying them. Track missing evidence per family. |

Use this order for each family: pin the approved source and variant, verify the production export, document its use and rotation or crop, apply it on a representative Velen surface, then record the owner result against its exact build. Record replacements and retire obsolete active guidance in the same change.

## Nilf inset parchment frame — locked design

The owner approved the [revised palette for the original six frame designs](NILF-V93-STANDARD.md#approved-original-frame-palette--private-v101-test). Set 06 is applied to private v101 based on v100 and is pending iPhone review.

The owner locked [vertical rail variant 06](NILF-V93-STANDARD.md#locked-vertical-rail-update--private-v97) for the two Nilf pages. Private v97 carries the charcoal steel and traveling silver scrollwork with the v93 geometry and polished crown and footer.

**Owner approval:** December 1, 2026. [Approved phone-width mockup](https://chatgpt.com/library?file_id=libfile_d02e5d116f6c8191937fd0dc26dd45b6&account_id=personal). Reference image SHA-256: `5f7aecbe806c34f88208f74a5ca97a2202d0058047bfc3957cb6e765b58a563e`. The mockup establishes the inset layout. [Private v93](NILF-V93-STANDARD.md) is the owner-locked reference for runtime proportions, color and control placement.

- Use one continuous, opaque sheet of worn parchment. The metal crown, rails and footer form an inset frame around the reading column. Parchment remains visible through all open areas in the metalwork.
- Keep the top and bottom curls fully visible beyond the crown and footer. Maintain a narrow strip of worn paper outside both rails for the full panel height. Reserve clearance inside the metal for labels, buttons and prose.
- Add the extra parchment width outside the established content column. Preserve the existing content width, button sizing, live labels and disclosure behavior. Keep the title header separate above the sheet.
- Apply first to `#velen/hub/nilf` and `#velen/quest/nilf/3`. The exhibit uses the ivy family. Other framing variants and broader assignments retain their own review scope.
- The exterior frame, charcoal backing and compact exterior fit were private QA iterations. The last compact exterior source was `2b74b73ecc4e3cb7d902cb1175f9ba626b850961`. The inset design supersedes those layouts. v86 was rolled back after iPhone feedback. v87 established the accepted horizontal parchment extension. v88 and v89 refined the frame dimensions.
- Historical frame-only lock covers the v89 frame and parchment on the [Nilf hub](https://phoenix-nilf-framing-qa.krwpfbtbn8.chatgpt.site/?build=v89#velen/hub/nilf) and [Inn walkthrough](https://phoenix-nilf-framing-qa.krwpfbtbn8.chatgpt.site/?build=v89#velen/quest/nilf/3). The lock records the owner's visual decision. No separate portrait and landscape Safari run was logged.
- Use the [v93 visual and interaction contract](NILF-V93-STANDARD.md#visual-and-interaction-contract) for parchment extension, widened frame, lighter steel and content clearance.
- Historical v89 private Sites source commit `32bfd0e59089fcde4dd9632a5e7f1b7d4fb10e48`, version 89, deployment `appgdep_6b0f688f10808191a524d69e5a78af51`. Sizing is in `dist/nilf-integrated.css`, SHA-256 `90ab43707c697487df3fb4a53d82b4ff9c6de30e19e771864b2e74ef6917377a`. The four frame pieces are in `dist/visual-art/nilf-ivy/` at that source revision. These references identify the private test build.

## Quest and walkthrough typography — locked design

The owner locked Option 3 from the December 1, 2026 Nilf comparison. Use compact title-case old-style serif headings on the quest hub and walkthrough. Keep Body Text #2, the approved note treatment and the existing Set 01 button labels. Retire the alternative heading treatments from template use. The [typography standard](../ART-STANDARD.md#quest-hub-and-walkthrough-typography) records the implementation and iPhone review checks.

## Quest Progress summary — locked design

**Owner approval:** December 1, 2026. **Variant 02, the ink progress line, is the sole approved treatment.** [Comparison sheet, row 02](https://chatgpt.com/library?file_id=libfile_9561c0e716a48191a64320c1ab71b866&account_id=personal). Rows 01 and 03–06 are historical review alternatives.

Use on the Nilf hub and Inn walkthrough as the representative placements. Keep the heading and live completed-objective count on the first row, the thin ink line immediately below, and the next objective below the line when one is available. Derive the fill from completed objectives divided by the total when the total is positive. Keep the count readable on its own. The line is informational. Existing disclosure behavior and objective checkboxes retain their roles. The review-sheet count is sample data.

Implementation and physical iPhone Safari fit are pending.

## Integrated Nilf review

The owner approved the six reworked objective-checkbox pairs on December 1. The first suggested placements use 01 or 04. Confirm the selected pair and exact production export during the integrated review. Earlier objective mark sheets document the previous treatment.

The [six reworked warning-stamp pairs](approved-art/warning-marks/warning-stamps.webp) are locked. Individual exports and placement verification remain open. The [twelve divider and heading ornament designs](framing-review/dividers/README.md) are already approved. Their integration and phone review remain open.

The old color-free B1–B10 recovery wording in [issue #63](https://github.com/jlimbaugh/Witcher-3-Test-Repository/issues/63) is superseded by Set 01 variants 01–06. Use the issue as an audit record and the Set 01 entry above for the current assignment.

## Current recovery queue

| Family | Status | Evidence and allowed use | Next evidence needed |
| --- | --- | --- | --- |
| Illustrated action frames | Both six-variant sets are design locked. Production verification pending. | [Two approved six-frame families](https://github.com/jlimbaugh/Witcher-3-Test-Repository/commit/e971bc2b0103c2d254e5c794ea2ffce7bac42f4f). Keep frame, destination art and live label independent. | Trace exact files and component assignments and record the tested export. |
| Parchment disclosure controls | Design locked. Export matching and iPhone review pending. | [Six approved Set 02 plus/minus pairs](approved-art/README.md) and [Family 03 decision](https://github.com/jlimbaugh/Witcher-3-Test-Repository/commit/e290f6096e5c96852854aa5c0934eae06808ee9c). | Match the runtime rendering to the approved pair and check both states on Nilf. |
| Wolf Map and Warnings | Pending canonical integration | [Exact Nilf preview source](https://github.com/jlimbaugh/Witcher-3-Test-Repository/commit/4afe89c0f3025db9f64eb4fb5a89e935df51df48), route `#velen/quest/nilf/3`, owner iPhone pass November 30. Wide crops `dist/navigation-art-v26/wolf-atlas.webp` and `dist/navigation-art-v26/wolf-dispatch.webp` apply to the wolf plates. | Integrate the approved files through the separate Velen review. Verify portrait Area Map placement independently. |

## Owner decisions recovered from the template inventory

The [exact inventory revision](https://github.com/jlimbaugh/Witcher-3-Test-Repository/blob/a411d501e2e3390ddcab8526bff12efc35a167f7/docs/MASTER-TEMPLATE-INVENTORY.md) preserves the source decisions and generation IDs. [Draft PR #64](https://github.com/jlimbaugh/Witcher-3-Test-Repository/pull/64) contains the broader catalog review and later November 30 text-button evidence. These decisions guide future work. Production exports, canonical integration and representative iPhone evidence remain pending where indicated.

| Family | Decision to carry forward |
| --- | --- |
| Standard text controls | Keep one stable frame per page for routine actions and secondary navigation, with live labels. The later November 30 owner lock in PR #64 selects color-free Set 01 variants 01–06. The owner retired the colored B1–B10 sheets on December 1, 2026. |
| Shared Search | Lighthouse option 2 is the approved permanent shared identity. The earlier Search lens is superseded for future destination art. Capture the exact lighthouse export and verify both menu placements. |
| Main Map controls | The inventory records a later lock on six matched Zoom pairs after the original 1, 2, 4 and 6 selection. Recover that exact sheet before implementation. Use one consistent steel and silver theme for Back, Layers and Recenter. Opening context governs Recenter, and Progress toggles layer visibility. |
| Bottom flourishes and side rails | Revised flourishes 01–12 supersede A–J for future implementation. Revised rail pairs 01–12 supersede V1–V9 for future implementation. Retain original references for provenance. Use independent stable assignments and steel and silver on both reading surfaces. |
| Quest headers, illustrated buttons and corners | Keep the original six header frames and add approved 07–12 after export recovery. The two approved six-frame illustrated button sets replace the rejected ornate primary-action frame for future work. Keep art and live labels independent. Recover the six revised walkthrough corners before production use. |
| Main Map markers, location cards and compass | The owner approved six revised designs for each family. Use one selected-marker surround and one compass treatment in the Main Map. Unselected markers retain their original symbols. Card names, metadata and close controls remain independent of the frame. |
| Main Map route lines and legend | Keep the six route meanings across all three surfaces and the existing eighteen legend treatments. Use route meaning to choose the line treatment and verify geometry and zoom legibility. Keep legend labels live and select a consistent treatment during implementation. |

## Replacement and archive

Once the replacement passes its representative iPhone review, switch the active entry and record the superseded reference in the same change. Explicit owner withdrawal takes effect immediately. Reconcile duplicate active instructions to one current rule. For uncertain files, record dependencies and a proposed disposition before requesting cleanup approval.

| Historical reference | Reason | Replacement |
| --- | --- | --- |
| [Older color sheets](https://github.com/jlimbaugh/Witcher-3-Test-Repository/blob/a88c35744d1e530f1fa33cbf8697b24a88321c54/docs/framing-review/text-only-buttons.jpg) and raised proofs in [framing review](framing-review/README.md) | The owner specified the color-free rework and rejected the raised treatment. The old colored crop was removed from the Nilf preview candidate. | Color-free Set 01 is owner-locked in PR #64. Canonical integration remains pending. The retired B1–B10 sheets are available in Git history. The raised proofs remain historical evidence. |

Approved cleanup clears stale active instructions and unused build files while keeping the old source or version, retirement reason and replacement traceable. See the [LT mission format](LT-MISSION-FORMAT.md).
