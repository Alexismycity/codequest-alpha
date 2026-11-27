import {chromium} from 'playwright';
import fs from 'node:fs';
const [r,n,code]=process.argv.slice(2);
const b=await chromium.launch({channel:'chrome',headless:true});
const ctx=await b.newContext({viewport:{width:1440,height:1000},storageState:'evidence/campaign-test-profile.json'});
const p=await ctx.newPage();
const log=(...a)=>{console.log(...a);fs.appendFileSync('evidence/session.log',a.join(' ')+'\n')};
p.on('pageerror',e=>log('PAGEERROR',e.message));
p.on('requestfailed',r=>log('REQUESTFAILED',r.url(),r.failure()?.errorText));
const body=()=>p.locator('body').innerText();
const click=name=>p.getByRole('button',{name,exact:true}).click();
try {
 await p.goto(process.env.QA_URL||'https://alexismycity.github.io/codequest-alpha/');
 await p.getByRole('button',{name:'Run code'}).waitFor();
 await p.waitForFunction(m=>document.body.innerText.includes(m),'MISSION '+String(n).padStart(2,'0'),{timeout:15000});
 await p.getByRole('textbox',{name:/code editor/i}).waitFor();
 await p.waitForTimeout(500);
 const before=await body();
 if(!before.includes('MISSION '+String(n).padStart(2,'0')))throw new Error('Unexpected mission: '+before.slice(0,500));
 await p.getByLabel('Playback speed').focus();
 await p.keyboard.press('End');
 const e=p.getByRole('textbox',{name:/code editor/i});
 await e.click();
 await p.keyboard.press('Meta+a');
 await p.keyboard.insertText(code);
 log('CODE',JSON.stringify(code));
 await click('Submit');
 await p.waitForTimeout(1000);
 const initial=await body();
 fs.appendFileSync('evidence/session.log',initial+'\n');
 await p.getByText('Mission complete',{exact:true}).waitFor({timeout:45000});
 const shot='evidence/realm-'+r+'-level-'+String(n).padStart(2,'0')+'-result.png';
 await p.screenshot({path:shot,fullPage:true});
 fs.appendFileSync('evidence/session.log',(await body())+'\n');
 await ctx.storageState({path:'evidence/campaign-test-profile.json',indexedDB:true});
 if(await p.getByRole('button',{name:'Continue campaign',exact:true}).count()){
   await click('Continue campaign');await p.waitForTimeout(400);
   await ctx.storageState({path:'evidence/campaign-test-profile.json',indexedDB:true});
 }
 log('VERIFIED',r,n,shot);
 log(await body());
} catch(e){
 log('ERROR',e.message);
 log(await body());
 await p.screenshot({path:'evidence/realm-'+r+'-level-'+String(n).padStart(2,'0')+'-attempt-'+Date.now()+'.png',fullPage:true});
 process.exitCode=1;
} finally {await b.close()}
