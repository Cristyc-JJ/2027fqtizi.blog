<script setup lang="ts">
import { CLIENTS } from '../../data/clients'

defineProps<{
  compact?: boolean
}>()
</script>

<template>
  <div class="clients-grid" :class="{ 'clients-grid--compact': compact }">
    <article v-for="client in CLIENTS" :key="client.id" class="client-card">
      <div class="client-card__top">
        <div class="client-card__logo-wrap">
          <img
            :src="client.logo"
            :alt="`${client.name} 官方图标`"
            loading="lazy"
            width="44"
            height="44"
          />
        </div>
        <div class="client-card__title-block">
          <span class="client-card__tag">{{ client.tag }}</span>
          <h3 class="client-card__name">{{ client.name }}</h3>
        </div>
      </div>

      <p class="client-card__summary">{{ client.summary }}</p>

      <div class="client-card__meta">
        <div>
          <span class="client-card__label">支持平台</span>
          <span class="client-card__value">{{ client.platforms.join(' / ') }}</span>
        </div>
        <div v-if="!compact">
          <span class="client-card__label">核心引擎</span>
          <span class="client-card__value">{{ client.core }}</span>
        </div>
      </div>

      <div class="client-card__links">
        <a :href="client.tutorialUrl" class="client-card__link">使用教程</a>
        <a :href="client.downloadUrl" target="_blank" rel="noopener noreferrer nofollow" class="client-card__link">官方下载</a>
        <a v-if="!compact" :href="client.officialUrl" target="_blank" rel="noopener noreferrer nofollow" class="client-card__link">项目主页</a>
      </div>

      <p v-if="!compact" class="client-card__faq">
        <strong>常见问题：</strong>{{ client.faqSummary }}
      </p>
    </article>
  </div>
</template>

<style scoped>
.clients-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0;
  border-top: 1px solid var(--ivory-line);
  border-left: 1px solid var(--ivory-line);
}

.clients-grid--compact {
  grid-template-columns: repeat(3, 1fr);
}

.client-card {
  padding: 28px 26px;
  border-right: 1px solid var(--ivory-line);
  border-bottom: 1px solid var(--ivory-line);
  background: var(--ivory-bg);
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: background-color 0.25s ease;
}

.client-card:hover {
  background: var(--ivory-surface);
}

.client-card__top {
  display: flex;
  align-items: center;
  gap: 14px;
}

.client-card__logo-wrap {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  background: #FFFFFF;
  border: 1px solid var(--ivory-line);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 4px;
}

.client-card__logo-wrap img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.client-card__title-block {
  min-width: 0;
}

.client-card__tag {
  display: block;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ivory-gold);
  margin-bottom: 3px;
}

.client-card__name {
  font-family: var(--font-serif-zh);
  font-size: 18px;
  font-weight: 600;
  color: var(--ivory-ink);
  margin: 0;
  line-height: 1.3;
}

.client-card__summary {
  margin: 0;
  font-size: 14px;
  line-height: 1.75;
  color: var(--ivory-body);
}

.client-card__meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12.5px;
  padding-top: 8px;
  border-top: 1px solid var(--ivory-line);
}

.client-card__label {
  color: var(--ivory-muted);
  margin-right: 8px;
}

.client-card__value {
  color: var(--ivory-ink);
}

.client-card__links {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: auto;
  padding-top: 8px;
}

.client-card__link {
  font-size: 12.5px;
  color: var(--ivory-ink);
  text-decoration: none;
  border-bottom: 1px solid var(--ivory-gold);
  padding-bottom: 2px;
  transition: color 0.2s ease;
}

.client-card__link:hover {
  color: var(--ivory-gold);
}

.client-card__faq {
  margin: 6px 0 0;
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--ivory-muted);
}

@media (max-width: 1024px) {
  .clients-grid--compact {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .clients-grid,
  .clients-grid--compact {
    grid-template-columns: 1fr;
  }
}
</style>
