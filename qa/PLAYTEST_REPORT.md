# CodeQuest alpha — initial playtest report

> **Historical record · November 27, 2026.** This report preserves the first black-box campaign pass, when only deployed artifacts were available. Its “current,” “unverified,” and remaining-work statements are point-in-time findings, not the present release status. See [REMEDIATION_STATUS.md](REMEDIATION_STATUS.md) and [TEST_COVERAGE.md](TEST_COVERAGE.md) for current source-backed, cross-browser, offline, persistence, loadout, Workshop, and full-campaign evidence.

**27 November 2026 | Deployed GitHub Pages build | Isolated Chrome profiles**

## Executive assessment

The deployed game is playable. All 603 catalogued missions (53 story and 550 practice) were completed through normal UI navigation with independently authored Python code. The game offers an original fantasy presentation, a usable code editor, animated tactical replay, contextual API documentation, hints, inspection, reward progression and a large campaign atlas. It has not earned a commercial-quality certification: Individual negative cases, alternate solutions, accessibility, mobile ergonomics and longer-term reliability remain incompletely verified.

## Environment and method

- Production: https://alexismycity.github.io/codequest-alpha/
- Local comparison: http://127.0.0.1:8765/codequest-alpha/ (static mirror of public deployment commit e1e7abf5d8e9a4e854833b644720a5c2ff20d421; not a source/development build).
- Public repository contains built HTML, hashed JS/CSS bundles, assets, legal inventory and service worker. Editable game source and its original tests were unavailable in the QA workspace. React, CodeMirror, a worker and JavaScript/WebAssembly execution components are indicated by the deployed artifacts. Python 3 and JavaScript are exposed by the UI; exact engine fidelity is unverified.
- Playwright with installed Chrome, separate fresh profiles for deployment and mirror. No production code modifications, reference solution inspection, or progression-state manipulation.
- Atlas inventory: 603 mission entries, 53 story and 550 practice, across Catacombs, Frontier, Desert, Citadel, Kingdom, Dominion and Tidelight. Only First Light was unlocked in the fresh profile. Later locks are initial states, not proof that missions are inaccessible.

## Actual gameplay

The first eight Catacombs missions completed through the UI, awarding 600 XP and 144 gold, and the Frontier opened. The Seedcatcher's Run then completed using a while loop and repeated item sensing, reaching 685 XP and 164 gold. Evidence includes mission-result screenshots and the continuous session log. See the level matrix for individual solutions, attempts and coverage.

First Light's single-move starter failed as expected. A three-command Python solution and a JavaScript for-loop both worked. The Crooked Stair required routing around a wall; The Brass Key required a detour; A Borrowed Flame used item properties and coordinate movement; The Bell Keeper used enemy sensing and attacks (one health lost); The Counterweight required activating a switch and then collecting a shard. An incorrect dictionary key generated actionable feedback. Echo Courier required passing a string; Candle Ledger required multiplication and addition. The Frontier introduced loops and repeated searches.

## Persona observations

| Persona | Observed evidence | Assessment |
|---|---|---|
| Beginner | Starter failure, syntax error, unknown API method, missing dictionary key, contextual hints | Good recovery messages; mission-data schema discoverability needs work. |
| Intermediate | Independent property, combat, arithmetic and loop solutions | Natural progression with useful real language constructs. |
| Advanced | JavaScript alternate first mission and bounded pure Python loop | Some flexibility established; Later algorithmic missions completed in Python; broader language fidelity remains open. |
| Casual | Animated movement, map navigation, rewards, hero selection screen | Coherent and attractive, early pacing accessible; subjective enjoyment and replayability unmeasured. |
| Adversarial | Empty code, syntax/runtime errors, infinite loop, duplicate submission, refresh | Initial protections behaved correctly on both environments; Additional stress checks covered duplicate rewards, two tabs, long inputs, Stop and rerun. |

## Regression and deployment

Initial automated runs passed 13 checks each on deployment and mirror. Two follow-on checks failed because the test attempted navigation through an open modal. These are harness failures, not established game defects. Updated suite and its results are retained in evidence. No page errors or failed requests were captured in the initial runs. Refresh retained XP. Duplicate submission did not award extra XP. Run code completed objectives without rewards; Submit granted them.

## Limitations and continuation

The per-level matrix explicitly marks untested entries. A solution screenshot establishes a completed mission; reward totals, run log and next navigation corroborate it. Most levels have not received an individual incorrect and alternative solution. Practice results are tracked below. Other browser engines, deep equipment mechanics and security remain incompletely tested. See TEST_COVERAGE.md and REMEDIATION_ROADMAP.md.

## Full story campaign evidence

All 53 story missions completed across Catacombs (8), Frontier (8), Desert (8), Citadel (8), Kingdom (8), Dominion (8) and Tidelight (5). Reloading the earned test profile showed all seven realms complete, 5475 XP, 1254 gold, 64 gems and adventurer level 10. See evidence/final-campaign-atlas.png, evidence/session.log and the matrix for submitted code and outcome screenshots. No story progression blocker was observed. The late campaign exercised sorting, binary search, recursion, state machines, BFS/DFS, dynamic programming, Dijkstra, topological constraints, A* and minimax.

Both environments passed 15/16 regression checks; mobile overflow reproduced. Initial deployed stress passed 7/9. The corrected stress run passed 8/9, including confirmed 150 XP surviving reload while replay was active. Only mobile overflow failed.

## Practice challenge evaluation

Representative practice dispatch checks rejected both an absent and an incorrect answer with no XP reward; a distinct generator-expression solution succeeded and earned 35 XP. The negative cases exercised the extra dispatch objective separately from the base mission, and are recorded in evidence/practice-negative.json. The UI disclosed each dispatch objective and data key.

## Initial practice results (historical)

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
