<script setup>
import { computed } from 'vue'
import { siteContent } from '@/services/siteContent'

const careers = computed(() =>
  [1, 2, 3, 4]
    .map((number) => ({
      number,
      title: siteContent[`career${number}Title`],
      period: siteContent[`career${number}Period`],
      description: siteContent[`career${number}Description`]
    }))
    .filter(({ title, period, description }) => title || period || description)
)
</script>

<template>
  <ol class="career-path">
    <li v-for="career in careers" :key="career.number">
      <div>
        <h3>{{ career.title }}</h3>
        <p>{{ career.period }}</p>
      </div>
      <p>{{ career.description }}</p>
    </li>
  </ol>
</template>
