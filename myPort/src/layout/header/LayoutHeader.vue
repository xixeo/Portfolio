<template>
  <v-app-bar height="100" :elevation="0" class="header">
    <template #prepend>
      <!-- <img src="@/assets/images/ci/logo_v2.png" class="img" @click="route('/')" /> -->
      <div class="text-h4 font-weight-bold">LOGO</div>
    </template>
    <template #title>
      <v-sheet class="pl-15">
        <v-menu open-on-hover :open-on-click="false" v-for="(items, i) in menu.list" :key="i">
          <template v-slot:activator="{ props }">
            <v-btn
              variant="plain"
              v-bind="props"
              class="btn"
              height="100px"
              width="120px"
              @click="clickMenu(items)">
              {{ items.name }}
            </v-btn>
          </template>
        </v-menu>
      </v-sheet>
    </template>
  </v-app-bar>
</template>
<script setup>
import { ref, onMounted } from 'vue'
import Popup from '@/views/Popup.vue'
import router from '@/router'
import menu from '@/layout/header/data/menu'

const getButtonClass = (index) => {
  return `btn${index}`
}

const popup = ref(false)

const route = (href) => {
  router.push(href)
}

const clickMenu = (items) => {
  if (items.route) {
    route(items.route)
  }
}
const userInfo = ref('이름')
const lang = ref('KR')
const langMenu = ref(['KR', 'EN'])
</script>
<style scoped lang="scss">
.location {
  margin-top: 2px;
}
</style>
