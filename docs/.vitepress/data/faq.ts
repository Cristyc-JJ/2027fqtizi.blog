export interface FaqItem {
  question: string
  answer: string
  link?: string
  linkText?: string
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: '新手第一次接触翻墙梯子，应该先学什么？',
    answer: '建议先花几分钟理解三个基础概念：客户端（安装在手机或电脑上的软件）、订阅链接（获取节点列表的地址）以及代理协议与分流规则。掌握这三点后，再按照自己设备选择 Clash Verge Rev、Shadowrocket 或 V2RayN 等主流客户端即可顺利完成入门。',
    link: '/guide/what-is-proxy-ladder',
    linkText: '阅读翻墙梯子入门概念'
  },
  {
    question: '2027梯子推荐应该优先看月付还是年付？',
    answer: '首次使用某家服务时，建议优先选择月付或低门槛体验档，重点测试本地网络环境下的稳定性、常用客户端兼容性以及高峰期访问表现。确认符合需求后，再考虑是否切换为年付并核实优惠券折算条件与退款规则。',
    link: '/recommendations/monthly-vs-annual-plans',
    linkText: '查看月付与年付选购指南'
  },
  {
    question: '边缘节点页面提到的“约 5.9 元/月”是无条件月付价吗？',
    answer: '不是。边缘节点目前标注的限时体验月付价格为 15 元/月；约 5.9 元/月是指年付 45GB/月档位在叠加适用优惠券后的月均折算参考价，实际下单前需按年支付，具体优惠券条件、原价与流量限制以官方注册页面实时公示为准。',
    link: '/brands/edgenova',
    linkText: '查看边缘节点完整档案'
  },
  {
    question: '客户端显示“已连接”，但浏览器仍然打不开网页怎么办？',
    answer: '此类问题通常由系统代理开关未生效、本地 DNS 污染、规则模式误判或订阅节点已过期导致。可依次排查：1) 切换一个延迟正常的节点；2) 检查系统代理或 TUN 模式状态；3) 尝试刷新订阅；4) 确认是否与其他浏览器扩展或安全软件产生代理冲突。',
    link: '/troubleshooting/connected-but-no-internet',
    linkText: '查看完整排查步骤'
  },
  {
    question: '为什么 ChatGPT 或 Claude 有时会提示地区不可用或连接超时？',
    answer: 'AI 工具除检查当前出口 IP 所在地区外，还会校验浏览器环境、账号状态、风控记录以及请求是否经过正确分流。建议确认 AI 域名走的是支持区域的稳定节点，避免频繁切换出口地区，并注意检查规则配置是否遗漏了相关 API 域名。',
    link: '/ai-streaming/chatgpt-connection-troubleshooting',
    linkText: '查看 AI 连接排查指南'
  },
  {
    question: '如何安全获取代理客户端，避免下载到篡改版本？',
    answer: '务必通过官方 GitHub Releases、应用商店正版页面（如 App Store 对应开发者页）或项目官网下载，不要从搜索引擎广告位或不明网盘获取安装包，也不要将个人订阅链接随意发送给他人或上传至公开网站。',
    link: '/security/verify-official-client-downloads',
    linkText: '了解官方下载渠道识别'
  }
]
