<template>
  <v-app class="layout">
    <v-main>
      <v-container fluid class="contentArea pa-0">
        <MenuBar v-if="!isHomePage" />
        <div class="d-flex contentWrap">
          <RouterView v-slot="{ Component }">
            <component :is="Component" @animationend="onAnimationEnd" />
          </RouterView>
          <div class="side">
            <div v-if="textVisible1" class="rotate-text d-flex justify-space-around">
              <div class="side-text">HELLO</div>
              <div class="side-text">PROJECT</div>
              <div class="side-text">ABOUT ME</div>
              <div class="side-text">CONTACT</div>
            </div>
          </div>
        </div>
      </v-container>
    </v-main>
  </v-app>
</template>
<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import MenuBar from '@/layout/nav/MenuBar.vue'

const route = useRoute()
const isHomePage = computed(() => route.name === 'Home')
const textVisible1 = ref(false)

const onAnimationEnd = () => {
  setTimeout(() => {
    textVisible1.value = true // 애니메이션 종료 후 10초 후에 textVisible1을 true로 설정
  }, 1000) // 10초 (10000밀리초)
}
</script>
<style scoped></style>
