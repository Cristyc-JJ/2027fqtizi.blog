import fs from 'node:fs'
import path from 'node:path'

const HOST = '2027fqtizi.blog'
const KEY = 'c3727405792647f2b16d98ba3fb4ac8b'
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`
const SITEMAP_PATH = path.join(process.cwd(), 'docs', '.vitepress', 'dist', 'sitemap.xml')

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('Missing sitemap.xml. Run npm run build first.')
  process.exit(1)
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf-8')
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())

console.log(`Loaded ${urlList.length} URLs from sitemap.xml`)
console.log(`Verifying key file live at ${KEY_LOCATION} ...`)

try {
  const keyRes = await fetch(KEY_LOCATION, { headers: { 'User-Agent': 'IndexNow-Verifier/1.0' } })
  const keyBody = (await keyRes.text()).trim()
  console.log(`Live key check: HTTP ${keyRes.status}, matches=${keyBody === KEY}`)
  if (!keyRes.ok || keyBody !== KEY) {
    console.warn('Key file is not yet live or does not match. Wait for Cloudflare Pages deployment to finish, then re-run: node scripts/submit-indexnow.mjs')
  }
} catch (err) {
  console.warn(`Live key check failed: ${err}`)
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
})

const text = await res.text()
console.log(`IndexNow API response: HTTP ${res.status} ${res.statusText}`)
if (text) console.log(`Response body: ${text}`)
