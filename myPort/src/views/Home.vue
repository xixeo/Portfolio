<template>
  <div
    @scroll="onScroll"
    class="homeView d-flex flex-column"
    style="height: 100vh; overflow-y: auto">
    <div
      @animationend="onAnimationEnd"
      :class="isPortfolioVisible ? 'portfolio' : 'title'"
      class="landing-page">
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
      <div class="text-design">UX / UI</div>
    </div>
    <div v-if="textVisible3" class="role2 slide-up">
      <div class="text-backend">BACKEND</div>
      <div class="border" />
    </div>
    <div>
      <div class="tag" id="project" style="min-height: 600px">
        <span class="project px-12">PROJECT</span>
        <div class="d-flex px-12 mt-16 pt-16 img-box" id="scroll-section">
          <ul class="scroll-box d-flex" ref="scrollBox">
            <li v-for="(item, index) in items" :key="index" class="mr-16">
              <a href="">
                <img :src="item.imgSrc" :alt="item.alt" />
                <div class="txt">
                  <p>{{ item.title }}</p>
                  <div>{{ item.description }}</div>
                </div>
              </a>
            </li>
          </ul>
        </div>
        <div class="d-flex px-12 pt-16 img-box">
          <ul class="d-flex">
            <li v-for="(item, index) in items" :key="index" class="mr-16">
              <a href="">
                <img :src="item.imgSrc" :alt="item.alt" />
                <div class="txt">
                  <p>{{ item.title }}</p>
                  <div>{{ item.description }}</div>
                </div>
              </a>
            </li>
          </ul>
        </div>
        <div class="d-flex px-12 pt-16 img-box" id="scroll-section2">
          <ul class="scroll-box2 d-flex" ref="scrollBox2">
            <li v-for="(item, index) in items" :key="index" class="mr-16">
              <a href="">
                <img :src="item.imgSrc" :alt="item.alt" />
                <div class="txt">
                  <p>{{ item.title }}</p>
                  <div>{{ item.description }}</div>
                </div>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div class="tag mt-16" id="about" style="min-height: 600px">
        <span class="about">ABOUT</span>
      </div>
      <div class="tag mt-16 contact" id="contact" style="min-height: 600px">
        <span class="contact">CONTACT</span>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import RollingContent from '@/views/RollingContent.vue'
import MenuBar from '@/layout/nav/MenuBar.vue'
import img01 from '@/assets/images/main/01.png'
import img02 from '@/assets/images/main/02.png'
import img03 from '@/assets/images/main/03.png'
import img04 from '@/assets/images/main/04.png'
import img05 from '@/assets/images/main/05.png'
import img06 from '@/assets/images/main/06.png'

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
      console.log('onScroll1 triggered')
      const scrollSection = document.getElementById('scroll-section')

      if (scrollSection) {
        const rect = scrollSection.getBoundingClientRect()

        // scroll-section이 화면 안에 있는지 확인
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          onScroll2() // scroll-section에 도달했을 때 onScroll2 호출
        }
      }

      const scrollSection2 = document.getElementById('scroll-section2')

      if (scrollSection2) {
        const rect = scrollSection2.getBoundingClientRect()

        // scroll-section이 화면 안에 있는지 확인
        if (rect.top <= window.innerHeight && rect.bottom >= 0) {
          onScroll3() // scroll-section에 도달했을 때 onScroll2 호출
        }
      }

      const sections = ['project', 'about', 'contact']
      let isActive = false

      // HELLO 텍스트를 선택
      const helloText = document.querySelector('.side-text[data-section="hello"]')

      sections.forEach((section) => {
        const element = document.getElementById(section)
        const sideText = document.querySelector(`.side-text[data-section="${section}"]`)

        if (element && sideText) {
          const rect = element.getBoundingClientRect()

          // 현재 섹션이 화면 중앙에 있는지 확인
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            sideText.classList.add('active')
            isActive = true
            if (helloText) {
              helloText.classList.remove('active')
            }
          } else {
            sideText.classList.remove('active')
          }
        }
      })

      if (!isActive && helloText) {
        helloText.classList.add('active')
      }
    }

    const onScroll2 = () => {
      console.log('onScroll2 triggered')
      const scrollBox = document.querySelector('.scroll-box')
      const scrollSection = document.getElementById('scroll-section')

      if (scrollBox && scrollSection) {
        const rect = scrollSection.getBoundingClientRect()

        // scroll-section의 top 위치를 기준으로 transform 값 계산
        const transformValue = Math.max(0, rect.top * -1 + window.innerHeight / 2) / 20 - 20 // 20% 왼쪽으로 이동 // 음수로 이동
        console.log('Transform Value:', transformValue)

        scrollBox.style.transform = `translateX(${transformValue}vw)`
      }
    }

    const onScroll3 = () => {
      console.log('onScroll3 triggered')
      const scrollBox = document.querySelector('.scroll-box2')
      const scrollSection = document.getElementById('scroll-section2')

      if (scrollBox && scrollSection) {
        const rect = scrollSection.getBoundingClientRect()

        // scroll-section의 top 위치를 기준으로 transform 값 계산
        const transformValue = Math.max(0, rect.top * -1 + window.innerHeight / 2) / 20 + 20
        console.log('Transform Value:', transformValue)

        scrollBox.style.transform = `translateX(-${transformValue}vw)`
      }
    }

    // items 배열에 이미지를 추가
    const items = ref([
      {
        imgSrc: img01, // import한 이미지 사용
        alt: '나의 전력량',
        title: '나의 전력량',
        description: 'FRONTEND / React.js / JavaScript'
      },
      {
        imgSrc: img02, // import한 이미지 사용
        alt: 'FEMS',
        title: 'FEMS',
        description: 'PUBLISHING / Vue.js'
      },
      {
        imgSrc: img03, // import한 이미지 사용
        alt: '세이프위즈',
        title: '세이프위즈',
        description: 'PUBLISHING / Vue.js'
      },
      {
        imgSrc: img04, // import한 이미지 사용
        alt: '세이프위즈',
        title: '세이프위즈',
        description: 'PUBLISHING / Vue.js'
      },
      {
        imgSrc: img05, // import한 이미지 사용
        alt: '세이프위즈',
        title: '세이프위즈',
        description: 'PUBLISHING / Vue.js'
      },
      {
        imgSrc: img06, // import한 이미지 사용
        alt: '세이프위즈',
        title: '세이프위즈',
        description: 'PUBLISHING / Vue.js'
      }
    ])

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
      onScroll2,
      onScroll3,
      items
    }
  }
}
</script>

<style lang="scss" scoped>
.scroll-box {
  display: flex; // Flexbox로 변경
  flex-direction: row; // 이미지들을 가로로 배치
  align-items: flex-start; // 이미지의 상단을 맞추어 배치
  width: 200%; // 전체 너비를 사용하도록 설정
  overflow-x: hidden; // 가로 스크롤을 가능하게 설정
}

.scroll-box img {
  width: auto; // 비율에 맞춰 가로 크기 조정
  max-height: 100%; // 컨테이너의 높이에 맞게 조정
  height: auto; // 비율에 맞춰 높이 자동 조정
  margin-right: 20px; // 이미지 간격 조정
}

#scroll-section {
  display: flex; // Flexbox로 변경
  flex-direction: column; // 세로로 쌓이게 설정
  min-height: 300px; // 최소 높이 설정 (필요에 따라 조정)
}
</style>
