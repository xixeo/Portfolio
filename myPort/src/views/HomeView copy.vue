<template>
  <div class="homeView d-flex pa-4">
    <div class="teduri d-flex flex-column">
      <div v-if="textVisible2" class="text-center d-flex justify-space-between slide-up pb-10">
        <div @click="navigateTo('/Work')" class="menuText work">WORK <span>S</span></div>
        <div @click="navigateTo('/About')" class="menuText about"><span>A</span>BOUT</div>
        <div @click="navigateTo('/Contact')" class="menuText contact">CONTACT</div>
      </div>
      <div @animationend="onAnimationEnd">
        <div :class="isPortfolioVisible ? 'portfolio' : 'title'">
          <h1 v-if="textVisible" class="name slide-up">YISEO BAEK</h1>
          <h1 class="sub-title">
            <span>{{ headerText }}</span>
          </h1>
        </div>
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
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import RollingContent from '@/views/RollingContent.vue' // 파일 경로가 정확한지 확인
import { useRouter } from 'vue-router'

export default {
  components: {
    RollingContent // 컴포넌트 등록
  },
  setup() {
    const router = useRouter()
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

    const navigateTo = (path) => {
      router.push(path) // router 사용
    }

    return {
      headerText,
      isPortfolioVisible,
      textVisible,
      textVisible2,
      textVisible3,
      onAnimationEnd,
      navigateTo
    }
  }
}
</script>

<style lang="scss" scoped>
.homeView:not(:has(.portfolio)) {
  background-color: #000;
  position: relative;
  .teduri {
    border: 1px solid #fff;
    border-radius: 16px;
    width: calc(100vw - 40px);
    height: calc(100vh - 40px);
    padding: 40px;
    padding-top: 30px;
    box-sizing: border-box;
    position: fixed;
    overflow: hidden;
  }
}
.homeView {
  background-color: #f0f0f0;
  position: relative;

  .teduri {
    border: 1px solid #000;
    border-radius: 16px;
    width: calc(100vw - 40px);
    height: calc(100vh - 40px);
    padding: 40px;
    padding-top: 30px;
    box-sizing: border-box;
    position: fixed;
    overflow: hidden;
  }

  .title {
    .sub-title {
      font-size: 18rem; /* 기본 폰트 크기 */
      font-weight: bold;
      letter-spacing: -1.2rem;
      text-align: center;
      top: 50%;
      position: absolute;
      transform: translateY(-50%);
      color: #fff;
    }
  }

  .portfolio {
    .name {
      font-size: 7rem;
      font-weight: bold;
      letter-spacing: -0.6rem;
      text-align: center;
      top: 45%;
      position: absolute;
      //width: 425px;
      z-index: 1;
      text-shadow:
        -1px -1px 0 #e4e4e4,
        1px -1px 0 #d1d1d1,
        -1px 1px 0 #ffffff,
        1px 1px 0 #c6c6c6;
      border-bottom: 2px solid #000;
    }
    .sub-title {
      font-size: 7rem;
      font-weight: black;
      letter-spacing: -0.5rem;
      text-align: center;
      top: 45%;
      position: absolute;
      transform: translateY(-50%);
      /* 애니메이션 이름 */
      animation-name: texttext;
      animation-duration: 3s;
      animation-iteration-count: 1;
      z-index: 1;
    }
  }

  .slide-up {
    overflow: hidden;
    animation: slide-up 0.8s forwards;
  }

  @keyframes slide-up {
    0% {
      clip-path: polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%);
      transform: translateY(100%);
    }
    95% {
      transform: translateY(0%);
    }
    100% {
      clip-path: polygon(0% 00%, 100% 0%, 100% 100%, 0% 100%);
    }
  }

  @-webkit-keyframes texttext {
    0% {
      text-align: center;
      top: 50%;
      font-size: 18rem;
    }
    25% {
      text-align: left;
      font-size: 18rem;
      top: 50%;
    }

    50% {
      text-align: left;
      font-size: 7rem;
      top: 50%;
    }
    100% {
      text-align: left;
      font-size: 7rem;
      top: 45%;
    }
  }

  ////////////////////////////////////////////////menu-text
  .menuText {
    color: #000;
    font-size: 1.2rem;
    transition: color 0.3s;
    font-weight: 600;
    line-height: 1.2;

    &:hover {
      span {
        color: #948af5;
      }
      cursor: pointer;
    }

    &.work {
      span {
        position: relative;
        margin-left: 4rem;

        &:after {
          content: '';
          width: 3rem;
          height: 2px;
          background-color: #948af5;
          position: absolute;
          left: -50%;
          top: 50%;
          transform: translate(-105%, -50%);
          transition: clip-path 0.5s;
          clip-path: inset(0 100% 0 0);
        }

        &:before {
          content: '';
          width: 3rem;
          height: 2px;
          background-color: #000;
          position: absolute;
          left: -50%;
          top: 50%;
          transform: translate(-105%, -50%);
          transition: opacity 0.5s;
        }
      }

      &:hover {
        span:after {
          clip-path: inset(0 0 0 0); // 호버 시 왼쪽에서 오른쪽으로 드러남
        }
      }
    }

    &.about {
      span {
        position: relative;
        margin-right: 4rem;

        &:after {
          content: '';
          width: 3rem;
          height: 2px;
          background-color: #948af5;
          position: absolute;
          right: -50%;
          top: 50%;
          transform: translate(100%, -50%);
          transition: clip-path 0.5s;
          clip-path: inset(0 100% 0 0);
        }

        &:before {
          content: '';
          width: 3rem;
          height: 2px;
          background-color: #000;
          position: absolute;
          right: -50%;
          top: 50%;
          transform: translate(100%, -50%);
          transition: opacity 0.5s;
        }
      }

      &:hover {
        span:after {
          clip-path: inset(0 0 0 0);
        }
      }
    }

    &.contact {
      letter-spacing: 0.6rem;

      &:hover {
        color: #948af5;
      }
    }
  }

  ////////////////////////////////////////////////marquee-text
  .marquee-text {
    width: 618px;
    position: absolute;
    top: 50%;
    transform: translate(0%, 180%);
    display: flex;
    flex: 0 0 auto;
    white-space: nowrap;
    overflow: hidden;
    transition: 0.3s;
    font-size: 3rem;
    font-weight: 500;
    color: #000000;
    //text-shadow:
    //  -1px -1px 0 #e4e4e4,
    //  1px -1px 0 #d1d1d1,
    //  -1px 1px 0 #ffffff,
    //  1px 1px 0 #c6c6c6;

    //text-shadow:
    // 1px -1px 0 #c0b9dc,
    // -1px 1px 0 #7175c8c2,
    // -1px -1px 0 #6361ffb3,
    // 1px 1px 0 #5073ff;

    z-index: 0;
  }

  .marquee-wrap {
    animation: textLoop 60s linear infinite;
    padding-right: 1.4881vw;
  }

  @keyframes textLoop {
    0% {
      -webkit-transform: translate3d(0, 0, 0);
      transform: translate3d(0, 0, 0);
    }
    100% {
      -webkit-transform: translate3d(-50%, 0, 0);
      transform: translate3d(-50%, 0, 0);
    }
  }
}
</style>
