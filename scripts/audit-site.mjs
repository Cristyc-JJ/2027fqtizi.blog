import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const DOCS_DIR = path.join(ROOT, 'docs')
const DIST_DIR = path.join(DOCS_DIR, '.vitepress', 'dist')

const CATEGORY_DIRS = [
  'guide',
  'clients',
  'subscription',
  'troubleshooting',
  'ai-streaming',
  'recommendations',
  'security'
]

function countEffectiveChineseChars(text) {
  const withoutFrontmatter = text.replace(/^---[\s\S]*?---\s*/, '')
  const withoutCode = withoutFrontmatter.replace(/```[\s\S]*?```/g, '')
  const cjkMatches = withoutCode.match(/[\u4e00-\u9fff]/g) || []
  return cjkMatches.length
}

function getAllFiles(dir, ext = '.md') {
  if (!fs.existsSync(dir)) return []
  const out = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === '.vitepress' || entry.name === 'node_modules') continue
      out.push(...getAllFiles(full, ext))
    } else if (entry.name.endsWith(ext)) {
      out.push(full)
    }
  }
  return out
}

const report = {
  totalMarkdownFiles: 0,
  totalArticles: 0,
  categoryCounts: {},
  categoryCharTotals: {},
  totalEffectiveChineseChars: 0,
  avgCharsPerArticle: 0,
  brandPages: 0,
  jctjLeakCount: 0,
  jctjLeaks: [],
  missingFrontmatter: [],
  logos: { ai: 0, clients: 0 },
  dist: {
    exists: fs.existsSync(DIST_DIR),
    htmlFiles: 0,
    hasSitemap: false,
    hasRobots: false,
    hasHtaccess: false,
    has404: false
  }
}

const mdFiles = getAllFiles(DOCS_DIR, '.md')
report.totalMarkdownFiles = mdFiles.length

for (const file of mdFiles) {
  const rel = path.relative(DOCS_DIR, file).replace(/\\/g, '/')
  const content = fs.readFileSync(file, 'utf-8')

  if (content.includes('jctj.cc')) {
    report.jctjLeakCount++
    report.jctjLeaks.push(rel)
  }

  if (!content.startsWith('---')) {
    report.missingFrontmatter.push(rel)
  }

  const parts = rel.split('/')
  const dir = parts[0]
  const isIndex = parts[parts.length - 1] === 'index.md'

  if (CATEGORY_DIRS.includes(dir) && !isIndex) {
    report.totalArticles++
    report.categoryCounts[dir] = (report.categoryCounts[dir] || 0) + 1
    const chars = countEffectiveChineseChars(content)
    report.categoryCharTotals[dir] = (report.categoryCharTotals[dir] || 0) + chars
    report.totalEffectiveChineseChars += chars
  }

  if (dir === 'brands' && !isIndex) {
    report.brandPages++
  }
}

report.avgCharsPerArticle =
  report.totalArticles > 0
    ? Math.round(report.totalEffectiveChineseChars / report.totalArticles)
    : 0

// Check logos
const aiLogoDir = path.join(DOCS_DIR, 'public', 'images', 'logos', 'ai')
const clientLogoDir = path.join(DOCS_DIR, 'public', 'images', 'logos', 'clients')
report.logos.ai = fs.existsSync(aiLogoDir) ? fs.readdirSync(aiLogoDir).length : 0
report.logos.clients = fs.existsSync(clientLogoDir) ? fs.readdirSync(clientLogoDir).length : 0

// Check built output
if (report.dist.exists) {
  const htmlFiles = getAllFiles(DIST_DIR, '.html')
  report.dist.htmlFiles = htmlFiles.length
  report.dist.hasSitemap = fs.existsSync(path.join(DIST_DIR, 'sitemap.xml'))
  report.dist.hasRobots = fs.existsSync(path.join(DIST_DIR, 'robots.txt'))
  report.dist.hasHtaccess = fs.existsSync(path.join(DIST_DIR, '.htaccess'))
  report.dist.has404 = fs.existsSync(path.join(DIST_DIR, '404.html'))
}

console.log(JSON.stringify(report, null, 2))
