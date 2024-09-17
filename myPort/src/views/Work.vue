<template>
  <div class="workView d-flex pa-4">
    <div class="teduri d-flex flex-column">
      <!-- <p>여기서 작업 내용을 보여줄 수 있습니다.</p> -->
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

export default {
  name: 'Work',
  setup() {}
}
</script>

<style lang="scss" scoped>
.workView {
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
}
</style>
