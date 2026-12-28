<script setup>
import { siteContent } from '@/services/siteContent'

defineProps({
  brandHref: { type: String, default: '' } // 홈에서는 맨 위로, 다른 화면에서는 홈으로 간다.
})
</script>

<template>
  <nav class="top-nav" aria-label="주요 메뉴">
    <a v-if="brandHref" class="top-nav__brand" :href="brandHref">{{ siteContent.brand || 'Home' }}</a>
    <RouterLink v-else class="top-nav__brand" to="/">{{ siteContent.brand || 'Home' }}</RouterLink>
    <div class="top-nav__links">
      <slot><RouterLink :to="{ name: 'Home', hash: '#projects' }">프로젝트 목록</RouterLink></slot>
      <slot name="end" />
    </div>
  </nav>
</template>
