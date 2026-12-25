<script setup>
import { onMounted, ref } from 'vue'
import CareerPath from '@/components/portfolio/CareerPath.vue'
import ProjectList from '@/components/portfolio/ProjectList.vue'
import { listPublicProjects } from '@/services/projects'

const projects = ref([])
const loadFailed = ref(false)

onMounted(async () => {
  try {
    projects.value = await listPublicProjects()
  } catch {
    loadFailed.value = true
  }
})
</script>

<template>
  <main id="top" class="portfolio-page">
    <nav class="top-nav" aria-label="주요 메뉴">
      <a class="top-nav__brand" href="#top">YISEO</a>
      <div class="top-nav__links">
        <a href="#journey">Journey</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
      </div>
    </nav>
    <section class="hero">
      <h1>
        <span class="hero__line"><span>I design.</span></span>
        <span class="hero__line"><span>I build.</span></span>
        <span class="hero__line"><span>I connect.</span></span>
      </h1>
      <div class="hero__intro">
        <p>보기 좋은 화면을 설계하는 데서 시작해, 이제는 서비스 전체를 구현합니다.</p>
        <a class="text-link" href="#projects">프로젝트 보기</a>
      </div>
      <div class="hero__meta"><span>Design-sensitive full-stack developer</span><span>Seoul</span></div>
    </section>
    <section id="journey" class="journey">
      <div class="journey__intro">
        <h2>경계를 넘어,<br />가능성을 넓히다.</h2>
        <p>시각적 완성도부터 사용자 경험, 견고한 코드와 데이터까지. 서로 다른 관점을 하나의 서비스로 연결해 왔습니다.</p>
      </div>
      <CareerPath />
    </section>
    <section id="projects" class="projects">
      <h2>프로젝트로 증명하는 확장의 과정.</h2>
      <p v-if="loadFailed" role="alert">프로젝트를 불러오지 못했습니다.</p>
      <ProjectList v-if="projects.length" :projects="projects" />
    </section>
    <section id="contact" class="contact">
      <div class="contact__row">
        <h2>좋은 아이디어를<br />함께 현실로.</h2>
        <a class="contact__mail" href="mailto:hello@yiseo.dev">hello@yiseo.dev</a>
      </div>
      <p class="contact__name" aria-hidden="true">YISEO</p>
      <footer>
        <span>© 2025 YISEO BAEK</span>
        <div><a href="https://github.com/xixeo">GitHub</a><a href="#">Notion</a><RouterLink to="/admin">Admin</RouterLink></div>
      </footer>
    </section>
  </main>
</template>
