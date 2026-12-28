<script setup>
import CareerPath from '@/components/portfolio/CareerPath.vue'
import LogoutButton from '@/components/portfolio/LogoutButton.vue'
import ProjectList from '@/components/portfolio/ProjectList.vue'
import { isAdmin } from '@/services/admin'
import { fetchProjects, projectStore } from '@/services/projects'
import { siteContent } from '@/services/siteContent'

const lines = (text) => text.split('\n').map((line) => line.trim()).filter(Boolean)
</script>

<template>
  <main id="top" class="portfolio-page">
    <nav class="top-nav" aria-label="주요 메뉴">
      <a class="top-nav__brand" href="#top">{{ siteContent.brand || 'Home' }}</a>
      <div class="top-nav__links">
        <a href="#journey">Journey</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        <LogoutButton />
      </div>
    </nav>
    <section class="hero">
      <h1>
        <span v-for="(line, index) in lines(siteContent.heroTitle)" :key="index" class="hero__line"><span>{{ line }}</span></span>
      </h1>
      <div class="hero__intro">
        <p>{{ siteContent.heroIntro }}</p>
        <a v-if="siteContent.heroLink" class="hero__link" href="#projects">{{ siteContent.heroLink }}</a>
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
      <p v-if="isAdmin && projectStore.needsSetup" class="admin-notice" role="status">프로젝트를 DB로 옮기는 SQL을 실행하면 이 화면에서 바로 등록하고 수정할 수 있습니다.</p>
      <p v-else-if="isAdmin && projectStore.error" class="admin-notice" role="alert">프로젝트를 불러오지 못해 수정할 수 없습니다. {{ projectStore.error }} <button type="button" class="admin-button" @click="fetchProjects">다시 불러오기</button></p>
      <p v-else-if="isAdmin && !projectStore.editable" class="admin-notice" role="status">수정할 수 있도록 프로젝트를 불러오는 중입니다.</p>
      <ProjectList :projects="projectStore.list" />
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
