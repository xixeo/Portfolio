<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ContributionTable from '@/components/portfolio/ContributionTable.vue'
import LogoutButton from '@/components/portfolio/LogoutButton.vue'
import ProjectAdminActions from '@/components/portfolio/ProjectAdminActions.vue'
import ProjectGallery from '@/components/portfolio/ProjectGallery.vue'
import { projectStore, storyOf } from '@/services/projects'
import { siteContent } from '@/services/siteContent'

const route = useRoute()
const project = computed(() => projectStore.list.find(({ slug }) => slug === route.params.slug))
</script>

<template>
  <main class="portfolio-page">
    <nav class="top-nav" aria-label="주요 메뉴">
      <RouterLink class="top-nav__brand" to="/">{{ siteContent.brand || 'Home' }}</RouterLink>
      <div class="top-nav__links"><RouterLink :to="{ name: 'Home', hash: '#projects' }">프로젝트 목록</RouterLink><LogoutButton /></div>
    </nav>
    <p v-if="!project && !projectStore.settled" class="portfolio-subpage" role="status">프로젝트를 불러오는 중입니다.</p>
    <p v-else-if="!project" class="portfolio-subpage">프로젝트를 찾을 수 없습니다.</p>
    <article v-else class="case-study">
      <ProjectAdminActions v-if="projectStore.editable" :project="project" :after-delete="{ name: 'Home', hash: '#projects' }" />
      <header>
        <h1>{{ project.title }}</h1>
        <div class="case-study__meta">
          <span>{{ project.type }}</span>
          <span>{{ project.duration || project.year }}</span>
        </div>
      </header>
      <ProjectGallery v-if="project.image" :key="project.slug" class="case-study__gallery" :project="project" />
      <div class="case-study__overview">
        <p class="case-study__summary">{{ project.summary }}</p>
        <div>
          <h2>기여 범위</h2>
          <ContributionTable :contributions="project.contributions" :stack="project.stack" />
          <p v-if="project.links?.length" class="case-study__links">
            <a v-for="link in project.links" :key="link.url" class="text-link" :href="link.url">{{ link.label }}</a>
          </p>
        </div>
      </div>
      <template v-for="[heading, body] in storyOf(project)" :key="heading">
        <section v-if="body" class="case-study__story">
          <h2>{{ heading }}</h2>
          <p>{{ body }}</p>
        </section>
      </template>
    </article>
  </main>
</template>
