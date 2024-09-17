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
          path: '', // 기본 경로는 빈 문자열로 설정
          name: 'Home',
          component: () => import('@/views/HomeView.vue')
        },
        {
          path: 'Work', // Work의 상대 경로
          name: 'Work',
          component: () => import('@/views/Work.vue')
        }
      ]
    }
    // {
    //   path: '/login', // 로그인 경로
    //   name: 'login',
    //   component: LayoutLogin,
    //   children: [
    //     {
    //       path: '', // 로그인 자식 경로도 빈 문자열로 설정
    //       name: 'LOGIN',
    //       component: () => import('@/views/Login.vue') // 경로 수정
    //     }
    //   ]
    // }
  ]
})

export default router
