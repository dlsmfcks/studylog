import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import { supabase } from '../lib/supabase';
import { ensureGuestSession } from '../lib/auth';
import StudyForm from '../components/StudyForm';
import ErrorState from '../components/ErrorState';

export default function StudyCreate() {

  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  async function handleCreate(formData) {

    setSubmitting(true);
    setError(null);

    try {

      // 등록 전 사용자 인증 확인
      await ensureGuestSession();

      // Supabase에 학습 데이터 등록
      const { data, error } = await supabase
        .from('studies')
        .insert(formData)
        .select()
        .single();

      if (error) {
        throw error;
      }

      // 등록 성공 시 해당 학습 상세 페이지로 이동
      navigate(`/studies/${data.id}`);

    } catch (err) {
      setError(err.message);

    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>

      <Link to="/studies">← 학습 목록으로</Link>

      <h1>학습 등록</h1>

      {error && <ErrorState message={error} />}

      <StudyForm
        onSubmit={handleCreate}
        submitting={submitting}
        submitLabel="학습 등록"
      />

    </section>
  );
}