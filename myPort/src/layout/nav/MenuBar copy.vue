<template>
  <div class="d-flex flex-column align-end fill-height justify-end slide-up pb-10">
    <div @click="navigateTo('/Work')" class="menuText work">WORK <span>S</span></div>
    <div @click="navigateTo('/About')" class="menuText about"><span>A</span>BOUT</div>
    <div @click="navigateTo('/Contact')" class="menuText contact">CONTACT</div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'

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

    const navigateTo = (path) => {
      router.push(path)
    }

    return {
      navigateTo,
      textVisible: props.textVisible // props로부터 값을 가져옴
    }
  }
}
</script>

<style lang="scss" scoped>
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
</style>
