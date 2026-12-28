import { projects } from '@/data/projects'
import { result, supabase } from './supabase'

const LOAD_TIMEOUT = 5000

// 코드에 있는 프로젝트는 항상 보여주고, 관리자 화면에서 등록한 프로젝트를 앞에 더한다.
// URL 이름(slug)이 같으면 관리자 화면에서 등록한 쪽을 보여준다.
export async function listPublicProjects() {
  if (!supabase) return projects
  try {
    const saved = await result(supabase.from('projects').select().eq('published', true)
      .is('deleted_at', null).order('featured', { ascending: false }).order('sort_order').order('title')
      .abortSignal(AbortSignal.timeout(LOAD_TIMEOUT)))
    const slugs = new Set(saved.map(({ slug }) => slug))
    return [...saved, ...projects.filter(({ slug }) => !slugs.has(slug))]
  } catch (cause) {
    console.warn('등록한 프로젝트를 불러오지 못해 기본 프로젝트만 보여줍니다.', cause)
    return projects
  }
}

export async function uploadImage(file) {
  const extensions = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/avif': 'avif' }
  const extension = extensions[file.type]
  if (!extension || file.size > 5 * 1024 * 1024) throw new Error('5MB 이하 PNG, JPEG, WebP, AVIF 파일을 선택하세요.')
  const bucket = supabase.storage.from('project-images')
  const path = `${crypto.randomUUID()}.${extension}`
  await result(bucket.upload(path, file))
  return bucket.getPublicUrl(path).data.publicUrl
}
