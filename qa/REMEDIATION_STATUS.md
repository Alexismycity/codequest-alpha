# CodeQuest QA remediation status

Updated November 27, 2026. Status: deployed and independently verified.

- Public game: https://alexismycity.github.io/codequest-alpha/
- Deployment repository: https://github.com/Alexismycity/codequest-alpha
- Private development source revision: `1c5755abb561e9388801860485ddb2e9ec3be511`
- Public deployment commit: `549695dff26ddbf007650388bfaa2c6881912763`
- Successful Pages workflow: https://github.com/Alexismycity/codequest-alpha/actions/runs/46110361514
- Production offline-cache release: `82627a24319baf`

## Bug register disposition

| ID | Status | Evidence in the deployed release |
| --- | --- | --- |
| CQ-001 | Resolved | The Counterweight explains the linked plate and gate. Inspect supports typed coordinates as well as keyboard map traversal. |
| CQ-002 | Resolved | Primary navigation wraps without document overflow at 390 px. Loadout retains all four hero stats at 320 px. |
| CQ-003 | Resolved | Semaphore Wharf and Ballast Pair give Python and JavaScript data-access examples. Ballast Pair explicitly aligns weight and berth indices. |
| CQ-O01 | Resolved | Rewards commit before continuation. A failed journal write preserves the passing replay and supports a one-time retry without duplicate rewards. |

The follow-up also adds accessible roving workspace tabs, editor exit instructions, dialog focus restoration, keyboard map painting, direct coordinate inspection, journal startup gating, transactional corrupt-record recovery, temporary play without overwriting the browser record, concurrent-draft conflict handling, rejected-final-promise errors, independently certified route tolls, and bounded three-version offline cache retention.

## Final verification

| Check | Result |
| --- | --- |
| TypeScript, diff hygiene, licenses | Passed. Notices cover 37 packages and 13 embedded Python sources. |
| Production dependency audit | Zero known vulnerabilities. |
| Headless tests | 88 passed. |
| Browser tests | 46 passed in each of Chrome, WebKit, and Firefox 159 on Ubuntu 24.04 ARM64. No failures or skips. |
| Campaign certification | 616 missions, 1,838 worlds, 1,222 transfer cases, 7,352 references, 72 alternatives, and 6,610 negative probes passed deterministically. |
| Loadout certification | 9,190 runs passed across five unequipped heroes. |
| Public integrity | All 37 served production files and all 39 public Git blobs match the reviewed release. JavaScript and WebAssembly MIME types are correct. |
| Live gameplay | Python and JavaScript passed online and offline. Rewards and drafts survived reload. Export/import passed in a fresh browser context. |

The public `main` branch contains compiled deployment output only. Editable source, local paths, credentials, private hosting metadata, and development history were not published.

## Remaining limits

- QuickJS reports a rejected final promise, but a detached rejected promise followed by an unrelated final expression can remain silent because this wrapper exposes no host unhandled-rejection tracker.
- Automated beginner walkthroughs provide functional coverage but do not replace observation of real novice participants or establish learning outcomes.
- Progress is local to the browser origin. Export the player journal before clearing site data or moving hosts.
