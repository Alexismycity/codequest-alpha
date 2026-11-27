# Remediation and continuation roadmap

1. **P1 validation priority:** all 603 missions are verified through ordinary UI play. Expand per-mission negative, alternative-solution and JavaScript coverage; retain evidence and use the existing playthrough runner for regressions.
2. **P1 validation priority:** expand execution and storage recovery testing; Stop, rapid clicks, duplicate rewards and ordinary refresh were verified. Add cross-browser tests once engines are available.
3. **P2 validation priority:** test workshop, hero selection, inventory/equipment, achievements and journal with earned rewards; validate keyboard navigation and mobile/tablet usability.
4. **P4 CQ-001 and CQ-003:** expose mission-data schema and relevant data-access examples. Add a regression assertion for guidance and expected missing-key feedback.
5. **P4 CQ-O01 investigation:** clarify reward timing in the interface; committed XP persisted during replay interruption in the corrected stress test.
6. **Development workflow:** obtain the original editable repository and test suite to trace verified issues to exact files and add unit-level regression. Current public clone is deployment artifacts only.

Do not alter production code in the initial QA engagement. The roadmap distinguishes test priorities from established defect severity.

7. **P3 CQ-002:** resolve the 6px horizontal overflow at 390px; retain existing responsive regression in both environments.
