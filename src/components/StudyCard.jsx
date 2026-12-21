import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function StudyCard({ study }) {
  return (
    <article className="study-card">
      <span>{study.category}</span>

      <h2>{study.title}</h2>

      <p>{study.description}</p>

      <p>목표일: {study.due_date}</p>

      <StatusBadge status={study.status} />

      <Link to={`/studies/${study.id}`}>
        상세 보기
      </Link>
    </article>
  );
}