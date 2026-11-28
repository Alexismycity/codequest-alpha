# CodeQuest QA remediation status

Updated November 28, 2026. Status: deployed to both public hosts and independently verified.

- Public GitHub Pages game: https://alexismycity.github.io/codequest-alpha/
- Public ChatGPT Sites game: https://codequest-realms-of-logic.uppergazelle.chatgpt.site/
- Deployment repository: https://github.com/Alexismycity/codequest-alpha
- Private development source revision: `22b121c0beb7f10f0ce85fcdcdd7d5cb0e26f3c5`
- Public deployment commit: `2e468bc2fa934fe31fe7bf7e300d9b60c9ab134d`
- Successful Pages workflow: https://github.com/Alexismycity/codequest-alpha/actions/runs/46180864689
- Production offline-cache release: `2527e8cffd9ec8`
- ChatGPT Sites release: version 5 from the same reviewed source

## Bug register disposition

| ID | Status | Evidence in the deployed release |
| --- | --- | --- |
| CQ-001 | Resolved | The Counterweight explains the linked plate and gate. Inspect supports typed coordinates as well as keyboard map traversal. |
| CQ-002 | Resolved | Primary navigation wraps without document overflow at 390 px. Loadout retains all four hero stats at 320 px. |
| CQ-003 | Resolved | Semaphore Wharf and Ballast Pair give Python and JavaScript data-access examples. Ballast Pair explicitly aligns weight and berth indices. |
| CQ-O01 | Resolved | Rewards commit before continuation. A failed journal write preserves the passing replay and supports a one-time retry without duplicate rewards. |

The follow-up also adds accessible roving workspace tabs, editor exit instructions, dialog focus restoration, keyboard map painting, direct coordinate inspection, journal startup gating, transactional corrupt-record recovery, temporary play without overwriting the browser record, concurrent-draft conflict handling, rejected-final-promise errors, independently certified route tolls, bounded three-version offline cache retention, byte-verified offline installation, stricter mission-schema certification, and stale-package release protection.

## Final verification

| Check | Result |
| --- | --- |
| TypeScript, diff hygiene, licenses | Passed. Notices cover 37 packages and 13 embedded Python sources. |
| Production dependency audit | Zero known vulnerabilities. |
| Headless tests | 92 passed. |
| Browser tests | The exact package passed 49 flows in Chromium and 49 in WebKit. The unchanged application bundle previously passed all 49 in Linux Firefox 159; native macOS Firefox still cannot create its temporary profile. |
| Campaign certification | 616 missions, 1,838 worlds, 1,222 transfer cases, 7,352 references, 72 alternatives, and 6,610 negative probes passed deterministically. |
| Loadout certification | 9,190 runs passed across five unequipped heroes. |
| Public integrity | All 37 served production files and all 39 public Git blobs match the reviewed release. JavaScript and WebAssembly MIME types are correct. |
| Live gameplay | Both public hosts passed Python and JavaScript online and offline. Rewards and drafts survived reload. GitHub Pages export/import passed in a fresh browser context. |
| Complete production journals | Independent JavaScript and Python profiles each earned all 616 missions, rejected the required wrong submissions without changing rewards, restored 30,890 XP, 5,758 gold, and 628 gems after reload, and imported the complete journal into a clean context. Python disconnected at practice mission 281 and completed the remaining 282 missions offline. |

The public `main` branch contains compiled deployment output only. Editable source, local paths, credentials, private hosting metadata, and development history were not published.

## Remaining limits

- QuickJS reports a rejected final promise, but a detached rejected promise followed by an unrelated final expression can remain silent because this wrapper exposes no host unhandled-rejection tracker.
- Automated beginner walkthroughs provide functional coverage but do not replace observation of real novice participants or establish learning outcomes.
- Progress is local to the browser origin. Export the player journal before clearing site data or moving hosts.
