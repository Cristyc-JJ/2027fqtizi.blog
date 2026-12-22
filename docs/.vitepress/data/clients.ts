export interface ClientRecord {
  id: string
  name: string
  tag: string
  core: string
  platforms: string[]
  logo: string
  logoVerified: boolean
  summary: string
  officialUrl: string
  downloadUrl: string
  downloadTip: string
  tutorialUrl: string
  faqSummary: string
}

export const CLIENTS: ClientRecord[] = [
  {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    tag: '桌面端首选',
    core: 'Mihomo (Clash Meta)',
    platforms: ['Windows', 'macOS', 'Linux'],
    logo: '/images/logos/clients/clash-verge-rev.png',
    logoVerified: true,
    summary: '活跃维护的开源 Clash 桌面客户端，内置 Mihomo 内核，支持 TUN 模式、规则覆写与定时自动更新订阅。',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    downloadUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    downloadTip: 'Windows 选 x64-setup.exe；Apple Silicon Mac 选 aarch64.dmg，Intel Mac 选 x64.dmg。',
    tutorialUrl: '/clients/clash-verge-rev-guide',
    faqSummary: '若出现更新失败，先检查系统时间与订阅地址完整性，必要时切换至代理更新或手动导入。'
  },
  {
    id: 'shadowrocket',
    name: 'Shadowrocket',
    tag: 'iOS 常用客户端',
    core: '独立全协议引擎',
    platforms: ['iOS', 'iPadOS'],
    logo: '/images/logos/clients/shadowrocket.jpg',
    logoVerified: true,
    summary: 'iPhone 与 iPad 上广泛使用的代理客户端（俗称小火箭），协议兼容性强，支持通用与 Clash 订阅导入。',
    officialUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    downloadUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    downloadTip: '需使用非中国大陆地区 Apple ID 在 App Store 正版购买下载，避免第三方共享账号风险。',
    tutorialUrl: '/clients/shadowrocket-guide',
    faqSummary: '点击右上角“+”将类型设为 Subscribe，粘贴订阅链接保存并开启连接即可。'
  },
  {
    id: 'v2rayn',
    name: 'v2rayN',
    tag: 'Windows 经典',
    core: 'Xray / Mihomo / sing-box',
    platforms: ['Windows', 'macOS', 'Linux'],
    logo: '/images/logos/clients/v2rayn.png',
    logoVerified: true,
    summary: '老牌开源多内核桌面客户端，界面简洁轻量，同时兼容 Base64 通用订阅与多内核规则配置。',
    officialUrl: 'https://github.com/2dust/v2rayN',
    downloadUrl: 'https://github.com/2dust/v2rayN/releases',
    downloadTip: 'Windows 新手建议下载含内核的 desktop.zip 压缩包，解压至无中文路径目录后运行。',
    tutorialUrl: '/clients/v2rayn-setup-guide',
    faqSummary: '若浏览器无响应，确认底部状态栏已开启“自动配置系统代理”且端口未被占用。'
  },
  {
    id: 'v2rayng',
    name: 'v2rayNG',
    tag: 'Android 轻量',
    core: 'Xray-core',
    platforms: ['Android'],
    logo: '/images/logos/clients/v2rayng.png',
    logoVerified: true,
    summary: '安卓平台经典开源代理客户端，体积小巧、稳定性好，支持订阅分组管理与分应用代理。',
    officialUrl: 'https://github.com/2dust/v2rayNG',
    downloadUrl: 'https://github.com/2dust/v2rayNG/releases',
    downloadTip: '主流安卓设备选择 arm64-v8a.apk；不确定 CPU 架构时选择 universal.apk。',
    tutorialUrl: '/clients/v2rayng-guide',
    faqSummary: '部分定制系统会后台杀进程，建议为 v2rayNG 开启电池无限制与后台自启动。'
  },
  {
    id: 'clash-meta-android',
    name: 'Clash Meta for Android',
    tag: 'Android Clash 首选',
    core: 'Mihomo (Clash Meta)',
    platforms: ['Android'],
    logo: '/images/logos/clients/clash-meta-android.png',
    logoVerified: true,
    summary: '专为 Android 设计的 Mihomo 内核客户端，完整支持 Clash YAML 规则集及现代代理协议。',
    officialUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid',
    downloadUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases',
    downloadTip: '在 GitHub Release 页面下载 meta-arm64-v8a-release.apk 并核对仓库所有者为 MetaCubeX。',
    tutorialUrl: '/clients/android-client-guide',
    faqSummary: '若配置导入报错，检查订阅是否返回合法 YAML 而非 Base64 文本。'
  },
  {
    id: 'stash',
    name: 'Stash',
    tag: 'iOS / macOS 规则引擎',
    core: 'Clash 兼容引擎',
    platforms: ['iOS', 'macOS'],
    logo: '/images/logos/clients/clashmi.jpg',
    logoVerified: false,
    summary: '面向苹果生态的规则代理工具，完整兼容 Clash 配置语法，提供策略组、覆写与脚本能力。',
    officialUrl: 'https://stash.ws/',
    downloadUrl: 'https://apps.apple.com/us/app/stash-rule-based-proxy/id1596063349',
    downloadTip: '通过外区 App Store 正版获取；注意官方 Logo 资源当前为占位，待核验替换。',
    tutorialUrl: '/clients/stash-client-guide',
    faqSummary: '支持直接导入标准 Clash YAML 订阅，建议开启按需连接以提升移动端切换稳定性。'
  },
  {
    id: 'sing-box',
    name: 'sing-box',
    tag: '原生态通用核心',
    core: 'sing-box',
    platforms: ['Android', 'iOS', 'macOS', 'Linux'],
    logo: '/images/logos/clients/sing-box.png',
    logoVerified: true,
    summary: '新一代高性能通用代理平台与官方客户端，内存占用低，适合搭配 SRS 二进制规则集使用。',
    officialUrl: 'https://sing-box.sagernet.org/',
    downloadUrl: 'https://github.com/SagerNet/sing-box/releases',
    downloadTip: 'Android 端可使用官方 SFA 客户端；iOS/macOS 需通过外区 App Store 下载。',
    tutorialUrl: '/clients/sing-box-basics',
    faqSummary: '配置文件为 JSON 格式，与 Clash YAML 不通用，需要确认订阅支持 sing-box 输出。'
  },
  {
    id: 'hiddify',
    name: 'Hiddify',
    tag: '开源全平台',
    core: 'sing-box',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    logo: '/images/logos/clients/hiddify.jpg',
    logoVerified: true,
    summary: '界面简洁的开源全平台代理客户端，基于 sing-box 内核构建，对新协议与自动分流支持友好。',
    officialUrl: 'https://hiddify.com/',
    downloadUrl: 'https://github.com/hiddify/hiddify-app/releases',
    downloadTip: 'Windows 选择 Setup-x64.exe；Android 选择 arm64.apk；注意核对官方仓库 hiddify/hiddify-app。',
    tutorialUrl: '/clients/hiddify-guide',
    faqSummary: '如遇到规则异常，可在设置中切换区域预设并更新远程路由规则。'
  },
  {
    id: 'karing',
    name: 'Karing',
    tag: '全平台统一体验',
    core: 'sing-box',
    platforms: ['Windows', 'macOS', 'Android', 'iOS'],
    logo: '/images/logos/clients/karing.jpg',
    logoVerified: true,
    summary: '基于 sing-box 的多平台客户端，兼容 Clash 与通用订阅导入，适合需要在多设备间统一操作习惯的用户。',
    officialUrl: 'https://github.com/KaringX/karing',
    downloadUrl: 'https://github.com/KaringX/karing/releases',
    downloadTip: '桌面与安卓可从 GitHub Releases 下载；iOS 需通过外区 App Store 获取。',
    tutorialUrl: '/clients/karing-overview',
    faqSummary: '首次配置建议启用新手模式并按引导完成分流地区设置。'
  },
  {
    id: 'flclash',
    name: 'FlClash',
    tag: '跨平台 Mihomo',
    core: 'Mihomo (Clash Meta)',
    platforms: ['Windows', 'macOS', 'Android', 'Linux'],
    logo: '/images/logos/clients/flclash.webp',
    logoVerified: true,
    summary: '基于 Flutter 开发的跨平台 Mihomo 客户端，桌面端与移动端界面一致，操作直观。',
    officialUrl: 'https://github.com/chen08209/FlClash',
    downloadUrl: 'https://github.com/chen08209/FlClash/releases',
    downloadTip: '根据系统与芯片架构下载对应的安装包（setup.exe / .dmg / arm64-v8a.apk）。',
    tutorialUrl: '/clients/multi-device-sync-management',
    faqSummary: '多设备同时使用同一订阅时，需注意服务商对同时在线设备数与流量的限制。'
  }
]
