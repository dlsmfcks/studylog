import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

import { supabase } from '../lib/supabase';
import useStudyDetail from '../hooks/useStudyDetail';

import StudyForm from '../components/StudyForm';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
import EmptyState from '../components/EmptyState';

export default function StudyEdit() {

  // URL에서 수정할 학습 ID 가져오기
  const { id } = useParams();

  const navigate = useNavigate();

  const { study, loading, error, refetch } = useStudyDetail(id);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  // 학습 수정 함수
  async function handleUpdate(formData) {

    setSubmitting(true);
    setSubmitError(null);

    try {

      // ID가 일치하는 학습 데이터 수정
      const { error } = await supabase
        .from('studies')
        .update(formData)
        .eq('id', id)
        .select('id')
        .single();

      if (error) {
        throw error;
      }

      // 수정 성공 후 상세 페이지 이동
      navigate(`/studies/${id}`);

    } catch (err) {
      setSubmitError(err.message);

    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <Loading message="학습 정보를 불러오는 중입니다." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={refetch} />;
  }

  if (!study) {
    return <EmptyState message="학습 정보가 없습니다." />;
  }

  // 공용 예시 데이터는 수정 불가
  if (!study.owner_id) {
    return <EmptyState message="예시 데이터는 수정할 수 없습니다." />;
  }

  return (
    <section>

      <Link to={`/studies/${id}`}>← 상세 페이지로</Link>

      <h1>학습 수정</h1>

      {submitError && (
        <ErrorState message={submitError} />
      )}

      <StudyForm
        key={id}
        initialValues={study}
        onSubmit={handleUpdate}
        submitting={submitting}
        submitLabel="수정하기"
      />

    </section>
  );
}