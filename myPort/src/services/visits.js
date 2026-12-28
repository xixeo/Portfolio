import { isAdmin, sessionReady } from './admin'
import { result, supabase } from './supabase'

const ENTERED_KEY = 'visit-entered'
const MISSING_FUNCTION = 'PGRST202'

// 개발 화면, 배포 미리보기, 검색 로봇은 세지 않는다.
const countable =
  supabase &&
  import.meta.env.PROD &&
  import.meta.env.VITE_VERCEL_ENV !== 'preview' &&
  !navigator.webdriver &&
  !/bot|crawl|spider|lighthouse|headless/i.test(navigator.userAgent)

const referrerHost = () => {
  try {
    return new URL(document.referrer).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}

// 같은 탭에서 처음 연 화면만 새 방문으로 본다. 표시는 탭을 닫으면 사라지고 서버로 보내지 않는다.
let entered = false
function isEntry(source) {
  const first = !entered && source !== window.location.hostname.replace(/^www\./, '')
  entered = true
  try {
    const seen = sessionStorage.getItem(ENTERED_KEY)
    sessionStorage.setItem(ENTERED_KEY, '1')
    return first && !seen
  } catch {
    return first
  }
}

const pageOf = ({ name, params }) => {
  if (name === 'Home') return '/'
  if (name === 'project') return `/projects/${params.slug}`
}

export function trackVisits(router) {
  if (!countable) return
  router.afterEach(async (to, from, failure) => {
    const page = pageOf(to)
    if (failure || !page || page === pageOf(from)) return
    await sessionReady
    if (isAdmin.value) return
    const source = referrerHost()
    // 기록하지 못해도 방문자가 보는 화면에는 영향이 없어야 하므로 오류를 넘긴다.
    await supabase.rpc('record_visit', { page, source, entry: isEntry(source) })
  })
}

export async function fetchVisitStats(since) {
  try {
    return await result(supabase.rpc('visit_stats', { since }))
  } catch (cause) {
    if (cause.code === MISSING_FUNCTION) throw new Error('Supabase에서 방문 통계 SQL을 먼저 실행하세요.')
    throw cause
  }
}
