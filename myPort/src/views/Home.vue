<template>
  <div class="homeView d-flex flex-column">
    <div v-if="textVisible2" class="">
      <MenuBar :textVisible="textVisible2" />
    </div>
    <div @animationend="onAnimationEnd" :class="isPortfolioVisible ? 'portfolio' : 'title'">
      <h1 v-if="textVisible" class="name slide-up">YISEO BAEK</h1>
      <h1 class="sub-title">
        <span>{{ headerText }}</span>
      </h1>
    </div>
    <div v-if="textVisible3" class="marquee-text">
      <div class="marquee-wrap">
        #FRONTEND #BACKEND #PUBLISHING #DESIGN #FRONTEND #BACKEND #PUBLISHING #DESIGN #FRONTEND
        #FRONTEND #BACKEND #PUBLISHING #DESIGN #BACKEND #PUBLISHING #DESIGN #FRONTEND #BACKEND
        #PUBLISHING #DESIGN
      </div>
    </div>
    <div v-if="textVisible3" class="d-flex fill-height justify-end">
      <RollingContent />
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import RollingContent from '@/views/RollingContent.vue' // 파일 경로가 정확한지 확인
import { useRouter } from 'vue-router'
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
    const texts = ['FRONTEND', 'BACKEND', 'PUBLISHING', 'DESIGN', 'PORTFOLIO']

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
      }, 2500)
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
      onAnimationEnd
    }
  }
}
</script>

<style lang="scss" scoped></style>
