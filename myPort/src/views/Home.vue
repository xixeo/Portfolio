<script setup>
import { inject } from 'vue'
import CareerPath from '@/components/portfolio/CareerPath.vue'
import LogoutButton from '@/components/portfolio/LogoutButton.vue'
import ProjectList from '@/components/portfolio/ProjectList.vue'
import SiteLines from '@/components/portfolio/SiteLines.vue'
import SiteText from '@/components/portfolio/SiteText.vue'
import TopNav from '@/components/portfolio/TopNav.vue'
import { isAdmin } from '@/services/admin'
import { fetchProjects, projectStore } from '@/services/projects'
import { contentDraft, siteContent } from '@/services/siteContent'

// 문구 수정 화면(HomeEdit.vue)이 이 화면을 그대로 쓰며 고치는 중인 문구를 건넨다.
const draft = inject(contentDraft, null)
</script>

<template>
  <main id="top" class="portfolio-page">
    <TopNav brand-href="#top">
      <a href="#journey">Journey</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
      <LogoutButton v-if="!draft" />
    </TopNav>
    <div v-if="isAdmin && !draft" class="home-admin"><RouterLink class="admin-button" :to="{ name: 'home-edit' }">문구 수정</RouterLink></div>
    <section class="hero">
      <h1>
        <SiteLines name="heroTitle" tag="span" line-class="hero__line" />
      </h1>
      <div class="hero__intro">
        <SiteText name="heroIntro" tag="p" />
        <SiteText v-if="draft" name="heroLink" class="hero__link" />
        <a v-else-if="siteContent.heroLink" class="hero__link" href="#projects">{{ siteContent.heroLink }}</a>
      </div>
      <SiteText name="heroRole" tag="p" class="hero__meta" />
    </section>
    <section id="journey" class="journey">
      <div class="journey__intro">
        <SiteText name="journeyTitle" tag="h2" />
        <SiteLines name="journeyBody" />
      </div>
      <CareerPath />
    </section>
    <section id="projects" class="projects">
      <SiteText name="projectsTitle" tag="h2" />
      <p v-if="draft" class="admin-notice">이 자리에 프로젝트 목록이 나옵니다. 프로젝트는 홈 화면에서 바로 고칩니다.</p>
      <template v-else>
        <p v-if="isAdmin && projectStore.needsSetup" class="admin-notice" role="status">프로젝트를 DB로 옮기는 SQL을 실행하면 이 화면에서 바로 등록하고 수정할 수 있습니다.</p>
        <p v-else-if="isAdmin && projectStore.error" class="admin-notice" role="alert">프로젝트를 불러오지 못해 수정할 수 없습니다. {{ projectStore.error }} <button type="button" class="admin-button" @click="fetchProjects">다시 불러오기</button></p>
        <p v-else-if="isAdmin && !projectStore.editable" class="admin-notice" role="status">수정할 수 있도록 프로젝트를 불러오는 중입니다.</p>
        <ProjectList :projects="projectStore.list" />
      </template>
    </section>
    <section id="contact" class="contact">
      <div class="contact__row">
        <SiteText name="contactTitle" tag="h2" />
        <SiteText v-if="draft" name="email" class="contact__mail" />
        <a v-else-if="siteContent.email" class="contact__mail" :href="`mailto:${siteContent.email}`">{{ siteContent.email }}</a>
      </div>
      <footer>
        <SiteText name="copyright" />
        <label v-if="draft">GitHub 주소 <SiteText name="github" /></label>
        <div v-else><a v-if="siteContent.github" :href="siteContent.github">GitHub</a><RouterLink to="/admin">Admin</RouterLink></div>
      </footer>
    </section>
    <slot />
  </main>
</template>
