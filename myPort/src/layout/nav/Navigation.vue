<template>
  <div class="homeView d-flex pa-4">
    <div class="teduri d-flex flex-column">
      <div
        v-if="textVisible"
        class="text-right d-flex flex-column align-end fill-height justify-end slide-up pb-10">
        <div @click="navigateTo('/Work')" class="menuText work">WORK <span>S</span></div>
        <div @click="navigateTo('/About')" class="menuText about"><span>A</span>BOUT</div>
        <div @click="navigateTo('/Contact')" class="menuText contact">CONTACT</div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import router from '@/router'
import menu from '@/layout/header/data/menu'

export default {
  setup() {
    const textVisible = ref(false)

    const navigateTo = (path) => {
      this.$router.push(path)
    }

    return {
      textVisible,
      navigateTo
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
    box-sizing: border-box;
    position: fixed;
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
    font-size: 7rem;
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
        margin-left: 8rem;

        &:after {
          content: '';
          width: 7.5rem;
          height: 5px;
          background-color: #e45c36;
          position: absolute;
          left: -50%;
          top: 50%;
          transform: translate(-85%, -50%);
          transition: clip-path 0.5s;
          clip-path: inset(0 100% 0 0);
        }

        &:before {
          content: '';
          width: 7.5rem;
          height: 5px;
          background-color: #000;
          position: absolute;
          left: -50%;
          top: 50%;
          transform: translate(-85%, -50%);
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
        margin-right: 12rem;

        &:after {
          content: '';
          width: 7.5rem;
          height: 5px;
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
          width: 7.5rem;
          height: 5px;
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
}
</style>
