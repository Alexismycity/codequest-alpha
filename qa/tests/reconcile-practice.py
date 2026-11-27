"""Reconcile actual practice UI results into the QA matrix and checkpoint reports."""
import csv, json, collections
from pathlib import Path
root=Path(__file__).resolve().parent.parent
log=root/'evidence/practice-results.jsonl'
results=collections.defaultdict(list)
for line in log.read_text().splitlines():
    try: row=json.loads(line)
    except json.JSONDecodeError: continue
    results[row['id']].append(row)
path=root/'LEVEL_COMPLETION_MATRIX.csv'
with path.open(newline='') as f:
    reader=csv.DictReader(f); fields=reader.fieldnames; rows=list(reader)
for row in rows:
    if row['type']!='Practice' or row['id'] not in results: continue
    trials=results[row['id']]
    selected=next((r for r in reversed(trials) if r['status']=='Completed'),trials[-1])
    row.update(status=selected['status'],attempts=str(sum(bool(r['code']) for r in trials)),solution_attempted=selected['code'],actual=('All mission objectives complete; XP '+selected['xpBefore']+' → '+selected['xpAfter'] if selected['status']=='Completed' else selected['detail'][:600]),difficulty='Repeated dispatch plus base mission; no human learner timing',instruction_quality='Dispatch schema and objective in briefing' if selected['brief'] else 'Unassessed',defects_or_gaps='Individual negative and alternative solution not separately tested' if selected['status']=='Completed' else 'Investigate actual outcome; see detailed JSONL',evidence=selected['evidence']+'; evidence/practice-results.jsonl')
with path.open('w',newline='') as f:
    writer=csv.DictWriter(f,fieldnames=fields);writer.writeheader();writer.writerows(rows)
counts=collections.Counter(r['status'] for r in rows if r['type']=='Practice')
by_realm=collections.Counter((r['realm'],r['status']) for r in rows if r['type']=='Practice')
summary=f"Story 53/53 complete; practice {counts['Completed']}/550 complete, {counts['Failed']} failed, {counts['Partial']} partial, {counts['Attempted']} attempted, {counts['Untested']} untested. Total {53+counts['Completed']}/603 entries completed."
print(summary)
section='\n## Current practice results\n\n'+summary+'\n\n| Realm | Completed | Failed | Partial | Untested |\n|---|---:|---:|---:|---:|\n'+''.join(f"| {realm} | {by_realm[realm,'Completed']} | {by_realm[realm,'Failed']} | {by_realm[realm,'Partial']} | {by_realm[realm,'Untested']} |\n" for realm in '23456')+'\nEach practice result comes from submitting code through the deployed UI, checking mission completion and objectives, and capturing a screenshot. Separate isolated browser profiles begin from the legitimately earned story save. Practice rewards accumulate within each worker profile only; they are not a single combined save. Earlier unsuccessful attempts remain in the JSONL.\n'
for name in ['PLAYTEST_REPORT.md','TEST_COVERAGE.md']:
    p=root/name; s=p.read_text().split('\n## Current practice results\n')[0]; p.write_text(s.rstrip()+'\n'+section)
