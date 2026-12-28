import { ref } from 'vue'

// 버튼으로 시작하는 작업의 처리 중 표시와 오류 문구를 맡는다. failure는 오류 문구 앞에 붙는다.
export function useTask() {
  const busy = ref(false)
  const error = ref('')

  async function run(action, failure = '') {
    busy.value = true
    error.value = ''
    try {
      await action()
    } catch (cause) {
      error.value = failure ? `${failure} ${cause.message}` : cause.message
    } finally {
      busy.value = false
    }
  }

  return { busy, error, run }
}
