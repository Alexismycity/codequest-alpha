import {chromium} from 'playwright';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const url='https://alexismycity.github.io/codequest-alpha/';
const row=JSON.parse(fs.readFileSync('evidence/practice-manifest.json'))[0];
const browser=await chromium.launch({channel:'chrome',headless:true});
const context=await browser.newContext({viewport:{width:1440,height:1000},storageState:'evidence/campaign-test-profile.json'});
const page=await context.newPage();
const results=[];
try {
 await page.goto(url); await page.waitForFunction(()=>document.body.innerText.includes('5475 XP'));
 await page.getByRole('navigation',{name:'Primary navigation'}).getByRole('button',{name:'Campaign',exact:true}).click();
 await page.getByRole('button',{name:/Realm II Frontier/i}).click();
 await page.getByRole('button',{name:'practice',exact:true}).click();
 await page.getByText(row.name,{exact:true}).click();
 await page.waitForFunction(n=>!document.body.innerText.includes('Campaign atlas')&&document.body.innerText.includes(n),row.name);
 await page.getByLabel('Playback speed').focus();await page.keyboard.press('End');
 for(const [name,code,expected,xp] of [
  ['missing dispatch',row.storyCode,'incomplete',5475],
  ['incorrect dispatch','hero.say({"dispatch": -99999})\n'+row.storyCode,'incomplete',5475],
  ['alternate valid dispatch','d = hero.getData()["dispatch"]\nvalue = sum(1 for x in d["readings"] if x >= d["threshold"])\nhero.say({"dispatch": value})\n'+row.storyCode,'complete',5510]
 ]){
  try{
   await page.getByRole('textbox',{name:/code editor/i}).click();await page.keyboard.press('Meta+a');await page.keyboard.insertText(code);
   await page.getByRole('button',{name:'Submit',exact:true}).click();
   await page.waitForFunction(()=>{const s=document.body.innerText;return s.includes('Mission complete\n')||s.includes('Code error on line')||s.includes('Mission incomplete')||s.includes('Mission failed')},{},{timeout:30000});
   const detail=await page.locator('body').innerText();
   const complete=detail.includes('Mission complete\n');
   const correct=(expected==='complete'&&complete&&detail.includes('All mission objectives complete.'))||(expected==='incomplete'&&!complete&&/Mission incomplete|Mission failed/.test(detail));
   const reward=detail.includes(xp+' XP');
   results.push({name,status:correct&&reward?'pass':'fail',expected,code,detail});
  }catch(e){results.push({name,status:'error',code,detail:String(e)+'\n'+await page.locator('body').innerText()});}
  await page.screenshot({path:'evidence/practice-'+name.replaceAll(' ','-')+'.png',fullPage:true});
 }
 await page.setViewportSize({width:390,height:844});
 const overflow=await page.evaluate(()=>[...document.querySelectorAll('button')].filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>({text:e.innerText,aria:e.getAttribute('aria-label'),right:e.getBoundingClientRect().right,outer:e.outerHTML.slice(0,600)})));
 results.push({name:'mobile overflowing button',status:'diagnostic',overflow});
}finally{fs.writeFileSync('evidence/practice-negative.json',JSON.stringify(results,null,2));console.log(results.map(({name,status,overflow})=>({name,status,overflow})));await browser.close();}
