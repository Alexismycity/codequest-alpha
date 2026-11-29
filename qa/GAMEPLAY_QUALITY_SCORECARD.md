# Gameplay quality scorecard — initial QA snapshot

> **Historical record · November 27, 2026.** These scores describe the original 603-mission black-box assessment and have not been retroactively raised after remediation. The rationales’ open testing gaps are preserved as evidence of what was known then. See [REMEDIATION_STATUS.md](REMEDIATION_STATUS.md) and [TEST_COVERAGE.md](TEST_COVERAGE.md) for the current 616-mission certification and deployed status.

Scale: 0 unusable, 25 major barriers, 50 functional but substantial gaps, 75 solid early product, 100 consistently polished and validated. These are qualitative product judgments, with coverage reported separately. All 603 catalogued missions completed through the deployed interface, comprising 53 story missions and 550 practice variants.

| Category | Weight | Score | Weighted points | Rationale |
|---|---:|---:|---:|---|
| Core gameplay functionality | 20% | 88 | 17.60 | Movement, combat, collection, objectives, rewards and navigation supported all story missions; deeper equipment and collision edge cases remain open. |
| Programming execution correctness | 20% | 87 | 17.40 | Independent Python solutions across foundational and advanced concepts; JS alternate, runtime errors, execution bounds and wrong dispatch rejection verified; broad JS and edge cases remain open. |
| Educational effectiveness | 15% | 78 | 11.70 | Broad curriculum, useful error feedback and hints; schema discoverability gaps, repeated dispatch formats and thin tactical integration in late missions. |
| Campaign completeness | 15% | 90 | 13.50 | Every story and practice mission passed; story atlas persisted after reload. Practice variation is largely repeated dispatch problems and one combined practice save was not tested. |
| Reliability and stability | 10% | 84 | 8.40 | Confirmed interrupted reward persistence, repeated submit, two-tab read, Stop and rerun. Corrupt-save recovery and cross-browser stability remain open. |
| User experience | 10% | 74 | 7.40 | Clear editor, atlas and inspector; mobile Workshop overflow reproduced, accessibility not fully audited. |
| Entertainment and engagement | 5% | 68 | 3.40 | Story progression, rewards and animated play support engagement; repeated answer-and-exit patterns limit variety, real player engagement unmeasured. |
| Deployment readiness | 5% | 83 | 4.15 | Live deployed game and public static mirror passed 15/16 paired regressions; no editable dev build, offline or broader engine validation. |
| **Overall** | **100%** | | **83.55/100** | **Full-campaign assessment; product quality and testing coverage evaluated separately.** |

The score is not a pass rate or proof of commercial parity. See the matrix for coverage and the bug register for verified defects.
