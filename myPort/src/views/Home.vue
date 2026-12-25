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
        <p>화면을 디자인하는 일에서 시작해 퍼블리싱과 프론트엔드를 거쳐, 지금은 서버와 배포까지 맡는 개발자입니다.</p>
        <a class="text-link" href="#projects">프로젝트 보기</a>
      </div>
      <div class="hero__meta"><span>Design-sensitive full-stack developer</span><span>Seoul</span></div>
    </section>
    <section id="journey" class="journey">
      <div class="journey__intro">
        <h2>경계를 넘어,<br />가능성을 넓히다.</h2>
        <p>2024년 2월부터 쇼우테크 기업부설연구소 전임연구원으로 일하며, 프론트엔드를 중심으로 풀스택 개발을 합니다.</p>
        <p>주로 쓰는 기술은 Vue 3, TypeScript, SCSS, Java, Spring Boot, Python, Figma입니다.</p>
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
        <a class="contact__mail" href="mailto:rud3419@naver.com">rud3419@naver.com</a>
      </div>
      <p class="contact__name" aria-hidden="true">YISEO</p>
      <footer>
        <span>© 2026 YISEO BAEK</span>
        <div><a href="https://github.com/xixeo">GitHub</a><RouterLink to="/admin">Admin</RouterLink></div>
      </footer>
    </section>
  </main>
</template>
