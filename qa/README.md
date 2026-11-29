# CodeQuest QA evidence

This branch preserves the independent black-box playtest, its screenshots and raw results, plus the final source-backed remediation record. The playable deployment is on [GitHub Pages](https://alexismycity.github.io/codequest-alpha/) and [ChatGPT Sites](https://codequest-realms-of-logic.uppergazelle.chatgpt.site/).

## Start here

1. [Remediation status](REMEDIATION_STATUS.md) is the current release ledger: resolved bugs, exact deployment identifiers, final verification, and remaining limits.
2. [Test coverage](TEST_COVERAGE.md) is the current coverage map. It separates the certified 616-mission release from the original 603-mission exploratory campaign.
3. [Level completion matrix](LEVEL_COMPLETION_MATRIX.csv) and [evidence](evidence/) preserve the original per-mission black-box record.

## Current certified release

| Item | Result |
|---|---|
| Playable build | Offline-cache release `8bddfd008509a2` |
| GitHub deployment | Commit `6e55998d82fb6a190481607a810ce4b640c479e0`; [successful Pages workflow](https://github.com/Alexismycity/codequest-alpha/actions/runs/46213046886) |
| ChatGPT Sites | Public version 6; playable files match the same certified application build |
| Headless suite | 97 tests passed |
| Normal browser suite | 49 Chromium and 49 WebKit flows passed; the unchanged application bundle previously passed 49 Linux Firefox flows |
| Campaign certification | 616 missions over 1,838 worlds, including 1,222 transfer cases, 72 alternatives, and 6,610 negative probes |
| Complete production journals | Independent JavaScript and Python profiles each completed all 616 missions and restored 30,890 XP, 5,758 gold, and 628 gems after reload |
| Public integrity | All 37 served production files and all 40 Git blobs match the reviewed Pages package |
| License | GitHub detects the root project license as SPDX `MIT`; third-party notices remain under `legal/` |

## Historical reports

The following files are intentionally preserved as dated November 27 snapshots. Their “source unavailable,” “untested,” and remaining-work language describes the first black-box pass, not the current release.

- [Initial playtest report](PLAYTEST_REPORT.md)
- [Initial bug register](BUG_REGISTER.md)
- [Initial educational review](EDUCATIONAL_REVIEW.md)
- [Initial gameplay scorecard](GAMEPLAY_QUALITY_SCORECARD.md)
- [Initial remediation roadmap](REMEDIATION_ROADMAP.md)

Raw screenshots, logs, JSON results, isolated QA journals, and practice records remain under [evidence](evidence/). Initial harness failures are retained separately from corrected confirmation runs; a failed test assertion is not automatically a product defect.

## Remaining boundaries

- Automated walkthroughs and deterministic certification do not replace observation of real novice participants or establish learning outcomes.
- The embedded QuickJS wrapper reports a rejected final promise but exposes no host tracker for every detached rejection pattern.
- Progress belongs to the browser origin. Export the player journal before clearing site data or moving between the two public hosts.
- Native macOS Firefox 159 cannot create its automation profile on this host and fails before CodeQuest loads; the same application bundle passed the complete Linux Firefox flow set.
