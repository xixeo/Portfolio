<script setup>
import { ref } from 'vue'
import { isAdmin, logout } from '@/services/admin'

const busy = ref(false)

async function leave() {
  busy.value = true
  try {
    await logout()
  } catch (cause) {
    window.alert(`로그아웃하지 못했습니다. ${cause.message}`)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <button v-if="isAdmin" type="button" class="top-nav__logout" :disabled="busy" @click="leave">로그아웃</button>
</template>
