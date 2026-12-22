export interface CategoryMeta {
  id: string
  code: string
  slug: string
  title: string
  englishLabel: string
  seoTitle: string
  description: string
  shortDesc: string
  path: string
  coverImage: string
  aspect: 'portrait' | 'landscape' | 'wide'
  articleCount: number
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'guide',
    code: 'A',
    slug: 'guide',
    title: '翻墙基础知识',
    englishLabel: 'FOUNDATIONS',
    seoTitle: '翻墙基础知识｜概念原理、代理协议与核心术语入门',
    description: '系统解释翻墙梯子、VPN、代理服务器、协议、订阅链接、节点与流量倍率等基础概念，建立清晰的跨网络访问认知。',
    shortDesc: '理解代理原理、常见协议、节点与流量计费的基本逻辑。',
    path: '/guide/',
    coverImage: '/images/topics/topic-guide.svg',
    aspect: 'portrait',
    articleCount: 10
  },
  {
    id: 'clients',
    code: 'B',
    slug: 'clients',
    title: '梯子客户端教程',
    englishLabel: 'CLIENTS RESEARCH',
    seoTitle: '梯子客户端教程｜Clash Verge Rev、Shadowrocket、V2RayN 等安装指南',
    description: '覆盖 Windows、macOS、iPhone 与 Android 全平台主流代理客户端的下载来源、安装步骤、基础配置与多设备管理方法。',
    shortDesc: '全平台主流客户端的安装、官方来源识别与日常操作指南。',
    path: '/clients/',
    coverImage: '/images/topics/topic-clients.svg',
    aspect: 'landscape',
    articleCount: 15
  },
  {
    id: 'subscription',
    code: 'C',
    slug: 'subscription',
    title: '订阅与配置指南',
    englishLabel: 'SUBSCRIPTION & RULES',
    seoTitle: '订阅与配置指南｜订阅链接导入、规则模式、TUN 与配置备份',
    description: '详解机场订阅链接获取、导入与更新排错，辨析规则模式与全局模式、TUN 模式工作原理，并提供多订阅管理与备份策略。',
    shortDesc: '订阅导入、更新排错、分流规则与 TUN 模式的实操手册。',
    path: '/subscription/',
    coverImage: '/images/topics/topic-subscription.svg',
    aspect: 'portrait',
    articleCount: 10
  },
  {
    id: 'troubleshooting',
    code: 'D',
    slug: 'troubleshooting',
    title: '网络故障排查',
    englishLabel: 'DIAGNOSTICS',
    seoTitle: '网络故障排查｜连接失败、节点超时、DNS 异常与系统代理修复',
    description: '按现象与分层逻辑排查梯子连接失败、节点超时、已连接却打不开网页、系统代理冲突与部分网站无法访问等常见故障。',
    shortDesc: '分层定位本地网络、系统代理、客户端与订阅节点的连接故障。',
    path: '/troubleshooting/',
    coverImage: '/images/topics/topic-troubleshooting.svg',
    aspect: 'landscape',
    articleCount: 10
  },
  {
    id: 'ai-streaming',
    code: 'E',
    slug: 'ai-streaming',
    title: 'AI与流媒体指南',
    englishLabel: 'AI & MEDIA',
    seoTitle: 'AI与流媒体指南｜ChatGPT、Claude、Gemini、DeepSeek 与流媒体排查',
    description: '围绕日常使用 ChatGPT、Claude、Gemini、DeepSeek 等 AI 工具及 Netflix、YouTube 等流媒体时的网络环境与连接异常提供排查指南。',
    shortDesc: '主流 AI 产品与海外流媒体的访问环境、地区限制与连接排查。',
    path: '/ai-streaming/',
    coverImage: '/images/topics/topic-ai.svg',
    aspect: 'portrait',
    articleCount: 10
  },
  {
    id: 'recommendations',
    code: 'F',
    slug: 'recommendations',
    title: '梯子推荐与选购',
    englishLabel: 'CURATED SELECTION',
    seoTitle: '2027梯子推荐与选购指南｜套餐比较、计费方式与避坑核查',
    description: '客观拆解2027梯子推荐判断标准、月付与年付差异、价格折算逻辑、退款条款与优惠码核对清单，帮助读者理性决策。',
    shortDesc: '建立理性选购标准，读懂套餐计费、折算价格与风险核查。',
    path: '/recommendations/',
    coverImage: '/images/topics/topic-recommendations.svg',
    aspect: 'landscape',
    articleCount: 10
  },
  {
    id: 'security',
    code: 'G',
    slug: 'security',
    title: '网络安全与隐私知识',
    englishLabel: 'SECURITY & PRIVACY',
    seoTitle: '网络安全与隐私知识｜订阅链接保护、官方渠道与权限风险',
    description: '讲解如何保护个人订阅链接、辨别客户端官方下载渠道、评估第三方客户端与代理权限风险，以及日常配置与账号安全管理。',
    shortDesc: '保护订阅链接与账户凭证，远离山寨客户端与权限风险。',
    path: '/security/',
    coverImage: '/images/topics/topic-security.svg',
    aspect: 'wide',
    articleCount: 5
  }
]

export const HOME_TOPICS = CATEGORIES.slice(0, 6)
