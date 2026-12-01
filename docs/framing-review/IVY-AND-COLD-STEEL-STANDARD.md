# Set 06 — Ivy and Cold Steel

**Status:** Locked by Capt on December 1, 2026 after review of the deployed Nilf test pages. This is the framing standard for guide parchment content panels moving forward. Apply it as each page pattern is brought into alignment.

## Approved reference

| Surface | Accepted fit |
| --- | --- |
| Nilfgaardian Connection hub | [Briefing panel](https://phoenix-nilf-framing-qa.krwpfbtbn8.chatgpt.site/?review=ivy-fit-1#velen/hub/nilf) |
| Inn walkthrough | [Reading panel](https://phoenix-nilf-framing-qa.krwpfbtbn8.chatgpt.site/?review=ivy-fit-1#velen/quest/nilf/3) |

Accepted Sites source commit: `f9a7e99249e35ea1d5f8793549dd9c4b80c9d637`.

## Usage

- Use the four matched exports under `dist/visual-art/nilf-ivy/`. `crown.webp` and `footer.webp` include their swept silver corners. `rail.webp` and `rail-right.webp` form the paired side rails. Follow the approved fit in `dist/nilf-ivy.css`.
- Keep matte charcoal hammered steel visible between the alternating silver ivy leaf and oval vine loop. Repeat the rail tile vertically at a fixed scale for the current viewport. Longer panels gain repeats. Keep the rail aspect ratio and match both sides at their mounting points.
- Fit the crown and footer to the panel width and reserve room above and below the parchment. Keep both curled ends exposed. The accepted reference clamps the rail width to 10–17 px and the end artwork height to 40–92 px. Check the actual panel width and surrounding space when adapting the fit.
- Apply the frame around the outer edge of the primary parchment panel. Use non-interactive decorative layers so links, buttons, and scroll gestures remain available. Keep the reading column clear.
- On iPhone Safari, review each newly framed page in portrait and landscape. Scroll the entire panel, expand any content that changes its height, and verify both rails remain visible, the accents keep their proportions, the curls stay clear, and nearby controls remain tappable.

Sets 01–05 retain their mockup approvals. Set 06 is the production reference for page alignment.

The accepted private test build recorded 352 automated passes, three skips, and one stylesheet inventory assertion that still expected `nilf-frame-03.css`. When integrating the new stylesheet in a release candidate, update the inventory to expect `nilf-ivy.css` and rerun the suite.
