# Test coverage and reproducibility

See LEVEL_COMPLETION_MATRIX.csv for the full 603-entry inventory and individual statuses. Initial locking is separate from untested status.

## Current certified release coverage · November 28, 2026

This section is the source of truth for the deployed release. The 603-entry matrix and the exploratory results below are preserved as historical evidence from the first QA campaign; CodeQuest now contains 53 story and 563 practice missions. Exact source, deployment, build, and workflow identifiers are in [REMEDIATION_STATUS.md](REMEDIATION_STATUS.md).

| Area | Current evidence | Remaining boundary |
|---|---|---|
| Complete campaign UI | Independent JavaScript and Python profiles each completed all 616 missions on GitHub Pages, rejected required wrong submissions without changing rewards, restored the complete journal after reload, and imported it into a clean context. Python completed the final 282 missions offline. | Automated walkthroughs do not establish learning outcomes. |
| Curriculum and transfer | Deterministic certification covers 616 missions, 1,838 worlds, 1,222 transfer cases, 7,352 references, 72 alternatives, and 6,610 negative probes. | New curriculum changes must rerun certification. |
| Simulation and execution | Both languages cover movement, pathfinding, collection, doors, switches, combat, health, abilities, replay, Stop, timeouts, stack exhaustion, syntax/runtime locations, bounded loops, free coding, and final-promise rejection. | The embedded QuickJS wrapper has no host tracker for a detached rejected promise followed by an unrelated final expression. |
| Persistence and recovery | Parallel-tab edits and one-time rewards, migration, corrupt-record backup recovery, failed and oversized writes, explicit import validation, export/import, stale-draft conflicts, and cross-origin save transfer are covered. | Progress remains local to each browser origin; export before clearing data or changing hosts. |
| Loadout and Workshop | 9,190 certified loadout runs cover five unequipped heroes. Browser flows cover unlocking, purchasing, equipping, ability use, keyboard map painting, persistent custom maps, legacy repair, and real Python play. The Workshop verifier also agrees with exhaustive physical walks over 200 seeded layouts. | Cosmetic and curriculum changes still need visual review. |
| Accessibility and responsive UI | Browser tests cover accessible names and states, announced filter counts, roving tabs, focus restoration, editor exit instructions, keyboard map painting and inspection, typed coordinates, 320 px loadout, 390 px navigation, tablet layout, and document overflow. | A real assistive-technology audit and participant observation remain open. |
| Offline and update safety | Tests cover byte-verified installation, public subpaths, both interpreters offline, interrupted installs and updates, altered/sign-in response rejection, bounded three-version caches, and save transfer while storage is blocked. | Browser storage eviction remains outside application control. |
| Browsers and public hosts | The exact package passed 49 Chromium and 49 WebKit flows. The unchanged application bundle previously passed 49 Linux Firefox flows. Both public hosts passed Python and JavaScript online and offline. | Native macOS Firefox 159 cannot create its temporary automation profile on this host; it fails before CodeQuest loads. |
| Integrity, licensing and dependencies | 95 headless tests, TypeScript, release-source checks, 37-package and 13-source notices, and a zero-vulnerability production audit passed. All 37 served files and 39 public Git blobs match the reviewed Pages release. | Recheck after every package or build change. |
| Audio | CodeQuest has no audio subsystem in the current product scope. | Add dedicated testing if audio is introduced. |

## Initial exploratory matrix (historical)

| Area | Status | Evidence or remaining work |
|---|---|---|
| Full story campaign | Verified | 53/53; final atlas after reload, session.log, result screenshots and earned profile. |
| Practice variants | See current results below | All 550 catalogued; actual result, code, and screenshot logged per attempted mission. |
| Movement/pathfinding, collection, switch, combat, health | Verified in early missions | Advanced missions exercised movement and algorithmic objectives; exhaustive collision, defeat and ability coverage remains open. |
| Editor, Python/JS, errors, bounded Python loop | Verified representative | JS loop stress and broader language semantics require validation. |
| Victory/incomplete/rewards/duplicate XP/unlock | Verified representative | Both regression environments; individual per-level failure coverage incomplete. |
| Save/refresh | Verified representative | XP survives refresh; two-tab read and refresh verified; concurrent writes, corrupted data, export and recovery untested. |
| Loadout | Partial | Hero menu visible; purchases, equipment and abilities need testing. |
| Workshop/settings/journal | Partial or untested | Modal navigation being exercised; no complete functional validation yet. |
| Replay, Stop and reset | Partial | Stop and rerun verified, duplicate submit rewards tested; interrupted submit retested separately. |
| Desktop UX | Verified representative | Chrome 1440x1000. |
| Tablet/mobile/accessibility | Partial | Responsive harness updated; keyboard and assistive technology audit pending. |
| Local/deployed comparison | Verified core | Mirror of same built artifact, not independent dev build. |
| Other browsers, offline/service worker, long sessions, audio | Untested | Requires additional coverage. |

## Reproduce

From the qa directory, install dependencies with npm ci; use an installed Chrome. Run node tests/regression.mjs. For the local mirror, set QA_URL=http://127.0.0.1:8765/codequest-alpha/ and QA_TAG=local. The test writes result JSON and screenshots to evidence. The inventory script records the campaign atlas. The interactive script runs a fresh isolated browser, accepts JavaScript commands on stdin, and logs actual UI text and submissions. The saved campaign-test-profile.json is an isolated QA profile; reuse it only for continuation of the same earned progression. It is not a user save or a shortcut.

Initial harness failures are preserved separately as *-regression-initial.json. Treat failed assertions as investigation leads, not automatically product bugs.

## Initial story completion checkpoint (historical)

53/53 story missions completed via normal UI. Final story profile: 5475 XP, 1254 gold, 64 gems. Deployed and local regression each passed 15/16; mobile overflow reproduced (CQ-002). Initial deployed stress passed 7/9; corrected confirmation run passed 8/9, including confirmed rewards surviving reload during replay. Mobile overflow remained the sole failure. Individual incorrect and alternate solution coverage remains incomplete. No source development build was available; local comparison used the public static build.

## Practice dispatch correctness regression

The first practice mission rejected a missing dispatch and a deliberately incorrect dispatch without XP changes. An alternative generator-expression solution succeeded and awarded 35 XP. All three checks passed in the deployed Chrome run (evidence/practice-negative.json and screenshots; tests/practice-negative.mjs). The same run identified the Workshop button as the 390px overflow source.

## Initial practice inventory result (historical)

Story 53/53 complete; practice 550/550 complete, 0 failed, 0 partial, 0 attempted, 0 untested. Total 603/603 entries completed.

| Realm | Completed | Failed | Partial | Untested |
|---|---:|---:|---:|---:|
| 2 | 102 | 0 | 0 | 0 |
| 3 | 112 | 0 | 0 | 0 |
| 4 | 112 | 0 | 0 | 0 |
| 5 | 112 | 0 | 0 | 0 |
| 6 | 112 | 0 | 0 | 0 |

Each practice result comes from submitting code through the deployed UI, checking mission completion and objectives, and capturing a screenshot. Separate isolated browser profiles begin from the legitimately earned story save. Practice rewards accumulate within each worker profile only; they are not a single combined save. Earlier unsuccessful attempts remain in the JSONL.

Final evidence validation: 603 unique matrix IDs; 550 unique practice records; all practice missions had objective completion and the expected XP increment (35–55 depending on realm); all 550 practice screenshots and all story evidence paths exist. No practice page errors or failed network requests were captured. The last result was R06-120, The Last Returning Road · Alternating watch. The batch process exited successfully.
