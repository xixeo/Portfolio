<template>
  <v-col class="d-flex align-center pa-0 width">
    <span v-if="props.title" class="titleWidth formLabelText d-flex"
      >{{ props.title }}
      <p v-if="required" class="ma-0 pa-0 requiredIcon">•</p></span
    >
    <v-text-field
      variant="outlined"
      color="primary"
      base-color="inputDisabled"
      bg-color="#fff"
      v-model="input"
      @input="handleInput"
      :disabled="props.disable"
      :type="props.password ? 'password' : 'text'"
      :autocomplete="props.password ? 'new-password' : 'off'">
      <template v-slot:append-inner>
        <svg-icon v-if="props.icon" :name="props.icon"></svg-icon>
      </template>
    </v-text-field>
  </v-col>
</template>

<script setup>
import { ref, watch, computed } from 'vue'
const props = defineProps({
  title: { type: String, default: null }, //라벨 이름
  width: { type: String, default: '500px' }, //전체 넓이
  titleWidth: { type: String, default: '105px' }, // title 영역 넓이
  icon: { type: String, default: '' }, // icon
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
const justifyText = computed(() => {
  return props.justifyText
})
const icon = computed(() => {
  return props.icon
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
const handleInput = () => {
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
