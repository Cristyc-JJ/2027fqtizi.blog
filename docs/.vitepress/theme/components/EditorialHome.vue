<script setup lang="ts">
import { onMounted } from 'vue'
import { CATEGORIES } from '../../data/categories'
import { FOOTER_COLUMNS } from '../../data/navigation'
import NetworkHero from './NetworkHero.vue'
import ClientDirectory from './ClientDirectory.vue'
import AiToolsDirectory from './AiToolsDirectory.vue'
import BrandShowcase from './BrandShowcase.vue'
import FaqAccordion from './FaqAccordion.vue'

const featuredMain = {
  eyebrow: 'FEATURED ESSAY · 深度选购',
  title: '2027梯子推荐完整选购指南：从计费结构到稳定性的理性框架',
  summary: '不依赖夸张榜单与虚构测速，从套餐计费周期、年付优惠折算条件、协议兼容性、退款条款与日常使用场景五个维度，建立可长期复用的机场选购判断方法。',
  href: '/recommendations/2027-ladder-buying-guide',
  image: '/images/topics/topic-recommendations.svg',
  readTime: '深度阅读 · 选购框架'
}

const featuredSecondary = [
  {
    eyebrow: 'CLIENT RESEARCH',
    title: 'Clash Verge Rev 安装与使用指南：桌面端配置全流程',
    summary: '涵盖 Windows 与 macOS 安装包架构选择、订阅导入、规则模式与 TUN 模式启停要点。',
    href: '/clients/clash-verge-rev-guide'
  },
  {
    eyebrow: 'DIAGNOSTICS',
    title: '客户端显示已连接但网页无法打开：七步分层排查法',
    summary: '快速区分本地 DNS 异常、系统代理冲突、节点失效与分流规则误判，定位真实故障点。',
    href: '/troubleshooting/connected-but-no-internet'
  }
]

const quickTroubleshooting = [
  { code: 'D-01', symptom: '节点全部超时 / 延迟显示 -1', cause: '订阅过期、系统时间误差或本地网络拦截', href: '/troubleshooting/node-timeout-troubleshooting' },
  { code: 'D-02', symptom: '客户端已连接但网页打不开', cause: '系统代理未生效、DNS 异常或规则模式误判', href: '/troubleshooting/connected-but-no-internet' },
  { code: 'D-03', symptom: 'Clash 订阅拉取更新失败', cause: '订阅链接失效、拉取链路受阻或本地代理回环', href: '/subscription/clash-subscription-update-failed' },
  { code: 'D-04', symptom: 'ChatGPT / Claude 地区报错', cause: '出口地区不支持、风控切换或分流遗漏', href: '/ai-streaming/chatgpt-connection-troubleshooting' },
  { code: 'D-05', symptom: 'Windows 系统代理冲突或重置', cause: '残留端口占用、其他安全软件或扩展接管', href: '/troubleshooting/windows-system-proxy-fix' }
]

const latestUpdates = [
  { date: '2026-12-22', cat: '视觉纠偏', title: '完成 V2.0 全站行业视觉重构：移除无关摄影素材，升级全球网络拓扑 Hero 与七大技术示意图', href: '/guide/' },
  { date: '2026-12-22', cat: '品牌档案', title: '2027 梯子品牌档案库上线（主推边缘节点 + 11 家待核验横向档案）', href: '/brands/' },
  { date: '2026-12-22', cat: '工具中心', title: '客户端研究中心与 AI 工具目录完成 31 个真实官方 Logo 本地化接入', href: '/ai/' },
  { date: '2026-12-22', cat: '技术SEO', title: '全站 94 页静态构建、自动 Sitemap、JSON-LD 与 Apache 部署配置就绪', href: '/sitemap.xml' }
]

onMounted(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (prefersReduced || !('IntersectionObserver' in window)) return

  const nodes = document.querySelectorAll('.ed-reveal')
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-pending')
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  )

  nodes.forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.top > window.innerHeight * 0.92) {
      el.classList.add('is-pending')
      observer.observe(el)
    }
  })
})
</script>

<template>
  <main class="editorial-home">
    <!-- Section 1: Global Network Topology & Client Hero -->
    <NetworkHero />

    <!-- Section 2: 2027梯子推荐与机场品牌专区 (PRIME Commercial Zone) -->
    <section id="recommended-brands" class="ed-section ed-section--alt" aria-labelledby="brands-heading">
      <div class="ed-container">
        <div class="ed-section-head ed-reveal">
          <div class="ed-section-head-main">
            <p class="ed-en-eyebrow">AIRPORT SELECTION · 01</p>
            <h2 id="brands-heading" class="ed-section-title">2027 梯子推荐与机场品牌专区</h2>
            <p class="ed-section-sub">明确区分月付标价与年付优惠折算参考。重点展示主推品牌“边缘节点”，其余 11 家机场作为横向参考档案收录。</p>
          </div>
          <a href="/brands/" class="ed-text-link">浏览全部 12 家品牌档案 →</a>
        </div>

        <div class="ed-reveal">
          <BrandShowcase />
        </div>
      </div>
    </section>

    <!-- Section 3: 七大知识中心 (Technical Editorial Visual Grid) -->
    <section class="ed-section" aria-labelledby="topics-heading">
      <div class="ed-container">
        <div class="ed-section-head ed-reveal">
          <div class="ed-section-head-main">
            <p class="ed-en-eyebrow">KNOWLEDGE ARCHIVE · 02</p>
            <h2 id="topics-heading" class="ed-section-title">七大知识中心</h2>
            <p class="ed-section-sub">全部采用网络拓扑、客户端界面、YAML 规则与安全校验等行业专属示意图，直达 70 篇原创指南。</p>
          </div>
          <a href="/guide/" class="ed-text-link">进入基础入门 →</a>
        </div>

        <div class="topics-grid">
          <a
            v-for="(topic, idx) in CATEGORIES"
            :key="topic.id"
            :href="topic.path"
            class="topic-card ed-reveal"
            :class="{ 'topic-card--wide': idx === 0 || idx === 6 }"
          >
            <div class="ed-img-frame topic-card__media">
              <img :src="topic.coverImage" :alt="`${topic.title} 网络技术示意图`" loading="lazy" />
            </div>
            <div class="topic-card__body">
              <span class="topic-card__eyebrow">
                <span class="ed-numeral">{{ topic.code }}</span> · {{ topic.englishLabel }} · {{ topic.articleCount }} 篇
              </span>
              <h3 class="topic-card__title">{{ topic.title }}</h3>
              <p class="topic-card__desc">{{ topic.shortDesc }}</p>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 4: 精选深度教程 (Magazine Layout) -->
    <section class="ed-section ed-section--alt" aria-labelledby="featured-heading">
      <div class="ed-container">
        <div class="ed-section-head ed-reveal">
          <div class="ed-section-head-main">
            <p class="ed-en-eyebrow">EDITORIAL PICK · 03</p>
            <h2 id="featured-heading" class="ed-section-title">精选深度教程</h2>
            <p class="ed-section-sub">围绕选购决策、客户端配置与高频连接故障提供系统化拆解。</p>
          </div>
          <a href="/recommendations/" class="ed-text-link">查看更多选购指南 →</a>
        </div>

        <div class="magazine-grid ed-reveal">
          <a :href="featuredMain.href" class="mag-lead">
            <div class="ed-img-frame mag-lead__media">
              <img :src="featuredMain.image" :alt="featuredMain.title" loading="lazy" />
            </div>
            <div class="mag-lead__body">
              <p class="ed-en-eyebrow">{{ featuredMain.eyebrow }}</p>
              <h3 class="mag-lead__title">{{ featuredMain.title }}</h3>
              <p class="mag-lead__desc">{{ featuredMain.summary }}</p>
              <span class="mag-lead__meta">{{ featuredMain.readTime }}</span>
            </div>
          </a>

          <div class="mag-side">
            <a v-for="item in featuredSecondary" :key="item.href" :href="item.href" class="mag-secondary">
              <p class="ed-en-eyebrow">{{ item.eyebrow }}</p>
              <h3 class="mag-secondary__title">{{ item.title }}</h3>
              <p class="mag-secondary__desc">{{ item.summary }}</p>
              <span class="ed-text-link">阅读全文 →</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 5: 客户端研究中心 (Software Directory Layout) -->
    <section class="ed-section" aria-labelledby="clients-heading">
      <div class="ed-container">
        <div class="ed-section-head ed-reveal">
          <div class="ed-section-head-main">
            <p class="ed-en-eyebrow">CLIENTS DIRECTORY · 04</p>
            <h2 id="clients-heading" class="ed-section-title">客户端研究中心</h2>
            <p class="ed-section-sub">真实客户端图标、开源项目官方地址、下载选包提示与对应使用教程。</p>
          </div>
          <a href="/clients/" class="ed-text-link">进入客户端中心 →</a>
        </div>

        <div class="ed-reveal">
          <ClientDirectory compact />
        </div>
      </div>
    </section>

    <!-- Section 6: AI 工具指南 (Logo Matrix Layout) -->
    <section class="ed-section ed-section--alt" aria-labelledby="ai-heading">
      <div class="ed-container">
        <div class="ed-section-head ed-reveal">
          <div class="ed-section-head-main">
            <p class="ed-en-eyebrow">AI &amp; MEDIA MATRIX · 05</p>
            <h2 id="ai-heading" class="ed-section-title">AI 工具与网络环境指南</h2>
            <p class="ed-section-sub">汇总 ChatGPT、Claude、Gemini、DeepSeek、Grok、Perplexity 的真实图标、官网与节点地区策略。</p>
          </div>
          <a href="/ai/" class="ed-text-link">查看完整 AI 工具目录 →</a>
        </div>

        <div class="ed-reveal">
          <AiToolsDirectory home-only />
        </div>
      </div>
    </section>

    <!-- Section 7: 热门故障排查索引 (Problem Index Table Layout - distinct rhythm) -->
    <section class="ed-section" aria-labelledby="diag-heading">
      <div class="ed-container">
        <div class="ed-section-head ed-reveal">
          <div class="ed-section-head-main">
            <p class="ed-en-eyebrow">DIAGNOSTICS INDEX · 06</p>
            <h2 id="diag-heading" class="ed-section-title">网络故障快速排查索引</h2>
            <p class="ed-section-sub">按典型故障症状快速定位原因与对应排查手册。</p>
          </div>
          <a href="/troubleshooting/" class="ed-text-link">查看全部排错教程 →</a>
        </div>

        <div class="diag-table ed-reveal">
          <a v-for="row in quickTroubleshooting" :key="row.code" :href="row.href" class="diag-row">
            <span class="diag-code ed-numeral">{{ row.code }}</span>
            <span class="diag-symptom">{{ row.symptom }}</span>
            <span class="diag-cause">{{ row.cause }}</span>
            <span class="diag-go">查看步骤 →</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Section 8: 热门问题 FAQ -->
    <section class="ed-section ed-section--alt" aria-labelledby="faq-heading">
      <div class="ed-container">
        <div class="ed-section-head ed-reveal">
          <div class="ed-section-head-main">
            <p class="ed-en-eyebrow">FREQUENT QUESTIONS · 07</p>
            <h2 id="faq-heading" class="ed-section-title">热门问题 FAQ</h2>
          </div>
          <a href="/faq/" class="ed-text-link">查看全部问答 →</a>
        </div>

        <div class="ed-reveal">
          <FaqAccordion />
        </div>
      </div>
    </section>

    <!-- Section 9: 知识库最新更新 -->
    <section class="ed-section" aria-labelledby="updates-heading">
      <div class="ed-container">
        <div class="ed-section-head ed-reveal">
          <div class="ed-section-head-main">
            <p class="ed-en-eyebrow">CHANGELOG · 08</p>
            <h2 id="updates-heading" class="ed-section-title">知识库最新更新</h2>
          </div>
        </div>

        <ul class="updates-list ed-reveal">
          <li v-for="u in latestUpdates" :key="u.title" class="updates-row">
            <span class="updates-date">{{ u.date }}</span>
            <span class="updates-cat">{{ u.cat }}</span>
            <a :href="u.href" class="updates-title">{{ u.title }}</a>
          </li>
        </ul>
      </div>
    </section>

    <!-- Section 10: Footer -->
    <footer class="ed-footer">
      <div class="ed-container">
        <div class="ed-footer-grid">
          <div>
            <p class="ed-en-eyebrow" style="margin-bottom: 10px">2027FQTIZI.BLOG</p>
            <h3 class="ed-footer-brand">2027翻墙梯子研究所</h3>
            <p class="ed-footer-desc">
              专注 2027 梯子推荐、翻墙机场品牌档案、套餐价格比较、客户端配置教程与网络故障排查的独立中文知识平台。
            </p>
          </div>

          <div v-for="col in FOOTER_COLUMNS" :key="col.title" class="ed-footer-col">
            <h4>{{ col.title }}</h4>
            <ul>
              <li v-for="link in col.links" :key="link.link">
                <a :href="link.link">{{ link.text }}</a>
              </li>
            </ul>
          </div>
        </div>

        <div class="ed-footer-bottom">
          <span>© 2026–2027 2027翻墙梯子研究所 (2027fqtizi.blog).</span>
          <span>本站含部分商业推广链接并已如实披露；不虚构测速与实时监控数据。</span>
        </div>
      </div>
    </footer>
  </main>
</template>

<style scoped>
/* Seven Knowledge Centers Grid (Asymmetric Editorial Technical Layout) */
.topics-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
}

.topic-card {
  grid-column: span 4;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  background: var(--ivory-surface);
  border: 1px solid var(--ivory-line);
  transition: border-color 0.25s ease;
}

.topic-card:hover {
  border-color: var(--ivory-gold);
}

.topic-card--wide {
  grid-column: span 6;
}

.topic-card__media {
  aspect-ratio: 800 / 540;
  border-bottom: 1px solid var(--ivory-line);
}

.topic-card__body {
  padding: 20px 22px 24px;
}

.topic-card__eyebrow {
  display: block;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ivory-muted);
  margin-bottom: 8px;
}

.topic-card__title {
  font-family: var(--font-serif-zh);
  font-size: 20px;
  font-weight: 600;
  color: var(--ivory-ink);
  margin: 0 0 8px;
  transition: color 0.2s ease;
}

.topic-card:hover .topic-card__title {
  color: var(--ivory-gold);
}

.topic-card__desc {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--ivory-body);
}

/* Magazine Grid */
.magazine-grid {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 44px;
}

.mag-lead {
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.mag-lead__media {
  aspect-ratio: 800 / 540;
  border: 1px solid var(--ivory-line);
}

.mag-lead__title {
  font-family: var(--font-serif-zh);
  font-size: clamp(24px, 2.5vw, 32px);
  font-weight: 500;
  line-height: 1.32;
  color: var(--ivory-ink);
  margin: 10px 0 12px;
}

.mag-lead:hover .mag-lead__title {
  color: var(--ivory-gold);
}

.mag-lead__desc {
  margin: 0 0 12px;
  font-size: 15px;
  line-height: 1.82;
  color: var(--ivory-body);
}

.mag-lead__meta {
  font-size: 12.5px;
  color: var(--ivory-muted);
}

.mag-side {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-left: 1px solid var(--ivory-line);
  padding-left: 36px;
  gap: 28px;
}

.mag-secondary {
  text-decoration: none;
  display: block;
  padding-bottom: 24px;
  border-bottom: 1px solid var(--ivory-line);
}

.mag-secondary:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.mag-secondary__title {
  font-family: var(--font-serif-zh);
  font-size: 20px;
  font-weight: 500;
  line-height: 1.4;
  color: var(--ivory-ink);
  margin: 8px 0 10px;
}

.mag-secondary:hover .mag-secondary__title {
  color: var(--ivory-gold);
}

.mag-secondary__desc {
  margin: 0 0 14px;
  font-size: 14px;
  line-height: 1.75;
  color: var(--ivory-body);
}

/* Diagnostics Problem Index Table */
.diag-table {
  border-top: 1px solid var(--ivory-line-strong);
}

.diag-row {
  display: grid;
  grid-template-columns: 72px 1.2fr 1.5fr 100px;
  gap: 20px;
  align-items: baseline;
  padding: 20px 12px;
  border-bottom: 1px solid var(--ivory-line);
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.diag-row:hover {
  background: var(--ivory-surface);
}

.diag-code {
  font-size: 15px;
}

.diag-symptom {
  font-family: var(--font-serif-zh);
  font-size: 16.5px;
  font-weight: 600;
  color: var(--ivory-ink);
}

.diag-cause {
  font-size: 14px;
  color: var(--ivory-body);
}

.diag-go {
  font-size: 12.5px;
  color: var(--ivory-gold);
  text-align: right;
}

/* Updates List */
.updates-list {
  list-style: none;
  padding: 0;
  margin: 0;
  border-top: 1px solid var(--ivory-line);
}

.updates-row {
  display: grid;
  grid-template-columns: 120px 96px 1fr;
  gap: 20px;
  align-items: baseline;
  padding: 18px 0;
  border-bottom: 1px solid var(--ivory-line);
}

.updates-date {
  font-size: 13px;
  color: var(--ivory-muted);
  font-variant-numeric: tabular-nums;
}

.updates-cat {
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--ivory-gold);
}

.updates-title {
  font-size: 15px;
  color: var(--ivory-ink);
  text-decoration: none;
}

.updates-title:hover {
  color: var(--ivory-gold);
}

@media (max-width: 1024px) {
  .topic-card,
  .topic-card--wide {
    grid-column: span 6;
  }
  .magazine-grid {
    grid-template-columns: 1fr;
  }
  .mag-side {
    border-left: none;
    border-top: 1px solid var(--ivory-line);
    padding-left: 0;
    padding-top: 28px;
  }
  .diag-row {
    grid-template-columns: 60px 1fr;
    gap: 8px 16px;
  }
  .diag-cause,
  .diag-go {
    grid-column: 2;
    text-align: left;
  }
}

@media (max-width: 640px) {
  .topic-card,
  .topic-card--wide {
    grid-column: span 12;
  }
  .updates-row {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
