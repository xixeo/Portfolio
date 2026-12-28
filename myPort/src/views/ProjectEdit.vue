<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'
import GrowingTextarea from '@/components/portfolio/GrowingTextarea.vue'
import { isAdmin } from '@/services/admin'
import { fetchProjects, imageTypes, isUploadable, projectStore, saveProject, sortOrderAfter, storyOf, uploadImage } from '@/services/projects'
import { siteContent } from '@/services/siteContent'

const areas = ['Design', 'Publishing', 'Frontend', 'Backend', 'DevOps']
const levels = { lead: '주도', participate: '참여', collaborate: '협업', none: '해당 없음' }
const FIRST = ''

const route = useRoute()
const router = useRouter()
const isNew = route.name === 'project-new'
const project = computed(() => (isNew ? {} : projectStore.list.find(({ slug }) => slug === route.params.slug)))

const draft = ref(null)
const busy = ref(false)
const error = ref('')
const dragging = ref(false)
let original = ''
let originalPlace
let leaving = false // 저장했거나 나가기로 해서 더 묻지 않아도 되는지
let nextKey = 0

const siblingsOf = (featured) =>
  projectStore.list.filter((item) => item.featured === featured && item.id !== project.value?.id)
const siblings = computed(() => siblingsOf(draft.value.featured))
const dirty = () => draft.value && !leaving && JSON.stringify(draft.value) !== original

function start(source) {
  const contributions = source.contributions ?? []
  const featured = source.featured ?? false
  // 목록에서 바로 앞에 있는 프로젝트를 찾아 지금 위치로 삼는다.
  const group = projectStore.list.filter((item) => item.featured === featured)
  const after = group[group.findIndex(({ id }) => id === source.id) - 1]?.id ?? FIRST
  originalPlace = { featured, after }
  draft.value = {
    title: source.title ?? '',
    summary: source.summary ?? '',
    type: source.type ?? '',
    year: source.year ?? String(new Date().getFullYear()),
    duration: source.duration ?? '',
    stack: source.stack?.join(', ') ?? '',
    contributions: [...new Set([...areas, ...contributions.map(({ label }) => label)])].map((label) => ({
      label, level: 'none', description: '', ...contributions.find((item) => item.label === label)
    })),
    story: storyOf(source).map(([heading, body]) => ({ heading, body })),
    images: (source.images ?? []).map((image) => ({ ...image, key: nextKey++ })),
    links: (source.links ?? []).map((link) => ({ ...link, key: nextKey++ })),
    slug: source.slug ?? '',
    after,
    featured,
    published: source.published ?? true
  }
  original = JSON.stringify(draft.value)
}

// 관리자 권한으로 불러온 뒤 한 번만 채운다. 그 뒤에 목록이 바뀌어도 고치던 내용은 그대로 둔다.
watch(() => projectStore.editable && project.value, (source) => {
  if (source && !draft.value) start(source)
}, { immediate: true })

function changeGroup() {
  draft.value.after = draft.value.featured === originalPlace.featured ? originalPlace.after : FIRST
}

const files = new Map() // 아직 올리지 않은 이미지 파일
function addImages(list) {
  error.value = ''
  for (const file of list) {
    if (!isUploadable(file)) {
      error.value = `“${file.name}”은 올릴 수 없습니다. 5MB 이하 PNG, JPEG, WebP, AVIF 파일을 선택하세요.`
      continue
    }
    const key = nextKey++
    files.set(key, file)
    draft.value.images.push({ key, src: URL.createObjectURL(file), caption: '', mobile: false })
  }
}
function pick({ target }) {
  addImages(target.files)
  target.value = ''
}
function drop({ dataTransfer }) {
  dragging.value = false
  addImages(dataTransfer.files)
}
function forget(image) {
  if (files.delete(image.key)) URL.revokeObjectURL(image.src)
}
function removeImage(index) {
  forget(draft.value.images.splice(index, 1)[0])
}
function moveImage(index, step) {
  const { images } = draft.value
  images.splice(index + step, 0, images.splice(index, 1)[0])
}

// URL 이름을 비워 두면 제목의 영문과 숫자로 만들고, 없으면 임의의 이름을 쓴다.
function autoSlug(title) {
  const base = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const taken = base === 'new' || projectStore.list.some(({ slug }) => slug === base)
  const unique = Date.now().toString(36)
  if (!/[a-z]/.test(base)) return `project-${unique}`
  return taken ? `${base}-${unique}` : base
}

async function save() {
  busy.value = true
  error.value = ''
  try {
    for (const image of draft.value.images) {
      if (!files.has(image.key)) continue
      const src = await uploadImage(files.get(image.key))
      forget(image)
      image.src = src
    }
    const { story, after, stack, contributions, images, links, slug, ...values } = draft.value
    const moved = isNew || after !== originalPlace.after || values.featured !== originalPlace.featured
    const row = await saveProject(project.value.id, {
      ...values,
      slug: slug || autoSlug(values.title),
      stack: stack.split(',').map((item) => item.trim()).filter(Boolean),
      contributions: contributions.filter(({ level }) => level !== 'none'),
      details: Object.fromEntries(story.map(({ heading, body }) => [heading, body.trim()]).filter(([, body]) => body)),
      images: images.map(({ src, caption, mobile }) => ({ src, caption: caption.trim() || '프로젝트 화면', mobile })),
      links: links.map(({ label, url }) => ({ label, url })),
      ...(moved && { sort_order: sortOrderAfter(siblingsOf(values.featured), after) })
    })
    leaving = true
    // 저장은 끝났으므로 화면을 옮기지 못한 것을 저장 실패로 알리지 않는다. 화면은 router가 다시 연다.
    await router.replace({ name: 'project', params: { slug: row.slug } }).catch(console.warn)
  } catch (cause) {
    error.value = `저장하지 못했습니다. ${cause.message}`
  } finally {
    busy.value = false
  }
}

const cancelTo = isNew ? { name: 'Home', hash: '#projects' } : { name: 'project', params: { slug: route.params.slug } }

onBeforeRouteLeave(() => {
  if (dirty() && !window.confirm('저장하지 않은 내용이 있습니다. 나갈까요?')) return false
  leaving = true
})
const warn = (event) => {
  if (dirty()) event.preventDefault()
}
onMounted(() => window.addEventListener('beforeunload', warn))
onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', warn)
  draft.value?.images.forEach(forget)
})
</script>

<template>
  <main class="portfolio-page">
    <nav class="top-nav" aria-label="주요 메뉴">
      <RouterLink class="top-nav__brand" to="/">{{ siteContent.brand || 'Home' }}</RouterLink>
      <div class="top-nav__links"><RouterLink :to="{ name: 'Home', hash: '#projects' }">프로젝트 목록</RouterLink></div>
    </nav>
    <div v-if="!draft" class="portfolio-subpage">
      <p v-if="!projectStore.settled" role="status">프로젝트를 불러오는 중입니다.</p>
      <p v-else-if="!isAdmin">관리자만 볼 수 있는 화면입니다. <RouterLink class="text-link" to="/admin">로그인</RouterLink></p>
      <p v-else-if="projectStore.needsSetup">프로젝트를 DB로 옮기는 SQL을 먼저 실행하세요.</p>
      <p v-else-if="projectStore.error" role="alert">프로젝트를 불러오지 못했습니다. {{ projectStore.error }} <button type="button" class="admin-button" @click="fetchProjects">다시 불러오기</button></p>
      <p v-else-if="!projectStore.editable" role="status">프로젝트를 불러오는 중입니다.</p>
      <p v-else>프로젝트를 찾을 수 없습니다.</p>
    </div>
    <form v-else class="case-study project-edit" @submit.prevent="save">
      <fieldset :disabled="busy">
        <header>
          <h1><GrowingTextarea v-model="draft.title" single-line required aria-label="제목" placeholder="프로젝트 제목" /></h1>
          <div class="case-study__meta">
            <label><span>분류</span><input v-model.trim="draft.type" placeholder="회사 프로젝트" /></label>
            <label><span>기간</span><input v-model.trim="draft.duration" placeholder="2026.04 ~ 진행 중" /></label>
            <label><span>목록에 보일 연도</span><input v-model.trim="draft.year" /></label>
          </div>
        </header>

        <section class="case-study__gallery" aria-label="화면 캡처">
          <ul class="project-edit__images">
            <li v-for="(image, index) in draft.images" :key="image.key" class="project-edit__image" :class="{ 'is-mobile': image.mobile }">
              <img :src="image.src" :alt="image.caption || `${index + 1}번째 화면`" />
              <input v-model="image.caption" :aria-label="`${index + 1}번째 화면 설명`" placeholder="화면 설명" />
              <label class="project-edit__check"><input v-model="image.mobile" type="checkbox" /> 휴대폰 화면</label>
              <div class="project-edit__image-tools">
                <button type="button" class="admin-button" :disabled="!index" :aria-label="`${index + 1}번째 화면을 앞으로`" @click="moveImage(index, -1)">←</button>
                <button type="button" class="admin-button" :disabled="index === draft.images.length - 1" :aria-label="`${index + 1}번째 화면을 뒤로`" @click="moveImage(index, 1)">→</button>
                <button type="button" class="admin-button" :aria-label="`${index + 1}번째 화면 빼기`" @click="removeImage(index)">빼기</button>
              </div>
            </li>
            <li>
              <label class="project-edit__upload" :class="{ 'is-over': dragging }" @dragover.prevent="dragging = true" @dragleave="dragging = false" @drop.prevent="drop">
                화면 추가
                <small>여러 장을 고르거나 끌어다 놓으세요. 첫 장이 대표 이미지입니다.</small>
                <input type="file" multiple :accept="imageTypes" @change="pick" />
              </label>
            </li>
          </ul>
        </section>

        <div class="case-study__overview">
          <div class="case-study__summary">
            <GrowingTextarea v-model="draft.summary" required aria-label="한 줄 소개" placeholder="어떤 프로젝트인지 한두 문장으로 소개하세요." />
          </div>
          <div>
            <h2>기여 범위</h2>
            <dl class="contribution-table">
              <div v-for="item in draft.contributions" :key="item.label">
                <dt>{{ item.label }}</dt>
                <dd>
                  <select v-model="item.level" :aria-label="`${item.label} 기여`">
                    <option v-for="(label, value) in levels" :key="value" :value="value">{{ label }}</option>
                  </select>
                  <GrowingTextarea v-if="item.level !== 'none'" v-model="item.description" :aria-label="`${item.label} 기여 내용`" placeholder="기여 내용 (선택)" />
                </dd>
              </div>
              <div>
                <dt>기술</dt>
                <dd><GrowingTextarea v-model="draft.stack" single-line aria-label="기술, 쉼표로 구분" placeholder="Vue 3, TypeScript" /></dd>
              </div>
            </dl>
            <div class="project-edit__links">
              <div v-for="(link, index) in draft.links" :key="link.key" class="project-edit__link">
                <input v-model.trim="link.label" required aria-label="링크 이름" placeholder="GitHub" />
                <input v-model.trim="link.url" required type="url" pattern="https?://.+" aria-label="링크 주소" placeholder="https://" />
                <button type="button" class="admin-button" @click="draft.links.splice(index, 1)">빼기</button>
              </div>
              <button type="button" class="admin-button" @click="draft.links.push({ key: nextKey++, label: '', url: '' })">링크 추가</button>
            </div>
          </div>
        </div>

        <section v-for="item in draft.story" :key="item.heading" class="case-study__story">
          <h2>{{ item.heading }}</h2>
          <GrowingTextarea v-model="item.body" :aria-label="item.heading" placeholder="비워 두면 화면에 나오지 않습니다." />
        </section>

        <section class="case-study__story">
          <h2>공개 설정</h2>
          <div class="project-edit__settings">
            <label class="admin-switch"><input v-model="draft.published" type="checkbox" role="switch" /> 방문자에게 공개</label>
            <label class="project-edit__check"><input v-model="draft.featured" type="checkbox" @change="changeGroup" /> 대표 프로젝트 (홈 첫 화면에 표시)</label>
            <label><span>목록 위치</span>
              <select v-model="draft.after">
                <option :value="FIRST">맨 앞</option>
                <option v-for="item in siblings" :key="item.id" :value="item.id">“{{ item.title }}” 다음</option>
              </select>
            </label>
            <label><span>URL 이름</span>
              <input v-model.trim="draft.slug" pattern="(?!new$)[a-z0-9]+(-[a-z0-9]+)*" title="영문 소문자, 숫자, 하이픈(-)만 쓸 수 있습니다." placeholder="비워 두면 자동으로 정해집니다." />
              <small v-if="!isNew">바꾸면 이미 공유한 주소로는 열리지 않습니다.</small>
            </label>
          </div>
        </section>
      </fieldset>
      <div class="project-edit__bar">
        <p v-if="error" role="alert">{{ error }}</p>
        <RouterLink class="admin-button" :to="cancelTo">취소</RouterLink>
        <button class="admin-button admin-button--primary" :disabled="busy">{{ busy ? '저장 중…' : '저장' }}</button>
      </div>
    </form>
  </main>
</template>
