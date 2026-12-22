<script setup lang="ts">
import { computed, ref } from 'vue'
import { AI_TOOLS, HOME_AI_TOOLS } from '../../data/ai-tools'

const props = defineProps<{
  homeOnly?: boolean
}>()

const activeFilter = ref<'all' | 'chat' | 'coding' | 'media' | 'productivity'>('all')

const visibleTools = computed(() => {
  if (props.homeOnly) return HOME_AI_TOOLS
  if (activeFilter.value === 'all') return AI_TOOLS
  return AI_TOOLS.filter((t) => t.category === activeFilter.value)
})
</script>

<template>
  <div>
    <div v-if="!homeOnly" class="ai-filters" role="tablist" aria-label="AI 工具分类筛选">
      <button
        v-for="tab in [
          { key: 'all', label: '全部' },
          { key: 'chat', label: '对话与大模型' },
          { key: 'coding', label: 'AI 编程与开发' },
          { key: 'media', label: '图像与视频' },
          { key: 'productivity', label: '音频与效率' }
        ]"
        :key="tab.key"
        type="button"
        class="ai-filter-btn"
        :class="{ 'is-active': activeFilter === tab.key }"
        @click="activeFilter = tab.key as any"
      >
        {{ tab.label }}
      </button>
    </div>

    <div class="ai-grid">
      <article v-for="tool in visibleTools" :key="tool.id" class="ai-card">
        <div class="ai-card__head">
          <div class="ai-card__logo">
            <img :src="tool.logo" :alt="`${tool.name} 官方 Logo`" width="34" height="34" loading="lazy" />
          </div>
          <div>
            <span class="ai-card__company">{{ tool.company }}</span>
            <h3 class="ai-card__name">{{ tool.name }}</h3>
          </div>
        </div>

        <p class="ai-card__desc">{{ tool.summary }}</p>

        <div class="ai-card__rows">
          <div class="ai-card__row">
            <span class="ai-card__k">支持平台</span>
            <span class="ai-card__v">{{ tool.platforms.join(' / ') }}</span>
          </div>
          <div class="ai-card__row">
            <span class="ai-card__k">网络要点</span>
            <span class="ai-card__v">{{ tool.networkNote }}</span>
          </div>
          <div v-if="!homeOnly" class="ai-card__row">
            <span class="ai-card__k">常见异常</span>
            <span class="ai-card__v">{{ tool.commonIssue }}</span>
          </div>
        </div>

        <div class="ai-card__actions">
          <a :href="tool.tutorialUrl" class="ai-card__link">配置教程</a>
          <a :href="tool.officialUrl" target="_blank" rel="noopener noreferrer nofollow" class="ai-card__link">官方网站</a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.ai-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 28px;
}

.ai-filter-btn {
  padding: 8px 18px;
  background: transparent;
  border: 1px solid var(--ivory-line-strong);
  color: var(--ivory-body);
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.ai-filter-btn:hover,
.ai-filter-btn.is-active {
  background: var(--ivory-ink);
  border-color: var(--ivory-ink);
  color: var(--ivory-bg);
}

.ai-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.ai-card {
  background: var(--ivory-surface);
  border: 1px solid var(--ivory-line);
  padding: 26px 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: border-color 0.25s ease;
}

.ai-card:hover {
  border-color: var(--ivory-gold);
}

.ai-card__head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.ai-card__logo {
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  background: #FFFFFF;
  border: 1px solid var(--ivory-line);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
}

.ai-card__logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.ai-card__company {
  display: block;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ivory-gold);
  margin-bottom: 2px;
}

.ai-card__name {
  font-family: var(--font-serif-zh);
  font-size: 18px;
  font-weight: 600;
  color: var(--ivory-ink);
  margin: 0;
}

.ai-card__desc {
  margin: 0;
  font-size: 14px;
  line-height: 1.72;
  color: var(--ivory-body);
}

.ai-card__rows {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid var(--ivory-line);
  font-size: 12.5px;
  line-height: 1.6;
}

.ai-card__k {
  color: var(--ivory-muted);
  margin-right: 8px;
}

.ai-card__v {
  color: var(--ivory-ink);
}

.ai-card__actions {
  display: flex;
  gap: 18px;
  margin-top: auto;
  padding-top: 10px;
}

.ai-card__link {
  font-size: 12.5px;
  color: var(--ivory-ink);
  text-decoration: none;
  border-bottom: 1px solid var(--ivory-gold);
  padding-bottom: 2px;
}

.ai-card__link:hover {
  color: var(--ivory-gold);
}

@media (max-width: 1024px) {
  .ai-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .ai-grid {
    grid-template-columns: 1fr;
  }
}
</style>
