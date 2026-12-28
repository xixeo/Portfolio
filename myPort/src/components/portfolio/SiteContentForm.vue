<script setup>
import { onMounted, reactive, ref } from 'vue'
import { contentGroups, defaultContent } from '@/data/siteContent'
import { fetchSiteContent, saveSiteContent, siteContent } from '@/services/siteContent'

const form = reactive({ ...siteContent })
const loaded = ref(false)
const busy = ref(false)
const error = ref('')
const message = ref('')

async function run(action) {
  busy.value = true
  error.value = ''
  message.value = ''
  try {
    await action()
  } catch (cause) {
    error.value = cause.message
  } finally {
    busy.value = false
  }
}

// 불러오지 못한 채 저장하면 이미 저장된 문구를 덮어쓰므로, 불러온 뒤에만 편집을 연다.
const load = () => run(async () => {
  await fetchSiteContent()
  Object.assign(form, siteContent)
  loaded.value = true
})

const save = () => run(async () => {
  await saveSiteContent(form)
  message.value = '저장했습니다. 사이트에 바로 반영됩니다.'
})

function reset() {
  if (!window.confirm('모든 칸을 처음 문구로 채울까요? 저장을 눌러야 사이트에 반영됩니다.')) return
  Object.assign(form, defaultContent)
  message.value = ''
}

onMounted(load)
</script>

<template>
  <div>
    <div v-if="!loaded">
      <p v-if="error" role="alert">저장된 문구를 불러오지 못했습니다. {{ error }}</p>
      <p v-else role="status">문구를 불러오는 중입니다.</p>
      <button v-if="error" type="button" :disabled="busy" @click="load">다시 불러오기</button>
    </div>
    <form v-else class="portfolio-form" @submit.prevent="save">
      <h2>사이트 문구</h2>
      <p>칸을 비우고 저장하면 그 문구는 사이트에 나오지 않습니다.</p>
      <fieldset :disabled="busy" @input="message = ''">
        <section v-for="group in contentGroups" :key="group.title" class="admin-studio__panel">
          <h3>{{ group.title }}</h3>
          <label v-for="field in group.fields" :key="field.name">{{ field.label }}
            <textarea v-if="field.rows" v-model.trim="form[field.name]" :rows="field.rows" />
            <input v-else v-model.trim="form[field.name]" :type="field.type ?? 'text'" :pattern="field.type === 'url' ? 'https?://.+' : undefined" />
          </label>
        </section>
        <div class="admin-studio__actions">
          <button type="button" @click="reset">처음 문구로 채우기</button>
          <button class="admin-studio__primary">{{ busy ? '처리 중…' : '문구 저장' }}</button>
        </div>
      </fieldset>
      <p v-if="error" role="alert">저장하지 못했습니다. {{ error }}</p>
      <p v-if="message" role="status">{{ message }}</p>
    </form>
  </div>
</template>
