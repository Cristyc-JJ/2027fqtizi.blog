import fs from 'node:fs'

for (const p of ['docs/.vitepress/dist/index.html', 'docs/.vitepress/dist/brands/index.html', 'docs/.vitepress/dist/recommendations/2027-ladder-buying-guide.html']) {
  const html = fs.readFileSync(p, 'utf-8')
  const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  const g = m ? JSON.parse(m[1])['@graph'].map((x) => x['@type']) : []
  console.log(p, '=> JSON-LD:', g.join(', '))
}

const sm = fs.readFileSync('docs/.vitepress/dist/sitemap.xml', 'utf-8')
console.log('sitemap URLs:', (sm.match(/<loc>/g) || []).length, 'priority:', (sm.match(/<priority>/g) || []).length, 'changefreq:', (sm.match(/<changefreq>/g) || []).length)
