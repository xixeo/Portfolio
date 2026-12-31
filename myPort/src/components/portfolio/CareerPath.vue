<script setup>
import { computed, inject } from 'vue'
import SiteText from './SiteText.vue'
import { contentDraft, siteContent } from '@/services/siteContent'

const draft = inject(contentDraft, null)
const steps = computed(() =>
  ['career1', 'career2', 'career3', 'career4'].filter(
    (step) => draft || siteContent[`${step}Title`] || siteContent[`${step}Period`] || siteContent[`${step}Description`]
  )
)
</script>

<template>
  <ol class="career-path">
    <li v-for="step in steps" :key="step">
      <div>
        <SiteText :name="`${step}Title`" tag="h3" />
        <SiteText :name="`${step}Period`" tag="p" />
      </div>
      <SiteText :name="`${step}Description`" tag="p" />
    </li>
  </ol>
</template>
