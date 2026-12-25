<script setup>
defineProps({ label: { type: String, required: true }, level: { type: String, required: true } })
const levelLabel = { lead: '주도', participate: '참여', collaborate: '협업', none: '해당 없음' }
</script>
<template><div v-if="level !== 'none'" class="contribution-badge" :class="`contribution-badge--${level}`"><span>{{ label }}</span><strong>{{ levelLabel[level] }}</strong></div></template>
