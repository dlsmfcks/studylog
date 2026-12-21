export default function StatCard({ title, value, color }) {
  return (
    <div className="stat-card">
      <p>{title}</p>

      <h2 style={{ color: color }}>
        {value}건
      </h2>
    </div>
  );
}