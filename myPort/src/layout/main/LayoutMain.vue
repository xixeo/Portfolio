<template>
  <v-app class="layout">
    <v-main>
      <v-container fluid class="pa-4 contentArea">
        <MenuBar v-if="!isHomePage" />
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>
<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import MenuBar from '@/layout/nav/MenuBar.vue'

const route = useRoute()
const isHomePage = computed(() => route.name === 'Home')
</script>
<style scoped></style>
