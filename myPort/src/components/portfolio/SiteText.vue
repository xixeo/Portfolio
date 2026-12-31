<script setup>
import { inject } from 'vue'
import GrowingTextarea from './GrowingTextarea.vue'
import { contentFields } from '@/data/siteContent'
import { contentDraft, siteContent } from '@/services/siteContent'

// 홈 문구 하나. 문구 수정 화면 안에서는 같은 자리에 같은 모양의 입력 칸이 된다.
const props = defineProps({
  name: { type: String, required: true },
  tag: { type: String, default: 'span' }
})
const draft = inject(contentDraft, null)
const field = contentFields[props.name]
</script>

<template>
  <component :is="tag" v-if="draft || siteContent[name]">
    <template v-if="!draft">{{ siteContent[name] }}</template>
    <input
      v-else-if="field.type"
      v-model.trim="draft[name]"
      form="content-form"
      :type="field.type"
      :pattern="field.type === 'url' ? 'https?://.+' : undefined"
      :aria-label="field.label"
      :placeholder="field.label"
      @keydown.enter.prevent
    />
    <GrowingTextarea v-else v-model="draft[name]" :single-line="!field.multiline" :aria-label="field.label" :placeholder="field.label" />
  </component>
</template>
