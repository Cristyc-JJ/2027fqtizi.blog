export interface BrandPlan {
  label: string
  price: string
  billingCycle: string
  traffic: string
  note: string
}

export interface BrandRecord {
  rank: number
  id: string
  slug: string
  name: string
  englishName: string
  featured: boolean
  badge?: string
  registerUrl: string
  registerUrls?: string[]
  logoPath: string
  logoStatus: 'verified'
  couponCode: string
  lineType: string
  nodeCount: string
  multiplier: string
  devices: string
  summary: string
  monthlyReference: string
  annualEquivalentReference: string
  oneTimeReference?: string
  trafficInfo: string
  couponInfo: string
  protocols: string
  aiStreaming: string
  refundPolicy: string
  lastChecked: string
  disclosureNote: string
  plans: BrandPlan[]
}

export const BRANDS: BrandRecord[] = [
  {
    rank: 1,
    id: 'edgenova',
    slug: 'edgenova',
    name: '边缘节点',
    englishName: 'EdgeNova',
    featured: true,
    badge: '全站主推 #01',
    registerUrl: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    registerUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9'
    ],
    logoPath: '/images/logos/brands/edgenova.webp',
    logoStatus: 'verified',
    couponCode: 'xk808',
    lineType: '全线 IPLC 专线',
    nodeCount: '200+ 全球节点（第三方资料）',
    multiplier: '1x（高峰不降速）',
    devices: '不限设备数（Win / Mac / iOS / Android）',
    summary: '全线 IPLC 专线架构，覆盖 200+ 全球节点，全节点 1x 倍率且不限同时在线设备数。提供极具吸引力的 45GB/月 年付用券折算最低 ¥5.9/月方案，同时设有 15 元/月「限时体验月付」低门槛入门档位，兼顾晚高峰稳定性、AI 工具及流媒体日常访问。',
    monthlyReference: '¥15 / 月（限时体验月付）',
    annualEquivalentReference: '约 ¥5.9 / 月（45GB/月 · 年付用券折算最低价）',
    oneTimeReference: '另提供不限时流量包参考（¥100–¥168，以官网实时为准）',
    trafficInfo: '45GB–120GB / 月（另含不限时流量包）',
    couponInfo: '参考优惠码 xk808，年付 45GB/月 叠加优惠券折算约 ¥5.9/月，具体券码规则与有效期以官网结算页为准',
    protocols: 'V2Ray / Trojan / Shadowsocks',
    aiStreaming: '支持 ChatGPT 等主流 AI 工具（建议避开香港节点）及常见流媒体解锁',
    refundPolicy: '购买前请核对官网服务条款与实时退款说明',
    lastChecked: '2026-12-22',
    disclosureNote: '本站包含边缘节点的推广注册链接。最低 ¥5.9/月 为 45GB/月 年付套餐叠加优惠券后的月均折算参考价，并非无条件月付价；按月试错可选 15 元/月「限时体验月付」。',
    plans: [
      {
        label: '年付 45GB/月（用券最低价）',
        price: '折算约 ¥5.9 / 月',
        billingCycle: '按年一次性付款（叠加优惠券）',
        traffic: '45GB / 月（1x 倍率）',
        note: '全站最低价吸睛档位，适合日常轻度查资料、AI 对话与长期稳定使用，结算前请核实年付应付总额与优惠券有效性。'
      },
      {
        label: '限时体验月付',
        price: '¥15 / 月',
        billingCycle: '按月付费',
        traffic: '具体月流量与节点以官网实时公示为准',
        note: '专为初次体验与低门槛试错设计，无需一次性承担年付费用，方便先测试本地宽带与客户端兼容性。'
      },
      {
        label: '常规月付参考档',
        price: '¥22 / 月起',
        billingCycle: '按月付费（参考折后约 ¥17.6）',
        traffic: '120GB / 月起（1x 倍率）',
        note: '适合办公、视频与多设备高频使用；另提供不限时流量包参考，请以官网最新上架为准。'
      }
    ]
  },
  {
    rank: 2,
    id: 'jilianyun',
    slug: 'jilianyun',
    name: '极连云',
    englishName: 'JilianCloud',
    featured: false,
    badge: '重点推荐 #02',
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    logoPath: '/images/logos/brands/jilianyun.webp',
    logoStatus: 'verified',
    couponCode: 'JLY888',
    lineType: '全 IPLC 专线 + 多站 BGP 中转',
    nodeCount: '150+ 节点（第三方资料）',
    multiplier: '1x（晚高峰不限速）',
    devices: '不限同时使用客户端数量',
    summary: '多站 BGP 中转结合全 IPLC 专线架构（最高 2.5Gbps），覆盖 150+ 节点，全节点 1x 倍率且不限设备数，提供月付、¥96/年体验包与 ¥399 不限时 600GB 套餐。',
    monthlyReference: '¥18 / 月起（100GB/月）',
    annualEquivalentReference: '¥96 / 年起（体验年付）',
    oneTimeReference: '¥399（600GB 不限时）',
    trafficInfo: '60GB–1.0TB / 月（另含 600GB 不限时）',
    couponInfo: '参考优惠码 JLY888（以结算页实时规则为准）',
    protocols: 'V2Ray / Trojan / Shadowsocks',
    aiStreaming: '支持 ChatGPT、TikTok 等主流服务（第三方公开资料）',
    refundPolicy: '以官方服务条款为准',
    lastChecked: '2026-12-22',
    disclosureNote: '包含推广注册链接；价格与参数来源为公开参考资料，下单前请以官网为准。',
    plans: []
  },
  {
    rank: 3,
    id: 'guangnianti',
    slug: 'guangnianti',
    name: '光年梯',
    englishName: 'Lightyear',
    featured: false,
    badge: '重点推荐 #03',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    logoPath: '/images/logos/brands/guangnianti.webp',
    logoStatus: 'verified',
    couponCode: 'GNT80',
    lineType: '全程 IPLC 物理专线',
    nodeCount: '120+ 节点（第三方资料）',
    multiplier: '1x（晚高峰不限速）',
    devices: '不限同时在线客户端数量',
    summary: '全程 IPLC 物理专线（最高 2.5Gbps），支持 VLESS、Trojan 与 Hysteria 2 前沿协议，全节点 1x 倍率且不限设备数，另提供独享私人专线方案。',
    monthlyReference: '¥18 / 月起（110GB/月）',
    annualEquivalentReference: '¥89 / 年起（限时年付）',
    oneTimeReference: '可选 ¥680/月独享专线',
    trafficInfo: '50GB–900GB / 月',
    couponInfo: '参考 8 折优惠码 GNT80（以结算页实时规则为准）',
    protocols: 'VLESS / Trojan / Hysteria 2',
    aiStreaming: '支持 ChatGPT / TikTok 等主流平台（第三方公开资料）',
    refundPolicy: '以官方服务条款为准',
    lastChecked: '2026-12-22',
    disclosureNote: '包含推广注册链接；价格与参数来源为公开参考资料，下单前请以官网为准。',
    plans: []
  },
  {
    rank: 4,
    id: 'sujie',
    slug: 'sujie',
    name: '速界',
    englishName: 'SpeedWorld',
    featured: false,
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    logoPath: '/images/logos/brands/sujie.webp',
    logoStatus: 'verified',
    couponCode: 'sujie888',
    lineType: 'IEPL 企业级专线',
    nodeCount: '160+ 节点（第三方资料）',
    multiplier: '以官网为准',
    devices: '不限设备数（Win / Mac / PS / Xbox）',
    summary: '采用 IEPL 企业级专线架构，针对低丢包与多端场景优化，提供 150GB 至 1200GB 四档阶梯流量套餐与季/半年/年付周期。',
    monthlyReference: '¥25 / 月起（活动起步 ¥15）',
    annualEquivalentReference: '¥255 / 年起',
    trafficInfo: '150GB–1200GB / 月',
    couponInfo: '参考优惠码 sujie888',
    protocols: 'V2Ray / Trojan',
    aiStreaming: '支持主流地区节点访问 ChatGPT / Claude（第三方公开资料）',
    refundPolicy: '以官方服务条款为准',
    lastChecked: '2026-12-22',
    disclosureNote: '包含推广注册链接；价格与参数来源为公开参考资料，下单前请以官网为准。',
    plans: []
  },
  {
    rank: 5,
    id: 'kuaili',
    slug: 'kuaili',
    name: '快狸',
    englishName: 'KuaiLi',
    featured: false,
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    logoPath: '/images/logos/brands/kuaili.webp',
    logoStatus: 'verified',
    couponCode: 'kl888',
    lineType: 'BGP 三网优化中转 + 专线备份',
    nodeCount: '140+ 节点（第三方资料）',
    multiplier: '以官网为准',
    devices: '不限同时在线设备数',
    summary: '主打新手友好、一键订阅与高性价比，采用 BGP 三网优化中转搭配专线备份，提供 ¥15/月（50GB）低门槛入门及多档大流量套餐。',
    monthlyReference: '¥15 / 月起（50GB/月）',
    annualEquivalentReference: '以官网实时为准',
    trafficInfo: '50GB–500GB / 月',
    couponInfo: '参考优惠码 kl888',
    protocols: 'V2Ray / Shadowsocks',
    aiStreaming: '支持美/日/新节点接入 ChatGPT 与 Claude（第三方公开资料）',
    refundPolicy: '以官方服务条款为准',
    lastChecked: '2026-12-22',
    disclosureNote: '包含推广注册链接；价格与参数来源为公开参考资料，下单前请以官网为准。',
    plans: []
  },
  {
    rank: 6,
    id: 'kexinyun',
    slug: 'kexinyun',
    name: '可信云',
    englishName: 'Kosing Cloud',
    featured: false,
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    logoPath: '/images/logos/brands/kexinyun.webp',
    logoStatus: 'verified',
    couponCode: 'kxy80',
    lineType: 'IEPL 专线',
    nodeCount: '110+ 节点（第三方资料）',
    multiplier: '以官网为准',
    devices: '全平台支持（并发数以官网为准）',
    summary: '强调高强度加密传输、无日志策略与隐私保护，采用 IEPL 专线架构，支持 VLESS 与 Trojan 协议，提供 ¥15/月小包及 ¥96/年轻量年付。',
    monthlyReference: '¥15 / 月起（60GB/月）',
    annualEquivalentReference: '¥96 / 年（小流量包）',
    trafficInfo: '60GB–600GB / 月',
    couponInfo: '参考 8 折优惠码 kxy80',
    protocols: 'VLESS / Trojan',
    aiStreaming: '支持常见美/日/新节点访问 AI 服务（第三方公开资料）',
    refundPolicy: '以官方服务条款为准',
    lastChecked: '2026-12-22',
    disclosureNote: '包含推广注册链接；价格与参数来源为公开参考资料，下单前请以官网为准。',
    plans: []
  },
  {
    rank: 7,
    id: 'yunjiexian',
    slug: 'yunjiexian',
    name: '云界线',
    englishName: 'YunJieXian',
    featured: false,
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    logoPath: '/images/logos/brands/yunjiexian.webp',
    logoStatus: 'verified',
    couponCode: 'yjx888',
    lineType: 'IEPL 基础专线',
    nodeCount: '120+ 节点（第三方资料）',
    multiplier: '以官网为准',
    devices: '全平台通用客户端支持',
    summary: '主打 IEPL 基础专线方案，月付门槛友好（原价 ¥22/月，参考 7 折优惠码 yjx888 后约 ¥15.4/月起），适合轻量日常访问或备用专线。',
    monthlyReference: '¥15.4 / 月起（原价 ¥22）',
    annualEquivalentReference: '以官网实时为准',
    trafficInfo: '以官网实时档位为准',
    couponInfo: '参考 7 折优惠码 yjx888',
    protocols: 'Shadowsocks / Trojan',
    aiStreaming: '支持美/日/新节点访问 AI 工具（第三方公开资料）',
    refundPolicy: '以官方服务条款为准',
    lastChecked: '2026-12-22',
    disclosureNote: '包含推广注册链接；价格与参数来源为公开参考资料，下单前请以官网为准。',
    plans: []
  },
  {
    rank: 8,
    id: 'dalaoyun',
    slug: 'dalaoyun',
    name: '大佬云',
    englishName: 'DaLaoYun',
    featured: false,
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    logoPath: '/images/logos/brands/dalaoyun.webp',
    logoStatus: 'verified',
    couponCode: 'dly88',
    lineType: '多线 IEPL + 多地 BGP',
    nodeCount: '180+ 节点（第三方资料）',
    multiplier: '以官网为准',
    devices: '支持家庭多终端同时在线',
    summary: '多线 IEPL 专线结合多地 BGP 节点，节点数量丰富（180+ 第三方资料），适合家庭多设备共享、AI 工具与日常高清流媒体使用。',
    monthlyReference: '¥16.1 / 月起（原价 ¥23）',
    annualEquivalentReference: '以官网实时为准',
    trafficInfo: '以官网实时档位为准',
    couponInfo: '参考 7 折优惠码 dly88',
    protocols: 'Shadowsocks / Trojan',
    aiStreaming: '适合 AI 工具与多终端并发使用（第三方公开资料）',
    refundPolicy: '以官方服务条款为准',
    lastChecked: '2026-12-22',
    disclosureNote: '包含推广注册链接；价格与参数来源为公开参考资料，下单前请以官网为准。',
    plans: []
  },
  {
    rank: 9,
    id: 'huanqiuti',
    slug: 'huanqiuti',
    name: '环球梯',
    englishName: 'HuanQiuTi',
    featured: false,
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    logoPath: '/images/logos/brands/huanqiuti.webp',
    logoStatus: 'verified',
    couponCode: 'HQ66',
    lineType: 'BGP 中转 + IEPL 专线',
    nodeCount: '100+ 节点（第三方资料）',
    multiplier: '以官网为准',
    devices: '全平台主流客户端通用',
    summary: '采用 BGP 中转搭配 IEPL 专线混合架构，入门门槛低、配置简单，适合首次尝试代理订阅、轻办公与日常网页浏览用户。',
    monthlyReference: '¥15.4 / 月起（原价 ¥22）',
    annualEquivalentReference: '以官网实时为准',
    trafficInfo: '以官网实时档位为准',
    couponInfo: '参考 7 折优惠码 HQ66',
    protocols: 'Shadowsocks / Trojan',
    aiStreaming: '支持轻办公与 AI 查询（第三方公开资料）',
    refundPolicy: '以官方服务条款为准',
    lastChecked: '2026-12-22',
    disclosureNote: '包含推广注册链接；价格与参数来源为公开参考资料，下单前请以官网为准。',
    plans: []
  },
  {
    rank: 10,
    id: 'shandianshu',
    slug: 'shandianshu',
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    featured: false,
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    logoPath: '/images/logos/brands/shandianshu.webp',
    logoStatus: 'verified',
    couponCode: 'sd88',
    lineType: 'IEPL 双入口冗余专线',
    nodeCount: '110+ 节点（第三方资料）',
    multiplier: '以官网为准',
    devices: '全平台客户端支持',
    summary: '采用 IEPL 双入口冗余架构以降低单点故障风险，适合注重日常办公、4K 视频与连接稳定性的主力线路用户。',
    monthlyReference: '¥15.4 / 月起（原价 ¥22）',
    annualEquivalentReference: '以官网实时为准',
    trafficInfo: '以官网实时档位为准',
    couponInfo: '参考 7 折优惠码 sd88',
    protocols: 'Shadowsocks / Trojan',
    aiStreaming: '支持 4K 高清流媒体与 AI 工具连接（第三方公开资料）',
    refundPolicy: '以官方服务条款为准',
    lastChecked: '2026-12-22',
    disclosureNote: '包含推广注册链接；价格与参数来源为公开参考资料，下单前请以官网为准。',
    plans: []
  },
  {
    rank: 11,
    id: 'liulianyun',
    slug: 'liulianyun',
    name: '榴莲云',
    englishName: 'LiuLianYun',
    featured: false,
    registerUrl: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    logoPath: '/images/logos/brands/liulianyun.webp',
    logoStatus: 'verified',
    couponCode: 'll88',
    lineType: 'IPLC / IEPL 组合专线',
    nodeCount: '120+ 节点（第三方资料）',
    multiplier: '以官网为准',
    devices: '全平台客户端支持',
    summary: '采用 IPLC/IEPL 组合专线，节点地区分布均衡，侧重高清流媒体播放、AI 工具与日常顺畅浏览体验。',
    monthlyReference: '¥16.8 / 月起（原价 ¥24）',
    annualEquivalentReference: '以官网实时为准',
    trafficInfo: '以官网实时档位为准',
    couponInfo: '参考 7 折优惠码 ll88',
    protocols: 'Shadowsocks / Trojan',
    aiStreaming: '支持常见美/日/新节点接入 AI 工具（第三方公开资料）',
    refundPolicy: '以官方服务条款为准',
    lastChecked: '2026-12-22',
    disclosureNote: '包含推广注册链接；价格与参数来源为公开参考资料，下单前请以官网为准。',
    plans: []
  },
  {
    rank: 12,
    id: 'shenxing',
    slug: 'shenxing',
    name: '神行加速',
    englishName: 'ShenXing',
    featured: false,
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    logoPath: '/images/logos/brands/shenxing.webp',
    logoStatus: 'verified',
    couponCode: 'sx0077',
    lineType: 'IEPL 智能选路专线',
    nodeCount: '100+ 节点（第三方资料）',
    multiplier: '以官网为准',
    devices: '手机、平板与桌面全平台支持',
    summary: '采用 IEPL 智能选路优化，针对蜂窝移动网络与 Wi-Fi 频繁切换场景做了衔接优化，适合手机、平板与移动办公用户。',
    monthlyReference: '¥16.1 / 月起（原价 ¥23）',
    annualEquivalentReference: '以官网实时为准',
    trafficInfo: '以官网实时档位为准',
    couponInfo: '参考 7 折优惠码 sx0077',
    protocols: 'Shadowsocks / Trojan',
    aiStreaming: '支持移动端 AI 应用连接（第三方公开资料）',
    refundPolicy: '以官方服务条款为准',
    lastChecked: '2026-12-22',
    disclosureNote: '包含推广注册链接；价格与参数来源为公开参考资料，下单前请以官网为准。',
    plans: []
  }
]

export const FEATURED_BRAND = BRANDS[0]
export const ARCHIVE_BRANDS = BRANDS.slice(1)

export function getBrandRegisterUrl(
  brand: Pick<BrandRecord, 'registerUrl' | 'registerUrls'>
): string {
  const pool = brand.registerUrls
  if (pool && pool.length > 0) {
    return pool[Math.floor(Math.random() * pool.length)]
  }
  return brand.registerUrl
}

export function randomizeBrandLink(
  event: Event,
  brand: Pick<BrandRecord, 'registerUrl' | 'registerUrls'>
): void {
  const target = event.currentTarget
  if (target instanceof HTMLAnchorElement && brand.registerUrls && brand.registerUrls.length > 0) {
    target.href = getBrandRegisterUrl(brand)
  }
}
