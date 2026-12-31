import { reactive } from 'vue'
import { defaultContent } from '@/data/siteContent'
import { createCache, firstLoad } from './firstLoad'
import { result, supabase } from './supabase'

const cache = createCache('site-content')

// 화면이 함께 쓰는 문구. 저장된 문구를 불러오면 기본값을 덮어쓴다.
export const siteContent = reactive({ ...defaultContent })

// 문구 수정 화면이 고치는 중인 문구를 홈의 문구 자리에 건네는 이름
export const contentDraft = Symbol('contentDraft')

export const linesOf = (text) => text.split('\n').map((line) => line.trim()).filter(Boolean)

const apply = (saved) => {
  for (const name of Object.keys(defaultContent)) siteContent[name] = saved?.[name] ?? defaultContent[name]
}

export async function fetchSiteContent() {
  const content = (await result(supabase.from('site_content').select('content').maybeSingle()))?.content ?? {}
  apply(content)
  cache.write(content)
}

let ready
// 화면을 그리기 전에 부른다. 다시 온 방문자는 지난번 문구를 바로 보고, 처음 온 방문자는 잠깐만 기다린다.
// 응답이 늦어도 도착하면 화면의 문구가 바뀐다.
export function loadSiteContent() {
  if (!supabase) return
  if (!ready) {
    const cached = cache.read()
    if (cached) apply(cached)
    const loading = fetchSiteContent().catch((cause) => {
      console.warn('저장된 문구를 불러오지 못했습니다.', cause)
    })
    ready = firstLoad(cached, loading)
  }
  return ready
}

// 기본값과 다른 문구만 저장해, 고치지 않은 문구는 코드의 기본값을 따라간다.
export async function saveSiteContent(values) {
  const content = Object.fromEntries(
    Object.keys(defaultContent)
      .map((name) => [name, linesOf(values[name]).join('\n')])
      .filter(([name, text]) => text !== defaultContent[name])
  )
  const row = await result(supabase.from('site_content').upsert({ id: true, content }).select('content').single())
  apply(row.content)
  cache.write(row.content)
}
