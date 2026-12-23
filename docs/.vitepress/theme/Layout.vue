<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import EditorialHome from './components/EditorialHome.vue'
import { FEATURED_BRAND, randomizeBrandLink } from '../data/brands'

const { Layout } = DefaultTheme
const { frontmatter } = useData()
</script>

<template>
  <div :class="{ 'is-custom-home': frontmatter.layout === 'home' }">
    <Layout>
      <template #doc-before>
        <div v-if="frontmatter.category" class="ed-doc-eyebrow">
          <span>{{ frontmatter.category }}</span>
          <span v-if="frontmatter.updated || frontmatter.date"> · 更新于 {{ frontmatter.updated || frontmatter.date }}</span>
          <span v-if="frontmatter.intent"> · {{ frontmatter.intent }}</span>
        </div>
      </template>

      <template #aside-outline-after>
        <div v-if="frontmatter.category" class="ed-aside-promo" aria-label="主推机场推荐（商业推广）">
          <div class="ed-aside-promo__head">
            <img :src="FEATURED_BRAND.logoPath" :alt="`${FEATURED_BRAND.name} Logo`" width="28" height="28" />
            <div>
              <span class="ed-aside-promo__tag">主推 #01 · 码 {{ FEATURED_BRAND.couponCode }}</span>
              <strong class="ed-aside-promo__name">{{ FEATURED_BRAND.name }}</strong>
            </div>
          </div>
          <p class="ed-aside-promo__prices">
            <span class="ed-aside-promo__hot">最低 <b>¥5.9/月</b>（45G年付用券）</span>
            <span>限时体验月付：<b>¥15/月</b></span>
          </p>
          <p class="ed-aside-promo__note">折算价需按年付费并叠加优惠券，以官网实时公示为准。</p>
          <div class="ed-aside-promo__links">
            <a :href="`/brands/${FEATURED_BRAND.slug}`">完整榜单/档案</a>
            <a
              :href="FEATURED_BRAND.registerUrl"
              target="_blank"
              rel="noopener noreferrer sponsored nofollow"
              @click="randomizeBrandLink($event, FEATURED_BRAND)"
              @auxclick="randomizeBrandLink($event, FEATURED_BRAND)"
            >官方注册 ↗</a>
          </div>
        </div>
      </template>

      <template #home-hero-before>
        <EditorialHome v-if="frontmatter.layout === 'home'" />
      </template>
    </Layout>
  </div>
</template>

<style scoped>
.ed-doc-eyebrow {
  font-size: 11.5px;
  letter-spacing: 0.12em;
  color: var(--ivory-gold);
  margin-bottom: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--ivory-line);
}

.ed-aside-promo {
  margin-top: 28px;
  padding: 16px 14px;
  background: var(--ivory-surface);
  border: 1px solid var(--ivory-line-strong);
  border-left: 2px solid var(--ivory-gold);
}

.ed-aside-promo__head {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.ed-aside-promo__head img {
  width: 30px;
  height: 30px;
  object-fit: contain;
  background: #FFFFFF;
  border: 1px solid var(--ivory-line);
  padding: 2px;
  flex-shrink: 0;
}

.ed-aside-promo__hot b {
  color: var(--ivory-gold);
}

.ed-aside-promo__tag {
  display: block;
  font-size: 10px;
  letter-spacing: 0.12em;
  color: var(--ivory-gold);
  margin-bottom: 6px;
}

.ed-aside-promo__name {
  display: block;
  font-family: var(--font-serif-zh);
  font-size: 16px;
  color: var(--ivory-ink);
  margin-bottom: 8px;
}

.ed-aside-promo__prices {
  margin: 0 0 8px;
  font-size: 12px;
  line-height: 1.65;
  color: var(--ivory-body);
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ed-aside-promo__prices b {
  color: var(--ivory-ink);
}

.ed-aside-promo__note {
  margin: 0 0 12px;
  font-size: 11px;
  line-height: 1.5;
  color: var(--ivory-muted);
}

.ed-aside-promo__links {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
}

.ed-aside-promo__links a {
  color: var(--ivory-ink);
  text-decoration: none;
  border-bottom: 1px solid var(--ivory-gold);
  padding-bottom: 1px;
}

.ed-aside-promo__links a:hover {
  color: var(--ivory-gold);
}
</style>
