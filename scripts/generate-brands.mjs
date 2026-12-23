import fs from 'node:fs'
import path from 'node:path'

const BRANDS_DIR = path.join(process.cwd(), 'docs', 'brands')
fs.mkdirSync(BRANDS_DIR, { recursive: true })

// Simple parser reading verified brand objects directly from our brands.ts is unnecessary; keep in sync here
const brands = [
  {
    rank: 1, slug: 'edgenova', name: '边缘节点', en: 'EdgeNova', featured: true,
    url: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    urls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9'
    ],
    logo: '/images/logos/brands/edgenova.webp', code: 'xk808',
    line: '全线 IPLC 专线', nodes: '200+ 全球节点（第三方资料）', mult: '1x（高峰不降速）',
    proto: 'V2Ray / Trojan / Shadowsocks', dev: '不限设备数（Win / Mac / iOS / Android）',
    monthly: '¥15 / 月（限时体验月付）；常规月付 ¥22 / 月起（折后约 ¥17.6）',
    annual: '约 ¥5.9 / 月（45GB/月 · 年付用券折算最低价）',
    extra: '另提供不限时流量包参考（¥100–¥168，以官网实时为准）',
    ai: '支持 ChatGPT 等主流 AI 工具（建议避开香港节点）及常见流媒体解锁',
    summary: '全线 IPLC 专线架构，覆盖 200+ 全球节点，全节点 1x 倍率且不限同时在线设备数。主打最低约 ¥5.9/月（45GB/月 年付用券折算）与 ¥15/月「限时体验月付」双入门选择，兼顾晚高峰稳定性、AI 工具及流媒体日常访问。'
  },
  {
    rank: 2, slug: 'jilianyun', name: '极连云', en: 'JilianCloud',
    url: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    logo: '/images/logos/brands/jilianyun.webp', code: 'JLY888',
    line: '全 IPLC 专线 + 多站 BGP 中转', nodes: '150+ 节点（第三方资料）', mult: '1x（晚高峰不限速）',
    proto: 'V2Ray / Trojan / Shadowsocks', dev: '不限同时使用客户端数量',
    monthly: '¥18 / 月起（100GB/月）', annual: '¥96 / 年起（体验年付）',
    extra: '¥399（600GB 不限时）',
    ai: '支持 ChatGPT、TikTok 等主流服务（第三方公开资料）',
    summary: '多站 BGP 中转结合全 IPLC 专线架构（最高 2.5Gbps），覆盖 150+ 节点，全节点 1x 倍率且不限设备数，同时提供 ¥96 限时年付与 ¥399 不限时 600GB 套餐。'
  },
  {
    rank: 3, slug: 'guangnianti', name: '光年梯', en: 'Lightyear',
    url: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    logo: '/images/logos/brands/guangnianti.webp', code: 'GNT80',
    line: '全程 IPLC 物理专线', nodes: '120+ 节点（第三方资料）', mult: '1x（晚高峰不限速）',
    proto: 'VLESS / Trojan / Hysteria 2', dev: '不限同时在线客户端数量',
    monthly: '¥18 / 月起（110GB/月）', annual: '¥89 / 年起（限时年付）',
    extra: '可选 ¥680/月独享专线',
    ai: '支持 ChatGPT / TikTok 等主流平台（第三方公开资料）',
    summary: '全程 IPLC 物理专线（最高 2.5Gbps），支持 VLESS、Trojan 与 Hysteria 2 前沿协议，全节点 1x 倍率且不限设备数，另提供独享私人专线方案。'
  },
  {
    rank: 4, slug: 'sujie', name: '速界', en: 'SpeedWorld',
    url: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    logo: '/images/logos/brands/sujie.webp', code: 'sujie888',
    line: 'IEPL 企业级专线', nodes: '160+ 节点（第三方资料）', mult: '以官网为准',
    proto: 'V2Ray / Trojan', dev: '不限设备数（Win / Mac / PS / Xbox）',
    monthly: '¥25 / 月起（活动起步 ¥15）', annual: '¥255 / 年起', extra: '150GB–1200GB / 月四档梯度',
    ai: '支持主流地区节点访问 ChatGPT / Claude（第三方公开资料）',
    summary: '采用 IEPL 企业级专线架构，针对低丢包与多端场景优化，覆盖 Win/Mac/PS/Xbox 多端且不限设备数，提供 150GB 至 1200GB 四档阶梯流量套餐。'
  },
  {
    rank: 5, slug: 'kuaili', name: '快狸', en: 'KuaiLi',
    url: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    logo: '/images/logos/brands/kuaili.webp', code: 'kl888',
    line: 'BGP 三网优化中转 + 专线备份', nodes: '140+ 节点（第三方资料）', mult: '以官网为准',
    proto: 'V2Ray / Shadowsocks', dev: '不限同时在线设备数',
    monthly: '¥15 / 月起（50GB/月）', annual: '以官网实时为准', extra: '50GB–500GB / 月',
    ai: '支持美/日/新节点接入 ChatGPT 与 Claude（第三方公开资料）',
    summary: '主打新手友好、一键订阅与高性价比，采用 BGP 三网优化中转搭配专线备份，提供 ¥15/月（50GB）低门槛入门及多档大流量套餐。'
  },
  {
    rank: 6, slug: 'kexinyun', name: '可信云', en: 'Kosing Cloud',
    url: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    logo: '/images/logos/brands/kexinyun.webp', code: 'kxy80',
    line: 'IEPL 专线', nodes: '110+ 节点（第三方资料）', mult: '以官网为准',
    proto: 'VLESS / Trojan', dev: '全平台支持（并发数以官网为准）',
    monthly: '¥15 / 月起（60GB/月）', annual: '¥96 / 年（小流量包）', extra: '60GB–600GB / 月',
    ai: '支持常见美/日/新节点访问 AI 服务（第三方公开资料）',
    summary: '强调高强度加密传输、无日志策略与隐私保护，采用 IEPL 专线架构，支持 VLESS 与 Trojan 协议，提供 ¥15/月小包及 ¥96/年轻量年付。'
  },
  {
    rank: 7, slug: 'yunjiexian', name: '云界线', en: 'YunJieXian',
    url: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    logo: '/images/logos/brands/yunjiexian.webp', code: 'yjx888',
    line: 'IEPL 基础专线', nodes: '120+ 节点（第三方资料）', mult: '以官网为准',
    proto: 'Shadowsocks / Trojan', dev: '全平台通用客户端支持',
    monthly: '¥15.4 / 月起（原价 ¥22，7折码 yjx888）', annual: '以官网实时为准', extra: '以官网实时档位为准',
    ai: '支持美/日/新节点访问 AI 工具（第三方公开资料）',
    summary: '主打 IEPL 基础专线方案，月付门槛友好（原价 ¥22/月，参考 7 折优惠码 yjx888 后约 ¥15.4/月起），适合轻量日常访问或作为备用专线。'
  },
  {
    rank: 8, slug: 'dalaoyun', name: '大佬云', en: 'DaLaoYun',
    url: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    logo: '/images/logos/brands/dalaoyun.webp', code: 'dly88',
    line: '多线 IEPL + 多地 BGP', nodes: '180+ 节点（第三方资料）', mult: '以官网为准',
    proto: 'Shadowsocks / Trojan', dev: '支持家庭多终端同时在线',
    monthly: '¥16.1 / 月起（原价 ¥23，7折码 dly88）', annual: '以官网实时为准', extra: '以官网实时档位为准',
    ai: '适合 AI 工具与多终端并发使用（第三方公开资料）',
    summary: '多线 IEPL 专线结合多地 BGP 节点，节点数量丰富（180+ 第三方资料），适合家庭多设备共享、AI 工具与日常高清流媒体使用。'
  },
  {
    rank: 9, slug: 'huanqiuti', name: '环球梯', en: 'HuanQiuTi',
    url: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    logo: '/images/logos/brands/huanqiuti.webp', code: 'HQ66',
    line: 'BGP 中转 + IEPL 专线', nodes: '100+ 节点（第三方资料）', mult: '以官网为准',
    proto: 'Shadowsocks / Trojan', dev: '全平台主流客户端通用',
    monthly: '¥15.4 / 月起（原价 ¥22，7折码 HQ66）', annual: '以官网实时为准', extra: '以官网实时档位为准',
    ai: '支持轻办公与 AI 查询（第三方公开资料）',
    summary: '采用 BGP 中转搭配 IEPL 专线混合架构，入门门槛低、配置简单，适合首次尝试代理订阅、轻办公与普通网页浏览用户。'
  },
  {
    rank: 10, slug: 'shandianshu', name: '闪电鼠', en: 'ShanDianShu',
    url: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    logo: '/images/logos/brands/shandianshu.webp', code: 'sd88',
    line: 'IEPL 双入口冗余专线', nodes: '110+ 节点（第三方资料）', mult: '以官网为准',
    proto: 'Shadowsocks / Trojan', dev: '全平台客户端支持',
    monthly: '¥15.4 / 月起（原价 ¥22，7折码 sd88）', annual: '以官网实时为准', extra: '以官网实时档位为准',
    ai: '支持 4K 高清流媒体与 AI 工具连接（第三方公开资料）',
    summary: '采用 IEPL 双入口冗余架构以降低单点故障风险，适合注重日常办公、4K 视频与连接稳定性的主力线路用户。'
  },
  {
    rank: 11, slug: 'liulianyun', name: '榴莲云', en: 'LiuLianYun',
    url: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    logo: '/images/logos/brands/liulianyun.webp', code: 'll88',
    line: 'IPLC / IEPL 组合专线', nodes: '120+ 节点（第三方资料）', mult: '以官网为准',
    proto: 'Shadowsocks / Trojan', dev: '全平台客户端支持',
    monthly: '¥16.8 / 月起（原价 ¥24，7折码 ll88）', annual: '以官网实时为准', extra: '以官网实时档位为准',
    ai: '支持常见美/日/新节点接入 AI 工具（第三方公开资料）',
    summary: '采用 IPLC/IEPL 组合专线，节点地区分布均衡，侧重高清流媒体播放、AI 工具与日常顺畅浏览体验。'
  },
  {
    rank: 12, slug: 'shenxing', name: '神行加速', en: 'ShenXing',
    url: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    logo: '/images/logos/brands/shenxing.webp', code: 'sx0077',
    line: 'IEPL 智能选路专线', nodes: '100+ 节点（第三方资料）', mult: '以官网为准',
    proto: 'Shadowsocks / Trojan', dev: '手机、平板与桌面全平台支持',
    monthly: '¥16.1 / 月起（原价 ¥23，7折码 sx0077）', annual: '以官网实时为准', extra: '以官网实时档位为准',
    ai: '支持移动端 AI 应用连接（第三方公开资料）',
    summary: '采用 IEPL 智能选路优化，针对蜂窝移动网络与 Wi-Fi 频繁切换场景做了衔接优化，适合手机、平板与移动办公用户。'
  }
]

for (const b of brands) {
  const edgeHighlight = b.featured ? `
::: tip 两大吸睛入门档位（明确区分计费周期）
- **最低价 · 年付 45GB/月（用券折算）：约 ¥5.9 / 月** —— 需按年一次性付款并叠加适用优惠券，并非无条件月付价。
- **限时体验月付：¥15 / 月** —— 按月付费、低门槛试错，适合初次体验本地宽带与客户端兼容性。
- **参考优惠码**：\`${b.code}\`（具体规则与有效期以官网实时结算页为准）
:::
` : ''

  const md = `---
title: ${b.name}（${b.en}）评测与套餐价格｜2027梯子推荐档案 #${String(b.rank).padStart(2, '0')}
description: ${b.name}（${b.en}）完整品牌档案：${b.line}，${b.monthly}，优惠码 ${b.code}，含官方Logo、线路协议、套餐信息与注册入口。
category: ${b.featured ? '主推品牌档案' : '梯子推荐档案'}
date: 2026-12-22
article: false
---

<div style="display:flex;align-items:center;gap:16px;margin:8px 0 18px;">
  <img src="${b.logo}" alt="${b.name} 官方 Logo" width="56" height="56" style="width:56px;height:56px;object-fit:contain;background:#fff;border:1px solid #dedad0;padding:4px;" />
  <div>
    <div style="font-size:11px;letter-spacing:0.14em;color:#A58B5E;">2027 梯子推荐榜单 #${String(b.rank).padStart(2, '0')}${b.featured ? ' · 全站主推' : ''}</div>
    <h1 style="margin:2px 0 0;border:none;padding:0;">${b.name}（${b.en}）</h1>
  </div>
</div>

${b.summary}
${edgeHighlight}
## 核心参数与套餐参考表

| 项目 | 公开参考信息 |
| --- | --- |
| 品牌名称 | ${b.name}（${b.en}） |
| 线路架构 | ${b.line} |
| 节点规模 | ${b.nodes} |
| 月付参考 | **${b.monthly}** |
| 年付 / 折算参考 | **${b.annual}** |
| 补充说明 | ${b.extra} |
| 流量倍率 | ${b.mult} |
| 支持协议 | ${b.proto} |
| 设备数量 | ${b.dev} |
| AI / 流媒体兼容 | ${b.ai} |
| 参考优惠码 | \`${b.code}\` |
| 官方注册入口 | <a href="${b.url}" target="_blank" rel="noopener noreferrer sponsored nofollow">前往 ${b.name} 官方注册页 ↗</a> |

> **商业披露与核验说明**：本页包含推广注册链接。所有参考价格、优惠码与节点规模信息来源于公开资料整理，下单前请务必以官方网站实时结算页公示为准。

## 配套客户端教程

- [Clash Verge Rev 安装与使用指南（Windows / macOS）](/clients/clash-verge-rev-guide)
- [Shadowrocket 小火箭完整教程（iPhone / iPad）](/clients/shadowrocket-guide)
- [V2RayN 安装与订阅导入（Windows）](/clients/v2rayn-setup-guide)
- [返回 2027 梯子推荐完整榜单（12 家）](/brands/)
`
  fs.writeFileSync(path.join(BRANDS_DIR, `${b.slug}.md`), md, 'utf-8')
}

console.log(`Generated ${brands.length} full brand archive pages with real logos.`)
