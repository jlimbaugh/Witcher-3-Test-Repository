# Order 02 — P13 Investigation & WP05 Traceability

**Branch:** fix/m01-m02-wp01-wp05  
**HEAD at handoff:** see tip  
**Candidate baseline:** dd3fdf87a23a10525a8ca8481764140c292e2589

## P13 — Activities persistence root cause (investigation only)

**Finding:**  
`dist/velen-r18.js` uses a separate key `phoenix.velen.activity-menu.v1` (`activityKey`) to remember activity-menu UI state.  
It is written independently of the main progression schema (`phoenix.region.velen.v1` or per-quest objective keys).  
There is no shared owner, no migration seal, and no coordination with `progression-engine` or `velen-nilf-progress` handover.  
Result: activity-menu open/closed or selection state can be lost or diverge from quest progress on reload, storage denial, or schema evolution.  

**Recommended correction (not implemented):**  
Integrate activity-menu state into the canonical regional record under an explicit owner, with the same guarded read/write and seal pattern used by Nilf handover. Preserve existing keys until a reviewed migration.  

**No repair performed** (per order).

## WP05 — Traceability for owner decisions 01–13

| Decision | Implementation status on this branch |
|----------|--------------------------------------|
| 01 Dependency-aware progression | Package markObjective catch-up + sequential guard (with optionalObjectives) |
| 02 Adaptive warning scroll | Deliberate-open scrollIntoView + overflow max-height |
| 03 Consequential warnings before instructions | Existing risk-note + wolf panel placement preserved |
| 04 Return/swipe parity | hubReturn restore + readingY in resume + swipe threshold |
| 05 Dynamic labels | Existing Start/Continue/Review preserved |
| 06 Expandable progress | Next-objective line in collapsed summary |
| 07 Warning dialogs | Overflow and reachable Got-it preserved |
| 08–11 Template/docs | Status record + this traceability |
| 12 Redundant border | CSS removal of console deck outer border |
| 13 Undo / catch-up | Routine immediate; catch-up confirm; cancel safe |

Historical evidence and newer canonical docs preserved. No overwrite of canonical/phoenix.

## Boundaries observed
No schema migration, no art changes, no real save mutation, no Activities repair, no merge/deployment.
