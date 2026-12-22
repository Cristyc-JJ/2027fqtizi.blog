import fs from 'node:fs'
import path from 'node:path'

const SCRATCH = 'C:/Users/Administrator/.gemini/antigravity/brain/9ba41109-b17f-4f09-934b-e0145f608510/scratch'
fs.mkdirSync(SCRATCH, { recursive: true })

async function fetchSite(name, url) {
  try {
    const r = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36'
      }
    })
    const html = await r.text()
    const outPath = path.join(SCRATCH, `${name}.html`)
    fs.writeFileSync(outPath, html, 'utf-8')
    console.log(`\n=== ${name}: ${url} (HTTP ${r.status}, ${html.length} chars) ===`)

    // Extract img srcs
    const imgSet = new Set()
    for (const m of html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)) {
      imgSet.add(m[1])
    }
    console.log(`Images (${imgSet.size}):`)
    for (const img of imgSet) console.log('  ' + img)

    // Extract internal brand links
    const linkSet = new Set()
    for (const m of html.matchAll(/<a[^>]+href=["']([^"']*(?:brand|jichang|review|airport|edgenova|jilian|guangnian|sujie|kuaili|kexin|yunjie|dalao|huanqiu|shandian|liulian|shenxing)[^"']*)["']/gi)) {
      linkSet.add(m[1])
    }
    console.log(`Candidate Brand Links (${linkSet.size}):`)
    for (const l of [...linkSet].slice(0, 30)) console.log('  ' + l)

    // Save stripped text for inspection
    const text = html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<[^>]+>/g, '\n')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n\s*\n+/g, '\n')
      .trim()
    fs.writeFileSync(path.join(SCRATCH, `${name}.txt`), text, 'utf-8')
    console.log(`Saved text summary: ${text.length} chars -> ${name}.txt`)
  } catch (err) {
    console.log(`ERR ${name}: ${err}`)
  }
}

await fetchSite('fanqiangjichang', 'https://fanqiangjichang.cc/')
await fetchSite('jichangssr', 'https://jichangssr.vip/')
