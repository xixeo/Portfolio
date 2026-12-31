<script setup>
import { computed, ref, watch } from 'vue'
import { useProjectOrder } from '@/composables/useProjectOrder'
import { projectStore, storyOf } from '@/services/projects'
import ContributionTable from './ContributionTable.vue'
import ProjectAdminActions from './ProjectAdminActions.vue'
import ProjectGallery from './ProjectGallery.vue'
import ProjectOrderControls from './ProjectOrderControls.vue'

const props = defineProps({ projects: { type: Array, required: true } })

const ALL = '전체'
const filter = ref(ALL)
const openSlug = ref(null)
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
const hasStory = (project) => storyOf(project).some(([, body]) => body)
const hiddenCount = computed(() => matched.value.length - visible.value.length)

// 목록이 바뀌었을 때 펼쳐진 프로젝트가 사라졌다면 화면 캡처가 있는 첫 프로젝트를 펼친다.
watch(visible, (list) => {
  if (!list.some(({ slug }) => slug === openSlug.value)) openSlug.value = (list.find(({ image }) => image) ?? list[0])?.slug ?? null
}, { immediate: true })

const { dragged, drop, notice, failed, neighbor, step, grab, hover, place, release } = useProjectOrder(visible)

const toggle = (slug) => {
  openSlug.value = openSlug.value === slug ? null : slug
}
</script>

<template>
  <div class="project-list" :class="{ 'project-list--sorting': dragged }">
    <div v-if="projectStore.editable" class="project-list__admin">
      <RouterLink class="admin-button admin-button--primary" :to="{ name: 'project-new' }">새 프로젝트</RouterLink>
      <p>화살표를 눌러<span> 옮기거나 손잡이를 끌어</span> 순서를 바꿉니다. 대표 프로젝트는 항상 앞에 나옵니다.</p>
    </div>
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
    <article
      v-for="project in visible"
      :key="project.slug"
      class="project-item"
      :class="{ 'is-dragged': dragged?.id === project.id, [`is-drop-${drop?.side}`]: drop?.id === project.id }"
      @dragover="hover(project, $event)"
      @drop.prevent="place(project)"
    >
      <div class="project-item__head" :class="{ 'project-item__head--admin': projectStore.editable }">
        <ProjectOrderControls
          v-if="projectStore.editable"
          :title="project.title"
          :first="!neighbor(project, -1)"
          :last="!neighbor(project, 1)"
          @step="(direction, event) => step(project, direction, event)"
          @grab="grab(project, $event)"
          @release="release"
        />
        <h3>
          <button
            type="button"
            class="project-item__bar"
            :aria-expanded="openSlug === project.slug"
            :aria-controls="`project-${project.slug}`"
            @click="toggle(project.slug)"
          >
            <span class="project-item__year">{{ project.year }}</span>
            <span class="project-item__thumb"><img v-if="project.image" :src="project.image" alt="" loading="lazy" /></span>
            <span class="project-item__title">{{ project.title }}</span>
            <span class="project-item__type">{{ project.type }}</span>
            <span class="project-item__sign" aria-hidden="true" />
          </button>
        </h3>
        <ProjectAdminActions v-if="projectStore.editable" :project="project" />
      </div>
      <div v-show="openSlug === project.slug && !dragged" :id="`project-${project.slug}`" class="project-item__panel" :class="{ 'project-item__panel--text': !project.image }">
        <ProjectGallery v-if="project.image" :project="project" />
        <div>
          <p v-if="project.duration" class="project-item__duration">{{ project.duration }}</p>
          <p class="project-item__summary">{{ project.summary }}</p>
          <ContributionTable :contributions="contributed(project)" :stack="project.stack" />
          <RouterLink v-if="hasStory(project)" class="line-button" :to="{ name: 'project', params: { slug: project.slug } }">자세히 보기</RouterLink>
        </div>
      </div>
    </article>
    <button v-if="hiddenCount" type="button" class="project-list__more" @click="expanded = true">
      그 밖의 프로젝트 {{ hiddenCount }}개 더 보기
    </button>
    <p v-if="projectStore.editable" class="order-notice" :class="{ 'is-failed': failed }" role="status">{{ notice }}</p>
  </div>
</template>
