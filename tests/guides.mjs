import assert from 'node:assert/strict'
const origin = process.env.BASE_URL || 'http://localhost:3000'
async function main(path) {
  const response = await fetch(origin + path)
  assert.equal(response.status, 200, path)
  const html = await response.text()
  assert.doesNotMatch(html, /NHS patient information|nhs\.uk|Learn more/i)
  return html.split('<main')[1].split('</main>')[0]
}
for (const [base, count] of [['womens-health',13],['ayurveda',7]]) {
  const listing = await main('/'+base)
  const cards = listing.match(/<article[\s\S]*?<\/article>/g) || []
  assert.equal(cards.length,count)
  const paths = new Set()
  for (const card of cards) {
    assert.equal(card.match(/<a /g)?.length,1)
    assert.doesNotMatch(card,/<details|<button/)
    assert.match(card,/>Read more/)
    const path = card.match(/href="([^"]+)"/)[1]
    assert(path.startsWith('/'+base+'/'))
    paths.add(path)
    const page=await main(path)
    assert.equal(page.match(/<p>/g)?.length,1,path)
    if(base==='ayurveda') assert.doesNotMatch(page,/assessment|clinician|examination|<small>/i)
  }
  assert.equal(paths.size,count)
  console.log(base, count, 'cards and destinations passed')
}
const home = await main('/')
assert.doesNotMatch(home,/<details/)
assert.match(await main('/research/yoni-arshas'),/jaims.in/)
console.log('Home and research passed')
