import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

export function mount(el) {
  const app = createApp(App)
  app.use(router)
  app.mount(el)
}

// 開發模式下直接掛載
if (import.meta.env.DEV && !window.singleSpaNavigate) {
  const app = createApp(App)
  app.use(router)
  app.mount('#app')
}
