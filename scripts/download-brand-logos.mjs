import fs from 'node:fs'
import path from 'node:path'

const DEST_DIR = path.join(process.cwd(), 'docs', 'public', 'images', 'logos', 'brands')
fs.mkdirSync(DEST_DIR, { recursive: true })

const logos = [
  { slug: 'edgenova', url: 'https://jichangssr.vip/images/brands/edgenova.webp', fallback: 'https://fanqiangjichang.cc/images/brands/bianyuanjiedian.webp' },
  { slug: 'jilianyun', url: 'https://jichangssr.vip/images/brands/jiliancloud.webp', fallback: 'https://fanqiangjichang.cc/images/brands/jilianyun.webp' },
  { slug: 'guangnianti', url: 'https://jichangssr.vip/images/brands/lightyear.webp', fallback: 'https://fanqiangjichang.cc/images/brands/guangnianti.webp' },
  { slug: 'sujie', url: 'https://jichangssr.vip/images/brands/speedworld.webp', fallback: 'https://fanqiangjichang.cc/images/brands/sujie.webp' },
  { slug: 'kuaili', url: 'https://jichangssr.vip/images/brands/kuaili.webp', fallback: 'https://fanqiangjichang.cc/images/brands/kuaili.webp' },
  { slug: 'kexinyun', url: 'https://jichangssr.vip/images/brands/kosing.webp', fallback: 'https://fanqiangjichang.cc/images/brands/kexinyun.webp' },
  { slug: 'yunjiexian', url: 'https://jichangssr.vip/images/brands/yunjiexian.webp', fallback: 'https://fanqiangjichang.cc/images/brands/yunjiexian.webp' },
  { slug: 'dalaoyun', url: 'https://jichangssr.vip/images/brands/dalaoyun.webp', fallback: 'https://fanqiangjichang.cc/images/brands/dalaoyun.webp' },
  { slug: 'huanqiuti', url: 'https://jichangssr.vip/images/brands/huanqiuti.webp', fallback: 'https://fanqiangjichang.cc/images/brands/huanqiuti.webp' },
  { slug: 'shandianshu', url: 'https://jichangssr.vip/images/brands/shandianshu.webp', fallback: 'https://fanqiangjichang.cc/images/brands/shandianshu.webp' },
  { slug: 'liulianyun', url: 'https://jichangssr.vip/images/brands/liulianyun.webp', fallback: 'https://fanqiangjichang.cc/images/brands/liulianyun.webp' },
  { slug: 'shenxing', url: 'https://jichangssr.vip/images/brands/shenxing.webp', fallback: 'https://fanqiangjichang.cc/images/brands/shenxingjiasu.webp' }
]

let ok = 0
for (const l of logos) {
  let saved = false
  for (const u of [l.url, l.fallback]) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' } })
      if (!r.ok) continue
      const buf = Buffer.from(await r.arrayBuffer())
      if (buf.length < 100) continue
      fs.writeFileSync(path.join(DEST_DIR, `${l.slug}.webp`), buf)
      console.log(`OK  ${l.slug}.webp (${buf.length} bytes) from ${u}`)
      ok++
      saved = true
      break
    } catch {}
  }
  if (!saved) console.log(`ERR ${l.slug}.webp`)
}
console.log(`Done: ${ok}/12 brand logos downloaded.`)
