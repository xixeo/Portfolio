<template>
  <v-col class="d-flex align-center pa-0 selectbox">
    <span class="titleWidth formLabelText d-flex"
      >{{ props.title }}
      <p v-if="required" class="ma-0 pa-0 requiredIcon">•</p></span
    >
    <v-select
      v-model="select"
      :items="props.items"
      variant="outlined"
      color="primary"
      base-color="inputDisabled"
      bg-color="#fff"
      @update:model-value="handleSelect"></v-select>
  </v-col>
</template>

<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  title: { type: String, default: null }, // span의 텍스트
  width: { type: String, default: '500px' }, // 전체 너비
  titleWidth: { type: String, default: '105px' }, // span 너비
  required: { type: Boolean, default: false }, //필수입력값
  items: { type: Array, default: () => [] }, // 셀렉트박스에서 선택 가능한 요소 배열
  modelValue: { type: String, default: '' }, //셀렉트박스 v-model, v-model 내부 값이 null인 상태로 전달 시 자동으로 items 내의 맨 첫 번째 요소를 선택한 상태로 지정함
  justify: { type: String, default: 'start' }, // span 정렬
  margin: { type: String, default: '0px' } // span과 셀렉트박스 사이 마진
})

const width = computed(() => {
  return props.width
})
const titleWidth = computed(() => {
  return props.titleWidth
})
const justify = computed(() => {
  return props.justify
})
const margin = computed(() => {
  return props.margin
})

const select = ref(props.items[0])
watch(
  () => props.modelValue,
  (e) => {
    select.value = e
  }
)

const emit = defineEmits(['update:modelValue'])
const handleSelect = () => {
  emit('update:modelValue', select.value)
}
</script>

<style scoped lang="scss">
.selectbox {
  max-width: v-bind(width);
  .titleWidth {
    width: v-bind(titleWidth);
    justify-content: v-bind(justify);
    margin-right: v-bind(margin);
  }
}
</style>
