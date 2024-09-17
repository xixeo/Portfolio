<template>
  <div class="rolling-wrap">
    <div class="roller d-flex justify-space-between">
      <div class="rollerUp">
        <ul class="rollingUp_list original" ref="originalList">
          <li v-for="(item, index) in items" :key="index">
            <div class="item">
              <span>{{ item }}</span>
            </div>
          </li>
        </ul>
        <ul class="rollingUp_list clone" ref="cloneList">
          <li v-for="(item, index) in items" :key="'clone-' + index">
            <div class="item">
              <span>{{ item }}</span>
            </div>
          </li>
        </ul>
      </div>

      <div class="rollerDown">
        <ul class="rollingDown_list original" ref="originalDList">
          <li v-for="(item, index) in items" :key="index">
            <div class="item">
              <span>{{ item }}</span>
            </div>
          </li>
        </ul>
        <ul class="rollingDown_list clone" ref="cloneDList">
          <li v-for="(item, index) in items" :key="'clone-' + index">
            <div class="item">
              <span>{{ item }}</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'RollingContent',
  data() {
    return {
      items: ['01', '02', '03', '04', '05']
    }
  },
  mounted() {
    this.setupClone()
  },
  methods: {
    setupClone() {
      const originalList = this.$refs.originalList
      const cloneList = this.$refs.cloneList

      // 초기 위치 설정
      cloneList.style.top = `${originalList.offsetHeight}px`

      const originalDList = this.$refs.originalDList
      const cloneDList = this.$refs.cloneDList

      // 초기 위치 설정
      cloneDList.style.bottom = `${originalDList.offsetHeight}px`
    }
  }
}
</script>

<style lang="scss" scoped>
.rolling-wrap {
  overflow: hidden;
}

.roller {
  width: 900px;
  height: 100%;
  position: relative;
  padding-right: 40px;
}

.rollingUp_list,
.rollingDown_list {
  width: 420px;
}

.rollingUp_list.original {
  animation: rollingUp1 50s linear infinite;
}

.rollingUp_list.clone {
  animation: rollingUp2 50s linear infinite;
}

.rollingDown_list.original {
  animation: rollingDown1 50s linear infinite;
}

.rollingDown_list.clone {
  animation: rollingDown2 50s linear infinite;
}

.rollingUp_list li,
.rollingDown_list li {
  width: 100%;
  padding-bottom: 30px;
  list-style-type: none;
}

.rollingUp_list .item,
.rollingDown_list .item {
  width: 100%;
  height: 267px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #c8c8c8;
  color: #fff;
}

@keyframes rollingUp1 {
  0% {
    transform: translateY(0%);
  }
  50% {
    transform: translateY(-100%);
  }
  50.01% {
    transform: translateY(100%);
  }
  100% {
    transform: translateY(0%);
  }
}

@keyframes rollingUp2 {
  0% {
    transform: translateY(0%);
  }
  100% {
    transform: translateY(-200%);
  }
}

@keyframes rollingDown1 {
  0% {
    transform: translateY(0%);
  }
  50% {
    transform: translateY(100%);
  }
  50.01% {
    transform: translateY(-100%);
  }
  100% {
    transform: translateY(0%);
  }
}

@keyframes rollingDown2 {
  0% {
    transform: translateY(-200%);
  }
  100% {
    transform: translateY(0%);
  }
}

/* hover 시 일시 정지 */
.rollerUp:hover .rollingUp_list.original,
.rollerUp:hover .rollingUp_list.clone {
  animation-play-state: paused;
}

.rollerDown:hover .rollingDown_list.original,
.rollerDown:hover .rollingDown_list.clone {
  animation-play-state: paused;
}
</style>
