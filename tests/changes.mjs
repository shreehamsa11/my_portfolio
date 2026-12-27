import {chromium} from "playwright";
import assert from 'node:assert/strict'
const b=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/chromium',args:['--no-sandbox']})
try{
 const p=await b.newPage({baseURL:'http://localhost:3000'})
 for(const width of [390,1440]){
 await p.setViewportSize({width,height:900})
 for(const route of ['/','/about','/womens-health','/womens-health/pcos','/articles','/ai-projects','/research']){
 const r=await p.goto(route)
 assert.equal(r.status(),200)
 await p.evaluate(()=>document.fonts.ready)
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
 const copy=await p.locator('body').innerText()
 assert(!/112|One case cannot|Please confirm service|Preparing for a period pain consultation/.test(copy))
 if(route==='/') {assert(copy.includes('Ayurvedic OB-GYN specialist'));await p.locator('.brand img').evaluate(img=>img.decode())}
 if(route==='/about')assert(copy.includes('My Journey in Medicine')&&copy.includes('Listen')&&copy.includes('Innovating with purpose.'))
 if(route==='/womens-health'){assert.equal(await p.locator('article').count(),13);assert.equal(await p.locator('article details').count(),0);assert.equal(await p.locator('article a').count(),13)}
 if(route.endsWith('pcos'))assert(copy.includes('Artava')&&!copy.includes('Dinacharya'))
 if(route==='/articles')assert.equal(await p.locator('article').count(),0)
 if(route==='/ai-projects')assert((await p.locator('article').first().innerText()).includes('Menstrual health'))
 if(route==='/'||route==='/about')await p.screenshot({path:'/tmp/change'+width+(route==='/'?'home':'bio')+'.jpg'})
 console.log(width,route,'OK')
 }
 }
}finally{await b.close()}
