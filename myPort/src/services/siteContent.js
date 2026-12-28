import { reactive } from 'vue'
import { defaultContent } from '@/data/siteContent'
import { result, supabase } from './supabase'

const LOAD_TIMEOUT = 2000

// 화면이 함께 쓰는 문구. 저장된 문구를 불러오면 기본값을 덮어쓴다.
export const siteContent = reactive({ ...defaultContent })

const apply = (saved) => {
  for (const name of Object.keys(defaultContent)) siteContent[name] = saved?.[name] ?? defaultContent[name]
}

export async function fetchSiteContent(signal) {
  const query = supabase.from('site_content').select('content')
  const row = await result((signal ? query.abortSignal(signal) : query).maybeSingle())
  apply(row?.content)
}

let loading
// 화면을 그리기 전에 한 번만 부른다. 실패하거나 늦으면 기본 문구를 그대로 보여준다.
export function loadSiteContent() {
  if (!supabase) return
  loading ??= fetchSiteContent(AbortSignal.timeout(LOAD_TIMEOUT)).catch((cause) => {
    console.warn('저장된 문구를 불러오지 못해 기본 문구를 보여줍니다.', cause)
  })
  return loading
}

// 기본값과 다른 문구만 저장해, 고치지 않은 문구는 코드의 기본값을 따라간다.
export async function saveSiteContent(values) {
  const content = Object.fromEntries(
    Object.keys(defaultContent).filter((name) => values[name] !== defaultContent[name]).map((name) => [name, values[name]])
  )
  const row = await result(supabase.from('site_content').upsert({ id: true, content }).select('content').single())
  apply(row.content)
}
