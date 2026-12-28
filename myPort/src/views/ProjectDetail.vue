<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import ContributionTable from '@/components/portfolio/ContributionTable.vue'
import ProjectGallery from '@/components/portfolio/ProjectGallery.vue'
import { listPublicProjects } from '@/services/projects'
import { siteContent } from '@/services/siteContent'

const route = useRoute()
const projects = ref(null)
const failed = ref(false)
const project = computed(() => projects.value?.find(({ slug }) => slug === route.params.slug))
onMounted(async () => {
  try {
    projects.value = await listPublicProjects()
  } catch {
    failed.value = true
  }
})
</script>

<template>
  <main class="portfolio-page">
    <nav class="top-nav" aria-label="주요 메뉴">
      <RouterLink class="top-nav__brand" to="/">{{ siteContent.brand || 'Home' }}</RouterLink>
      <div class="top-nav__links"><RouterLink :to="{ name: 'Home', hash: '#projects' }">프로젝트 목록</RouterLink></div>
    </nav>
    <p v-if="failed" class="portfolio-subpage" role="alert">프로젝트를 불러오지 못했습니다.</p>
    <p v-else-if="!projects" class="portfolio-subpage" role="status">프로젝트를 불러오는 중입니다.</p>
    <p v-else-if="!project" class="portfolio-subpage">프로젝트를 찾을 수 없습니다.</p>
    <article v-else class="case-study">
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
      <template v-for="(body, heading) in project.details" :key="heading">
        <section v-if="body" class="case-study__story">
          <h2>{{ heading }}</h2>
          <p>{{ body }}</p>
        </section>
      </template>
    </article>
  </main>
</template>
