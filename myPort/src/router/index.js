import { createRouter, createWebHistory } from 'vue-router'
import LayoutMain from '@/layout/main/LayoutMain.vue'
import LayoutLogin from '@/layout/login/LayoutLogin.vue'
import { loadProjects } from '@/services/projects'
import { loadSiteContent } from '@/services/siteContent'

// 문구와 프로젝트를 먼저 불러와 예전 내용이 잠깐 보였다 바뀌지 않게 한다.
const withContent = async () => {
  await Promise.all([loadSiteContent(), loadProjects()])
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || (to.hash ? { el: to.hash } : { top: 0 })
  },
  routes: [
    { path: '/projects/new', name: 'project-new', beforeEnter: withContent, component: () => import('@/views/ProjectEdit.vue') },
    { path: '/projects/:slug/edit', name: 'project-edit', beforeEnter: withContent, component: () => import('@/views/ProjectEdit.vue') },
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

// 새 버전이 배포되면 전에 열어 둔 화면이 찾는 파일이 사라진다. 이때는 가려던 화면을 새 버전으로 다시 연다.
// 처음 연 화면에서 난 오류는 다시 열어도 같으므로 되풀이하지 않는다.
let missingFile
window.addEventListener('vite:preloadError', ({ payload }) => {
  missingFile = payload
})
router.onError((error, to, from) => {
  if (error === missingFile && from.matched.length) window.location.assign(router.resolve(to).href)
})

export default router
