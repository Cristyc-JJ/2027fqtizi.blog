import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import ClientDirectory from './components/ClientDirectory.vue'
import AiToolsDirectory from './components/AiToolsDirectory.vue'
import BrandShowcase from './components/BrandShowcase.vue'
import FaqAccordion from './components/FaqAccordion.vue'
import './styles/tokens.css'
import './styles/typography.css'
import './styles/base.css'
import './styles/editorial.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('ClientDirectory', ClientDirectory)
    app.component('AiToolsDirectory', AiToolsDirectory)
    app.component('BrandShowcase', BrandShowcase)
    app.component('FaqAccordion', FaqAccordion)
  }
} satisfies Theme
