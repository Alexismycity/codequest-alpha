import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const url=process.env.QA_URL||'https://alexismycity.github.io/codequest-alpha/';
const tag=process.env.QA_TAG||'deployed';
const b=await chromium.launch({channel:'chrome'});
const ctx=await b.newContext({viewport:{width:1440,height:1000}});
const p=await ctx.newPage();
const results=[], errors=[];
p.on('pageerror',e=>errors.push(e.message));
const button=(name,page=p)=>page.getByRole('button',{name,exact:true});
const body=(page=p)=>page.locator('body').innerText();
const edit=async(code,page=p)=>{
  await page.getByRole('textbox',{name:/code editor/i}).click();
  await page.keyboard.press('Meta+a');
  await page.keyboard.insertText(code);
};
const waitReady=async(page=p)=>button('Run code',page).waitFor({timeout:15000});
const test=async(name,fn)=>{
  try{results.push({name,status:'pass',detail:await fn()});}
  catch(e){results.push({name,status:'fail',detail:String(e)});}
  finally{
    console.log(JSON.stringify(results.at(-1)));
    fs.writeFileSync('evidence/'+tag+'-stress.json',JSON.stringify({url,results,errors},null,2));
  }
};
const right=Array(3).fill('hero.moveRight()').join('\n');
try{
  await p.goto(url);await waitReady();
  await test('invalid argument recovers',async()=>{
    await edit('hero.moveXY("wrong", None)');await button('Run code').click();await waitReady();
    const s=await body();assert.match(s,/Code error|Mission incomplete/);assert.match(s,/0 XP/);return s.slice(-1000);
  });
  await test('long but bounded submission',async()=>{
    await edit('# test comment\n'.repeat(500)+right);await button('Run code').click();await waitReady();
    const s=await body();assert.match(s,/All mission objectives complete/);assert.match(s,/0 XP/);return '500 comment lines and three movement calls completed without reward';
  });
  await test('rapid submit once',async()=>{
    await edit(right);await button('Submit').dblclick();await waitReady();
    const s=await body();assert.match(s,/75 XP/);assert.match(s,/Mission complete/);return 'One reward after double click';
  });
  await test('two tabs and refresh preserve earned XP',async()=>{
    const q=await ctx.newPage();await q.goto(url);await waitReady(q);
    assert.match(await body(q),/75 XP/);
    await p.reload();await waitReady();assert.match(await body(),/75 XP/);
    await q.close();return 'New tab and original refreshed tab both show 75 XP';
  });
  await test('stop and rerun',async()=>{
    await button('Campaign map').click();await p.getByRole('button',{name:/The Crooked Stair/}).click();
    const solution=['hero.moveUp()','hero.moveUp()','hero.moveRight()','hero.moveRight()','hero.moveRight()','hero.moveDown()','hero.moveDown()'].join('\n');
    await edit(solution);await button('Run code').click();
    await button('Stop').waitFor({timeout:8000});await button('Stop').click();
    await waitReady();assert.match(await body(),/75 XP/);
    await button('Run code').click();await waitReady();assert.match(await body(),/All mission objectives complete/);
    return 'Stop restored Run code, replay could be rerun without granting XP';
  });
  await test('reload during submission replay',async()=>{
    await button('Submit').click();await p.waitForFunction(()=>document.body.innerText.includes('150 XP'),{},{timeout:20000});const replayWasActive=await button('Stop').isVisible();await p.reload();await p.waitForFunction(()=>document.body.innerText.includes('150 XP'),{},{timeout:15000});await waitReady();
    const s=await body();assert.match(s,/150 XP/);return 'Confirmed 150 XP persisted after reload; replay active at confirmation: '+replayWasActive;
  });
  await test('mobile overflow diagnostic',async()=>{
    await p.setViewportSize({width:390,height:844});
    const d=await p.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('body *')].map(e=>({tag:e.tagName,cls:typeof e.className==='string'?e.className:'',right:Math.round(e.getBoundingClientRect().right),width:Math.round(e.getBoundingClientRect().width)})).filter(x=>x.right>innerWidth+1&&x.width>0).slice(0,20)}));
    await p.screenshot({path:'evidence/'+tag+'-mobile-overflow.png',fullPage:true});assert.ok(d.scrollWidth<=d.width+1,JSON.stringify(d));return d;
  });
  await test('missing save starts fresh in isolated profile',async()=>{
    const fresh=await b.newContext();const q=await fresh.newPage();await q.goto(url);await waitReady(q);assert.match(await body(q),/0 XP/);await fresh.close();return 'No saved progression yields fresh First Light';
  });
  await test('save mechanism inventory',async()=>{
    const d=await p.evaluate(async()=>({localStorageKeys:Object.keys(localStorage),indexedDB:await indexedDB.databases()}));return d;
  });
}finally{
  await b.close();fs.writeFileSync('evidence/'+tag+'-stress.json',JSON.stringify({url,results,errors},null,2));if(results.some(r=>r.status==='fail'))process.exitCode=1;
}
