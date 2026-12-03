# LT objective · v127 Velen review

**Continue the visual and page-architecture audits already in progress.** Give Capt the evidence needed to decide which shared layout changes and quest-specific corrections to approve. Resume at the first uncovered route and retain captures already taken on the verified build.

## Build and scope

Read this order on `canonical/phoenix`. Run the guide from the pinned audit checkout `802f1b703213b6e4a4c13df9adb7b062664cdeb1` on `audit/v127-source`. It mirrors private Sites v127 at `aa90cafc66a395065f8c6f865343813fa5370f27`. The fresh-checkout verification passed all 699 file hashes. [Checkout and launch steps](https://github.com/jlimbaugh/Witcher-3-Test-Repository/issues/72#issuecomment-7367192853) · [Route list and original visual criteria](https://github.com/jlimbaugh/Witcher-3-Test-Repository/issues/72)

## What the asset audit established

Chrome inspection covered six hubs and 26 walkthrough steps. All six use their assigned four-piece parchment frames. The illustrated walkthrough and quest-card actions use B01 through B06 on their respective hubs. Use these findings when diagnosing spacing or clipping.

| Quest | Confirmed parchment frame | Confirmed illustrated hub border |
| --- | --- | --- |
| The Nilfgaardian Connection | Set 06 | B01 openwork |
| Bloody Baron | Frame 02, shared steel palette | B02 |
| Hunting a Witch | Hawthorn 03 | B03 trimmed |
| Wandering in the Dark | Shield-and-leaf 04 | B04 |
| Magic Lamp | Openwork 05 | B05 openwork |
| Ladies of the Wood | Thorn-and-diamond 01 | B06 openwork |

Nilf uses text and disclosure Variant 03 on its hub and 02 on its walkthrough. Preserve that owner-passed appearance during review. All four Set 06 WebPs match their historical lock. Use the v127 manifest for the expanded shared stylesheet. The warning files for Hunting a Witch and Ladies of the Wood were confirmed in source only. Record a rendered example if a warning-bearing objective exposes one.

## 1. Visual evidence for issue #72

Complete the original phone-width comparison across six hubs, all walkthrough stages, and the applicable console and Resume actions. Record browser, viewport, route, screenshot, measurements and severity. Label emulation explicitly. Group defects that share a cause and identify which fixes apply to just one package.

**Show on Map is the shared correction candidate.** v127 renders a map illustration, pin and bevel on hubs and walkthroughs. Capt’s recorded direction calls for the ordinary text-button treatment. Capture one hub and one walkthrough at the same phone width. Where feasible, use a reversible browser-local style comparison with the page’s existing text-button art. Record label fit, touch area, placement and any package exception. Recommend the smallest shared change. Leave implementation for Capt’s disposition. [Post visual findings on #72](https://github.com/jlimbaugh/Witcher-3-Test-Repository/issues/72)

## 2. Page order for issue #73

Record the actual section order for each of the twelve entry pages. Close-read Nilf and Magic Lamp from hub through the relevant objective. Both first steps place Show on Map before “What to do.” Assess that placement separately from the button artwork. Check whether choice-affecting warnings precede the decision, hubs without nearby activities flow to Sources, and completed quests offer “Review walkthrough.” Use isolated test state for completion checks or mark the state untested. Distinguish intentional quest content, shared template corrections and decisions for Capt. [Post architecture findings on #73](https://github.com/jlimbaugh/Witcher-3-Test-Repository/issues/73)

**STOP after reporting.** Identify the exact coverage and any untested states in each issue. Give Capt a prioritized correction list with supporting captures. Implementation, deployment, publication and batch rollout remain on hold for explicit owner disposition.
