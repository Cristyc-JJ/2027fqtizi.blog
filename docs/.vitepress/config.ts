import { defineConfig, type HeadConfig } from 'vitepress'
import { NAV_ITEMS, SIDEBAR_CONFIG } from './data/navigation'
import { BRANDS } from './data/brands'
import { HOME_FAQS } from './data/faq'

const SITE_URL = 'https://2027fqtizi.blog'
const SITE_NAME = '2027翻墙梯子研究所'

// Algolia DocSearch 环境变量配置接口
// 部署时同时提供 ALGOLIA_APP_ID / ALGOLIA_API_KEY / ALGOLIA_INDEX_NAME 三个环境变量自动启用 Algolia DocSearch；
// 未提供时默认回退到 VitePress 内置本地全文索引搜索。
const ALGOLIA_APP_ID = process.env.ALGOLIA_APP_ID
const ALGOLIA_API_KEY = process.env.ALGOLIA_API_KEY
const ALGOLIA_INDEX_NAME = process.env.ALGOLIA_INDEX_NAME
const hasAlgolia = Boolean(ALGOLIA_APP_ID && ALGOLIA_API_KEY && ALGOLIA_INDEX_NAME)

const CATEGORY_INDEXES = new Set([
  'guide/',
  'clients/',
  'subscription/',
  'troubleshooting/',
  'ai-streaming/',
  'recommendations/',
  'security/',
  'ai/',
  'faq/'
])

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: ':title｜2027翻墙梯子研究所',
  description: '2027梯子推荐、12家翻墙机场排行榜、套餐价格与年付折算比较、Clash/Shadowrocket/V2RayN客户端教程、AI工具网络指南与70篇深度科普。',
  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: SITE_URL,
    transformItems(items) {
      return items
        .filter((item) => !item.url.includes('404'))
        .map((item) => {
          let priority = 0.78
          let changefreq: 'daily' | 'weekly' | 'monthly' = 'monthly'
          if (item.url === '' || item.url === '/') {
            priority = 1.0
            changefreq = 'weekly'
          } else if (item.url.startsWith('brands/')) {
            priority = item.url === 'brands/' ? 0.95 : 0.88
            changefreq = 'weekly'
          } else if (CATEGORY_INDEXES.has(item.url)) {
            priority = 0.86
            changefreq = 'weekly'
          }
          return {
            ...item,
            priority,
            changefreq
          }
        })
    }
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#F8F7F3' }],
    ['meta', { name: 'robots', content: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1' }],
    ['meta', { name: 'author', content: SITE_NAME }],
    ['meta', { name: 'keywords', content: '梯子推荐,2027梯子推荐,翻墙梯子,翻墙机场推荐,梯子排行榜,机场推荐,边缘节点,Clash Verge Rev教程,Shadowrocket小火箭教程,V2RayN教程,ChatGPT网络排查' }],
    ['meta', { name: 'format-detection', content: 'telephone=no' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/images/og-network-cover.svg` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400&family=Noto+Serif+SC:wght@400;500;600;700&display=swap'
      }
    ]
  ],

  transformHead({ pageData }) {
    const head: HeadConfig[] = []
    const canonicalPath = pageData.relativePath
      .replace(/index\.md$/, '')
      .replace(/\.md$/, '')
    const canonicalUrl = `${SITE_URL}/${canonicalPath}`.replace(/([^:]\/)\/+/g, '$1')
    const pageTitle = pageData.frontmatter.title || pageData.title || SITE_NAME
    const pageDesc =
      pageData.frontmatter.description ||
      pageData.description ||
      '2027梯子推荐与翻墙机场排行榜，提供12家品牌档案、客户端配置教程与网络故障排查指南。'

    head.push(['link', { rel: 'canonical', href: canonicalUrl }])
    head.push(['meta', { property: 'og:title', content: pageTitle }])
    head.push(['meta', { property: 'og:description', content: pageDesc }])
    head.push(['meta', { property: 'og:url', content: canonicalUrl }])
    head.push(['meta', { name: 'twitter:title', content: pageTitle }])
    head.push(['meta', { name: 'twitter:description', content: pageDesc }])

    // JSON-LD Structured Data Graph
    const jsonLdGraph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: SITE_URL,
        logo: `${SITE_URL}/favicon.svg`
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: 'zh-CN',
        publisher: { '@id': `${SITE_URL}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      }
    ]

    // ItemList Schema (12-brand ranking) on Home & /brands/
    if (canonicalPath === '' || canonicalPath === 'brands/') {
      jsonLdGraph.push({
        '@type': 'ItemList',
        name: '2027梯子推荐与翻墙机场排行榜（12家收录品牌）',
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        numberOfItems: BRANDS.length,
        itemListElement: BRANDS.map((b) => ({
          '@type': 'ListItem',
          position: b.rank,
          name: `${b.name}（${b.englishName}）`,
          url: `${SITE_URL}/brands/${b.slug}`
        }))
      })
    }

    // FAQPage Schema on Home (matches visible FaqAccordion)
    if (canonicalPath === '') {
      jsonLdGraph.push({
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer
          }
        }))
      })
    }

    // BreadcrumbList for inner pages
    if (canonicalPath) {
      const segments = canonicalPath.split('/').filter(Boolean)
      const itemListElement = [
        {
          '@type': 'ListItem',
          position: 1,
          name: '首页',
          item: `${SITE_URL}/`
        }
      ]
      let current = ''
      segments.forEach((seg, idx) => {
        current += `${seg}/`
        itemListElement.push({
          '@type': 'ListItem',
          position: idx + 2,
          name: idx === segments.length - 1 ? pageTitle : seg,
          item: `${SITE_URL}/${current}`
        })
      })
      jsonLdGraph.push({
        '@type': 'BreadcrumbList',
        itemListElement
      })
    }

    // Article schema for knowledge articles
    if (
      pageData.frontmatter.layout !== 'home' &&
      pageData.frontmatter.article !== false &&
      canonicalPath &&
      !canonicalPath.endsWith('/') &&
      pageData.frontmatter.category
    ) {
      jsonLdGraph.push({
        '@type': 'Article',
        headline: pageTitle,
        description: pageDesc,
        inLanguage: 'zh-CN',
        mainEntityOfPage: canonicalUrl,
        datePublished: pageData.frontmatter.date || '2026-12-22',
        dateModified: pageData.frontmatter.updated || pageData.frontmatter.date || '2026-12-22',
        author: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL
        },
        publisher: { '@id': `${SITE_URL}/#organization` }
      })
    }

    // FAQPage schema when explicit faq frontmatter exists
    if (Array.isArray(pageData.frontmatter.faq) && pageData.frontmatter.faq.length > 0) {
      jsonLdGraph.push({
        '@type': 'FAQPage',
        mainEntity: pageData.frontmatter.faq.map((f: { q: string; a: string }) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a
          }
        }))
      })
    }

    head.push([
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': jsonLdGraph
      })
    ])

    return head
  },

  themeConfig: {
    siteTitle: SITE_NAME,
    nav: NAV_ITEMS,
    sidebar: SIDEBAR_CONFIG,
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'medium'
      }
    },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '知识目录',
    darkModeSwitchLabel: '外观',
    search: hasAlgolia
      ? {
          provider: 'algolia',
          options: {
            appId: ALGOLIA_APP_ID!,
            apiKey: ALGOLIA_API_KEY!,
            indexName: ALGOLIA_INDEX_NAME!,
            placeholder: '搜索梯子、客户端、排错指南…'
          }
        }
      : {
          provider: 'local',
          options: {
            locales: {
              root: {
                translations: {
                  button: {
                    buttonText: '全站搜索',
                    buttonAriaLabel: '搜索知识库'
                  },
                  modal: {
                    noResultsText: '未找到相关内容',
                    resetButtonTitle: '清除查询',
                    footer: {
                      selectText: '打开',
                      navigateText: '切换',
                      closeText: '关闭'
                    }
                  }
                }
              }
            }
          }
        }
  }
})
