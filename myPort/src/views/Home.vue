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

        <div class="d-flex mt-16 img-box" id="scroll-section">
          <ul class="scroll-box d-flex" ref="scrollBox">
            <li v-for="(item, index) in firstRowItems" :key="index" class="mr-4 row">
              <a :href="item.link">
                <img :src="item.imgSrc" :alt="item.alt" />
                <div class="txt">
                  <p>{{ item.title }}</p>
                  <div>{{ item.description }}</div>
                </div>
              </a>
            </li>
          </ul>
        </div>
        <div class="d-flex justify-center mt-16 img-box" id="scroll-section3">
          <ul class="d-flex">
            <li v-for="(item, index) in secondRowItems" :key="index" class="mr-4 row static">
              <a :href="item.link">
                <img :src="item.imgSrc" :alt="item.alt" />
                <div class="txt">
                  <p>{{ item.title }}</p>
                  <div>{{ item.description }}</div>
                </div>
              </a>
            </li>
          </ul>
        </div>
        <div class="d-flex mt-16 img-box" id="scroll-section2">
          <ul class="scroll-box2 d-flex" ref="scrollBox2">
            <li v-for="(item, index) in thirdRowItems" :key="index" class="mr-4 row">
              <a :href="item.link">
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
      <div class="tag mt-16" id="contact" style="min-height: 600px">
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
import img07 from '@/assets/images/main/07.png'
import img08 from '@/assets/images/main/08.png'
import img09 from '@/assets/images/main/09.png'
import img10 from '@/assets/images/main/10.png'
import img11 from '@/assets/images/main/11.png'
import img12 from '@/assets/images/main/12.png'
import img13 from '@/assets/images/main/13.png'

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
      console.log('onScroll triggered')
      const scrollSection = document.getElementById('scroll-section')
      if (scrollSection) {
        const rect = scrollSection.getBoundingClientRect()

        // 스크롤 섹션의 중앙에 도달했을 때 이미지를 중앙으로 이동
        const sectionCenter = rect.top + rect.height / 2 // 섹션 중앙
        const windowCenter = window.innerHeight / 2 // 뷰포트 중앙

        // 중앙에 도달했을 때
        if (sectionCenter <= windowCenter && sectionCenter >= 0) {
          onScroll2() // 첫 번째 로우 스크롤 이벤트
        }
      }

      const scrollSection2 = document.getElementById('scroll-section2')
      if (scrollSection2) {
        const rect2 = scrollSection2.getBoundingClientRect()

        // 스크롤 섹션의 중앙에 도달했을 때
        if (rect2.top <= window.innerHeight) {
          onScroll3() // 두 번째 로우 스크롤 이벤트
        }
      }
    }

    const onScroll2 = () => {
      console.log('onScroll2 triggered')
      const scrollBox = document.querySelector('.scroll-box')
      const scrollSection = document.getElementById('scroll-section')

      if (scrollBox && scrollSection) {
        const rect = scrollSection.getBoundingClientRect()

        // 스크롤 섹션의 top 위치를 기준으로 transform 값 계산
        if (rect.top <= window.innerHeight) {
          // 요소가 뷰포트에 들어왔을 때
          const transformValue = Math.max(-120, (rect.top * -1.5) / 50) - 5 // 스크롤에 따라 이동
          scrollBox.style.transform = `translateX(${transformValue}vw)` // 이동값 적용
        }
      }
    }

    const onScroll3 = () => {
      console.log('onScroll3 triggered')
      const scrollBox = document.querySelector('.scroll-box2')
      const scrollSection = document.getElementById('scroll-section2')

      if (scrollBox && scrollSection) {
        const rect = scrollSection.getBoundingClientRect()

        // 스크롤 섹션의 top 위치를 기준으로 transform 값 계산
        if (rect.top <= window.innerHeight) {
          // 요소가 뷰포트에 들어왔을 때
          const transformValue = Math.max(-100, (rect.top * -1.5) / 50) + 50 // 20으로 이동 조정
          scrollBox.style.transform = `translateX(-${transformValue}vw)` // 이동값 적용
        }
      }
    }

    // 각 row에 맞는 items 배열
    const firstRowItems = ref([
      {
        imgSrc: img01,
        alt: '나의 전력량',
        title: '나의 전력량',
        description: 'FRONTEND / React.js / JavaScript',
        link: 'a.com'
      },
      {
        imgSrc: img02,
        alt: 'FEMS',
        title: 'FEMS',
        description: 'PUBLISHING / Vue.js',
        link: 'b.com'
      },
      {
        imgSrc: img03,
        alt: 'SafeWiz',
        title: 'SafeWiz',
        description: 'PUBLISHING / Vue.js',
        link: 'c.com'
      },
      {
        imgSrc: img04,
        alt: 'i-BMS',
        title: 'i-BMS',
        description: 'PUBLISHING / Vue.js',
        link: 'd.com'
      },
      { imgSrc: img05, alt: 'HRMS', title: 'HRMS', description: 'DESIGN', link: 'e.com' }
    ])

    const secondRowItems = ref([
      {
        imgSrc: img06,
        alt: 'SAMNOK',
        title: 'SAMNOK',
        description: 'PUBLISHING / Vue.js',
        link: 'f.com'
      },
      {
        imgSrc: img07,
        alt: 'KAIST IOT MONITORING',
        title: 'KAIST IOT MONITORING',
        description: 'DESIGN / PUBLISHING / Vue.js',
        link: 'g.com'
      },
      {
        imgSrc: img08,
        alt: '울주군청 스마트 물자관리 시스템',
        title: '울주군청 스마트 물자관리 시스템',
        description: 'DESIGN / PUBLISHING / Vue.js',
        link: 'h.com'
      }
    ])

    const thirdRowItems = ref([
      {
        imgSrc: img09,
        alt: 'ETRI',
        title: 'ETRI',
        description: 'DESIGN /PUBLISHING / JavaScript',
        link: 'i.com'
      },
      {
        imgSrc: img10,
        alt: '울주군청 방재창고 물품관리 시스템2',
        title: '울주군청 방재창고 물품관리 시스템2',
        description: 'DESIGN /PUBLISHING / Vue.js',
        link: 'j.com'
      },
      {
        imgSrc: img11,
        alt: '대경케스팅',
        title: '대경케스팅',
        description: 'DESIGN / PUBLISHING / Vue.js',
        link: 'k.com'
      },
      {
        imgSrc: img12,
        alt: '울주군청 방재창고 물품관리 시스템',
        title: '울주군청 방재창고 물품관리 시스템',
        description: 'DESIGN / PUBLISHING / Vue.js',
        link: 'l.com'
      },
      {
        imgSrc: img13,
        alt: 'ETRI',
        title: 'ETRI',
        description: 'DESIGN / PUBLISHING / JavaScript',
        link: 'm.com'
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
      firstRowItems,
      secondRowItems,
      thirdRowItems
    }
  }
}
</script>

<style lang="scss" scoped>
#scroll-section,
#scroll-section2 {
  display: flex; // Flexbox로 변경
  flex-direction: row; // 이미지들을 가로로 배치
  align-items: flex-start; // 이미지의 상단을 맞추어 배치
  width: 150%; // 전체 너비를 사용하도록 설정
  overflow-x: hidden; // 가로 스크롤을 가능하게 설정
}

#scroll-section3 {
  display: flex; // Flexbox로 변경
  flex-direction: row; // 이미지들을 가로로 배치
  align-items: flex-start; // 이미지의 상단을 맞추어 배치
  overflow-x: hidden; // 가로 스크롤을 가능하게 설정
}

a {
  display: block; // a 태그를 블록으로 설정하여 전체 영역을 클릭 가능하게 함
  width: 100%;
  //height: 150px;
}

.img-box img {
  object-fit: cover; // 이미지 비율 유지
}

.img-box li {
  position: relative; // 자식 요소의 절대 위치를 위한 relative 설정
}

.txt {
  position: absolute; // 절대 위치 설정
  top: 0; // 아래쪽 정렬
  left: 0;
  right: 0;
  color: white; // 텍스트 색상
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8); // 배경색 (검정, 투명도)
  opacity: 0; // 기본 상태에서 숨김
  transition: opacity 0.3s ease; // 부드러운 전환 효과
}

// 모든 row에 대한 호버 효과
.img-box li:hover .txt {
  opacity: 1; // 호버 시 보이도록 설정
}

#scroll-section {
  display: flex; // Flexbox로 변경
  flex-direction: column; // 세로로 쌓이게 설정
}
</style>
