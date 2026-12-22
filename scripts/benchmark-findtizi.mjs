import fs from 'node:fs'
import path from 'node:path'

const SCRATCH = 'C:/Users/Administrator/.gemini/antigravity/brain/9ba41109-b17f-4f09-934b-e0145f608510/scratch'
fs.mkdirSync(SCRATCH, { recursive: true })

try {
  const r = await fetch('https://findtizi.co/', {
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
  })
  const html = await r.text()
  fs.writeFileSync(path.join(SCRATCH, 'findtizi.html'), html, 'utf-8')
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() || ''
  const desc = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i)?.[1] || ''
  const kw = html.match(/<meta[^>]+name=["']keywords["'][^>]+content=["']([^"']+)["']/i)?.[1] || ''
  const h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => m[1].replace(/<[^>]+>/g,'').trim())
  const h2 = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => m[1].replace(/<[^>]+>/g,'').trim())
  const schemas = [...html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map(m => {
    try {
      const j = JSON.parse(m[1])
      return j['@type'] || (j['@graph'] ? j['@graph'].map(g => g['@type']).join(',') : 'unknown')
    } catch { return 'parse-err' }
  })
  const navLinks = [...html.matchAll(/<nav[\s\S]*?<\/nav>/gi)].flatMap(n =>
    [...n[0].matchAll(/<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)].map(a => `${a[2].replace(/<[^>]+>/g,'').trim()} -> ${a[1]}`)
  ).slice(0, 20)
  console.log(JSON.stringify({ status: r.status, length: html.length, title, desc, kw, h1, h2: h2.slice(0, 15), schemas, navLinks }, null, 2))
} catch (e) {
  console.log('ERR:', String(e))
}
