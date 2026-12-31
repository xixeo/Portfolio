import { nextTick, ref } from 'vue'
import { moveProject } from '@/services/projects'

const SAVED_NOTICE = 2500

// 목록에서 끌거나 버튼을 눌러 프로젝트 순서를 바꾼다. visible은 지금 화면에 보이는 목록이다.
// 대표 프로젝트는 늘 앞에 나오므로 대표끼리, 그 밖의 프로젝트끼리만 옮긴다.
export function useProjectOrder(visible) {
  const dragged = ref(null)
  const drop = ref(null) // 놓을 자리: { id, side }
  const notice = ref('')
  const failed = ref(false)
  let pending = 0
  let timer

  async function move(project, target, side) {
    clearTimeout(timer)
    pending++
    failed.value = false
    notice.value = '순서를 저장하는 중입니다.'
    try {
      await moveProject(project, target, side)
    } catch (cause) {
      failed.value = true
      notice.value = `순서를 저장하지 못했습니다. ${cause.message}`
    }
    if (--pending || failed.value) return
    notice.value = '순서를 저장했습니다.'
    timer = setTimeout(() => (notice.value = ''), SAVED_NOTICE)
  }

  // 화면에서 바로 위(-1)나 아래(1)에 있는 같은 묶음의 프로젝트
  const neighbor = (project, step) => {
    const other = visible.value[visible.value.indexOf(project) + step]
    return other?.featured === project.featured ? other : undefined
  }

  // 화면 배치가 바뀌어도 element가 보던 자리에 그대로 있게 스크롤을 맞춘다.
  async function keepInPlace(element, change) {
    const before = element.getBoundingClientRect().top
    change()
    await nextTick()
    window.scrollBy({ top: element.getBoundingClientRect().top - before, behavior: 'instant' })
  }

  // 같은 자리에서 버튼을 이어 누를 수 있게, 옮긴 줄을 따라 화면과 초점을 옮긴다.
  async function step(project, direction, { currentTarget }) {
    const other = neighbor(project, direction)
    if (!other) return
    await keepInPlace(currentTarget, () => move(project, other, direction < 0 ? 'before' : 'after'))
    currentTarget.focus({ preventScroll: true })
  }

  function grab(project, event) {
    const row = event.target.closest('.project-item')
    const head = row.querySelector('.project-item__head').getBoundingClientRect()
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', project.title)
    event.dataTransfer.setDragImage(row.querySelector('.project-item__head'), event.clientX - head.left, event.clientY - head.top)
    // 끌기가 시작되는 순간 화면을 바꾸면 브라우저가 끌기를 취소하므로 다음 차례에 펼친 내용을 접는다.
    setTimeout(() => keepInPlace(row, () => (dragged.value = project)))
  }

  function hover(project, event) {
    if (!dragged.value || dragged.value.featured !== project.featured) return
    event.preventDefault()
    const { top, height } = event.currentTarget.getBoundingClientRect()
    const side = event.clientY < top + height / 2 ? 'before' : 'after'
    drop.value = dragged.value.id === project.id ? null : { id: project.id, side }
  }

  function release() {
    dragged.value = null
    drop.value = null
  }

  function place(project) {
    if (dragged.value && drop.value?.id === project.id) move(dragged.value, project, drop.value.side)
    release()
  }

  return { dragged, drop, notice, failed, neighbor, step, grab, hover, place, release }
}
