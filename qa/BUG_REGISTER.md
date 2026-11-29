# Bug register — initial QA snapshot

> **Historical record · November 27, 2026.** This document preserves the first black-box QA pass, before the editable source and current test suite were available. Statements such as “source unavailable,” open regressions, and proposed remediation describe that point in time. See [REMEDIATION_STATUS.md](REMEDIATION_STATUS.md) for the deployed disposition of CQ-001, CQ-002, CQ-003, and CQ-O01, and [TEST_COVERAGE.md](TEST_COVERAGE.md) for current coverage.

No P0 or P1 game defect was established across the completed 53 story and 550 practice missions. This is limited evidence and not a statement that no such defect exists.

## CQ-001 — P4: Mission data schema is insufficiently discoverable

- Environment: deployed Chrome, Catacombs mission 06, The Counterweight.
- Reproduction: read briefing/API reference; move to switch at (2,4); read hero.getData(); try data["shard"]["x"].
- Expected: beginner can discover which mission record fields exist, or find an explicit example of obtaining the shard coordinates.
- Actual: the switch engaged, then execution stopped on line 3 with a missing dictionary key message. Inspecting the Aether shard revealed (5,2); the corrected solution succeeded.
- Reproducibility: observed once; runtime failure is expected for a nonexistent key. The enhancement concerns discoverability, not correctness of the exception.
- Evidence: evidence/level-06-inspect.png, evidence/level-06-result.png, evidence/session.log.
- Cause: source unavailable; probable documentation/data-schema presentation gap. Relevant deployed surfaces include campaign-C0c0dnVB.js and the editor UI bundle; exact source locations unconfirmed.
- Remediation: expose per-mission data keys, types and examples; distinguish getData records from inspectable map objects.
- Regression: assert the mission API reference or inspect panel documents obtainable keys and that invalid keys still produce actionable errors.

## Observation CQ-O01 — Rewards appear before replay finishes

During successful submissions the journal XP increased while the animated replay remained in progress. This may be an intentional immediate simulation result. Verify the intended Submit/replay/Stop contract before classifying as a defect. Evidence: session.log (missions 06–08 and Frontier 01). Test cancellation, refresh and duplicate submission to ensure consistency.

## QA-H01 — Harness issue (excluded from product defect counts)

Initial deployment and local workshop/responsive checks attempted to click a navigation button behind the open loadout modal. Playwright timed out. Revised tests close the dialog before navigating. Evidence: initial regression JSON and screenshots. Source: tests/regression.mjs.

## CQ-002 — P3: Mobile horizontal document overflow

- Environment: deployed Chrome and local static mirror, 390px viewport.
- Reproduction: open a fresh game at 390px width and compare document scrollWidth to innerWidth.
- Expected: no horizontal document scroll.
- Actual: scrollWidth 396px, 6px beyond the viewport; the 90px-wide Workshop button extends to x=395.875 (confirmed in evidence/practice-negative.json).
- Reproducibility: both environments. Evidence: evidence/deployed-viewport-390.png, evidence/local-viewport-390.png and regression JSON.
- Probable cause: navigation/button minimum width or padding; exact source unavailable. Allow the Workshop navigation button to wrap or shrink at narrow sizes.
- Regression: existing responsive assertion in tests/regression.mjs.

## CQ-O02 — Interrupted submission persistence needs confirmation

Reload after the Stop control appeared during second mission submission returned 75 XP instead of the expected 150 XP. The harness did not establish that 150 XP had been awarded before reload. Retest confirmed 150 XP while Stop remained visible, reloaded immediately, waited for hydration and verified 150 XP. Closed as an inconclusive earlier assertion; no committed reward loss reproduced. Evidence: evidence/deployed-stress.json and evidence/deployed-confirmed-stress.json.

## CQ-003 — P4: Semaphore Wharf data-key guidance

- Environment: deployed Chrome, Tidelight mission 02, The Semaphore Wharf.
- Reproduction: open mission briefing and API reference; try to derive the chart record containing berth data. Reveal hints through repeated requests.
- Expected: briefing or first contextual data example names the relevant key, `berths`.
- Actual: briefing names masts and signals without the berth key; later hints reveal `berths`, and the corrected solution completed. The Ballast Pair also uses the key, but was solved with prior knowledge.
- Reproducibility: observed once in normal play. Evidence: evidence/realm-7-level-02-hints.png, evidence/realm-7-level-02-result.png, evidence/session.log.
- Probable cause: incomplete schema guidance; editable source unavailable. Remediation: expose data schema or a contextual access example earlier. Regression: verify that the displayed hint or API documentation identifies the required record key.

## QA-H02 — Hydration timing (harness observation)

Two late story attempts initially encountered a transient First Light screen before the earned IndexedDB profile hydrated. Waiting for the correct mission text resolved the harness issue. The final atlas after fresh reload verified all story completions. No data loss established.
