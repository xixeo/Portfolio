import { createRouter, createWebHistory } from 'vue-router'
import LayoutMain from '@/layout/main/LayoutMain.vue'
import LayoutLogin from '@/layout/login/LayoutLogin.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'main',
      component: LayoutMain,
      children: [
        {
          component: () => import('@/views/HomeView.vue'),
          path: '/',
          name: 'Home'
        }
      ]
    },
    {
      path: '/',
      name: 'login',
      component: LayoutLogin,
      children: [
        {
          component: () => import('@/layout/login/LayoutLogin.vue'),
          path: '/LOGIN',
          name: 'LOGIN'
        }
      ]
    },
    // {
    //   path: '/',
    //   name: 'sub',
    //   component: Layout,
    //   children: [
    //     {
    //       component: () => import('@/views/sub.vue'),
    //       path: '/Sub',
    //       name: 'Sub'
    //     }
    //   ]
    // }
  ]
})
export default router
