import { supabase } from './supabase';

export async function ensureGuestSession() {

  // 기존 로그인 세션 확인
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }

  // 기존 세션이 있다면 그대로 사용
  if (data.session) {
    return data.session;
  }

  // 세션이 없다면 익명 인증 실행
  const {
    data: authData,
    error: authError
  } = await supabase.auth.signInAnonymously();

  if (authError) {
    throw authError;
  }

  return authData.session;
}