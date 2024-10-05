<template>
  <div class="pic">
    <img :src="src" :alt="alt" class="responsive-img" />
    <div class="overlay" v-if="caption">
      <div class="caption">{{ caption }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ImgComponent',
  props: {
    src: {
      type: String,
      required: true
    },
    alt: {
      type: String,
      required: true
    },
    caption: {
      type: String,
      default: ''
    }
  }
}
</script>

<style scoped>
.pic {
  position: relative; /* relative로 설정 */
  overflow: hidden; /* overflow를 숨김 */
}

.responsive-img {
  width: 100%;
  height: auto;
  object-fit: cover;
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7); /* 반투명 검정 배경 */
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0; /* 기본적으로 숨김 */
  transition: opacity 0.3s; /* 부드러운 전환 효과 */
}

.pic:hover .overlay {
  opacity: 1; /* hover 시에 오버레이를 보여줌 */
}

.caption {
  color: white; /* 흰색 글씨 */
  text-align: center;
}
</style>
