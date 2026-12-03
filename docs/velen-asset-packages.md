# Velen quest asset packages

Keep artwork organized by component family for design review. Assign one
package number per quest in `dist/velen-asset-packages.js`. The hub and all
walkthrough steps inherit that number. The manifest pins the production files.
Quest illustrations and singleton controls retain their existing assignments.

Before publishing a package review, run
`node tools/check-velen-asset-packages.cjs 02` from the repository root.
With no argument, it checks all assigned packages. Include the command in
the Sites preparation steps. Verify the computed artwork URLs on the hub
and every walkthrough step, and review rendering in iPhone Safari.

## Guide-wide asset placement standard

Place labels and decorative artwork directly on the approved parchment or scene.
Use transparent space around the artwork so the underlying surface stays visible
through openings and along the edges. Use the approved guide typography for live
text. Resolve legibility through type size, ink color, placement, or the asset
itself. Review each asset at its displayed size on its actual background in
iPhone Safari. A visible backing rectangle around a label or ornament fails review.

## Bloody Baron Package 02 lock

The owner locked private v108 on December 2, 2026 (America/Chicago).

- Saved version `appgprj_6afe9106a70c8191918f1ccc984ad984~appgver_2cb76c1b6fb48191abc2f2b14d5155dd`.
- Deployment `appgdep_6b0fb26522f48191b059af646f705bc5`.
- Source `993a4a9006bc059affc23a9a5f2e109d93717750`; static tree `94fd751acfdff3644bba12993c90a39d04a496da`.
- Archive SHA-256 `99e7b01562cf7b96d828c2d207fa9f071210dd849e15f542dff70e888a9fe207`.
- Review evidence and routes are in [GitHub #70](https://github.com/jlimbaugh/Witcher-3-Test-Repository/issues/70). Chrome and automated checks are recorded there. The owner authorized the lock. No independent physical Safari result is recorded.

| Role | Locked source and treatment |
| --- | --- |
| Parchment frame | Approved Frame 02 isolated proof, SHA-256 `3058a688755a074c579597e9a190235487fdf899aada2d1c865b750e7421478a`. Crown and foot include the corners. The rails repeat vertically. |
| Illustrated actions | [Set B review sheet](https://chatgpt.com/library?file_id=libfile_b99ef810c604819191fedbe74798e314&account_id=personal), SHA-256 `7b99fb681a050138abc84b7bbdb5dc2d504b2a343ded07b5551b08c7a8c54e3c`. B02 surrounds both hub actions, retaining their independent destination art and live labels. |
| Objective checks | [December 1 forged-steel sheet](https://chatgpt.com/library?file_id=libfile_0ea9a33d33788191b1720b85fc30b61f&account_id=personal), SHA-256 `5e4ca44297d7cc70bef5479008856aaf745b603edda9c117918e5df2a705a05d`. Row 02 supplies matching unchecked and checked artwork. |
| Warning | Approved warning sheet, Git blob `548052f4f9a96cd75638d9943bcd777ab7be0922`. Display the risk stamp from row 02. |
| Text and disclosures | Text Button 02 and both Disclosure 02 states are assigned in the manifest. |
| Shared assets | Show on Map retains its existing assignment. Nilf retains its locked Set 06. |

The private saved version is the rollback and reproduction point.

## Illustrated action artwork brightness lock

The owner approved the button artwork brightness in private v114 on
December 2, 2026 (America/Chicago). The package illustrated art uses
`brightness(1.12)` and the gradient opacity stops 32%, 48%, and 20%.
The B03 border alignment and crop are reviewed separately from the art.

## Hunting a Witch Frame 03 lock

The owner passed private v119 on December 2, 2026 (America/Chicago).
The saved version is the rollback and reproduction point.

- Saved version `appgprj_6afe9106a70c8191918f1ccc984ad984~appgver_a82c7997faf88191bbd651ad2e767f1e`.
- Deployment `appgdep_6b0fda0f098c8191aba0d244b38cff9d`.
- Hub `#velen/hub/witch` and walkthrough review route `#velen/quest/witch/2`.

The owner approved the hawthorn proof on December 2, 2026. Package 03
uses its crown, foot and two repeatable side rails on the hub and
walkthrough. The leaf and berry relief sits on blue-gray forged steel.
Both end pieces have transparent surroundings and integral corners.
Use the existing parchment and overlap the rails beneath the corners.
The owner previously approved the Resume action and its clearance.

## Shared forged-steel palette

Use Nilf's Set 06 as the color reference. Bloody Baron (02) and Hunting a
Witch (03) use the same cool steel and bright relief on the hub and
walkthrough through their package assignments. Preserve each family's
geometry, alpha, corner overlap, and parchment clearance. The palette applies
to all four frame pieces. Check both corners at each end against the side
rails before approving a new package. The public v105 baseline remains the
reference release.

## Wandering in the Dark Package 04 review

The hub and all four walkthrough steps use Package 04. The manifest pins
the matched shield-and-leaf frame, Set B action border 04, row 04 objective
checks and risk stamp, and Variant 04 text button and disclosure states.
The existing quest illustrations, shared Show on Map control, and progress
data keep their assignments. Verify the frame joins, action inset, and
warning stamp at phone width before locking this package.

The owner passed private v120 and locked Package 04. The accepted saved
version is `appgprj_6afe9106a70c8191918f1ccc984ad984~appgver_73a663176afc8191b9a0452533f5049d`.

## Magic Lamp Package 05 review

Magic Lamp is the optional quest Keira offers at the end of Wandering in
the Dark. Its hub and three walkthrough steps use the matched Frame 05,
Set B action border 05, row 05 checks and risk stamp, and the Variant 05
text button and disclosure states. Review the corner joins, action art
inset, and step 2 risk stamp at phone width before locking the package.

The owner passed Magic Lamp in private v124, including the openwork B05
illustrated button border. The accepted saved version is
`appgprj_6afe9106a70c8191918f1ccc984ad984~appgver_3eb5eebbc9848191a6d3fec92883081d`.

## Nilfgaardian Connection illustrated actions

Nilf uses the Set B01 openwork border on illustrated actions in the Velen
console, Resume, and the Nilf hub. Set 06 still supplies the parchment frame.

The owner passed the Nilf illustrated action update in private v125.

## Ladies of the Wood Package 06 review

Package 06 applies to the hub and all four walkthrough steps. It uses the
previously unused thorn-and-diamond Frame 01, the B06 border, and Variant 06 text,
disclosures, objective checks and warning artwork.

## LT review before batch rollout

Review on the same private build after the owner passes Package 06.

| Package | Quest |
| --- | --- |
| 01 | The Nilfgaardian Connection (B01 buttons and legacy Set 06 parchment frame) |
| 02 | Bloody Baron |
| 03 | Hunting a Witch |
| 04 | Wandering in the Dark |
| 05 | Magic Lamp |
| 06 | Ladies of the Wood (B06 buttons and thorn-and-diamond Frame 01) |

On each quest, check console actions, Resume, hub and walkthrough at
iPhone Safari width. Check imagery inside button borders, parchment
through open metal, corner joins, text and pointer clearance, and warning
and check states where present. Verify that objective changes, completion,
Resume and Show on Map retain the right quest and step. Record each
failure with the build, route, device, screenshot and reproduction steps.
Correct and retest findings before beginning a batch of five quests.

## Locked portrait card frames

Approved for the six-package test build. Transparent WebP exports live in `dist/visual-art/portrait-frames/`. Each file is one complete perimeter with open artwork and title areas. Render with sliced corners and stretch the rail segments. The page package selects one frame for the deck. Card selection does not change it.

| Package | Quest | Export | Corner motif |
| --- | --- | --- | --- |
| 01 | The Nilfgaardian Connection | portrait-01.webp | Ivy and curled stems |
| 02 | Bloody Baron | portrait-02.webp | Layered armor chevrons |
| 03 | Hunting a Witch | portrait-03.webp | Hawthorn and berries |
| 04 | Wandering in the Dark | portrait-04.webp | Stepped diamond plates |
| 05 | Magic Lamp | portrait-05.webp | Folded ribbon and fern |
| 06 | Ladies of the Wood | portrait-06.webp | Open thorn branches |

The Velen console follows its selected quest package, defaulting to 01 for an unassigned quest. Region Tools uses Area Map and Merchants & Services with guide search beneath the deck. Tap a neighbor to center it, tap the centered card to open it, and use the stronger direction for drags beginning on the center card. Vertical drags in the gutters scroll the page.
