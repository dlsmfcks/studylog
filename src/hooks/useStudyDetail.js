import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export default function useStudyDetail(id) {

  const [study, setStudy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [requestVersion, setRequestVersion] = useState(0);

  useEffect(() => {

    let cancelled = false;

    async function fetchStudy() {
      setLoading(true);
      setError(null);
      setStudy(null);

      try {
        // 전달받은 ID와 일치하는 데이터 조회
        const { data, error } = await supabase
          .from('studies')
          .select('*')
          .eq('id', id)
          .maybeSingle();

        if (error) {
          throw error;
        }

        if (!cancelled) {
          setStudy(data);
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

    fetchStudy();

    return () => {
      cancelled = true;
    };

  }, [id, requestVersion]);

  function refetch() {
    setRequestVersion((prev) => prev + 1);
  }

  return { study, loading, error, refetch };
}