import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

import { supabase } from '../lib/supabase';
import useStudyDetail from '../hooks/useStudyDetail';

import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

export default function StudyDetail() {

  const { id } = useParams();
  const navigate = useNavigate();

  const { study, loading, error, refetch } = useStudyDetail(id);

  // 삭제 요청 상태 관리
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState(null);

  // 학습 삭제 함수
  async function handleDelete() {

    // 삭제 여부 확인
    const confirmed = window.confirm(
      '정말 삭제하시겠습니까?'
    );

    if (!confirmed) {
      return;
    }

    setDeleting(true);
    setDeleteError(null);

    try {

      // 해당 ID의 학습 데이터 삭제
      const { error } = await supabase
        .from('studies')
        .delete()
        .eq('id', id)
        .select('id')
        .single();

      if (error) {
        throw error;
      }

      // 삭제 성공 시 목록 페이지 이동
      navigate('/studies');

    } catch (err) {
      setDeleteError(err.message);

    } finally {
      setDeleting(false);
    }
  }

  if (loading) {
    return <Loading message="학습 정보를 불러오는 중입니다." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={refetch} />;
  }

  if (!study) {
    return <EmptyState message="학습 정보를 찾을 수 없습니다." />;
  }

  return (
    <section className="study-detail">

      <Link to="/studies">← 학습 목록으로</Link>

      <h1>{study.title}</h1>

      <p>분류: {study.category}</p>

      <p>목표일: {study.due_date}</p>

      <p>
        학습 상태: <StatusBadge status={study.status} />
      </p>

      <h2>세부 학습 내용</h2>

      <p>{study.description}</p>

      {deleteError && (
        <ErrorState message={deleteError} />
      )}

      {/* 사용자가 등록한 데이터만 수정 및 삭제 가능 */}
      {study.owner_id ? (
        <div className="detail-actions">

          {!deleting && (
            <Link
              className="edit-button"
              to={`/studies/${study.id}/edit`}
            >
              수정하기
            </Link>
          )}

          <button
            className="delete-button"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? '삭제 중...' : '삭제하기'}
          </button>

        </div>
      ) : (
        <p className="sample-notice">
          예시 학습 데이터입니다.
        </p>
      )}

    </section>
  );
}