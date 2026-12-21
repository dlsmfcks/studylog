import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export default function useStudies() {

  // 데이터 상태
  const [studies, setStudies] = useState([]);

  // 로딩 상태
  const [loading, setLoading] = useState(true);

  // 에러 상태
  const [error, setError] = useState(null);

  // 재시도 시 변경되는 상태
  const [requestVersion, setRequestVersion] = useState(0);

  useEffect(() => {

    let cancelled = false;

    async function fetchStudies() {
      setLoading(true);
      setError(null);

      try {
        // Supabase studies 테이블의 데이터 조회
        const { data, error } = await supabase
          .from('studies')
          .select('*')
          .order('id', { ascending: true });

        // 요청 실패 시 에러 발생
        if (error) {
          throw error;
        }

        // 컴포넌트가 유지되는 경우에만 데이터 갱신
        if (!cancelled) {
          setStudies(data);
        }

      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }

      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchStudies();

    return () => {
      cancelled = true;
    };

  }, [requestVersion]);

  // 데이터 다시 조회
  function refetch() {
    setRequestVersion((prev) => prev + 1);
  }

  return { studies, loading, error, refetch };
}