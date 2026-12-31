<script setup>
import { computed, inject, nextTick } from 'vue'
import GrowingTextarea from './GrowingTextarea.vue'
import { contentFields } from '@/data/siteContent'
import { contentDraft, linesOf, siteContent } from '@/services/siteContent'

// 줄마다 따로 놓이는 홈 문구. 문구 수정 화면에서는 Enter로 줄을 나누고, 빈 줄에서 Backspace로 지운다.
const props = defineProps({
  name: { type: String, required: true },
  tag: { type: String, default: 'p' },
  lineClass: { type: String, default: undefined }
})
const draft = inject(contentDraft, null)
const { label } = contentFields[props.name]
const lines = computed(() => (draft ? draft[props.name].split('\n') : linesOf(siteContent[props.name])))

const inputs = []
function replace(index, count, ...items) {
  const next = [...lines.value]
  next.splice(index, count, ...items)
  draft[props.name] = next.join('\n')
}
async function focus(index, position) {
  await nextTick()
  inputs[index].focus()
  inputs[index].setSelectionRange(position, position)
}
function split(index, event) {
  if (event.isComposing) return
  const { value, selectionStart, selectionEnd } = event.target
  replace(index, 1, value.slice(0, selectionStart), value.slice(selectionEnd))
  focus(index + 1, 0)
}
function removeEmpty(index, event) {
  if (lines.value[index] || lines.value.length === 1) return
  event.preventDefault()
  const previous = Math.max(index - 1, 0)
  replace(index, 1)
  focus(previous, lines.value[previous].length)
}
function add() {
  const end = lines.value.length
  replace(end, 0, '')
  focus(end, 0)
}
</script>

<template>
  <component :is="tag" v-for="(line, index) in lines" :key="index" :class="lineClass">
    <span v-if="!draft">{{ line }}</span>
    <GrowingTextarea
      v-else
      :ref="(input) => { inputs[index] = input?.$el }"
      single-line
      :model-value="line"
      :aria-label="`${label} ${index + 1}번째 줄`"
      :placeholder="`${label} ${index + 1}번째 줄`"
      @update:model-value="replace(index, 1, $event)"
      @keydown.enter="split(index, $event)"
      @keydown.backspace="removeEmpty(index, $event)"
    />
  </component>
  <button v-if="draft" type="button" class="admin-button home-edit__add" :aria-label="`${label}에 줄 추가`" @click="add">줄 추가</button>
</template>
