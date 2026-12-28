<script setup>
import { computed, ref, watch } from 'vue'
import ContributionTable from './ContributionTable.vue'
import ProjectGallery from './ProjectGallery.vue'

const props = defineProps({ projects: { type: Array, required: true } })

const ALL = '전체'
const filter = ref(ALL)
const openId = ref(null)
const expanded = ref(false)

const contributed = (project) => (project.contributions ?? []).filter(({ level }) => level !== 'none')
const filters = computed(() => [
  ALL,
  ...new Set(props.projects.flatMap((project) => contributed(project).map(({ label }) => label)))
])
const matched = computed(() =>
  filter.value === ALL
    ? props.projects
    : props.projects.filter((project) => contributed(project).some(({ label }) => label === filter.value))
)
// 거르지 않은 첫 화면에는 대표 프로젝트만 보여주고, 나머지는 버튼으로 펼친다.
const visible = computed(() => {
  const featured = matched.value.filter((project) => project.featured)
  return expanded.value || filter.value !== ALL || !featured.length ? matched.value : featured
})
const hiddenCount = computed(() => matched.value.length - visible.value.length)

// 목록이 바뀌었을 때 펼쳐진 프로젝트가 사라졌다면 화면 캡처가 있는 첫 프로젝트를 펼친다.
watch(visible, (list) => {
  if (!list.some(({ id }) => id === openId.value)) openId.value = (list.find(({ image }) => image) ?? list[0])?.id ?? null
}, { immediate: true })

const toggle = (id) => {
  openId.value = openId.value === id ? null : id
}
</script>

<template>
  <div class="project-list">
    <div class="project-list__filters" role="group" aria-label="역할로 프로젝트 거르기">
      <button
        v-for="name in filters"
        :key="name"
        type="button"
        :aria-pressed="filter === name"
        @click="filter = name"
      >
        {{ name }}
      </button>
    </div>
    <article v-for="project in visible" :key="project.id" class="project-item">
      <h3>
        <button
          type="button"
          class="project-item__bar"
          :aria-expanded="openId === project.id"
          :aria-controls="`project-${project.id}`"
          @click="toggle(project.id)"
        >
          <span class="project-item__year">{{ project.year }}</span>
          <span class="project-item__thumb"><img v-if="project.image" :src="project.image" alt="" loading="lazy" /></span>
          <span class="project-item__title">{{ project.title }}</span>
          <span class="project-item__type">{{ project.type }}</span>
          <span class="project-item__sign" aria-hidden="true" />
        </button>
      </h3>
      <div v-show="openId === project.id" :id="`project-${project.id}`" class="project-item__panel" :class="{ 'project-item__panel--text': !project.image }">
        <ProjectGallery v-if="project.image" :project="project" />
        <div>
          <p v-if="project.duration" class="project-item__duration">{{ project.duration }}</p>
          <p class="project-item__summary">{{ project.summary }}</p>
          <ContributionTable :contributions="contributed(project)" :stack="project.stack" />
          <RouterLink v-if="project.details" class="text-link" :to="{ name: 'project', params: { slug: project.slug } }">자세히 보기</RouterLink>
        </div>
      </div>
    </article>
    <button v-if="hiddenCount" type="button" class="project-list__more" @click="expanded = true">
      그 밖의 프로젝트 {{ hiddenCount }}개 더 보기
    </button>
  </div>
</template>
