<script setup>
import CareerPath from '@/components/portfolio/CareerPath.vue'
import ProjectCard from '@/components/portfolio/ProjectCard.vue'
import { onMounted, onUnmounted, ref } from 'vue'
import { listPublicProjects } from '@/services/projects'

const projects = ref([])
const loadFailed = ref(false)
let observer

onMounted(async () => {
  try {
    projects.value = await listPublicProjects()
  } catch {
    loadFailed.value = true
  }
})
onUnmounted(() => observer?.disconnect())

const reveal = {
  mounted(element) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) return
    observer ??= new IntersectionObserver((entries, instance) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('motion-enter')
        instance.unobserve(entry.target)
      }
    }, { threshold: 0.14 })
    observer.observe(element)
  },
  unmounted(element) {
    observer?.unobserve(element)
  }
}
const vReveal = reveal

function moveGlow(event) {
  if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
  const bounds = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`)
  event.currentTarget.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`)
}

const scrollToProjects = () => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
</script>

<template>
  <main class="portfolio-page">
    <nav class="top-nav">
      <a class="brand" href="#top">YISEO<span>.</span></a>
      <div class="top-nav__links"><a href="#journey">Journey</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div>
      <RouterLink class="top-nav__admin" to="/admin">Admin</RouterLink>
    </nav>
    <section id="top" class="hero section-shell" @pointermove="moveGlow">
      <div class="hero__glow hero__glow--one" /><div class="hero__glow hero__glow--two" />
      <div class="hero-art" aria-hidden="true"><i /><i /><i /><b /></div>
      <p class="eyebrow"><span /> DESIGN-SENSITIVE FULL-STACK DEVELOPER</p>
      <h1><span class="hero-line"><span>I DESIGN.</span></span><span class="hero-line"><span>I <b class="gradient-text">BUILD.</b></span></span><span class="hero-line"><span>I CONNECT.</span></span></h1>
      <div class="hero__bottom">
        <p>보기 좋은 화면을 설계하는 데서 시작해,<br />이제는 서비스 전체를 구현합니다.</p>
        <button class="round-button" type="button" @click="scrollToProjects"><span>VIEW<br />PROJECTS</span><strong>↘</strong></button>
      </div>
      <div class="hero__meta"><span>BASED IN SEOUL</span><span>AVAILABLE FOR NEW PROJECTS</span></div>
    </section>
    <section id="journey" class="journey section-shell">
      <div class="section-heading">
        <p class="eyebrow"><span /> MY JOURNEY</p>
        <h2>경계를 넘어,<br /><em>가능성을 넓히다.</em></h2>
        <p>시각적 완성도부터 사용자 경험, 견고한 코드와 데이터까지. 서로 다른 관점을 하나의 서비스로 연결해 왔습니다.</p>
      </div>
      <CareerPath v-reveal />
    </section>
    <section id="projects" class="projects section-shell">
      <div class="section-heading section-heading--row">
        <div><p class="eyebrow"><span /> SELECTED WORKS</p><h2>프로젝트로 증명하는<br /><em>확장의 과정.</em></h2></div>
        <p>각 프로젝트에서 담당한 영역과 참여 수준을 명확하게 보여드립니다.</p>
      </div>
      <p v-if="loadFailed" role="alert">프로젝트를 불러오지 못했습니다.</p>
      <div class="project-list"><ProjectCard v-for="(project, index) in projects" :key="project.id" v-reveal :project="project" :index="index" /></div>
    </section>
    <section id="contact" class="contact section-shell">
      <p class="eyebrow"><span /> LET'S WORK TOGETHER</p>
      <h2>좋은 아이디어를<br /><span class="gradient-text">함께 현실로.</span></h2>
      <a class="contact__link" href="mailto:hello@yiseo.dev">hello@yiseo.dev <span>↗</span></a>
      <footer><span>© 2025 YISEO BAEK</span><div><a href="https://github.com/xixeo">GITHUB</a><a href="#">NOTION</a></div><a href="#top">BACK TO TOP ↑</a></footer>
    </section>
  </main>
</template>
