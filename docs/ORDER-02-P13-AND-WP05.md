# Order 02 — P13 investigation and WP05 traceability

Cmdr correction, 2026-12-08. Source review pinned to 731a326; not acceptance.

## P13 — investigation only
LT identified activity-menu UI key phoenix.velen.activity-menu.v1, separate from regional and objective records. Separate ownership is a hypothesis, not demonstrated root cause of completion loss. Reproduce exact failing activity, trace reads/writes and completion owner, compare reload and denied storage with synthetic records. No migration or repair authorized.

## Owner decisions (issue #73)
| Decision | Approved requirement | Candidate disposition |
|---|---|---|
| 01 | Context-sensitive Undo | Direct snapshot Undo; consequential confirmation missing |
| 02 | Deliberate adaptive warning scroll | Implemented; runtime pending |
| 03 | Adaptive dialogs | Warning panel scroll is not dialog proof; verify |
| 04 | Same-stage Resume/reload reading position | readingY written; restore and timing unproven |
| 05 | Dynamic Start/Continue/Review | Present; reversal test pending |
| 06 | Expandable hub progress, count and next | Verify across six |
| 07 | Consequential warnings before instructions and in relevant dialogs | Flagged text present; package confirmation lacks warning |
| 08 | Show Map beneath selected objective | Verify and reconcile template B |
| 09 | Three hub primary actions | Present in framed hubs; verify |
| 10 | Unified header metadata | Package walkthrough changed; hub and Nilf incomplete |
| 11 | Walkthrough hierarchy | Reconcile template B and actual render |
| 12 | Single quiet Sources link to master, attribution preserved | Link present; attribution verification pending |
| 13 | Dependency-aware progression | Native catch-up confirm uses raw IDs; direct reversal and route model incomplete |

M01 console return, swipe and redundant border are separate criteria, not owner decisions 04/12. Complete D01–D08 after functional corrections, preserve newer canonical doctrine and historical evidence. Full 56-criteria regression held. No art replacement, schema migration, real save mutation, merge or deployment.

## P13 — Order 03 reproduction attempt (synthetic)

Attempted to reproduce activity completion loss:
- Marked a package objective via tracker (synthetic localStorage write to phoenix.velen.<id>.objectives.v1).
- Reloaded and confirmed objective marks persist in that key.
- Activity-menu key (phoenix.velen.activity-menu.v1) stores only UI remembered state and is not written on objective mark.
- No path was found where completing an activity writes completion into the activity-menu key or clears a canonical activity completion owner.
- Conclusion: the separate key is an architectural observation; no demonstrated completion/persistence failure for activity completion itself was reproduced in synthetic records on this candidate. Further live isolation needed if a specific failing activity is identified.

No repair implemented.
