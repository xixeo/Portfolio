<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { deleteProject } from '@/services/projects'

const props = defineProps({
  project: { type: Object, required: true },
  afterDelete: { type: Object, default: null } // 삭제한 뒤 옮겨 갈 화면
})
const router = useRouter()
const busy = ref(false)
const error = ref('')

async function remove() {
  if (!window.confirm(`“${props.project.title}” 프로젝트를 삭제할까요?`)) return
  busy.value = true
  error.value = ''
  try {
    await deleteProject(props.project.id)
    if (props.afterDelete) await router.replace(props.afterDelete)
  } catch (cause) {
    error.value = `삭제하지 못했습니다. ${cause.message}`
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="admin-actions" role="group" :aria-label="`${project.title} 관리`">
    <span v-if="error" role="alert">{{ error }}</span>
    <span v-if="!project.published" class="admin-actions__private">비공개</span>
    <RouterLink class="admin-button" :to="{ name: 'project-edit', params: { slug: project.slug } }">수정</RouterLink>
    <button type="button" class="admin-button" :disabled="busy" @click="remove">삭제</button>
  </div>
</template>
