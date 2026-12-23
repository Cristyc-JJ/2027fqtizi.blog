<script setup lang="ts">
import { BRANDS, FEATURED_BRAND, randomizeBrandLink } from '../../data/brands'
</script>

<template>
  <div class="ranking-wrap">
    <!-- Hero Hook: EdgeNova Featured #01 with REAL Logo & Eye-Catching ¥5.9/月 Offer -->
    <div class="featured-hero">
      <div class="featured-hero__left">
        <div class="featured-hero__badges">
          <span class="ed-en-eyebrow">{{ FEATURED_BRAND.badge }} · 商业推广</span>
          <span class="coupon-pill">优惠码：<b>{{ FEATURED_BRAND.couponCode }}</b></span>
        </div>

        <div class="featured-hero__brand">
          <div class="brand-logo-box brand-logo-box--lg">
            <img :src="FEATURED_BRAND.logoPath" :alt="`${FEATURED_BRAND.name} 官方 Logo`" width="56" height="56" />
          </div>
          <div>
            <h3 class="featured-hero__name">{{ FEATURED_BRAND.name }}</h3>
            <span class="featured-hero__en">{{ FEATURED_BRAND.englishName }} · {{ FEATURED_BRAND.lineType }}</span>
          </div>
        </div>

        <p class="featured-hero__summary">{{ FEATURED_BRAND.summary }}</p>

        <div class="featured-hero__specs">
          <span><b>节点：</b>{{ FEATURED_BRAND.nodeCount }}</span>
          <span><b>倍率：</b>{{ FEATURED_BRAND.multiplier }}</span>
          <span><b>协议：</b>{{ FEATURED_BRAND.protocols }}</span>
          <span><b>设备：</b>{{ FEATURED_BRAND.devices }}</span>
        </div>

        <div class="featured-hero__actions">
          <a
            :href="FEATURED_BRAND.registerUrl"
            target="_blank"
            rel="noopener noreferrer sponsored nofollow"
            class="ed-btn-primary"
            @click="randomizeBrandLink($event, FEATURED_BRAND)"
            @auxclick="randomizeBrandLink($event, FEATURED_BRAND)"
          >
            立即前往边缘节点注册 ↗
          </a>
          <a :href="`/brands/${FEATURED_BRAND.slug}`" class="ed-btn-outline">
            查看完整档案与套餐
          </a>
        </div>
      </div>

      <div class="featured-hero__right">
        <!-- Eye-Catching Lowest Price Card -->
        <div class="offer-card offer-card--highlight">
          <span class="offer-card__eyebrow">最低价 · 吸睛推荐（用券折算）</span>
          <div class="offer-card__price-row">
            <strong class="offer-card__price">¥5.9</strong>
            <span class="offer-card__unit">/ 月 · 45GB / 月</span>
          </div>
          <p class="offer-card__desc">
            45GB/月 年付套餐叠加适用优惠券后的月均折算参考价（需按年一次性付款，并非无条件月付价）。
          </p>
        </div>

        <!-- Limited-time Trial Monthly Card -->
        <div class="offer-card">
          <span class="offer-card__eyebrow">限时体验月付 · 低门槛试错</span>
          <div class="offer-card__price-row">
            <strong class="offer-card__price offer-card__price--dark">¥15</strong>
            <span class="offer-card__unit offer-card__unit--dark">/ 月（按月付费）</span>
          </div>
          <p class="offer-card__desc offer-card__desc--dark">
            不想一次性年付可先选 <b>限时体验月付 15 元/月</b> 验证本地宽带与客户端兼容性。
          </p>
        </div>

        <p class="featured-hero__disclosure">
          <strong>商业披露：</strong>{{ FEATURED_BRAND.disclosureNote }}
        </p>
      </div>
    </div>

    <!-- Complete 12-Brand Ranking List with Real Logos -->
    <div class="ranking-head">
      <div>
        <h4 class="ranking-head__title">2027 梯子推荐完整榜单（12 家收录品牌）</h4>
        <p class="ranking-head__sub">全部配备真实品牌 Logo、线路架构、参考价格、优惠码与简介；商业展示顺序不代表客观测速排名，下单前请以官网实时信息为准。</p>
      </div>
    </div>

    <div class="ranking-list">
      <article
        v-for="brand in BRANDS"
        :key="brand.id"
        class="rank-row"
        :class="{ 'rank-row--featured': brand.featured }"
      >
        <div class="rank-row__num ed-numeral">
          {{ String(brand.rank).padStart(2, '0') }}
        </div>

        <div class="rank-row__brand">
          <div class="brand-logo-box">
            <img :src="brand.logoPath" :alt="`${brand.name} Logo`" width="40" height="40" loading="lazy" />
          </div>
          <div class="rank-row__names">
            <div class="rank-row__title-line">
              <strong class="rank-row__name">{{ brand.name }}</strong>
              <span v-if="brand.badge" class="rank-badge">{{ brand.badge }}</span>
            </div>
            <span class="rank-row__en">{{ brand.englishName }}</span>
          </div>
        </div>

        <div class="rank-row__info">
          <div class="rank-row__tags">
            <span class="rank-tag">{{ brand.lineType }}</span>
            <span class="rank-tag rank-tag--soft">{{ brand.protocols }}</span>
            <span class="rank-tag rank-tag--gold">码：{{ brand.couponCode }}</span>
          </div>
          <p class="rank-row__desc">{{ brand.summary }}</p>
        </div>

        <div class="rank-row__price">
          <span class="rank-row__price-main">{{ brand.monthlyReference }}</span>
          <span class="rank-row__price-sub">{{ brand.annualEquivalentReference }}</span>
        </div>

        <div class="rank-row__actions">
          <a
            :href="brand.registerUrl"
            target="_blank"
            rel="noopener noreferrer sponsored nofollow"
            class="rank-btn-go"
            @click="randomizeBrandLink($event, brand)"
            @auxclick="randomizeBrandLink($event, brand)"
          >
            官网注册 ↗
          </a>
          <a :href="`/brands/${brand.slug}`" class="rank-btn-detail">
            查看详情
          </a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
/* Featured EdgeNova Hero Banner */
.featured-hero {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: clamp(28px, 4.5vw, 56px);
  padding: clamp(28px, 4vw, 48px);
  background: var(--ivory-bg);
  border: 1px solid var(--ivory-line-strong);
  border-top: 3px solid var(--ivory-gold);
  margin-bottom: 48px;
}

.featured-hero__badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}

.coupon-pill {
  font-size: 12px;
  padding: 4px 10px;
  background: var(--ivory-surface);
  border: 1px dashed var(--ivory-gold);
  color: var(--ivory-ink);
}

.featured-hero__brand {
  display: flex;
  align-items: center;
  gap: 18px;
  margin-bottom: 18px;
}

.brand-logo-box {
  width: 46px;
  height: 46px;
  flex-shrink: 0;
  background: #FFFFFF;
  border: 1px solid var(--ivory-line);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  overflow: hidden;
}

.brand-logo-box--lg {
  width: 64px;
  height: 64px;
  padding: 6px;
  border-color: var(--ivory-line-strong);
}

.brand-logo-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.featured-hero__name {
  font-family: var(--font-serif-zh);
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 600;
  color: var(--ivory-ink);
  margin: 0;
  line-height: 1.2;
}

.featured-hero__en {
  font-size: 12px;
  letter-spacing: 0.1em;
  color: var(--ivory-gold);
}

.featured-hero__summary {
  margin: 0 0 20px;
  font-size: 15px;
  line-height: 1.82;
  color: var(--ivory-body);
}

.featured-hero__specs {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px 18px;
  font-size: 13px;
  color: var(--ivory-body);
  padding: 16px 0;
  border-top: 1px solid var(--ivory-line);
  border-bottom: 1px solid var(--ivory-line);
  margin-bottom: 24px;
}

.featured-hero__specs b {
  color: var(--ivory-ink);
}

.featured-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
}

.featured-hero__right {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.offer-card {
  padding: 20px 22px;
  background: var(--ivory-surface);
  border: 1px solid var(--ivory-line);
}

.offer-card--highlight {
  background: var(--ivory-ink);
  border-color: var(--ivory-ink);
  color: var(--ivory-bg);
}

.offer-card__eyebrow {
  display: block;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--ivory-gold);
  margin-bottom: 8px;
}

.offer-card__price-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin-bottom: 8px;
}

.offer-card__price {
  font-family: var(--font-serif-en);
  font-size: 38px;
  font-weight: 600;
  line-height: 1;
  color: #F8F7F3;
}

.offer-card__price--dark {
  color: var(--ivory-ink);
  font-size: 32px;
}

.offer-card__unit {
  font-size: 13px;
  color: #D5D0C5;
}

.offer-card__unit--dark {
  color: var(--ivory-body);
}

.offer-card__desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.65;
  color: #C9C4B8;
}

.offer-card__desc--dark {
  color: var(--ivory-body);
}

.featured-hero__disclosure {
  margin: 2px 0 0;
  font-size: 11.5px;
  line-height: 1.6;
  color: var(--ivory-muted);
}

/* Complete 12-Brand Ranking List */
.ranking-head {
  margin-bottom: 18px;
}

.ranking-head__title {
  font-family: var(--font-serif-zh);
  font-size: 22px;
  font-weight: 600;
  color: var(--ivory-ink);
  margin: 0 0 6px;
}

.ranking-head__sub {
  margin: 0;
  font-size: 13.5px;
  color: var(--ivory-muted);
}

.ranking-list {
  border-top: 1px solid var(--ivory-line-strong);
  background: var(--ivory-bg);
}

.rank-row {
  display: grid;
  grid-template-columns: 44px 200px 1fr 190px 128px;
  gap: 20px;
  align-items: center;
  padding: 20px 18px;
  border-bottom: 1px solid var(--ivory-line);
  transition: background-color 0.2s ease;
}

.rank-row:hover {
  background: var(--ivory-surface);
}

.rank-row--featured {
  background: #FAF8F2;
  border-left: 3px solid var(--ivory-gold);
}

.rank-row__num {
  font-size: 20px;
  text-align: center;
}

.rank-row__brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.rank-row__names {
  min-width: 0;
}

.rank-row__title-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.rank-row__name {
  font-family: var(--font-serif-zh);
  font-size: 17px;
  color: var(--ivory-ink);
}

.rank-badge {
  font-size: 10px;
  padding: 2px 6px;
  background: var(--ivory-ink);
  color: var(--ivory-bg);
  letter-spacing: 0.04em;
}

.rank-row__en {
  font-size: 11.5px;
  color: var(--ivory-muted);
}

.rank-row__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 6px;
}

.rank-tag {
  font-size: 11px;
  padding: 2px 8px;
  background: var(--ivory-surface);
  border: 1px solid var(--ivory-line);
  color: var(--ivory-ink);
}

.rank-tag--soft {
  color: var(--ivory-body);
}

.rank-tag--gold {
  border-color: rgba(165, 139, 94, 0.55);
  color: var(--ivory-gold);
  background: #FFFFFF;
}

.rank-row__desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.6;
  color: var(--ivory-body);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.rank-row__price {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.rank-row__price-main {
  font-size: 14px;
  font-weight: 600;
  color: var(--ivory-ink);
}

.rank-row__price-sub {
  font-size: 11.5px;
  color: var(--ivory-gold);
  line-height: 1.4;
}

.rank-row__actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rank-btn-go {
  text-align: center;
  padding: 8px 12px;
  background: var(--ivory-ink);
  color: var(--ivory-bg);
  font-size: 12.5px;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.rank-btn-go:hover {
  background: var(--ivory-gold);
}

.rank-btn-detail {
  text-align: center;
  padding: 6px 12px;
  border: 1px solid var(--ivory-line-strong);
  color: var(--ivory-ink);
  font-size: 12px;
  text-decoration: none;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.rank-btn-detail:hover {
  border-color: var(--ivory-gold);
  color: var(--ivory-gold);
}

@media (max-width: 1120px) {
  .rank-row {
    grid-template-columns: 36px 180px 1fr 140px;
  }
  .rank-row__actions {
    grid-column: 3 / 5;
    flex-direction: row;
  }
  .rank-row__actions a {
    flex: 1;
  }
}

@media (max-width: 960px) {
  .featured-hero {
    grid-template-columns: 1fr;
  }
  .featured-hero__specs {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .rank-row {
    grid-template-columns: 1fr;
    gap: 12px;
    padding: 18px 14px;
  }
  .rank-row__num {
    display: none;
  }
  .rank-row__actions {
    grid-column: 1;
    flex-direction: row;
  }
}
</style>
