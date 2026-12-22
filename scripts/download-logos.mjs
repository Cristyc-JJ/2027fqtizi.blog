import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const AI_DIR = path.join(ROOT, 'docs', 'public', 'images', 'logos', 'ai')
const CLIENT_DIR = path.join(ROOT, 'docs', 'public', 'images', 'logos', 'clients')

fs.mkdirSync(AI_DIR, { recursive: true })
fs.mkdirSync(CLIENT_DIR, { recursive: true })

const assets = [
  // Core AI logos (from user's own asset library)
  { url: 'https://jctj.cc/images/ai/chatgpt.svg', dest: path.join(AI_DIR, 'chatgpt.svg') },
  { url: 'https://jctj.cc/images/ai/claude.svg', dest: path.join(AI_DIR, 'claude.svg') },
  { url: 'https://jctj.cc/images/ai/gemini.svg', dest: path.join(AI_DIR, 'gemini.svg') },
  { url: 'https://jctj.cc/images/ai/deepseek.svg', dest: path.join(AI_DIR, 'deepseek.svg') },
  { url: 'https://jctj.cc/images/ai/grok.svg', dest: path.join(AI_DIR, 'grok.svg') },
  { url: 'https://jctj.cc/images/ai/perplexity.svg', dest: path.join(AI_DIR, 'perplexity.svg') },
  { url: 'https://jctj.cc/images/ai/qwen.svg', dest: path.join(AI_DIR, 'qwen.svg') },
  { url: 'https://jctj.cc/images/ai/kimi.svg', dest: path.join(AI_DIR, 'kimi.svg') },
  { url: 'https://jctj.cc/images/ai/poe.svg', dest: path.join(AI_DIR, 'poe.svg') },
  { url: 'https://jctj.cc/images/ai/manus.svg', dest: path.join(AI_DIR, 'manus.svg') },
  { url: 'https://jctj.cc/images/ai/cursor.svg', dest: path.join(AI_DIR, 'cursor.svg') },
  { url: 'https://jctj.cc/images/ai/windsurf.svg', dest: path.join(AI_DIR, 'windsurf.svg') },
  { url: 'https://jctj.cc/images/ai/github-copilot.svg', dest: path.join(AI_DIR, 'github-copilot.svg') },
  { url: 'https://jctj.cc/images/ai/claude-code.svg', dest: path.join(AI_DIR, 'claude-code.svg') },
  { url: 'https://jctj.cc/images/ai/openai-codex.svg', dest: path.join(AI_DIR, 'openai-codex.svg') },
  { url: 'https://jctj.cc/images/ai/gemini-cli.svg', dest: path.join(AI_DIR, 'gemini-cli.svg') },
  { url: 'https://jctj.cc/images/ai/midjourney.svg', dest: path.join(AI_DIR, 'midjourney.svg') },
  { url: 'https://jctj.cc/images/ai/runway.svg', dest: path.join(AI_DIR, 'runway.svg') },
  { url: 'https://jctj.cc/images/ai/suno.svg', dest: path.join(AI_DIR, 'suno.svg') },
  { url: 'https://jctj.cc/images/ai/elevenlabs.svg', dest: path.join(AI_DIR, 'elevenlabs.svg') },
  { url: 'https://jctj.cc/images/ai/notion-ai.svg', dest: path.join(AI_DIR, 'notion-ai.svg') },

  // Client logos (from user's own asset library)
  { url: 'https://jctj.cc/images/clients/verge.png', dest: path.join(CLIENT_DIR, 'clash-verge-rev.png') },
  { url: 'https://jctj.cc/images/clients/shadowrocket.jpg', dest: path.join(CLIENT_DIR, 'shadowrocket.jpg') },
  { url: 'https://jctj.cc/images/clients/v2rayn.png', dest: path.join(CLIENT_DIR, 'v2rayn.png') },
  { url: 'https://jctj.cc/images/clients/v2rayng.png', dest: path.join(CLIENT_DIR, 'v2rayng.png') },
  { url: 'https://jctj.cc/images/clients/meta.png', dest: path.join(CLIENT_DIR, 'clash-meta-android.png') },
  { url: 'https://jctj.cc/images/clients/flclash.webp', dest: path.join(CLIENT_DIR, 'flclash.webp') },
  { url: 'https://jctj.cc/images/clients/karing.jpg', dest: path.join(CLIENT_DIR, 'karing.jpg') },
  { url: 'https://jctj.cc/images/clients/hiddify.jpg', dest: path.join(CLIENT_DIR, 'hiddify.jpg') },
  { url: 'https://jctj.cc/images/clients/sfa.png', dest: path.join(CLIENT_DIR, 'sing-box.png') },
  { url: 'https://jctj.cc/images/clients/clashmi.jpg', dest: path.join(CLIENT_DIR, 'clashmi.jpg') }
]

async function run() {
  const results = { ok: 0, fail: 0, failed: [] }
  for (const item of assets) {
    try {
      const res = await fetch(item.url, {
        headers: { 'User-Agent': 'Mozilla/5.0' }
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      if (buf.length === 0) throw new Error('Empty response')
      fs.writeFileSync(item.dest, buf)
      results.ok++
      console.log(`OK  ${path.basename(item.dest)} (${buf.length} bytes)`)
    } catch (err) {
      results.fail++
      results.failed.push({ file: path.basename(item.dest), url: item.url, error: String(err) })
      console.log(`ERR ${path.basename(item.dest)}: ${err}`)
    }
  }
  console.log(`\nSummary: ${results.ok} downloaded, ${results.fail} failed.`)
}

run()
