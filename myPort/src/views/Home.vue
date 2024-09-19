<template>
  <div class="homeView d-flex flex-column">
    <div @animationend="onAnimationEnd" :class="isPortfolioVisible ? 'portfolio' : 'title'">
      <h1 v-if="textVisible" class="name slide-up">YISEO BAEK</h1>
      <div v-if="textVisible4" class="social slide-up">
        <v-btn variant="plain" @click="goToUrl(urls.git)"><svg-icon name="git" /></v-btn>
        <v-btn variant="plain" @click="goToUrl(urls.notion)"><svg-icon name="notion" /></v-btn>
      </div>
      <h1 class="sub-title">
        <span>{{ headerText }}</span>
      </h1>
    </div>

    <div v-if="textVisible2" class="role d-flex justify-space-between slide-up">
      <div>FRONTEND&</div>
      <div class="text-design">UX / UI DESIGNER</div>
    </div>
    <div v-if="textVisible3" class="role2 slide-up">
      <div class="text-backend">BACKEND</div>
      <div class="border" />
    </div>

    <div class="text-h1 mt-16">project</div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import RollingContent from '@/views/RollingContent.vue'
import MenuBar from '@/layout/nav/MenuBar.vue'

export default {
  name: 'Home',
  components: {
    RollingContent,
    MenuBar
  },
  setup() {
    const headerText = ref('FRONTEND')
    const isPortfolioVisible = ref(false)
    const textVisible = ref(false)
    const textVisible2 = ref(false)
    const textVisible3 = ref(false)
    const textVisible4 = ref(false)
    const texts = ['FRONTEND', 'BACKEND', 'PUBLISHING', 'DESIGN', 'PORTFOLIO']

    const urls = {
      git: 'https://github.com/xixeo',
      notion: 'https://www.notion.so/yiseo-b/WebPortfolio-68fb8f4a79304f078f9feaa3f38fa040'
    }

    const goToUrl = (url) => {
      window.location.href = url
    }

    const changeText = (index) => {
      if (index < texts.length) {
        setTimeout(() => {
          headerText.value = texts[index]
          changeText(index + 1)
        }, 300)
      } else {
        isPortfolioVisible.value = true
      }
    }

    const onAnimationEnd = () => {
      textVisible.value = true // 애니메이션이 끝난 후 textVisible을 true로 설정
      setTimeout(() => {
        textVisible2.value = true
      }, 1000)

      setTimeout(() => {
        textVisible3.value = true
      }, 3000)
      setTimeout(() => {
        textVisible4.value = true
      }, 4000) // 시간 조정
    }

    onMounted(() => {
      changeText(0)
    })

    return {
      headerText,
      isPortfolioVisible,
      textVisible,
      textVisible2,
      textVisible3,
      textVisible4,
      onAnimationEnd,
      urls,
      goToUrl
    }
  }
}
</script>

<style lang="scss" scoped></style>
