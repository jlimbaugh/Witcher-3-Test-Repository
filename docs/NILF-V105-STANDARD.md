# Nilf parchment frame · Set 06 · v105

Owner locked private v105 after reviewing the crown and foot joins. This is the accepted frame reference for the Nilfgaardian Connection quest hub and walkthrough and the baseline for subsequent template rollout. The public release retains its separate release record.

| Field | Reference |
| --- | --- |
| Private saved version | `appgprj_6afe9106a70c8191918f1ccc984ad984~appgver_0a8e9e5bb94881918cc2094abc708792` |
| Deployment | `appgdep_6b0f8694f9908191ad56a820af215a88` |
| Sites source | `bae2514971ac3c8c0b8f705cba334afd6f2a258e` |
| Sites static tree | `7eac4656ac7c405a88a997b39077ecba13f886f4` |
| Saved archive SHA-256 | `f8b1e920e84426be583a864ed8b2e08bd31e3e036a8618c15f1c2c34dab4f002` |
| Review routes | [Quest hub](https://phoenix-nilf-framing-qa.krwpfbtbn8.chatgpt.site/?build=v105#velen/hub/nilf) · [Walkthrough](https://phoenix-nilf-framing-qa.krwpfbtbn8.chatgpt.site/?build=v105#velen/quest/nilf/3) |

The review links open the current private deployment. Use the saved version ID to identify or restore v105 exactly. Keep earlier v93 and v100 decisions as history. The v101–v104 trial frame configurations are superseded.

## Exact inputs and layout

The [reference stylesheet](approved-art/frames/nilf-v105/nilf-integrated.css) and [four production WebPs](approved-art/frames/nilf-v105/visual-art/nilf-ivy/) are byte-for-byte copies from the approved build. Their hashes are in [MANIFEST.sha256](MANIFEST.sha256). The reference stylesheet is Nilf-scoped and includes neighboring controls for context. Apply its framing rules through the shared template while retaining each target page's existing behavior.

- Parchment extends outside the inset frame and uses the available horizontal margin on phones. Keep the curled top and bottom visible. Give the crown and foot their own space above and below content. Keep the illustrated quest header outside the frame.
- Preserve the matched crown, foot and traveling left/right scrollwork. The two-tone finish is baked into the transparent WebPs. Cool blue-gray steel carries the structure and polished silver defines the relief. Use the files as exported so browser filters do not alter the finish.
- Rails repeat vertically. The crown and foot overlap the rails by 26% of their configured heights and extend past them by 2.25% per side, capped at 18 px. Check that all four rails meet solid corner metal. Use the reference CSS for the width, height clamps and padding.

## Apply and verify

1. Start from the accepted source and saved version. Identify the target template and applicable family before changing files. Preserve accepted art, typography and controls outside the work order.
2. Copy the exact exports into the production asset paths and reuse the verified layout. Keep one shared wiring for each applicable template. Owner review is required for any new or adapted variant. Record file paths, checksums, geometry and cache keys in the catalog and build record.
3. Check the source hashes against this manifest, then check the corresponding bytes and cache key inside the deployment archive. Record its commit, saved version and deployment result. Visual review starts on the actual deployed candidate.
4. Review a representative Velen hub and walkthrough on physical iPhone Safari. Open both routes from the top and check the illustrated quest title, the parchment curl clearance, both end pieces, all four joins, palette and legibility. Confirm the normal walkthrough, map and disclosure controls still behave as documented. Record the routes, build and owner decision. Desktop rendering and width checks are supporting evidence.
5. Carry the accepted template to applicable Velen pages in reviewed batches. Use the page template index to distinguish which surfaces get a frame. White Orchard follows the Velen template lock. On a regression, identify the exact failed route and asset or layout difference, and use the last accepted saved reference as the rollback point.

## Public release

Owner authorized replacing the public Sites release with v105 on December 1, 2026, America/Chicago. The public project's own version counter assigned revision 51. The deployed application `dist/` is byte-for-byte identical to the accepted private v105 Git tree above. The two sites retain distinct hosting identities.

- [Public Velen entry](https://phoenix-wo-qa-1c91b66.krwpfbtbn8.chatgpt.site/#velen).
- Public source `2ecc6068e83240e8b3829e3311390a4526775fd5`. Saved version `appgprj_6af75db3b8bc819182017faf96cfe082~appgver_ee8db6efde2c8191bfda25e02871c1cb`. Deployment `appgdep_6b0f9a82891c8191b2f7f9dcf2e82c7d` succeeded.
- Public rollback is saved v50 `appgprj_6af75db3b8bc819182017faf96cfe082~appgver_592f15df3d5c8191a748ad125199a85a`, source `bcc83936e7a830ccc4ca87c71c1ab14314a18546`. Use the saved public version to restore the same URL.
- The live public entry HTML and versioned frame stylesheet matched the release bytes. Routing and save compatibility checks passed. One historical Order 017 check expects the earlier `nilf-forged.css` cache tag. The approved v105 build contains the later tag. Same-origin iPhone Safari upgrade with an existing save has not been tested for this release.
