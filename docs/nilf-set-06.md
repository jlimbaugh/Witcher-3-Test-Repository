# Nilf Set 06 deployment reference

v100 source commit: `1d887cc997c665f44df9ce235bfcf6e9ef9c9045`.

The hub and walkthrough share the same four finished WebPs in
`dist/visual-art/nilf-ivy/`. They retain the v100 crown and foot shapes and
traveling side scrollwork. Cool steel shadows and bright silver relief are
baked into the images, along with transparency around the metalwork. The crown and foot are taller than v100. Each rail runs underneath 26% of
the end-piece height. Each end piece extends past the rail by up to 18 px
so the rail meets the solid plate instead of the transparent outside edge.

Before pushing, run `sha256sum -c docs/nilf-set-06.sha256` from the repo
root. Run the same check in the unpacked deployment archive before publishing.
Any intentional frame change needs an updated manifest and stylesheet cache
key. The manifest records these test inputs. Visual acceptance is pending.

Open both `#velen/hub/nilf` and `#velen/quest/nilf/3` on iPhone Safari.
Check the illustrated quest title at page entry, then inspect the crown,
side rails and foot. Record the deployed version with the result.
