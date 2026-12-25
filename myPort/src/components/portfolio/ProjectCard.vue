<script setup>
import ContributionBadge from './ContributionBadge.vue'
defineProps({ project: { type: Object, required: true }, index: { type: Number, required: true } })
</script>
<template>
  <article class="project-card" :class="{ 'project-card--reverse': index % 2 === 1 }">
    <div class="project-card__visual" :style="{ '--project-color': project.color }"><div class="project-card__index">{{ String(index + 1).padStart(2, '0') }}</div><img v-if="project.image" :src="project.image" :alt="`${project.title} 프로젝트 화면`" loading="lazy" /><span class="project-card__type">{{ project.type }}</span></div>
    <div class="project-card__content"><p class="project-card__year">{{ project.year }} · {{ project.duration }}</p><h3>{{ project.title }}</h3><p class="project-card__summary">{{ project.summary }}</p>
      <div class="project-card__badges"><ContributionBadge v-for="item in project.contributions" :key="item.label" :label="item.label" :level="item.level" /></div>
      <ul class="project-card__stack"><li v-for="technology in project.stack" :key="technology">{{ technology }}</li></ul>
      <RouterLink class="project-card__link" :to="{ name: 'project', params: { slug: project.slug } }">VIEW CASE STUDY <span aria-hidden="true">↗</span></RouterLink>
    </div>
  </article>
</template>
