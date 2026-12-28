<script setup>
import { computed, nextTick, reactive, ref } from 'vue'

const props = defineProps({ project: { type: Object, required: true } })

// 관리자 화면에서 등록한 프로젝트는 대표 이미지 한 장만 있다.
const images = computed(() =>
  props.project.images?.length ? props.project.images : [{ src: props.project.image, caption: '프로젝트 화면', mobile: false }]
)
const active = ref(0)
const current = computed(() => images.value[active.value])
const heights = reactive({}) // 이미지 주소별 세로/가로 비율
const track = ref(null)
const viewer = ref(null)
const page = ref(null)

const altOf = (image) => `${props.project.title} ${image.caption}`
const measure = ({ target }, { src }) => {
  heights[src] = target.naturalHeight / target.naturalWidth
}
// 창 비율은 1.7:1이고, 그보다 납작한 화면은 원래 비율에 맞춘다.
const frameStyle = ({ src }) => {
  const height = heights[src]
  return height && { '--ratio': Math.max(1.7, 1 / height), '--pan': `${Math.max(1.5, height * 3)}s` }
}
const isTall = ({ src, mobile }) => heights[src] > (mobile ? 2.4 : 0.75)

const center = (slide) => slide.offsetLeft + slide.offsetWidth / 2
const go = (index, behavior) => {
  const slide = track.value.children[index]
  track.value.scrollTo({ left: center(slide) - track.value.clientWidth / 2, behavior })
}
const syncActive = () => {
  const middle = track.value.scrollLeft + track.value.clientWidth / 2
  const distances = [...track.value.children].map((slide) => Math.abs(center(slide) - middle))
  active.value = distances.indexOf(Math.min(...distances))
}

const open = (index) => {
  active.value = index
  viewer.value.showModal()
  page.value.focus()
}
const turn = async (step) => {
  const next = active.value + step
  if (!images.value[next]) return
  active.value = next
  await nextTick()
  page.value.scrollTo(0, 0)
}
</script>

<template>
  <section class="project-gallery" :aria-label="`${project.title} 화면 캡처`">
    <div class="project-gallery__stage">
      <ul ref="track" class="project-gallery__track" @scroll.passive="syncActive">
        <li v-for="(image, index) in images" :key="image.src" :class="{ 'is-active': index === active, 'is-mobile': image.mobile }">
          <button
            type="button"
            class="project-gallery__frame"
            :style="frameStyle(image)"
            :aria-label="`${image.caption} 크게 보기`"
            @click="open(index)"
          >
            <span v-if="!image.mobile" class="project-gallery__bar" aria-hidden="true"><i /><i /><i /></span>
            <span class="project-gallery__window">
              <img :src="image.src" :alt="altOf(image)" loading="lazy" @load="measure($event, image)" />
            </span>
            <span v-if="isTall(image)" class="project-gallery__more" aria-hidden="true">전체 페이지 보기</span>
          </button>
        </li>
      </ul>
    </div>
    <div class="project-gallery__info">
      <p class="project-gallery__caption" aria-live="polite"><span>{{ active + 1 }} / {{ images.length }}</span>{{ current.caption }}</p>
      <div v-if="images.length > 1" class="project-gallery__arrows">
        <button type="button" class="project-gallery__arrow project-gallery__arrow--prev" aria-label="이전 화면" :disabled="!active" @click="go(active - 1)" />
        <button type="button" class="project-gallery__arrow" aria-label="다음 화면" :disabled="active === images.length - 1" @click="go(active + 1)" />
      </div>
    </div>

    <dialog
      ref="viewer"
      class="project-gallery__viewer"
      :aria-label="`${project.title} 전체 화면 보기`"
      @close="go(active, 'instant')"
      @keydown.left.prevent="turn(-1)"
      @keydown.right.prevent="turn(1)"
    >
      <header>
        <p class="project-gallery__caption" aria-live="polite"><span>{{ active + 1 }} / {{ images.length }}</span>{{ current.caption }}</p>
        <div class="project-gallery__arrows">
          <template v-if="images.length > 1">
            <button type="button" class="project-gallery__arrow project-gallery__arrow--prev" aria-label="이전 화면" :disabled="!active" @click="turn(-1)" />
            <button type="button" class="project-gallery__arrow" aria-label="다음 화면" :disabled="active === images.length - 1" @click="turn(1)" />
          </template>
          <button type="button" class="project-gallery__close" @click="viewer.close()">닫기</button>
        </div>
      </header>
      <div ref="page" class="project-gallery__page" tabindex="0">
        <img :key="current.src" :src="current.src" :alt="altOf(current)" :class="{ 'is-mobile': current.mobile }" loading="lazy" />
      </div>
    </dialog>
  </section>
</template>
