<template>
  <v-app class="layout">
    <v-main>
      <v-container fluid class="pa-0 contentArea">
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>
<script setup>
// import headerArea from '@/layout/header/LayoutHeader.vue';
</script>
<style scoped>
.contentArea {
  min-width: 1300px;
}
</style>
