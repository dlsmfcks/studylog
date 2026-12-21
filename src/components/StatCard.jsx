import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function StudyCard({ study }) {

  return (
    <article className="study-card">

      <div className="card-top">
        <span className="category-label">
          {study.category}
        </span>

        <StatusBadge status={study.status} />
      </div>

      <div className="card-content">
        <h2>{study.title}</h2>
        <p>{study.description}</p>
      </div>

      <div className="card-bottom">

        <span className="due-date">
          목표일 · {study.due_date}
        </span>

        <Link to={`/studies/${study.id}`}>
          상세 보기 →
        </Link>

      </div>

    </article>
  );
}