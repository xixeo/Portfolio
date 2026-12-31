<script setup>
// 프로젝트 줄 왼쪽에 놓는 순서 바꾸기 버튼. 손잡이는 마우스로 끌 때만 쓰므로 터치 화면에는 보이지 않는다.
defineProps({
  title: { type: String, required: true },
  first: Boolean,
  last: Boolean
})
defineEmits(['step', 'grab', 'release'])
</script>

<template>
  <div class="order-controls" role="group" :aria-label="`${title} 순서`">
    <button type="button" class="order-controls__up" aria-label="위로 옮기기" title="위로 옮기기" :disabled="first" @click="$emit('step', -1, $event)" />
    <span class="order-controls__handle" draggable="true" aria-hidden="true" title="끌어서 옮기기" @dragstart="$emit('grab', $event)" @dragend="$emit('release')" />
    <button type="button" class="order-controls__down" aria-label="아래로 옮기기" title="아래로 옮기기" :disabled="last" @click="$emit('step', 1, $event)" />
  </div>
</template>
