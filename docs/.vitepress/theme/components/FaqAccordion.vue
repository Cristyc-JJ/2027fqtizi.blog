<script setup lang="ts">
import { ref } from 'vue'
import { HOME_FAQS } from '../../data/faq'

const openIndex = ref<number>(0)

function toggle(idx: number) {
  openIndex.value = openIndex.value === idx ? -1 : idx
}
</script>

<template>
  <div class="faq-list">
    <div v-for="(item, idx) in HOME_FAQS" :key="item.question" class="faq-item">
      <button
        type="button"
        class="faq-trigger"
        :aria-expanded="openIndex === idx"
        @click="toggle(idx)"
      >
        <span class="faq-num ed-numeral">{{ String(idx + 1).padStart(2, '0') }}</span>
        <span class="faq-q">{{ item.question }}</span>
        <span class="faq-icon" aria-hidden="true">{{ openIndex === idx ? '−' : '+' }}</span>
      </button>
      <div v-show="openIndex === idx" class="faq-panel">
        <p>{{ item.answer }}</p>
        <a v-if="item.link" :href="item.link" class="ed-text-link">{{ item.linkText || '了解更多' }}</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.faq-list {
  border-top: 1px solid var(--ivory-line);
}

.faq-item {
  border-bottom: 1px solid var(--ivory-line);
}

.faq-trigger {
  width: 100%;
  background: transparent;
  border: none;
  padding: 24px 0;
  display: flex;
  align-items: baseline;
  gap: 20px;
  text-align: left;
  cursor: pointer;
  color: var(--ivory-ink);
  transition: color 0.2s ease;
}

.faq-trigger:hover {
  color: var(--ivory-gold);
}

.faq-num {
  font-size: 16px;
  flex-shrink: 0;
  width: 28px;
}

.faq-q {
  font-family: var(--font-serif-zh);
  font-size: clamp(17px, 2vw, 21px);
  font-weight: 500;
  line-height: 1.45;
  flex: 1;
}

.faq-icon {
  font-size: 20px;
  color: var(--ivory-gold);
  flex-shrink: 0;
  width: 24px;
  text-align: right;
}

.faq-panel {
  padding: 0 0 28px 48px;
  max-width: 780px;
}

.faq-panel p {
  margin: 0 0 14px;
  font-size: 15px;
  line-height: 1.85;
  color: var(--ivory-body);
}

@media (max-width: 640px) {
  .faq-panel {
    padding-left: 0;
  }
}
</style>
