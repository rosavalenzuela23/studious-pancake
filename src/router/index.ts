import HomeView from '@/view/HomeView.vue';
import { createRouter, createWebHashHistory } from 'vue-router';

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/crear-reporte',
      name: 'form-creation',
      component: () => import('@/view/CreateForm.vue'),
    },
    {
      path: '/llenar-reporte/:reporteId',
      name: 'report-filing',
      component: () => import('@/view/FormFiller.vue'),
    },
    {
      path: '/responses/:formId',
      name: 'responses',
      component: () => import('@/view/ResponsesView.vue'),
    },
  ],
});

export default router;
