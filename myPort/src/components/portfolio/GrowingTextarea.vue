<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

// 내용에 맞춰 높이가 늘어나는 입력 칸. 글꼴은 놓인 자리의 것을 그대로 쓴다.
const model = defineModel({ type: String, default: '' })
const props = defineProps({ singleLine: Boolean })

const field = ref(null)
const fit = () => {
  if (!field.value) return
  field.value.style.height = 'auto'
  field.value.style.height = `${field.value.scrollHeight + field.value.offsetHeight - field.value.clientHeight}px`
}
const onEnter = (event) => {
  if (props.singleLine && !event.isComposing) event.preventDefault()
}
const onInput = ({ target }) => {
  model.value = props.singleLine ? target.value.replace(/\n/g, ' ') : target.value
}

let width
const observer = new ResizeObserver(([entry]) => {
  if (entry.contentRect.width === width) return
  width = entry.contentRect.width
  fit()
})
onMounted(() => {
  fit()
  observer.observe(field.value)
  document.fonts.ready.then(fit)
})
onBeforeUnmount(() => observer.disconnect())
watch(model, () => nextTick(fit))
</script>

<template>
  <textarea ref="field" rows="1" :value="model" @input="onInput" @keydown.enter="onEnter" />
</template>
