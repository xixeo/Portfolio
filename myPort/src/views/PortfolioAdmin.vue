<script setup>
import { onMounted, ref } from 'vue'
import SiteContentForm from '@/components/portfolio/SiteContentForm.vue'
import VisitStats from '@/components/portfolio/VisitStats.vue'
import { isAdmin, login, logout, session, sessionReady } from '@/services/admin'
import { supabase } from '@/services/supabase'

const ready = ref(false)
const email = ref('')
const password = ref('')
const busy = ref(false)
const error = ref('')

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

const submit = () => run(async () => {
  await login(email.value, password.value)
  password.value = ''
})

onMounted(async () => {
  await sessionReady
  ready.value = true
})
</script>

<template>
  <main class="portfolio-page">
    <div class="portfolio-subpage admin-studio">
      <RouterLink to="/">← 포트폴리오</RouterLink>
      <h1>사이트 관리</h1>
      <p v-if="error" role="alert">{{ error }}</p>
      <p v-if="!supabase">관리자 기능을 사용하려면 Supabase 연결을 설정하세요.</p>
      <p v-else-if="!ready" role="status">로그인 상태를 확인하는 중입니다.</p>
      <form v-else-if="!session" class="portfolio-form" @submit.prevent="submit">
        <label>이메일<input v-model="email" type="email" autocomplete="username" required /></label>
        <label>비밀번호<input v-model="password" type="password" autocomplete="current-password" required /></label>
        <button :disabled="busy">로그인</button>
      </form>
      <div v-else-if="!isAdmin">
        <p>이 계정에는 관리자 권한이 없습니다.</p>
        <button type="button" :disabled="busy" @click="run(logout)">로그아웃</button>
      </div>
      <template v-else>
        <div class="admin-studio__bar">
          <p>프로젝트는 사이트 화면에서 바로 등록하고 수정합니다. <RouterLink class="text-link" :to="{ name: 'Home', hash: '#projects' }">프로젝트 목록으로 가기</RouterLink></p>
          <button type="button" :disabled="busy" @click="run(logout)">로그아웃</button>
        </div>
        <VisitStats />
        <SiteContentForm />
      </template>
    </div>
  </main>
</template>
