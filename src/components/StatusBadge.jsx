export default function StatusBadge({ status }) {

  const statusClass = {
    '예정': 'planned',
    '진행 중': 'ongoing',
    '완료': 'completed'
  };

  return (
    <span className={`status-badge ${statusClass[status] || 'planned'}`}>
      {status}
    </span>
  );
}