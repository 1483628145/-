import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/login',
      component: () => import('@/views/login/index.vue'),
      name: 'login',
    },
    {
      path: '/',
      component: () => import('@/views/home/index.vue'),
      name: 'layout',
    },
    {
      path: '/404',
      component: () => import('@/views/404/index.vue'),
      name: 'not-found',
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/404',
      name: 'any',
    },
  ],
})

export default router
