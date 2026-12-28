<script setup>
defineProps({
  contributions: { type: Array, default: () => [] },
  stack: { type: Array, default: () => [] }
})
const levels = { lead: '주도', participate: '참여', collaborate: '협업', none: '해당 없음' }
</script>

<template>
  <dl class="contribution-table">
    <div v-for="item in contributions" :key="item.label">
      <dt>{{ item.label }}</dt>
      <dd :class="{ 'is-none': item.level === 'none' }">
        {{ levels[item.level] }}
        <p v-if="item.description">{{ item.description }}</p>
      </dd>
    </div>
    <div v-if="stack.length">
      <dt>기술</dt>
      <dd>{{ stack.join(', ') }}</dd>
    </div>
  </dl>
</template>
