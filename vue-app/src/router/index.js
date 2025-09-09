import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/vue',
      name: 'home',
      component: HomeView
    },
    {
      path: '/vue/about',
      name: 'about',
      component: AboutView
    }
  ]
})

export default router
