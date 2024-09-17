<template>
  <v-app class="layout">
    <v-main>
      <v-container fluid class="pa-0 contentArea">
        <RouterView />
      </v-container>
      <footer-area />
    </v-main>
  </v-app>
</template>
<script setup>
import footerArea from '@/layout/footer/LayoutFooter.vue'
</script>
<style scoped>
.contentArea {
  min-width: 1300px;
  &:has(.outaa0040) {
    background-color: rgb(var(--v-theme-base));
  }
}
</style>
