import HomeView from '@/features/forms/view/HomeView.vue';
import { createRouter, createWebHashHistory } from 'vue-router';

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/forms',
      name: 'forms:home',
      component: HomeView,
    },
    {
      path: '/forms/new',
      name: 'form:new',
      component: () => import('@/features/forms/view/CreateForm.vue'),
    },
    {
      path: '/forms/:reporteId/fill',
      name: 'form:fill',
      component: () => import('@/features/forms/view/FormFiller.vue'),
    },
    {
      path: '/forms/:formId/responses',
      name: 'form:responses',
      component: () => import('@/features/forms/view/ResponsesView.vue'),
    },
  ],
});

export default router;
