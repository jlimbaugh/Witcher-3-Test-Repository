# Nilf hub and walkthrough standard · private v93

> Historical baseline. [Nilf Set 06 v105](NILF-V105-STANDARD.md) supersedes the framing and palette implementation recorded here. Earlier builds and decisions are retained for provenance.

Owner accepted v93 as the new standard on December 1, 2026, America/Chicago. Use the two Nilf routes as the reference for future implementation. Velen-wide adoption and public release have their own checkpoints.

## Build identity

| Field | Value |
| --- | --- |
| Private review version | 93 |
| Sites project | `appgprj_6afe9106a70c8191918f1ccc984ad984` |
| Saved version | `appgprj_6afe9106a70c8191918f1ccc984ad984~appgver_ed990510b3f481919bb663f0518a1ae3` |
| Deployment | `appgdep_6b0f6d626610819195fb307fa0cfb461` |
| Sites source revision | `404ce59171e0cd20e114363f1300a303b4fa7d0c` |
| Sites `dist/` Git tree | `8847bcf94a35b35bc5fa36a8a99caaeeae34d6d7` |
| Review routes | [Nilf hub](https://phoenix-nilf-framing-qa.krwpfbtbn8.chatgpt.site/?build=v93#velen/hub/nilf) · [The Inn walkthrough](https://phoenix-nilf-framing-qa.krwpfbtbn8.chatgpt.site/?build=v93#velen/quest/nilf/3) |

The URLs point to the current private deployment. The saved version and source revision identify the exact accepted build. Restore the saved v93 version for rollback.

## Approved original frame palette · private v101 test

The owner approved the blue-gray steel and polished silver palette for the six original matched frame designs. Preserve the original geometry and ornament as the shape reference. The two approved color studies are identified by SHA-256: 01–03 `99299f3ccd6446429a490ea73332bc00210cbcb87ec5b38e5a0ba493ff0ea290`; 04–06 `6786015740117825acd8d533093bd0b1fc387d3800501994ab501d96842a83ba`.

Private v101 applies only original Set 06, Ivy and Cold Steel, on the v100 baseline. Use the existing `crown.webp`, `footer.webp`, `rail.webp` and `rail-right.webp` in `dist/visual-art/nilf-ivy/`. The runtime restores the original Set 06 leaf-and-loop side rails for this test, uses the darker steel base and restrained cool silver reflections, and retains v100 placement and parchment cutout. The separate v97 scrollwork-06 study remains a historical decision.

- Sites source `6e169233add1b4a910bed14843df8a58207739f8`. Static tree `f72b239b45c8fd3e1eb64536032b87f860120077`.
- Private deployment `appgdep_6b0f7ba94a148191830e169615281ce8`. Saved version `appgprj_6afe9106a70c8191918f1ccc984ad984~appgver_31912125af548191b9170de83cf64426`.
- [Nilf hub](https://phoenix-nilf-framing-qa.krwpfbtbn8.chatgpt.site/?build=v101#velen/hub/nilf) · [Inn walkthrough](https://phoenix-nilf-framing-qa.krwpfbtbn8.chatgpt.site/?build=v101#velen/quest/nilf/3). Palette approved. Deployment confirmed. Physical iPhone Safari acceptance pending.

## Locked vertical rail update · private v97

The owner approved applying variant 06 on December 1, 2026, America/Chicago. Use the matched [left rail](approved-art/frames/scrollwork-06-left.webp) and [right rail](approved-art/frames/scrollwork-06-right.webp). The interlaced silver crosses and open scrolls run along charcoal steel. Repeat the cropped rail art vertically at the existing rail width. The crown and footer retain the polished finish introduced in v95. This update supersedes the v93 vertical artwork and finish only.

- **Private v97 source:** `71e5a79fcf53423eced13ae930c93a73db823860`. Static tree `37f4005ce0b3e9b887db79a770d89cd6d4913144`.
- **Deployment:** `appgdep_6b0f71d5626881919777f5980331b35c`. Saved version `appgprj_6afe9106a70c8191918f1ccc984ad984~appgver_b700d7efc85081918191fcd1543a2696`.
- **Runtime files:** `dist/visual-art/nilf-ivy/scrollwork-06-left.webp` and `scrollwork-06-right.webp`. Stylesheet `dist/nilf-integrated.css` SHA-256 `7f98a0ba6bdae63817caba3a6c71b403edfaeb35246b42007e80ef63d6139559`.
- **Review:** [Nilf hub](https://phoenix-nilf-framing-qa.krwpfbtbn8.chatgpt.site/?build=v97#velen/hub/nilf) · [Inn walkthrough](https://phoenix-nilf-framing-qa.krwpfbtbn8.chatgpt.site/?build=v97#velen/quest/nilf/3). Artwork approved and deployment confirmed. Physical Safari fit is pending.

## Visual and interaction contract

| Component | Accepted treatment |
| --- | --- |
| Parchment | Existing continuous curled vellum. Paint 18 CSS px outward per side at widths through 600 CSS px. Preserve the curls and the visible parchment outside the metalwork. The paint extension does not change content width. |
| Frame | Scale side rails with `clamp(11px, 3.15vw, 16px)`. The rail and end-piece bounds extend 9 CSS px outward from each side of the padding box. The crown height is `clamp(50px, 14vw, 80px)` and the footer height is `clamp(54px, 15vw, 86px)`. At 390 CSS px this is about 55 and 59 CSS px. The corner details are part of the end pieces. Carry forward the lighter steel palette and the original ivy artwork. |
| Clearance | Inline content padding is `-9px + clamp(8px, 2.5vw, 13px) + 10px` per side. Vertical padding is each end-piece height plus 7 CSS px. The title/header and walkthrough section picker remain outside the sheet. |
| Type | Compact upright title-case Option 3 headings, approved Body Text #2 and note hierarchy. Keep live labels and appearance controls. |
| Actions | Color-free Set 01 for standard text buttons. The walkthrough uses variant 02. The hub retains distinct illustrated Continue and Quest cards plates. Keep live ivory labels. |
| Show on Map | Approved option 01 silver bevel and map pin with a shaded route sketch and a live label. Keep it in the walkthrough's Selected Objective block. At 480 CSS px and below, place it on its own full-width row below the objective. Keep legacy text-button artwork out of this control. The existing map route and return context carry forward. |
| Disclosures | Set 02 matched plus/minus artwork. Hub uses variant 03 and walkthrough uses variant 02. Keep the native disclosure and live label. |
| Objectives and warnings | Objective checkbox variant 01 uses the open and checked art on both surfaces. Preserve real checkbox behavior, disabled states and focus. The applied quest-risk mark is the triangle. The Missable stamp is a separate approved design with no placement in this build. Existing warning and progress behavior carries forward. |
| Quest Progress | Variant 02 ink progress line. Show the live completed-objective count and next objective where applicable. The fill represents the live count. Keep completion and disclosure interactions with their existing controls. |
| Divider | The rectangular vine divider proof from v82 was removed from both pages. |

## Verification record

Sites returned a successful owner-private deployment for the exact v93 source. The owner accepted the build as the standard. A separate v93 automated regression run and portrait/landscape Safari matrix were not recorded. The earlier 351-pass run and its two baseline failures belong to v82. Keep this acceptance tied to the two Nilf routes.

## Source fingerprints

The full Git tree above pins the static output. These SHA-256 values identify the main wiring and artwork at that revision.

| Path | SHA-256 |
| --- | --- |
| `dist/index.html` | `26ee3c6020acd8e69d7711ac09664fe9d3602fa81cae549a0c699b6900fda2c6` |
| `dist/nilf-integrated.css` | `91355035f27e3a5f2c20f6787602b83aa3daea29a234dd94d6d50428098db38b` |
| `dist/nilf-forged.css` | `46239d59f8eb975c71610974756c9a8d52a6cd0373f5795c921f4fa57d8a4871` |
| `dist/parchment-controls.css` | `facd1428112420e0e12071f036fe444271312d48cd9469d18b24e3a340017629` |
| `dist/typography.css` | `cffdd0d2e5e6d87c9ebc4cf904d3f183ed4421e3a6e2f2c3b69d0bc1a0ca1875` |
| `dist/visual-system.css` | `eec00140b33e139c8e5e9b0cdf2c7bc12860c9d07cdc4261b761046aabde3f90` |
| `dist/shared-walkthrough.css` | `d3751d115dd9d76345543161036a11331692f89e529555ca65666b7644e35d51` |
| `dist/shared-walkthrough.js` | `73cc90a9e0562250d80a7e7fb9b827c93aca0f072d6a5450eb823827af572fc2` |
| `dist/velen-nilf-ui.js` | `080e6244ab1e733f89ee17e249dbcf12cf00d470ceab9c1b5cc9f8fef6409de0` |
| `dist/velen-r18.js` | `2ee237e3dd8a7a18c95a757e30610d32130038963acc1f07e3ffe32fafffa34c` |
| `dist/curled-vellum-r16.webp` | `13abe2aa4021277de968849f725fa3547dc7a083ee45f6aa48ca723d1dccffa4` |
| `dist/velen-route-map-art.svg` | `7d19584b93e057560ac532f51857bd66b89c7260e391bb5184a7d880aec05aa1` |
| `dist/visual-art/nilf-ivy/crown.webp` | `280c260016d8559e91d988caa81cec2a7c8fea6cec9c1e08c7ffad605692316c` |
| `dist/visual-art/nilf-ivy/footer.webp` | `5d2fa04a17aaebf3214bb50f62835a09559104bc8ed32f45c281f88e4773bb1f` |
| `dist/visual-art/nilf-ivy/rail-right.webp` | `3d4966a0ff83eeb5df2b3aeebd2ffbb33b17d4908d6cc409950aac987975083b` |
| `dist/visual-art/nilf-ivy/rail.webp` | `c36336a2287a7e58c3e2bce63e30043e695ef1c3117e8f3c16ac4f531e2b61fe` |
| `dist/visual-art/nilf-integrated/map-bevel-01.webp` | `c1193699d52e3f35126694829adb342d4e76bebae05457362e3894da2b1ba116` |
| `dist/visual-art/nilf-integrated/map-pin-01.webp` | `af711f996020719b871db1d406b8c9ebe7a76e4e05cba7a45b94f1fe9fc809fd` |
| `dist/visual-art/nilf-integrated/objective-done.webp` | `751736fafcb04b8c9a7f9fb65854f73cfcb81cebf52cf0bb765e595a4f2efb17` |
| `dist/visual-art/nilf-integrated/objective-open.webp` | `afc43fc185462cc9e00f2c3ecc55f4542048707523274c6d1a75732ac6ba8b57` |
| `dist/visual-art/nilf-integrated/quest-risk.webp` | `9eca5dc31a9b5fbf8182d82933b927f4ca7505ca7ef6c5e16610252c87a908e1` |
| `dist/visual-art/standard-text/set-01/01.webp` | `95dfdc4e69dc434fe980580f957164597e90cd0c85d1911ae3b724668db1216d` |
| `dist/visual-art/standard-text/set-01/02.webp` | `2baded5d54bff88b3490a4ea9eaddafce73b40c531416f7dd67a1cf69f421d17` |
| `dist/visual-art/standard-text/set-01/03.webp` | `7b5679be773dee0ed1cab17d523a1cf4d2b04f4a1fe159ccfee17d7be847a4f7` |
| `dist/visual-art/standard-text/set-01/04.webp` | `f5d85bfdac22c8f2d3956cd67f9a14f372bebd28de6507dd1b912dc6a84f5b4c` |
| `dist/visual-art/standard-text/set-01/05.webp` | `c905afe3047e3382c8401349bf13e721bca0f616e918688634c07ecba95f1076` |
| `dist/visual-art/standard-text/set-01/06.webp` | `6bc31a6d6dbf6fa1453d65e4d7d77ce6a4d96349f27a453b3b2550e0050571f3` |
| `dist/visual-art/disclosures/02-open.webp` | `a91dbadd1c8ad914a154517b74e0b562e7f5f3d58c5d9962376ec43b2e2ee660` |
| `dist/visual-art/disclosures/02-closed.webp` | `2800d15b3dd4273559756d33ade74e8a02938b929cffcfa56a3db0ae20c09963` |
| `dist/visual-art/disclosures/03-open.webp` | `2118d4a5475c2afe040ff2722f280633201ec5c98e4af60a70d8168e17ec5123` |
| `dist/visual-art/disclosures/03-closed.webp` | `e53579d28d12ed0b6f20a25cc4b151e69858d15b8deb95bb68155492792e018e` |
| `dist/navigation-art-v26/action-walkthrough.webp` | `6bf624a9b42cd25947d49774e4aa3cfcfbfe1d91ad6de13713bb040d09fe1666` |
| `dist/navigation-art-v26/action-quest-hub.webp` | `1896523f3a58792c7065845e14a400f3731d5830f3b05a93a8695da81124d74d` |
