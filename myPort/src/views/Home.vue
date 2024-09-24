<template>
  <div
    @scroll="onScroll"
    class="homeView d-flex flex-column"
    style="height: 100vh; overflow-y: auto; overflow-x: hidden">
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
    <div class="text-h1 mt-16 project" id="project" style="min-height: 600px">project</div>
    <div class="text-h1 mt-16 about" id="about" style="min-height: 600px">about</div>
    <div class="text-h1 mt-16 contact" id="contact" style="min-height: 600px">contact</div>
  </div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue'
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

    const onScroll = () => {
      const sections = ['project', 'about', 'contact']
      let isActive = false // 활성화된 섹션이 있는지 확인

      // HELLO 텍스트를 선택
      const helloText = document.querySelector('.side-text[data-section="hello"]')

      // 모든 섹션을 순회
      sections.forEach((section) => {
        const element = document.getElementById(section)
        const sideText = document.querySelector(`.side-text[data-section="${section}"]`)

        if (element && sideText) {
          const rect = element.getBoundingClientRect()

          // 현재 섹션이 화면 중앙에 있는지 확인
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            sideText.classList.add('active')
            isActive = true // 활성화된 섹션이 있으면 true로 설정
            // HELLO에 있는 active 클래스 제거
            if (helloText) {
              helloText.classList.remove('active')
            }
          } else {
            sideText.classList.remove('active')
          }
        }
      })
      // 활성화된 섹션이 없으면 HELLO에 active 클래스 추가
      if (!isActive && helloText) {
        helloText.classList.add('active')
      }
    }

    onMounted(() => {
      changeText(0)
      window.addEventListener('scroll', onScroll)
    })

    onBeforeUnmount(() => {
      window.removeEventListener('scroll', onScroll)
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
      goToUrl,
      onScroll,
      scrollToSection
    }
  }
}
</script>

<style lang="scss" scoped></style>
