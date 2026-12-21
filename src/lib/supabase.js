import { createClient } from '@supabase/supabase-js';

// 환경변수에서 프로젝트 URL 가져오기
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;

// 환경변수에서 Publishable Key 가져오기
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// Supabase 클라이언트 생성
export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);