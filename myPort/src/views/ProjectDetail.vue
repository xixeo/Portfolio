<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import ContributionBadge from '@/components/portfolio/ContributionBadge.vue'
import { listPublicProjects } from '@/services/projects'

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
    <div class="section-shell portfolio-subpage">
      <RouterLink :to="{ name: 'Home', hash: '#projects' }">← 프로젝트 목록</RouterLink>
      <p v-if="failed" role="alert">프로젝트를 불러오지 못했습니다.</p>
      <p v-else-if="!projects" role="status">프로젝트를 불러오는 중입니다.</p>
      <p v-else-if="!project">프로젝트를 찾을 수 없습니다.</p>
      <article v-else class="case-study motion-enter">
        <p class="eyebrow">{{ project.sample ? '샘플 프로젝트 · ' : '' }}{{ project.type }}</p>
        <h1>{{ project.title }}</h1>
        <p>{{ project.year }} · {{ project.duration }}</p>
        <p>{{ project.summary }}</p>
        <img v-if="project.image" :src="project.image" :alt="`${project.title} 프로젝트 화면`" />
        <h2>기여 범위</h2>
        <ul class="case-study__roles">
          <li v-for="item in project.contributions" :key="item.label">
            <ContributionBadge v-if="item.level !== 'none'" v-bind="item" />
            <span v-else>{{ item.label }} · 해당 없음</span>
            <p v-if="item.description">{{ item.description }}</p>
          </li>
        </ul>
        <h2>기술 스택</h2><p>{{ project.stack.join(' · ') }}</p>
        <section v-for="(body, heading) in project.details" :key="heading">
          <template v-if="body"><h2>{{ heading }}</h2><p class="case-study__text">{{ body }}</p></template>
        </section>
      </article>
    </div>
  </main>
</template>
