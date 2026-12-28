import { reactive } from 'vue'
import { defaultContent } from '@/data/siteContent'
import { result, supabase } from './supabase'

const FIRST_VISIT_WAIT = 1500
const CACHE_KEY = 'site-content'

const readCache = () => {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY))
  } catch {
    return null
  }
}
const writeCache = (content) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(content))
  } catch {
    // 저장 공간을 쓸 수 없는 브라우저에서는 매번 새로 불러온다.
  }
}

// 화면이 함께 쓰는 문구. 저장된 문구를 불러오면 기본값을 덮어쓴다.
export const siteContent = reactive({ ...defaultContent })

const apply = (saved) => {
  for (const name of Object.keys(defaultContent)) siteContent[name] = saved?.[name] ?? defaultContent[name]
}

export async function fetchSiteContent() {
  const content = (await result(supabase.from('site_content').select('content').maybeSingle()))?.content ?? {}
  apply(content)
  writeCache(content)
}

let ready
// 화면을 그리기 전에 부른다. 다시 온 방문자는 지난번 문구를 바로 보고, 처음 온 방문자는 잠깐만 기다린다.
// 응답이 늦어도 도착하면 화면의 문구가 바뀐다.
export function loadSiteContent() {
  if (!supabase) return
  if (!ready) {
    const cached = readCache()
    if (cached) apply(cached)
    const loading = fetchSiteContent().catch((cause) => {
      console.warn('저장된 문구를 불러오지 못했습니다.', cause)
    })
    ready = cached ? Promise.resolve() : Promise.race([loading, new Promise((resolve) => setTimeout(resolve, FIRST_VISIT_WAIT))])
  }
  return ready
}

// 기본값과 다른 문구만 저장해, 고치지 않은 문구는 코드의 기본값을 따라간다.
export async function saveSiteContent(values) {
  const content = Object.fromEntries(
    Object.keys(defaultContent).filter((name) => values[name] !== defaultContent[name]).map((name) => [name, values[name]])
  )
  const row = await result(supabase.from('site_content').upsert({ id: true, content }).select('content').single())
  apply(row.content)
  writeCache(row.content)
}
