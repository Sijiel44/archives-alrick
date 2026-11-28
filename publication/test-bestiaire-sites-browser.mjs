import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
const base=process.argv[2]??'https://chroniques-entre-rives-studio.adaptableclove.chatgpt.site',output=path.resolve('artifacts/bestiaire-sites-recette')
await fs.mkdir(output,{recursive:true})
const lots=await Promise.all(['009','010'].map(n=>fs.readFile(`docs/bestiaire/BEST_ER_${n}_SITES/lot-v0.1.json`,'utf8').then(JSON.parse)))
const entries=lots.flatMap(l=>l.entries)
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true})
const page=await browser.newPage();const errors=[],bad=[]
page.on('pageerror',e=>errors.push(e.message))
page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))bad.push({url:r.url(),status:r.status()})})
page.setDefaultTimeout(12000)
const result={status:'passed',base,desktopEntries:[],mobileEntries:[],errors,badResponses:bad}
async function library(q=''){
 await page.goto(base+'/bibliotheque?category=bestiaire'+(q?'&q='+encodeURIComponent(q):''))
 await page.locator('#cards article').first().waitFor()
}
async function read(e,width){
 await library(e.id)
 assert.equal(await page.locator('#cards article').count(),1)
 assert((await page.locator('#cards article small').textContent()).includes('non canonique'))
 await page.locator('#cards article img').evaluate(i=>i.decode())
 await page.locator('#cards article a').first().click()
 await page.locator('#archive-dialog[open]').waitFor()
 await page.waitForFunction(title=>document.querySelector('#archive-dialog .public-article-body')?.textContent.includes(title),e.quests.at(-1).title)
 assert.equal(await page.locator('#archive-dialog .archive-reader-status').textContent(),'Proposition · non canonique · sans profil 5d6')
 const image=page.locator('#archive-dialog .archive-reader-art img')
 await image.evaluate(i=>i.decode())
 assert((await image.getAttribute('src')).includes(e.id+'.webp'))
 assert(await page.locator('#archive-dialog').evaluate(e=>e.scrollWidth<=e.clientWidth+1))
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 if(e.id==='BEST-ER-010-059')assert((await page.locator('#archive-dialog .archive-reader-notice').textContent()).includes('variante'))
 if(['BEST-ER-009-043','BEST-ER-010-059','BEST-ER-010-061'].includes(e.id))await page.screenshot({path:path.join(output,`fiche-${e.id}-${width}.png`)})
 await page.locator('#archive-close').click()
 await page.waitForURL(/\/bibliotheque(?:\.html)?\?/)
 await page.waitForFunction(id=>document.querySelector('#search')?.value===id,e.id)
 assert.equal(await page.locator('#search').inputValue(),e.id)
 assert.equal(await page.locator('#category').inputValue(),'bestiaire')
}
try{
 await page.setViewportSize({width:1365,height:900});await library()
 assert((await page.locator('#count').textContent()).includes('69 fiches'))
 assert(await page.locator('#bestiary-proposal-note').isVisible())
 for(const id of ['009','010']){await page.locator('#search').fill('BEST-ER-'+id);assert.equal(await page.locator('#cards article').count(),10)}
 await page.locator('#search').fill('');await page.locator('#recherche').scrollIntoViewIfNeeded()
 await page.screenshot({path:path.join(output,'bibliotheque-1365.png')})
 for(const e of entries){await read(e,1365);result.desktopEntries.push(e.id)}
 await library('ESP-ER-009');assert.equal(await page.locator('#cards article').count(),1);assert.equal(await page.locator('#cards article a').count(),2)
 assert((await page.locator('#cards article small').first().textContent()).includes('validé'))
 await page.goto(base+'/bibliotheque?category=bestiaire&q=BEST-ER-010&usage=game');await page.locator('#empty:not([hidden])').waitFor()
 await page.setViewportSize({width:390,height:900});await library('BEST-ER-010')
 await page.locator('#recherche').scrollIntoViewIfNeeded();await page.screenshot({path:path.join(output,'bibliotheque-390.png')})
 for(const id of ['BEST-ER-009-043','BEST-ER-010-059','BEST-ER-010-061']){const e=entries.find(e=>e.id===id);await read(e,390);result.mobileEntries.push(id)}
 await library();await page.locator('#search').fill('nacreuse siphons');assert.equal(await page.locator('#cards article').count(),1)
 await page.locator('#search').fill('ZZZINCONNU');assert(await page.locator('#empty').isVisible())
 await page.locator('#empty-reset').click();assert.equal(await page.locator('#category').inputValue(),'')
 assert.deepEqual(errors,[]);assert.deepEqual(bad,[])
 await fs.writeFile(path.join(output,'resultat.json'),JSON.stringify(result,null,2)+'\n')
 console.log(JSON.stringify({result:'OK',desktop:result.desktopEntries.length,mobile:result.mobileEntries.length,statuses:'propositions',bestiaryCards:69,canonicalPreserved:true,returnFilters:true,images:true,noOverflow:true,errors:0}))
}finally{await browser.close()}
