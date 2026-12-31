<script setup>
import { computed, onBeforeUnmount, onMounted, provide, reactive, ref } from 'vue'
import { onBeforeRouteLeave, useRouter } from 'vue-router'
import Home from './Home.vue'
import { useTask } from '@/composables/useTask'
import { defaultContent } from '@/data/siteContent'
import { isAdmin, sessionReady } from '@/services/admin'
import { contentDraft, fetchSiteContent, saveSiteContent, siteContent } from '@/services/siteContent'

const router = useRouter()
const draft = reactive({ ...siteContent })
provide(contentDraft, draft)

const checked = ref(false) // 로그인 상태를 확인했는지
const loaded = ref(false)
const original = ref('')
const { busy, error, run } = useTask()
const dirty = computed(() => loaded.value && JSON.stringify(draft) !== original.value)
let leaving = false // 저장했거나 나가기로 해서 더 묻지 않아도 되는지

// 불러오지 못한 채 저장하면 이미 저장된 문구를 덮어쓰므로, 불러온 뒤에만 편집을 연다.
const load = () => run(async () => {
  await fetchSiteContent()
  Object.assign(draft, siteContent)
  original.value = JSON.stringify(draft)
  loaded.value = true
}, '문구를 불러오지 못했습니다.')

const save = () => run(async () => {
  await saveSiteContent(draft)
  leaving = true
  // 저장은 끝났으므로 화면을 옮기지 못한 것을 저장 실패로 알리지 않는다. 화면은 router가 다시 연다.
  await router.replace({ name: 'Home' }).catch(console.warn)
}, '저장하지 못했습니다.')

function reset() {
  if (window.confirm('모든 문구를 처음 문구로 되돌릴까요? 저장을 눌러야 사이트에 반영됩니다.')) Object.assign(draft, defaultContent)
}

onBeforeRouteLeave((to, from) => {
  if (to.path === from.path) return
  if (dirty.value && !leaving && !window.confirm('저장하지 않은 내용이 있습니다. 나갈까요?')) return false
  leaving = true
})
const warn = (event) => {
  if (dirty.value && !leaving) event.preventDefault()
}
onMounted(async () => {
  window.addEventListener('beforeunload', warn)
  await sessionReady
  checked.value = true
  if (isAdmin.value) await load()
})
onBeforeUnmount(() => window.removeEventListener('beforeunload', warn))
</script>

<template>
  <Home v-if="loaded" class="home-edit" :inert="busy">
    <form id="content-form" class="edit-bar" @submit.prevent="save">
      <p v-if="error" role="alert">{{ error }}</p>
      <p v-else>점선 안의 문구를 눌러 고치세요. 비워 두면 사이트에 나오지 않습니다.</p>
      <button type="button" class="admin-button" @click="reset">처음 문구로</button>
      <RouterLink class="admin-button" to="/">취소</RouterLink>
      <button class="admin-button admin-button--primary">{{ busy ? '저장 중…' : '저장' }}</button>
    </form>
  </Home>
  <main v-else class="portfolio-page">
    <div class="portfolio-subpage">
      <p v-if="checked && !isAdmin">관리자만 볼 수 있는 화면입니다. <RouterLink class="text-link" to="/admin">로그인</RouterLink></p>
      <p v-else-if="error" role="alert">{{ error }} <button type="button" class="admin-button" @click="load">다시 불러오기</button></p>
      <p v-else role="status">문구를 불러오는 중입니다.</p>
    </div>
  </main>
</template>
