<template>
  <div>
    <div class="d-flex justify-end">
      <v-btn
        variant="text"
        class="menu-btn d-flex d-md-none"
        @click="toggleSidebar"
        aria-label="메뉴 열기"
        ><svg-icon name="menu" />
      </v-btn>
    </div>
    <v-navigation-drawer class="mobile-menu-bar" v-model="isSidebarOpen" location="right">
      <template v-slot:prepend>
        <div class="py-16"></div>
      </template>
      <v-list class="pl-8">
        <v-list-item @click="navigateTo('/Work')" class="menuText work"
          >WORK <span>S</span></v-list-item
        >
        <v-list-item @click="navigateTo('/About')" class="menuText about"
          ><span>A</span>BOUT</v-list-item
        >
        <v-list-item @click="navigateTo('/Contact')" class="menuText contact">CONTACT</v-list-item>
      </v-list>
    </v-navigation-drawer>

    <div class="text-center d-none d-md-flex justify-space-between slide-up pb-10 menu-bar">
      <div @click="navigateTo('/Work')" class="menuText work">WORK <span>S</span></div>
      <div @click="navigateTo('/About')" class="menuText about"><span>A</span>BOUT</div>
      <div @click="navigateTo('/Contact')" class="menuText contact">CONTACT</div>
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'
import { ref } from 'vue'

export default {
  name: 'MenuBar',
  props: {
    textVisible: {
      type: Boolean,
      default: false
    }
  },

  setup(props) {
    const router = useRouter()
    const isSidebarOpen = ref(false)

    const toggleSidebar = () => {
      isSidebarOpen.value = !isSidebarOpen.value
    }

    const navigateTo = (path) => {
      router.push(path)
      isSidebarOpen.value = false // 사이드바 닫기
    }

    return {
      navigateTo,
      toggleSidebar,
      isSidebarOpen,
      textVisible: props.textVisible // props로부터 값을 가져옴
    }
  }
}
</script>

<style lang="scss" scoped></style>
