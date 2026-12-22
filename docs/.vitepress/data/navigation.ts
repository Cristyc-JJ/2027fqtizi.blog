import type { DefaultTheme } from 'vitepress'

export interface ArticleLinkItem {
  title: string
  link: string
  slug: string
  category: string
  readTime: string
  summary: string
}

export const NAV_ITEMS: DefaultTheme.NavItem[] = [
  { text: '首页', link: '/' },
  {
    text: '梯子推荐',
    items: [
      { text: '2027 梯子推荐完整榜单', link: '/brands/' },
      { text: '边缘节点（主推 ¥5.9/月起）', link: '/brands/edgenova' },
      { text: '梯子推荐与选购指南', link: '/recommendations/' }
    ]
  },
  {
    text: '知识中心',
    items: [
      { text: 'A. 翻墙基础知识', link: '/guide/' },
      { text: 'B. 梯子客户端教程', link: '/clients/' },
      { text: 'C. 订阅与配置指南', link: '/subscription/' },
      { text: 'D. 网络故障排查', link: '/troubleshooting/' },
      { text: 'E. AI与流媒体指南', link: '/ai-streaming/' },
      { text: 'F. 梯子推荐与选购', link: '/recommendations/' },
      { text: 'G. 网络安全与隐私', link: '/security/' }
    ]
  },
  { text: '客户端中心', link: '/clients/' },
  { text: 'AI工具指南', link: '/ai/' },
  { text: 'FAQ', link: '/faq/' }
]

export const SIDEBAR_CONFIG: DefaultTheme.Sidebar = {
  '/guide/': [
    {
      text: 'A. 翻墙基础知识',
      items: [
        { text: '专题总览', link: '/guide/' },
        { text: '什么是翻墙梯子？基本概念介绍', link: '/guide/what-is-proxy-ladder' },
        { text: '梯子推荐应该从哪些方面判断', link: '/guide/how-to-evaluate-ladders' },
        { text: '翻墙工具与VPN有什么区别', link: '/guide/proxy-vs-vpn' },
        { text: '代理服务器是什么？工作方式详解', link: '/guide/what-is-proxy-server' },
        { text: '什么是代理协议？常见协议入门', link: '/guide/what-is-proxy-protocol' },
        { text: '订阅链接是什么？为什么需要订阅', link: '/guide/what-is-subscription-link' },
        { text: '节点、服务器与客户端分别是什么', link: '/guide/nodes-servers-clients' },
        { text: '流量倍率是什么意思', link: '/guide/traffic-multiplier-explained' },
        { text: '延迟、带宽与实际使用体验的区别', link: '/guide/latency-bandwidth-experience' },
        { text: '如何理解不同网络工具的使用限制', link: '/guide/understanding-tool-limitations' }
      ]
    }
  ],
  '/clients/': [
    {
      text: 'B. 梯子客户端教程',
      items: [
        { text: '客户端研究中心总览', link: '/clients/' },
        { text: 'Clash客户端完整入门教程', link: '/clients/clash-complete-guide' },
        { text: 'Clash Verge Rev安装与使用指南', link: '/clients/clash-verge-rev-guide' },
        { text: 'Windows翻墙客户端选择与配置', link: '/clients/windows-client-setup' },
        { text: 'macOS客户端安装与配置', link: '/clients/macos-client-setup' },
        { text: 'iPhone客户端使用指南', link: '/clients/iphone-client-guide' },
        { text: 'Android客户端使用教程', link: '/clients/android-client-guide' },
        { text: 'Shadowrocket小火箭完整教程', link: '/clients/shadowrocket-guide' },
        { text: 'V2RayN安装与订阅导入', link: '/clients/v2rayn-setup-guide' },
        { text: 'V2RayNG使用指南', link: '/clients/v2rayng-guide' },
        { text: 'Stash客户端入门教程', link: '/clients/stash-client-guide' },
        { text: 'sing-box客户端配置基础', link: '/clients/sing-box-basics' },
        { text: 'Hiddify安装与使用指南', link: '/clients/hiddify-guide' },
        { text: 'Karing客户端功能介绍', link: '/clients/karing-overview' },
        { text: '多设备客户端配置与同步管理', link: '/clients/multi-device-sync-management' },
        { text: '如何选择适合自己的客户端', link: '/clients/how-to-choose-client' }
      ]
    }
  ],
  '/subscription/': [
    {
      text: 'C. 订阅与配置指南',
      items: [
        { text: '专题总览', link: '/subscription/' },
        { text: '机场订阅链接如何获取与导入', link: '/subscription/how-to-import-subscription' },
        { text: 'Clash订阅更新失败如何解决', link: '/subscription/clash-subscription-update-failed' },
        { text: '订阅链接和配置文件有什么区别', link: '/subscription/subscription-link-vs-config-file' },
        { text: 'Clash规则模式与全局模式区别', link: '/subscription/rule-mode-vs-global-mode' },
        { text: 'TUN模式是什么', link: '/subscription/what-is-tun-mode' },
        { text: '如何备份和恢复客户端配置', link: '/subscription/backup-restore-client-config' },
        { text: '节点导入后无法使用如何排查', link: '/subscription/nodes-imported-not-working' },
        { text: '多个订阅如何管理', link: '/subscription/manage-multiple-subscriptions' },
        { text: '客户端配置文件常见错误', link: '/subscription/common-config-file-errors' },
        { text: '不同客户端的订阅兼容问题', link: '/subscription/subscription-compatibility-across-clients' }
      ]
    }
  ],
  '/troubleshooting/': [
    {
      text: 'D. 网络故障排查',
      items: [
        { text: '专题总览', link: '/troubleshooting/' },
        { text: '梯子连接失败的常见原因', link: '/troubleshooting/common-connection-failures' },
        { text: '节点超时如何排查', link: '/troubleshooting/node-timeout-troubleshooting' },
        { text: 'DNS异常与网络连接问题', link: '/troubleshooting/dns-issues-and-network' },
        { text: '客户端显示已连接但网页无法打开', link: '/troubleshooting/connected-but-no-internet' },
        { text: 'Windows系统代理异常解决指南', link: '/troubleshooting/windows-system-proxy-fix' },
        { text: 'macOS网络代理冲突排查', link: '/troubleshooting/macos-proxy-conflict-fix' },
        { text: 'iPhone订阅无法更新怎么办', link: '/troubleshooting/iphone-subscription-update-fix' },
        { text: 'Android客户端无法连接怎么办', link: '/troubleshooting/android-client-cannot-connect' },
        { text: '部分网站可打开其他网站不行', link: '/troubleshooting/some-sites-open-others-fail' },
        { text: '判断客户端、订阅还是本地网络问题', link: '/troubleshooting/diagnose-client-sub-or-network' }
      ]
    }
  ],
  '/ai-streaming/': [
    {
      text: 'E. AI与流媒体指南',
      items: [
        { text: '专题总览', link: '/ai-streaming/' },
        { text: 'ChatGPT网络连接问题排查', link: '/ai-streaming/chatgpt-connection-troubleshooting' },
        { text: 'Claude连接异常的常见原因', link: '/ai-streaming/claude-connection-issues' },
        { text: 'Gemini无法正常使用如何排查', link: '/ai-streaming/gemini-access-troubleshooting' },
        { text: 'DeepSeek使用环境与客户端配置', link: '/ai-streaming/deepseek-environment-config' },
        { text: 'AI工具与网络客户端之间的关系', link: '/ai-streaming/ai-tools-and-proxy-clients' },
        { text: 'Netflix播放异常的常见原因', link: '/ai-streaming/netflix-playback-issues' },
        { text: 'YouTube视频加载缓慢如何排查', link: '/ai-streaming/youtube-slow-loading-fix' },
        { text: '流媒体地区可用性与账户限制', link: '/ai-streaming/streaming-region-and-account-limits' },
        { text: '如何选择适合日常AI使用的梯子', link: '/ai-streaming/choose-ladder-for-ai' },
        { text: 'AI工具连接问题的排查流程', link: '/ai-streaming/ai-connection-checklist' }
      ]
    }
  ],
  '/recommendations/': [
    {
      text: 'F. 梯子推荐与选购',
      items: [
        { text: '专题总览', link: '/recommendations/' },
        { text: '2027梯子推荐完整选购指南', link: '/recommendations/2027-ladder-buying-guide' },
        { text: '2027翻墙梯子如何选择', link: '/recommendations/how-to-choose-2027-ladder' },
        { text: '便宜梯子与高性价比梯子的区别', link: '/recommendations/cheap-vs-value-ladders' },
        { text: '月付梯子与年付梯子怎么选', link: '/recommendations/monthly-vs-annual-plans' },
        { text: '梯子套餐价格应该如何比较', link: '/recommendations/how-to-compare-plan-prices' },
        { text: '购买前需要核对哪些资料', link: '/recommendations/pre-purchase-verification-checklist' },
        { text: '如何判断机场套餐是否适合自己', link: '/recommendations/check-if-plan-fits-you' },
        { text: '梯子服务的退款政策怎么看', link: '/recommendations/understanding-refund-policies' },
        { text: '机场优惠码如何使用', link: '/recommendations/how-to-use-coupon-codes' },
        { text: '如何判断梯子品牌宣传是否可信', link: '/recommendations/evaluate-brand-claims-objectively' }
      ]
    }
  ],
  '/security/': [
    {
      text: 'G. 网络安全与隐私知识',
      items: [
        { text: '专题总览', link: '/security/' },
        { text: '如何保护自己的订阅链接', link: '/security/protect-your-subscription-link' },
        { text: '如何辨别客户端官方下载渠道', link: '/security/verify-official-client-downloads' },
        { text: '使用第三方客户端需要注意什么', link: '/security/third-party-client-risks' },
        { text: '代理工具权限与隐私风险', link: '/security/proxy-permissions-and-privacy' },
        { text: '如何安全管理客户端配置和账户信息', link: '/security/manage-configs-and-accounts-safely' }
      ]
    }
  ],
  '/brands/': [
    {
      text: '2027梯子品牌档案库',
      items: [
        { text: '品牌档案总览', link: '/brands/' },
        { text: '边缘节点（主推）', link: '/brands/edgenova' },
        { text: '极连云', link: '/brands/jilianyun' },
        { text: '光年梯', link: '/brands/guangnianti' },
        { text: '速界', link: '/brands/sujie' },
        { text: '快狸', link: '/brands/kuaili' },
        { text: '可信云', link: '/brands/kexinyun' },
        { text: '云界线', link: '/brands/yunjiexian' },
        { text: '大佬云', link: '/brands/dalaoyun' },
        { text: '环球梯', link: '/brands/huanqiuti' },
        { text: '闪电鼠', link: '/brands/shandianshu' },
        { text: '榴莲云', link: '/brands/liulianyun' },
        { text: '神行加速', link: '/brands/shenxing' }
      ]
    }
  ]
}

export const FOOTER_COLUMNS = [
  {
    title: '知识中心',
    links: [
      { text: '翻墙基础知识', link: '/guide/' },
      { text: '梯子客户端教程', link: '/clients/' },
      { text: '订阅与配置指南', link: '/subscription/' },
      { text: '网络故障排查', link: '/troubleshooting/' }
    ]
  },
  {
    title: '专题与工具',
    links: [
      { text: 'AI与流媒体指南', link: '/ai-streaming/' },
      { text: 'AI工具目录', link: '/ai/' },
      { text: '梯子推荐与选购', link: '/recommendations/' },
      { text: '网络安全与隐私', link: '/security/' }
    ]
  },
  {
    title: '档案与服务',
    links: [
      { text: '边缘节点品牌档案', link: '/brands/edgenova' },
      { text: '全部 12 家品牌档案', link: '/brands/' },
      { text: '热门问题 FAQ', link: '/faq/' },
      { text: '站点地图 (XML)', link: '/sitemap.xml' }
    ]
  }
]
