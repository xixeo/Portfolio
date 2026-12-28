import { createRouter, createWebHistory } from 'vue-router'
import LayoutMain from '@/layout/main/LayoutMain.vue'
import LayoutLogin from '@/layout/login/LayoutLogin.vue'
import { loadSiteContent } from '@/services/siteContent'

// 문구를 먼저 불러와 기본 문구가 잠깐 보였다 바뀌지 않게 한다.
const withContent = async () => {
  await loadSiteContent()
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || (to.hash ? { el: to.hash } : { top: 0 })
  },
  routes: [
    { path: '/projects/:slug', name: 'project', beforeEnter: withContent, component: () => import('@/views/ProjectDetail.vue') },
    { path: '/admin', component: () => import('@/views/PortfolioAdmin.vue') },
    {
      path: '/',
      name: 'main',
      component: LayoutMain,
      children: [
        {
          path: '', // 기본 경로는 빈 문자열로 설정
          name: 'Home',
          beforeEnter: withContent,
          component: () => import('@/views/Home.vue')
        },
        {
          path: 'Work', // Work의 상대 경로
          name: 'Work',
          component: () => import('@/views/Work.vue')
        },
        {
          path: 'About', // Work의 상대 경로
          name: 'About',
          component: () => import('@/views/About.vue')
        },
        {
          path: 'Contact', // Work의 상대 경로
          name: 'Contact',
          component: () => import('@/views/Contact.vue')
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
