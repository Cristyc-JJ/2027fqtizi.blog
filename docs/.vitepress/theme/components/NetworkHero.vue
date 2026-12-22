<script setup lang="ts">
import { BRANDS } from '../../data/brands'
import { CLIENTS } from '../../data/clients'
import { HOME_AI_TOOLS } from '../../data/ai-tools'

const heroAirports = BRANDS.slice(0, 6)
const heroClients = CLIENTS.slice(0, 6)
const heroAi = HOME_AI_TOOLS.slice(0, 6)

function triggerSearch() {
  const btn = document.querySelector<HTMLButtonElement>('.DocSearch-Button, button[aria-label*="搜索"]')
  if (btn) {
    btn.click()
  } else {
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true }))
  }
}
</script>

<template>
  <section class="net-hero" aria-label="2027梯子推荐与翻墙机场排行榜首屏">
    <div class="net-hero__grid-bg" aria-hidden="true"></div>

    <div class="ed-container net-hero__inner">
      <!-- Detailed H1 & Rich Positioning Copy (No topology diagram) -->
      <div class="net-hero__main">
        <p class="ed-en-eyebrow net-hero__eyebrow">2027FQTIZI.BLOG · 2027 梯子推荐与翻墙机场独立百科</p>

        <h1 class="ed-display-title net-hero__h1">
          2027梯子推荐与翻墙机场排行榜：12家梯子对比、套餐价格、客户端教程与AI工具指南
        </h1>

        <p class="net-hero__subtitle">
          面向中文用户系统整理 <strong>2027梯子推荐</strong> 与 <strong>12 家翻墙机场品牌档案</strong>，清晰区分月付标价与年付优惠折算价格（全站主推 <strong>边缘节点</strong>：最低约 <strong>¥5.9/月</strong> 45GB/月年付用券折算，另设 <strong>¥15/月限时体验月付</strong>）。同步提供 <strong>70 篇原创深度长文（总计 38.8 万+ 有效汉字，篇均 5,500+ 字）</strong>，完整覆盖 Clash Verge Rev、Shadowrocket、V2RayN、sing-box 全平台配置、订阅导入排错与 ChatGPT / Claude / Gemini / DeepSeek 网络环境指南。
        </p>

        <div class="net-hero__actions">
          <a href="#recommended-brands" class="ed-btn-primary">查看 2027 梯子推荐榜单</a>
          <a href="/brands/edgenova" class="ed-btn-outline">边缘节点（低至 ¥5.9/月）</a>
          <a href="/clients/" class="net-hero__text-cta">客户端教程 →</a>
          <button type="button" class="net-hero__search" @click="triggerSearch" aria-label="打开全站搜索">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <span>搜索梯子 / 客户端 / 排错…</span>
          </button>
        </div>
      </div>

      <!-- Clean Real Logo Matrix: Airports + Clients + AI Tools -->
      <div class="hero-logos" aria-label="收录机场品牌、客户端与 AI 工具真实 Logo">
        <div class="hero-logo-group">
          <a href="/brands/" class="hero-logo-group__label">推荐机场（12 家） →</a>
          <div class="hero-logo-row">
            <a
              v-for="b in heroAirports"
              :key="b.id"
              :href="`/brands/${b.slug}`"
              class="hero-logo-chip"
              :title="`${b.name}（${b.englishName}）`"
            >
              <img :src="b.logoPath" :alt="`${b.name} Logo`" width="22" height="22" />
              <span>{{ b.name }}</span>
            </a>
          </div>
        </div>

        <div class="hero-logo-group">
          <a href="/clients/" class="hero-logo-group__label">常用客户端（10 款） →</a>
          <div class="hero-logo-row">
            <a
              v-for="c in heroClients"
              :key="c.id"
              :href="c.tutorialUrl"
              class="hero-logo-chip"
              :title="c.name"
            >
              <img :src="c.logo" :alt="`${c.name} 官方图标`" width="20" height="20" />
              <span>{{ c.name }}</span>
            </a>
          </div>
        </div>

        <div class="hero-logo-group">
          <a href="/ai/" class="hero-logo-group__label">AI 工具指南（12 款） →</a>
          <div class="hero-logo-row">
            <a
              v-for="a in heroAi"
              :key="a.id"
              :href="a.tutorialUrl"
              class="hero-logo-chip"
              :title="`${a.name}（${a.company}）`"
            >
              <img :src="a.logo" :alt="`${a.name} Logo`" width="18" height="18" />
              <span>{{ a.name }}</span>
            </a>
          </div>
        </div>
      </div>

      <!-- Subtle Fact & Trust Strip -->
      <div class="hero-trust-strip">
        <span><b>12</b> 家真实 Logo 机场档案</span>
        <span class="hero-trust-sep">·</span>
        <span><b>70</b> 篇篇均 5,500+ 字深度指南</span>
        <span class="hero-trust-sep">·</span>
        <span><b>31+</b> 真实客户端 / AI 图标本地化</span>
        <span class="hero-trust-sep">·</span>
        <span>商业推广明确披露 · 不虚构测速数据</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.net-hero {
  position: relative;
  background-color: var(--ivory-bg);
  border-bottom: 1px solid var(--ivory-line);
  padding-top: calc(var(--vp-nav-height, 70px) + clamp(38px, 5vw, 68px));
  padding-bottom: clamp(44px, 5.5vw, 72px);
  overflow: hidden;
}

.net-hero__grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(23, 23, 21, 0.025) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(23, 23, 21, 0.025) 1px, transparent 1px);
  background-size: 64px 64px;
  pointer-events: none;
}

.net-hero__inner {
  position: relative;
  z-index: 1;
}

.net-hero__main {
  max-width: 980px;
}

.net-hero__eyebrow {
  margin: 0 0 18px;
}

.net-hero__h1 {
  font-size: clamp(28px, 3.8vw, 46px);
  line-height: 1.24;
  margin: 0 0 22px;
  letter-spacing: 0.01em;
  color: var(--ivory-ink);
}

.net-hero__subtitle {
  font-size: clamp(15px, 1.35vw, 17px);
  line-height: 1.9;
  color: var(--ivory-body);
  margin: 0 0 32px;
  max-width: 900px;
}

.net-hero__subtitle strong {
  color: var(--ivory-ink);
  font-weight: 600;
}

.net-hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-bottom: 38px;
}

.net-hero__text-cta {
  font-size: 13.5px;
  color: var(--ivory-ink);
  text-decoration: none;
  border-bottom: 1px solid var(--ivory-gold);
  padding: 6px 2px;
  transition: color 0.2s ease;
}

.net-hero__text-cta:hover {
  color: var(--ivory-gold);
}

.net-hero__search {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  background: var(--ivory-surface);
  border: 1px solid var(--ivory-line-strong);
  color: var(--ivory-body);
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.net-hero__search:hover {
  border-color: var(--ivory-gold);
  color: var(--ivory-ink);
}

/* Clean 3-row Real Logo Wall */
.hero-logos {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 22px 24px;
  background: var(--ivory-surface);
  border: 1px solid var(--ivory-line);
  margin-bottom: 24px;
}

.hero-logo-group {
  display: grid;
  grid-template-columns: 168px 1fr;
  gap: 16px;
  align-items: center;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--ivory-line);
}

.hero-logo-group:last-child {
  padding-bottom: 0;
  border-bottom: none;
}

.hero-logo-group__label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--ivory-gold);
  text-decoration: none;
  white-space: nowrap;
}

.hero-logo-group__label:hover {
  color: var(--ivory-ink);
}

.hero-logo-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.hero-logo-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: #FFFFFF;
  border: 1px solid var(--ivory-line);
  text-decoration: none;
  font-size: 12.5px;
  color: var(--ivory-ink);
  transition: border-color 0.2s ease, color 0.2s ease;
}

.hero-logo-chip:hover {
  border-color: var(--ivory-gold);
  color: var(--ivory-gold);
}

.hero-logo-chip img {
  width: 20px;
  height: 20px;
  object-fit: contain;
  flex-shrink: 0;
}

/* Trust Strip */
.hero-trust-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-size: 12.5px;
  color: var(--ivory-muted);
}

.hero-trust-strip b {
  color: var(--ivory-ink);
  font-weight: 600;
}

.hero-trust-sep {
  color: var(--ivory-gold);
}

@media (max-width: 820px) {
  .hero-logo-group {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}

@media (max-width: 560px) {
  .net-hero__actions {
    flex-direction: column;
    align-items: stretch;
  }
  .net-hero__actions > * {
    width: 100%;
    justify-content: center;
    text-align: center;
  }
  .hero-logos {
    padding: 16px 14px;
  }
}
</style>
