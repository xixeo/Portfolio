<script setup>
import { onMounted, ref } from 'vue'
import CareerPath from '@/components/portfolio/CareerPath.vue'
import ProjectList from '@/components/portfolio/ProjectList.vue'
import { projects as baseProjects } from '@/data/projects'
import { listPublicProjects } from '@/services/projects'
import { siteContent } from '@/services/siteContent'

const lines = (text) => text.split('\n').map((line) => line.trim()).filter(Boolean)

// 코드에 있는 프로젝트를 먼저 보여주고, 관리자 화면에서 등록한 프로젝트는 도착하면 더한다.
const projects = ref(baseProjects)

onMounted(async () => {
  projects.value = await listPublicProjects()
})
</script>

<template>
  <main id="top" class="portfolio-page">
    <nav class="top-nav" aria-label="주요 메뉴">
      <a class="top-nav__brand" href="#top">{{ siteContent.brand || 'Home' }}</a>
      <div class="top-nav__links">
        <a href="#journey">Journey</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
      </div>
    </nav>
    <section class="hero">
      <h1>
        <span v-for="(line, index) in lines(siteContent.heroTitle)" :key="index" class="hero__line"><span>{{ line }}</span></span>
      </h1>
      <div class="hero__intro">
        <p>{{ siteContent.heroIntro }}</p>
        <a v-if="siteContent.heroLink" class="text-link" href="#projects">{{ siteContent.heroLink }}</a>
      </div>
      <p v-if="siteContent.heroRole" class="hero__meta">{{ siteContent.heroRole }}</p>
    </section>
    <section id="journey" class="journey">
      <div class="journey__intro">
        <h2>{{ siteContent.journeyTitle }}</h2>
        <p v-for="(paragraph, index) in lines(siteContent.journeyBody)" :key="index">{{ paragraph }}</p>
      </div>
      <CareerPath />
    </section>
    <section id="projects" class="projects">
      <h2>{{ siteContent.projectsTitle }}</h2>
      <ProjectList :projects="projects" />
    </section>
    <section id="contact" class="contact">
      <div class="contact__row">
        <h2>{{ siteContent.contactTitle }}</h2>
        <a v-if="siteContent.email" class="contact__mail" :href="`mailto:${siteContent.email}`">{{ siteContent.email }}</a>
      </div>
      <p class="contact__name" aria-hidden="true">{{ siteContent.brand }}</p>
      <footer>
        <span>{{ siteContent.copyright }}</span>
        <div><a v-if="siteContent.github" :href="siteContent.github">GitHub</a><RouterLink to="/admin">Admin</RouterLink></div>
      </footer>
    </section>
  </main>
</template>
