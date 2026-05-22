import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import CheckInPage from '@/views/CheckInPage.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/check-in',
    name: 'checkIn',
    component: CheckInPage,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
