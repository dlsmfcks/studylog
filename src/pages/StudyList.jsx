import { useState } from 'react';

import useStudies from '../hooks/useStudies';
import StudyCard from '../components/StudyCard';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

export default function StudyList() {

  const [category, setCategory] = useState('전체');

  // 임시 데이터 대신 Supabase 데이터 사용
  const {
    studies,
    loading,
    error,
    refetch
  } = useStudies();

  // 로딩 중
  if (loading) {
    return <Loading message="학습 목록을 불러오는 중입니다." />;
  }

  // 요청 실패
  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={refetch}
      />
    );
  }

  // 학습 분류 필터링
  const filteredStudies = studies.filter((study) =>
    category === '전체' || study.category === category
  );

  return (
    <section>
      <h1>학습 목록</h1>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="전체">전체</option>
        <option value="자격증">자격증</option>
        <option value="전공">전공</option>
        <option value="어학">어학</option>
        <option value="기타">기타</option>
      </select>

      {filteredStudies.length === 0 ? (
        <EmptyState message="등록된 학습 계획이 없습니다." />
      ) : (
        <div className="study-list">
          {filteredStudies.map((study) => (
            <StudyCard key={study.id} study={study} />
          ))}
        </div>
      )}
    </section>
  );
}