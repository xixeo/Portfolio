<template>
  <div class="homeView d-flex pa-4" @scroll="handleScroll" style="height: 300vh">
    <div class="teduri d-flex flex-column w-100">
      <div class="sub-container">
        <div class="sub-content">
          <div class="sub-intro" :class="{ portfolio: isPortfolioVisible }">
            <h1 class="sub-intro__title" :class="{ fade: isTextFading }">
              <span>{{ headerText }}</span>
            </h1>
          </div>
        </div>
      </div>
      <div class="text-right">
        <div class="menuText work">WORK <span>S</span></div>
        <div class="menuText about"><span>A</span>BOUT</div>
        <div class="menuText contact">CONTACT</div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue'

export default {
  setup() {
    const headerText = ref('FRONTEND')
    const isPortfolioVisible = ref(false)
    const scrollPositions = [0, 50, 10, 200]
    const texts = ['FRONTEND', 'BACKEND', 'PUBLISHING', 'DESIGN', 'PORTFOLIO']

    const handleScroll = () => {
      const scrollY = window.scrollY

      if (scrollY < scrollPositions[1]) {
        headerText.value = texts[0]
        isPortfolioVisible.value = false
      } else if (scrollY < scrollPositions[2]) {
        headerText.value = texts[1]
        isPortfolioVisible.value = false
      } else if (scrollY < scrollPositions[3]) {
        headerText.value = texts[2]
        isPortfolioVisible.value = false
      } else if (scrollY < 400) {
        headerText.value = texts[3]
        isPortfolioVisible.value = false
      } else {
        headerText.value = texts[4]
        isPortfolioVisible.value = true // PORTFOLIO가 보이도록 설정
      }
    }

    onMounted(() => {
      window.addEventListener('scroll', handleScroll)
    })

    onBeforeUnmount(() => {
      window.removeEventListener('scroll', handleScroll)
    })

    return {
      headerText,
      isPortfolioVisible
    }
  }
}
</script>

<style lang="scss" scoped>
.homeView {
  background-color: #f0f0f0;
  position: relative;

  .teduri {
    border: 1px solid #000;
    border-radius: 16px;
    height: 100%;
    padding: 40px;
    box-sizing: border-box;
    position: fixed;
  }

  .menuText {
    color: #000;
    font-size: 7rem;

    &.work {
      span {
        position: relative;
        margin-left: 8rem;

        &:after {
          content: '';
          width: 7.5rem;
          height: 5px;
          background-color: #000;
          position: absolute;
          left: -50%;
          top: 50%;
          transform: translate(-85%, -50%);
        }
      }
    }

    &.about {
      span {
        position: relative;
        margin-right: 12rem;
        &:after {
          content: '';
          width: 7.5rem;
          height: 5px;
          background-color: #000;
          position: absolute;
          right: -50%;
          top: 50%;
          transform: translate(100%, -50%);
        }
      }
    }

    &.contact {
      letter-spacing: 0.6rem;
    }
  }

  .sub-intro:not(:has(.portfolio)) {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed; /* 중앙에 고정 */
    top: 50%; /* 수직 중앙 */
    left: 50%; /* 수평 중앙 */
    transform: translate(-50%, -50%); /* 중앙 정렬 */
    transition: all 1s ease; /* 부드러운 애니메이션 효과 */

    .sub-intro__title {
      font-size: 18rem; /* 고정된 폰트 크기 */
      font-weight: 600;
      text-align: center;
      transition: font-size 10s all; /* 크기 변화 애니메이션 */
    }
  }

  .portfolio {
    position: fixed;
    top: 200px !important;
    left: 500px !important;
    transition: all 5s ease;

    .sub-intro__title {
      font-size: 8rem !important;
    }
  }
}
</style>
