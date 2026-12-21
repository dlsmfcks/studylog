export default function ProgressBar({ progress }) {
  return (
    <div className="progress-section">

      <p>전체 학습 진행률: {progress}%</p>

      <div className="progress-track">
        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

    </div>
  );
}