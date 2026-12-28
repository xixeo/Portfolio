<script setup>
import { onMounted, reactive, ref } from 'vue'
import SiteContentForm from '@/components/portfolio/SiteContentForm.vue'
import { uploadImage } from '@/services/projects'
import { result, supabase } from '@/services/supabase'

const session = ref(null)
const authorized = () => session.value?.user.app_metadata.portfolio_admin === true
const ready = ref(false)
const tab = ref('content')
const tabs = { content: '사이트 문구', projects: '프로젝트' }
const projects = ref([])
const email = ref('')
const password = ref('')
const busy = ref(false)
const error = ref('')
const editing = ref(null)
const imageFile = ref(null)
const fileInput = ref(null)
const fields = [
  ['title', '제목'], ['slug', 'URL 이름'], ['type', '분류'], ['summary', '한 줄 소개'],
  ['year', '연도'], ['duration', '기간'], ['stack', '기술 스택 (쉼표로 구분)']
]
const headings = ['배경과 문제', '설계와 구현', '결과와 회고']
const levels = { lead: '주도', participate: '참여', collaborate: '협업', none: '해당 없음' }
const areas = ['Design', 'Publishing', 'Frontend', 'Backend', 'DevOps']
const form = reactive({})

function edit(project = {}) {
  editing.value = project.id ?? null
  for (const [name] of fields) form[name] = project[name] ?? ''
  form.stack = project.stack?.join(', ') ?? ''
  form.details = Object.fromEntries(headings.map((heading) => [heading, project.details?.[heading] ?? '']))
  form.contributions = areas.map((label) => ({
    label, level: 'none', description: '',
    ...project.contributions?.find((item) => item.label === label)
  }))
  form.image = project.image ?? ''
  form.published = project.published ?? false
  form.featured = project.featured ?? false
  form.sort_order = project.sort_order ?? 0
  imageFile.value = null
  if (fileInput.value) fileInput.value.value = ''
}

async function run(action) {
  busy.value = true
  error.value = ''
  try {
    await action()
  } catch (cause) {
    error.value = cause.message
  } finally {
    busy.value = false
  }
}

async function refresh() {
  projects.value = await result(supabase.from('projects').select().is('deleted_at', null).order('sort_order'))
}

edit()
onMounted(async () => {
  if (supabase) await run(async () => {
    session.value = (await result(supabase.auth.getSession())).session
    if (authorized()) await refresh()
  })
  ready.value = true
})

const login = () => run(async () => {
  session.value = (await result(supabase.auth.signInWithPassword({ email: email.value, password: password.value }))).session
  password.value = ''
  if (authorized()) await refresh()
})

const logout = () => run(async () => {
  await result(supabase.auth.signOut())
  session.value = null
  projects.value = []
  edit()
})

const save = () => run(async () => {
  if (imageFile.value) {
    form.image = await uploadImage(imageFile.value)
    imageFile.value = null
    if (fileInput.value) fileInput.value.value = ''
  }
  const values = { ...form, stack: form.stack.split(',').map((item) => item.trim()).filter(Boolean) }
  const table = supabase.from('projects')
  const request = editing.value ? table.update(values).eq('id', editing.value) : table.insert(values)
  edit(await result(request.select().single()))
  await refresh()
})

function remove(project) {
  if (!window.confirm(`“${project.title}” 프로젝트를 삭제할까요?`)) return
  return run(async () => {
    await result(supabase.from('projects').update({ deleted_at: new Date().toISOString() })
      .eq('id', project.id).select('id').single())
    if (editing.value === project.id) edit()
    await refresh()
  })
}
</script>

<template>
  <main class="portfolio-page">
    <div class="portfolio-subpage admin-studio">
      <RouterLink to="/">← 포트폴리오</RouterLink>
      <h1>사이트 관리</h1>
      <p v-if="error" role="alert">{{ error }}</p>
      <p v-if="!supabase">관리자 기능을 사용하려면 Supabase 연결을 설정하세요.</p>
      <p v-else-if="!ready" role="status">로그인 상태를 확인하는 중입니다.</p>
      <form v-else-if="!session" class="portfolio-form" @submit.prevent="login">
        <label>이메일<input v-model="email" type="email" autocomplete="username" required /></label>
        <label>비밀번호<input v-model="password" type="password" autocomplete="current-password" required /></label>
        <button :disabled="busy">로그인</button>
      </form>
      <div v-else-if="!authorized()">
        <p>이 계정에는 관리자 권한이 없습니다.</p>
        <button type="button" :disabled="busy" @click="logout">로그아웃</button>
      </div>
      <template v-else>
      <div class="admin-studio__tabs">
        <button v-for="(label, name) in tabs" :key="name" type="button" :aria-pressed="tab === name" @click="tab = name">{{ label }}</button>
        <button type="button" :disabled="busy" @click="logout">로그아웃</button>
      </div>
      <SiteContentForm v-show="tab === 'content'" />
      <div v-show="tab === 'projects'" class="admin-studio__workspace">
        <aside class="admin-studio__library" aria-label="프로젝트 목록">
        <div class="admin-studio__library-heading"><h2>프로젝트</h2><span>{{ projects.length }}</span></div>
        <button class="admin-studio__primary" type="button" :disabled="busy" @click="edit()">＋ 새 프로젝트</button>
        <p>코드로 넣은 기본 프로젝트는 여기에 나오지 않지만 사이트에는 그대로 보입니다.</p>
        <ul class="portfolio-admin-list">
          <li v-for="project in projects" :key="project.id">
            <span class="admin-studio__project"><strong>{{ project.title }}</strong><small :data-public="project.published">{{ project.published ? '공개' : '비공개' }}</small></span>
            <button type="button" :disabled="busy" @click="edit(project)">수정</button>
            <button type="button" :disabled="busy" @click="remove(project)">삭제</button>
          </li>
        </ul>
        </aside>
        <form class="portfolio-form" @submit.prevent="save">
          <h2>{{ editing ? '프로젝트 수정' : '프로젝트 등록' }}</h2>
          <fieldset :disabled="busy">
            <section class="admin-studio__panel">
            <h3>기본 정보</h3>
            <div class="admin-studio__fields">
            <label v-for="[name, label] in fields" :key="name">{{ label }}
              <input v-model.trim="form[name]" :required="['title', 'slug', 'summary'].includes(name)"
                :pattern="name === 'slug' ? '[a-z0-9]+(?:-[a-z0-9]+)*' : undefined" />
            </label>
            </div>
            </section>
            <section class="admin-studio__panel">
            <h3>프로젝트 스토리</h3>
            <label v-for="heading in headings" :key="heading">{{ heading }}
              <textarea v-model="form.details[heading]" rows="3" />
            </label>
            </section>
            <section class="admin-studio__panel">
            <h3>내가 맡은 역할</h3>
            <label v-for="item in form.contributions" :key="item.label">{{ item.label }}
              <select v-model="item.level">
                <option v-for="(label, value) in levels" :key="value" :value="value">{{ label }}</option>
              </select>
              <textarea v-if="item.level !== 'none'" v-model="item.description" :aria-label="`${item.label} 기여 내용`" />
            </label>
            </section>
            <section class="admin-studio__panel">
            <h3>이미지와 공개 설정</h3>
            <label class="admin-studio__upload">대표 이미지<input ref="fileInput" type="file" accept="image/png,image/jpeg,image/webp,image/avif" @change="imageFile = $event.target.files[0]" /></label>
            <img v-if="form.image" :src="form.image" alt="현재 대표 이미지" width="180" />
            <label>표시 순서<input v-model.number="form.sort_order" type="number" required /></label>
            <label><input v-model="form.featured" type="checkbox" /> 대표 프로젝트</label>
            <label><input v-model="form.published" type="checkbox" /> 공개</label>
            </section>
            <div class="admin-studio__actions">
              <span>{{ form.published ? '공개 프로젝트로 저장' : '비공개 프로젝트로 저장' }}</span>
              <button class="admin-studio__primary">{{ busy ? '처리 중…' : '프로젝트 저장' }}</button>
            </div>
          </fieldset>
        </form>
      </div>
      </template>
    </div>
  </main>
</template>
