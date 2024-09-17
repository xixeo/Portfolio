<template>
  <v-col class="d-flex align-start pa-0 width">
    <span v-if="props.title" class="titleWidth formLabelText d-flex"
      >{{ props.title }} <br />{{ props.title2 }}
      <p v-if="required" class="ma-0 pa-0 requiredIcon">•</p></span
    >
    <v-textarea
      no-resize
      variant="outlined"
      color="primary"
      base-color="inputDisabled"
      bg-color="#fff"
      v-model="input"
      @input="handleTextarea"
      :disabled="props.disable"
      :rows="props.row">
    </v-textarea>
  </v-col>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
const props = defineProps({
  title: { type: String, default: null }, //라벨 이름
  title2: { type: String, default: null }, //라벨 이름
  width: { type: String, default: '500px' }, //전체 넓이
  titleWidth: { type: String, default: '105px' }, // title 영역 넓이
  row: { type: String, defalut: '4' }, //row
  required: { type: Boolean, default: false }, //필수입력값
  disable: { type: Boolean, default: false }, //disable 처리
  password: { type: Boolean, default: false }, //패스워드 표기형식으로 변경
  modelValue: { type: [String, Number], default: '' }, //V-Model
  justify: { type: String, default: 'start' }, //라벨 가운데 정렬 여부 (start, end, center)
  margin: { type: String, default: '0px' } //라벨과 인풋박스 사이 마진
})
const width = computed(() => {
  return props.width
})
const titleWidth = computed(() => {
  return props.titleWidth
})
const row = computed(() => {
  return props.row
})
const justifyText = computed(() => {
  return props.justifyText
})
const margin = computed(() => {
  return props.margin
})

const input = ref(props.modelValue)
watch(
  () => props.modelValue,
  () => {
    input.value = props.modelValue
  }
)
const emit = defineEmits(['update:modelValue'])
const handleTextarea = () => {
  emit('update:modelValue', input.value)
}
</script>

<style scoped lang="scss">
.width {
  max-width: v-bind(width);
}
.titleWidth {
  width: v-bind(titleWidth);
  justify-content: v-bind(justify);
  margin-right: v-bind(margin);
}
</style>
