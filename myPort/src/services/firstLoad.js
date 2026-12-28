const FIRST_VISIT_WAIT = 1500

// 브라우저에 지난번 내용을 남겨 두는 자리
export const createCache = (key) => ({
  read() {
    try {
      return JSON.parse(localStorage.getItem(key))
    } catch {
      return null
    }
  },
  write(value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // 저장 공간을 쓸 수 없는 브라우저에서는 매번 새로 불러온다.
    }
  }
})

// 다시 온 방문자는 지난번 내용을 바로 보고, 처음 온 방문자는 잠깐만 기다린다.
export const firstLoad = (cached, loading) =>
  cached ? Promise.resolve() : Promise.race([loading, new Promise((resolve) => setTimeout(resolve, FIRST_VISIT_WAIT))])
