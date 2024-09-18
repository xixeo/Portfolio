<template>
  <div class="text-center d-flex justify-space-between slide-up pb-10 menu-bar">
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

<style lang="scss" scoped></style>
