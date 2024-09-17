<template>
  <div class="homeView d-flex pa-4">
    <div class="teduri d-flex flex-column">
      <div v-if="textVisible2" class="text-right d-flex justify-space-between slide-up pb-10">
        <div class="menuText work">WORK <span>S</span></div>
        <div class="menuText about"><span>A</span>BOUT</div>
        <div class="menuText contact">CONTACT</div>
      </div>
      <div @animationend="onAnimationEnd">
        <div :class="isPortfolioVisible ? 'portfolio' : 'title'">
          <h1 v-if="textVisible" class="name slide-up">YISEO BAEK</h1>
          <h1 class="sub-title">
            <span>{{ headerText }}</span>
          </h1>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'

export default {
  setup() {
    const headerText = ref('FRONTEND')
    const isPortfolioVisible = ref(false)
    const textVisible = ref(false)
    const textVisible2 = ref(false)
    const texts = ['FRONTEND', 'BACKEND', 'PUBLISHING', 'DESIGN', 'PORTFOLIO']

    const changeText = (index) => {
      if (index < texts.length) {
        setTimeout(() => {
          headerText.value = texts[index]
          changeText(index + 1)
        }, 300)
      } else {
        isPortfolioVisible.value = true
        animatePortfolio()
      }
    }

    const onAnimationEnd = () => {
      textVisible.value = true // 애니메이션이 끝난 후 textVisible을 true로 설정
      setTimeout(() => {
        textVisible2.value = true
      }, 1000) // 3000ms = 3초
    }

    onMounted(() => {
      changeText(0)
    })

    return {
      headerText,
      isPortfolioVisible,
      textVisible,
      textVisible2,
      onAnimationEnd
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
    width: calc(100vw - 40px);
    height: calc(100vh - 40px);
    padding: 40px;
    padding-top: 30px;
    box-sizing: border-box;
    position: fixed;
  }

  .title {
    .sub-title {
      font-size: 18rem; /* 기본 폰트 크기 */
      font-weight: black;
      letter-spacing: -0.5rem;
      text-align: center;
      top: 50%;
      position: absolute;
      transform: translateY(-50%);
    }
  }

  .portfolio {
    .name {
      font-size: 5rem;
      font-weight: black;
      letter-spacing: -0.6rem;
      text-align: center;
      top: 25%;
      position: absolute;
      width: 425px;
    }
    .sub-title {
      font-size: 5rem;
      font-weight: black;
      letter-spacing: -0.5rem;
      text-align: center;
      top: 25%;
      position: absolute;
      transform: translateY(-50%);
      /* 애니메이션 이름 */
      animation-name: texttext;
      animation-duration: 3s;
      animation-iteration-count: 1;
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

  .menuText {
    color: #000;
    font-size: 1.2rem;
    transition: color 0.3s;
    font-weight: 600;
    line-height: 1.2;

    &:hover {
      span {
        color: #e45c36;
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
          background-color: #e45c36;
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
          background-color: #e45c36;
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
        color: #e45c36;
      }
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
      font-size: 5rem;
      top: 50%;
    }
    100% {
      text-align: left;
      font-size: 5rem;
      top: 10%;
    }
  }
}
</style>
