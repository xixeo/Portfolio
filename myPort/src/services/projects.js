import { reactive, watch } from 'vue'
import { projects as codeProjects } from '@/data/projects'
import { isAdmin, sessionReady } from './admin'
import { result, supabase } from './supabase'

// 처음 연결할 때 7초 가까이 걸리기도 한다. 화면은 이 응답을 기다리지 않으므로 넉넉하게 둔다.
const LOAD_TIMEOUT = 20000
const FIRST_VISIT_WAIT = 1500
const CACHE_KEY = 'projects'
const MISSING_COLUMN = '42703'
const DUPLICATE = '23505'
const SORT_GAP = 10
const COLUMNS =
  'id, slug, title, summary, type, year, duration, stack, contributions, details, images, links, published, featured, sort_order'

export const storyHeadings = ['배경과 문제', '설계와 구현', '결과와 회고']

// jsonb는 항목 순서를 지키지 않으므로 화면에 쓸 순서를 여기서 정한다.
export const storyOf = ({ details }) =>
  [...new Set([...storyHeadings, ...Object.keys(details ?? {})])].map((heading) => [heading, details?.[heading] ?? ''])

const normalize = (project) => ({ ...project, image: project.images[0]?.src ?? '' })
const sorted = (list) =>
  [...list].sort((a, b) => b.featured - a.featured || a.sort_order - b.sort_order || a.title.localeCompare(b.title))

const readCache = () => {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY))
  } catch {
    return null
  }
}
const writeCache = (list) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(list.filter(({ published }) => published)))
  } catch {
    // 저장 공간을 쓸 수 없는 브라우저에서는 매번 새로 불러온다.
  }
}

// 화면이 함께 쓰는 프로젝트 목록. DB에 연결하지 못하면 지난번 목록이나 코드의 예비 데이터를 보여준다.
export const projectStore = reactive({
  list: codeProjects,
  settled: !supabase, // 첫 응답을 받았거나 실패했는지
  editable: false, // 관리자 권한으로 DB의 목록을 불러왔는지
  needsSetup: false, // 프로젝트를 DB로 옮기는 SQL을 아직 실행하지 않았는지
  error: ''
})

const show = (list) => {
  projectStore.list = sorted(list)
  writeCache(projectStore.list)
}

let latest = 0
export async function fetchProjects() {
  const turn = ++latest
  projectStore.error = ''
  await sessionReady
  const admin = isAdmin.value
  try {
    let request = supabase.from('projects').select(COLUMNS).is('deleted_at', null)
    if (!admin) request = request.eq('published', true)
    const list = await result(request.abortSignal(AbortSignal.timeout(LOAD_TIMEOUT)))
    if (turn !== latest) return
    show(list.map(normalize))
    Object.assign(projectStore, { editable: admin, needsSetup: false })
  } catch (cause) {
    if (turn !== latest) return
    console.warn('프로젝트를 불러오지 못했습니다.', cause)
    Object.assign(projectStore, { editable: false, needsSetup: cause.code === MISSING_COLUMN, error: cause.message })
  } finally {
    if (turn === latest) projectStore.settled = true
  }
}

let ready
// 화면을 그리기 전에 부른다. 다시 온 방문자는 지난번 목록을 바로 보고, 처음 온 방문자는 잠깐만 기다린다.
export function loadProjects() {
  if (!supabase) return
  if (!ready) {
    const cached = readCache()
    if (cached) projectStore.list = cached
    const loading = fetchProjects()
    // 로그인하거나 로그아웃하면 볼 수 있는 프로젝트가 달라진다.
    watch(isAdmin, () => {
      projectStore.editable = false
      fetchProjects()
    })
    ready = cached ? Promise.resolve() : Promise.race([loading, new Promise((resolve) => setTimeout(resolve, FIRST_VISIT_WAIT))])
  }
  return ready
}

// 같은 묶음(대표 또는 그 밖) 안에서 afterId 프로젝트 바로 뒤에 놓일 순서 값. afterId가 없으면 맨 앞이다.
export function sortOrderAfter(siblings, afterId) {
  const index = siblings.findIndex(({ id }) => id === afterId)
  const previous = siblings[index]?.sort_order
  const next = siblings[index + 1]?.sort_order
  if (previous === undefined) return next === undefined ? 0 : next - SORT_GAP
  return next === undefined ? previous + SORT_GAP : (previous + next) / 2
}

export async function saveProject(id, values) {
  const table = supabase.from('projects')
  const row = { ...values, image: values.images[0]?.src ?? '' }
  const request = id ? table.update(row).eq('id', id) : table.insert(row)
  let saved
  try {
    saved = normalize(await result(request.select(COLUMNS).single()))
  } catch (cause) {
    if (cause.code === DUPLICATE) throw new Error('이미 쓰고 있거나 삭제한 프로젝트가 쓰던 URL 이름입니다. 다른 이름을 입력하세요.')
    throw cause
  }
  latest++ // 저장 전에 시작한 불러오기가 목록을 되돌리지 않게 한다.
  show([...projectStore.list.filter((project) => project.id !== saved.id), saved])
  return saved
}

export async function setPublished(id, published) {
  const saved = normalize(await result(supabase.from('projects').update({ published }).eq('id', id).select(COLUMNS).single()))
  latest++
  show(projectStore.list.map((project) => (project.id === id ? saved : project)))
}

export async function deleteProject(id) {
  await result(supabase.from('projects').update({ deleted_at: new Date().toISOString() }).eq('id', id).select('id').single())
  latest++
  show(projectStore.list.filter((project) => project.id !== id))
}

const extensions = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/avif': 'avif' }
export const imageTypes = Object.keys(extensions).join()
export const isUploadable = (file) => file.type in extensions && file.size <= 5 * 1024 * 1024

export async function uploadImage(file) {
  const bucket = supabase.storage.from('project-images')
  const path = `${crypto.randomUUID()}.${extensions[file.type]}`
  await result(bucket.upload(path, file))
  return bucket.getPublicUrl(path).data.publicUrl
}
