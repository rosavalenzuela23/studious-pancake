import HomeView from '@/view/HomeView.vue';
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/crear-reporte',
      name: 'form-creation',
      component: () => import('@/view/CreateForm.vue'),
    },
    {
      path: '/llenar-reporte',
      name: 'report-filing',
      component: () => import('@/view/FormFiller.vue'),
    },
  ],
})

export default router
