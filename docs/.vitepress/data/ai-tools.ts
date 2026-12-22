export interface AiToolRecord {
  id: string
  name: string
  category: 'chat' | 'coding' | 'media' | 'productivity'
  categoryLabel: string
  company: string
  officialUrl: string
  logo: string
  platforms: string[]
  summary: string
  networkNote: string
  commonIssue: string
  tutorialUrl: string
  featuredHome?: boolean
}

export const AI_TOOLS: AiToolRecord[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'chat',
    categoryLabel: '对话与大模型',
    company: 'OpenAI',
    officialUrl: 'https://chatgpt.com/',
    logo: '/images/logos/ai/chatgpt.svg',
    platforms: ['Web', 'iOS', 'Android', 'Windows', 'macOS'],
    summary: '通用对话、写作、推理与代码辅助平台，支持多模态交互与联网检索。',
    networkNote: '通常需选择支持地区（如美、日、新、台）的稳定节点出口，避免高频切换地区。',
    commonIssue: '地区不可用提示、Cloudflare 人机验证循环或会话连接中断。',
    tutorialUrl: '/ai-streaming/chatgpt-connection-troubleshooting',
    featuredHome: true
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'chat',
    categoryLabel: '对话与大模型',
    company: 'Anthropic',
    officialUrl: 'https://claude.ai/',
    logo: '/images/logos/ai/claude.svg',
    platforms: ['Web', 'iOS', 'Android', 'Desktop'],
    summary: '擅长长文本分析、结构化写作与软件工程协作的大模型产品。',
    networkNote: '对出口 IP 稳定性与风控较敏感，建议为相关域名单独指定固定单一地区节点。',
    commonIssue: '账号风控验证、登录重定向失败或长对话流式响应中断。',
    tutorialUrl: '/ai-streaming/claude-connection-issues',
    featuredHome: true
  },
  {
    id: 'gemini',
    name: 'Gemini',
    category: 'chat',
    categoryLabel: '对话与大模型',
    company: 'Google',
    officialUrl: 'https://gemini.google.com/',
    logo: '/images/logos/ai/gemini.svg',
    platforms: ['Web', 'Android', 'iOS'],
    summary: 'Google 推出的多模态 AI 助手，与搜索、Workspace 及 Android 生态深度整合。',
    networkNote: '需使用 Google 支持的海外地区节点，并确保账号地区设置与出口位置一致。',
    commonIssue: '提示当前国家或地区不支持，或 Google 登录态校验异常。',
    tutorialUrl: '/ai-streaming/gemini-access-troubleshooting',
    featuredHome: true
  },
  {
    id: 'deepseek',
    name: 'DeepSeek',
    category: 'chat',
    categoryLabel: '对话与大模型',
    company: 'DeepSeek（深度求索）',
    officialUrl: 'https://www.deepseek.com/',
    logo: '/images/logos/ai/deepseek.svg',
    platforms: ['Web', 'iOS', 'Android', 'API'],
    summary: '聚焦中文理解、推理与代码能力的大模型平台，提供网页端、移动端及 API。',
    networkNote: '国内环境通常可直连访问；开启代理规则模式时建议将相关域名加入直连名单，避免绕路增加延迟。',
    commonIssue: '误走海外全局代理导致响应变慢或触发不必要的区域验证。',
    tutorialUrl: '/ai-streaming/deepseek-environment-config',
    featuredHome: true
  },
  {
    id: 'grok',
    name: 'Grok',
    category: 'chat',
    categoryLabel: '对话与大模型',
    company: 'xAI',
    officialUrl: 'https://grok.com/',
    logo: '/images/logos/ai/grok.svg',
    platforms: ['Web', 'iOS', 'Android', 'X App'],
    summary: '由 xAI 推出的实时对话与检索 AI 助手，可结合 X 平台公开信息进行分析。',
    networkNote: '需海外常规节点访问，同时保持 X 相关域名与 Grok 域名处于同一出口策略。',
    commonIssue: '登录会话过期、页面加载缓慢或无法连接 API。',
    tutorialUrl: '/ai-streaming/ai-connection-checklist',
    featuredHome: true
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    category: 'chat',
    categoryLabel: '对话与大模型',
    company: 'Perplexity AI',
    officialUrl: 'https://www.perplexity.ai/',
    logo: '/images/logos/ai/perplexity.svg',
    platforms: ['Web', 'iOS', 'Android', 'macOS'],
    summary: '面向实时检索与引用溯源的 AI 搜索引擎，适合快速调研与资料核查。',
    networkNote: '建议使用低丢包海外节点，避免频繁变更 IP 引发验证拦截。',
    commonIssue: '反复出现人机验证或引用来源链接打不开。',
    tutorialUrl: '/ai-streaming/ai-connection-checklist',
    featuredHome: true
  },
  {
    id: 'cursor',
    name: 'Cursor',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    company: 'Anysphere',
    officialUrl: 'https://www.cursor.com/',
    logo: '/images/logos/ai/cursor.svg',
    platforms: ['Windows', 'macOS', 'Linux'],
    summary: '集成大模型补全与对话重构能力的桌面代码编辑器。',
    networkNote: '桌面客户端与插件更新建议开启 TUN 模式，避免部分后台子进程未走系统代理。',
    commonIssue: '登录超时、模型请求报 Connection Error 或扩展市场无法加载。',
    tutorialUrl: '/ai-streaming/ai-tools-and-proxy-clients'
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    company: 'GitHub',
    officialUrl: 'https://github.com/features/copilot',
    logo: '/images/logos/ai/github-copilot.svg',
    platforms: ['VS Code', 'JetBrains', 'Web'],
    summary: '深度集成于主流 IDE 的代码补全与 AI 编程助手。',
    networkNote: '需确保 GitHub API 与 Copilot 认证域名走稳定代理通道。',
    commonIssue: 'IDE 内令牌失效或补全请求频繁超时。',
    tutorialUrl: '/ai-streaming/ai-tools-and-proxy-clients'
  },
  {
    id: 'claude-code',
    name: 'Claude Code',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    company: 'Anthropic',
    officialUrl: 'https://www.anthropic.com/claude-code',
    logo: '/images/logos/ai/claude-code.svg',
    platforms: ['CLI (macOS / Linux / Windows)'],
    summary: '面向终端环境的代码库理解与自动化编程命令行工具。',
    networkNote: '命令行工具不默认读取系统浏览器代理，需配置环境变量或开启客户端 TUN 模式。',
    commonIssue: '终端提示网络超时或无法访问 Anthropic API。',
    tutorialUrl: '/subscription/what-is-tun-mode'
  },
  {
    id: 'openai-codex',
    name: 'OpenAI Codex CLI',
    category: 'coding',
    categoryLabel: 'AI 编程与开发',
    company: 'OpenAI',
    officialUrl: 'https://github.com/openai/codex',
    logo: '/images/logos/ai/openai-codex.svg',
    platforms: ['CLI (macOS / Linux / Windows)'],
    summary: '在本地终端运行的轻量开源编码代理工具。',
    networkNote: '需配置终端代理或 TUN 模式，并选用支持 OpenAI 服务的节点地区。',
    commonIssue: 'npm 安装慢、认证回调超时或 API 请求失败。',
    tutorialUrl: '/subscription/what-is-tun-mode'
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    category: 'media',
    categoryLabel: '图像与视频',
    company: 'Midjourney',
    officialUrl: 'https://www.midjourney.com/',
    logo: '/images/logos/ai/midjourney.svg',
    platforms: ['Web', 'Discord'],
    summary: '专注于艺术化与高质量视觉生成的图像创作平台。',
    networkNote: '需保证图片 CDN 与 Discord 域名均正常走代理，避免大图加载失败。',
    commonIssue: '网页端缩略图裂开、Discord 图片无法预览。',
    tutorialUrl: '/ai-streaming/ai-connection-checklist'
  },
  {
    id: 'notion-ai',
    name: 'Notion AI',
    category: 'productivity',
    categoryLabel: '音频与效率',
    company: 'Notion Labs',
    officialUrl: 'https://www.notion.so/product/ai',
    logo: '/images/logos/ai/notion-ai.svg',
    platforms: ['Web', 'Windows', 'macOS', 'iOS', 'Android'],
    summary: '内嵌于知识库与文档协作工具的摘要、写作与问答辅助功能。',
    networkNote: '桌面客户端同步建议在规则模式下保留 Notion 相关域名的稳定代理路径。',
    commonIssue: '文档加载缓慢或 AI 补全无响应。',
    tutorialUrl: '/ai-streaming/ai-tools-and-proxy-clients'
  }
]

export const HOME_AI_TOOLS = AI_TOOLS.filter((t) => t.featuredHome)
