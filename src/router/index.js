import { createRouter, createWebHistory } from 'vue-router'
import WeeklyPlan from '@/views/WeeklyPlanView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'weekly-plan',
      component: WeeklyPlan,
    },
    {
      path: '/plan-semanal',
      name: 'weekly-plan-es',
      component: WeeklyPlan,
    },
    {
      path: '/platos-favoritos',
      name: 'favorites-plates',
      component: () => import('@/views/FavoritesPlatesView.vue'),
    },
  ],
})

export default router
