<script setup>
import { useTask } from '@/composables/useTask'
import { isAdmin, logout } from '@/services/admin'

const { busy, error, run } = useTask()

async function leave() {
  await run(logout, '로그아웃하지 못했습니다.')
  if (error.value) window.alert(error.value)
}
</script>

<template>
  <button v-if="isAdmin" type="button" class="top-nav__logout" :disabled="busy" @click="leave">로그아웃</button>
</template>
