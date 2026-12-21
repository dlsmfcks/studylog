import { Link } from 'react-router-dom';
import useStudies from '../hooks/useStudies';

import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import StudyCard from '../components/StudyCard';
import EmptyState from '../components/EmptyState';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

export default function Home() {

  // Supabase 데이터 가져오기
  const { studies, loading, error, refetch } = useStudies();

  if (loading) {
    return <Loading message="학습 현황을 불러오는 중입니다." />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={refetch} />;
  }

  // 상태별 학습 개수 계산
  const total = studies.length;

  const planned = studies.filter(
    (study) => study.status === '예정'
  ).length;

  const ongoing = studies.filter(
    (study) => study.status === '진행 중'
  ).length;

  const completed = studies.filter(
    (study) => study.status === '완료'
  ).length;

  // 학습 완료율 계산
  const progress = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  return (
    <section>
      <h1>학습 대시보드</h1>

      <div className="stats-grid">
        <StatCard title="전체 학습" value={total} color="#333333" />
        <StatCard title="학습 예정" value={planned} color="#64748b" />
        <StatCard title="진행 중" value={ongoing} color="#2563eb" />
        <StatCard title="학습 완료" value={completed} color="#16a34a" />
      </div>

      <ProgressBar progress={progress} />

      <h2>최근 학습 계획</h2>

      <Link to="/studies">전체 학습 보기</Link>

      {studies.length === 0 ? (
        <EmptyState message="등록된 학습이 없습니다." />
      ) : (
        <div className="study-list">
          {studies.slice(-3).reverse().map((study) => (
            <StudyCard key={study.id} study={study} />
          ))}
        </div>
      )}
    </section>
  );
}