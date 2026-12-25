import { createClient } from '@supabase/supabase-js'
import { projects } from '@/data/projects'

const { VITE_SUPABASE_URL: url, VITE_SUPABASE_PUBLISHABLE_KEY: key } = import.meta.env
export const supabase = url && key ? createClient(url, key) : null
const samples = projects.map((project) => ({
  ...project,
  slug: project.title.toLowerCase().replaceAll(' ', '-'),
  sample: true
}))

export async function result(request) {
  const { data, error } = await request
  if (error) throw error
  return data
}

export function listPublicProjects() {
  if (!supabase) return Promise.resolve(samples)
  return result(supabase.from('projects').select().eq('published', true)
    .is('deleted_at', null).order('featured', { ascending: false }).order('sort_order').order('title'))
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
