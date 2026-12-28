<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { deleteProject, setPublished } from '@/services/projects'

const props = defineProps({
  project: { type: Object, required: true },
  afterDelete: { type: Object, default: null } // 삭제한 뒤 옮겨 갈 화면
})
const router = useRouter()
const busy = ref(false)
const error = ref('')
const saving = ref(null) // 저장하는 동안 토글에 먼저 보여줄 값
const published = computed(() => saving.value ?? props.project.published)

async function togglePublished({ target }) {
  saving.value = target.checked
  busy.value = true
  error.value = ''
  try {
    await setPublished(props.project.id, target.checked)
  } catch (cause) {
    error.value = `공개 설정을 바꾸지 못했습니다. ${cause.message}`
  } finally {
    saving.value = null
    busy.value = false
  }
}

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
  <div class="admin-actions">
    <div class="admin-actions__buttons" role="group" :aria-label="`${project.title} 관리`">
      <label class="admin-switch">
        <input type="checkbox" role="switch" aria-label="방문자에게 공개" :checked="published" :disabled="busy" @change="togglePublished" />
        <span class="admin-actions__state" aria-hidden="true">{{ published ? '공개' : '비공개' }}</span>
      </label>
      <RouterLink class="admin-button" :to="{ name: 'project-edit', params: { slug: project.slug } }">수정</RouterLink>
      <button type="button" class="admin-button" :disabled="busy" @click="remove">삭제</button>
    </div>
    <p v-if="error" class="admin-actions__error" role="alert">{{ error }}</p>
  </div>
</template>
