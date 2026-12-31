import { createRouter, createWebHistory } from 'vue-router'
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
    { path: '/admin/home', name: 'home-edit', beforeEnter: withContent, component: () => import('@/views/HomeEdit.vue') },
    { path: '/admin', component: () => import('@/views/PortfolioAdmin.vue') },
    { path: '/', name: 'Home', beforeEnter: withContent, component: () => import('@/views/Home.vue') }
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
