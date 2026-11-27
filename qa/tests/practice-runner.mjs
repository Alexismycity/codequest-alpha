import {chromium} from 'playwright';
import fs from 'node:fs';
const rows=JSON.parse(fs.readFileSync('evidence/practice-manifest.json'));
const dispatch={
'High-water count': 'value = 0\nfor x in readings:\n    if x >= threshold:\n        value += 1',
'Storm balance': 'value = 0\nfor x in readings:\n    value += x - threshold',
'First alarm': 'value = -1\nfor i,x in enumerate(readings):\n    if x > threshold:\n        value = i\n        break',
'Last quiet watch': 'value = -1\nfor i,x in enumerate(readings):\n    if x < threshold:\n        value = i',
'Warning streak': 'value = 0\nstreak = 0\nfor x in readings:\n    if x >= threshold:\n        streak += 1\n        value = max(value,streak)\n    else:\n        streak = 0',
'Repair ration': 'value = 0\nfor x in readings:\n    value += max(0,x-threshold)',
'Rising front': 'value = 0\nif readings:\n    value = 1\n    for i in range(1,len(readings)):\n        if readings[i] <= readings[i-1]:\n            break\n        value += 1',
'Falling edges': 'value = 0\nfor i in range(1,len(readings)):\n    if readings[i] < readings[i-1]:\n        value += 1',
'Relay seal': 'value = 0\nfor i,x in enumerate(readings):\n    value += (i+1)*x',
'Distinct echoes': 'seen = []\nfor x in readings:\n    if x not in seen:\n        seen.append(x)\nvalue = len(seen)',
'Nearest mark': 'value = 0\nfor i in range(1,len(readings)):\n    if abs(readings[i]-threshold) < abs(readings[value]-threshold):\n        value = i',
'Peak shutters': 'value = 0\nfor i in range(1,len(readings)-1):\n    if readings[i] > readings[i-1] and readings[i] > readings[i+1]:\n        value += 1',
'Crossing bells': 'value = 0\nfor i in range(1,len(readings)):\n    if (readings[i] < threshold) != (readings[i-1] < threshold):\n        value += 1',
'Alternating watch': 'value = 0\nfor i,x in enumerate(readings):\n    if i % 2 == 0:\n        value += x\n    else:\n        value -= x'
};
const realmNames={2:'Realm II Frontier',3:'Realm III Desert',4:'Realm IV Citadel',5:'Realm V Kingdom',6:'Realm VI Dominion'};
const url='https://alexismycity.github.io/codequest-alpha/';
const out='evidence/practice-results.jsonl';
const recorded=fs.existsSync(out)?fs.readFileSync(out,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse):[];
const done=new Set(recorded.filter(x=>x.status==='Completed').map(x=>x.id));
const limit=Number(process.env.QA_LIMIT||14);
const attempted=new Set(recorded.map(x=>x.id));
const jobs=[...rows.filter(x=>!attempted.has(x.id)),...rows.filter(x=>attempted.has(x.id)&&!done.has(x.id))].slice(0,limit);
const workers=Math.min(Number(process.env.QA_WORKERS||2),jobs.length);
fs.mkdirSync('evidence/practice',{recursive:true});
const b=await chromium.launch({channel:'chrome',headless:true});
let next=0;
const runWorker=async(worker)=>{
 const c=await b.newContext({viewport:{width:1440,height:1000},storageState:'evidence/campaign-test-profile.json'});
 const p=await c.newPage();let errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('requestfailed',r=>errors.push(r.url()+' '+r.failure()?.errorText));
 await p.goto(url);await p.waitForFunction(()=>document.body.innerText.includes('5475 XP'));
 const atlas=()=>p.getByRole('navigation',{name:'Primary navigation'}).getByRole('button',{name:'Campaign',exact:true}).click();
 while(next<jobs.length){
  const row=jobs[next++];errors=[];let status='Attempted',detail='',brief='',code='',xpBefore='',xpAfter='';
  try{
   await atlas();
   await p.getByRole('button',{name:new RegExp(realmNames[row.realm],'i')}).click();
   await p.getByRole('button',{name:'practice',exact:true}).click();
   await p.getByText(row.name,{exact:true}).click();
   await p.waitForFunction(n=>!document.body.innerText.includes('Campaign atlas')&&document.body.innerText.includes(n),row.name,{timeout:10000});
   const before=await p.locator('body').innerText();
   brief=before.split('Briefing\nHints\nInspect')[1]?.split('REWARDS')[0]||before;
   xpBefore=before.match(/(\d+) XP\s*$/)?.[1]||'';
   if(!brief.includes('dispatch.readings')||!brief.includes('dispatch.threshold'))throw new Error('Practice briefing differs from known dispatch schema');
   code='dispatch = hero.getData()["dispatch"]\nreadings = dispatch["readings"]\nthreshold = dispatch["threshold"]\n'+dispatch[row.suffix]+'\nhero.say({"dispatch": value})\n'+row.storyCode;
   await p.getByLabel('Playback speed').focus();await p.keyboard.press('End');
   const e=p.getByRole('textbox',{name:/code editor/i});await e.click();await p.keyboard.press('Meta+a');await p.keyboard.insertText(code);
   await p.getByRole('button',{name:'Submit',exact:true}).click();
   await p.waitForFunction(()=>{const s=document.body.innerText;return s.includes('Mission complete\n')||s.includes('Code error on line')||s.includes('Mission incomplete')||s.includes('Mission failed')},{},{timeout:30000});
   const after=await p.locator('body').innerText();
   status=after.includes('Mission complete\n')?'Completed':'Failed';
   xpAfter=after.match(/(\d+) XP\s*$/)?.[1]||'';
   detail=after;
   if(status==='Completed' && !after.includes('All mission objectives complete.'))status='Partial';
  }catch(e){status=code?'Failed':'Untested';detail=e.message+'\n'+await p.locator('body').innerText().catch(()=> '');}
  const shot='evidence/practice/'+row.id+'.png';
  await p.screenshot({path:shot,fullPage:true}).catch(()=>{});
  const result={id:row.id,name:row.name,status,code,brief,xpBefore,xpAfter,detail,errors,evidence:shot,worker};
  fs.appendFileSync(out,JSON.stringify(result)+'\n');
  console.log(row.id,status,row.name,xpBefore+'→'+xpAfter,status==='Completed'?'':detail.slice(0,250));
  await c.storageState({path:'evidence/practice-worker-'+worker+'.json',indexedDB:true});
  // Reopen the workspace if a previous attempt leaves a dialog open.
  if((await p.locator('body').innerText()).includes('Campaign atlas')){
   await p.keyboard.press('Escape');
  }
 }
 await c.close();
};
try{await Promise.all(Array.from({length:workers},(_,i)=>runWorker(i+1)));}finally{await b.close();}
