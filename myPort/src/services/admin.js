import { computed, ref } from 'vue'
import { result, supabase } from './supabase'

export const session = ref(null)
// 버튼을 보일지 정하는 값이다. 실제 저장 권한은 Supabase 정책이 다시 확인한다.
export const isAdmin = computed(() => session.value?.user.app_metadata.portfolio_admin === true)

supabase?.auth.onAuthStateChange((event, current) => {
  session.value = current
})

// 저장된 로그인 정보를 확인할 때까지 기다린다.
export const sessionReady = (async () => {
  if (!supabase) return
  try {
    session.value = (await result(supabase.auth.getSession())).session
  } catch (cause) {
    console.warn('로그인 상태를 확인하지 못했습니다.', cause)
  }
})()

export async function login(email, password) {
  session.value = (await result(supabase.auth.signInWithPassword({ email, password }))).session
}

export async function logout() {
  await result(supabase.auth.signOut())
  session.value = null
}
