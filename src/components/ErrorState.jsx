export default function ErrorState({ message, onRetry }) {
  return (
    <div className="error-state">
      <h3>데이터 요청에 실패했습니다.</h3>

      <p>{message}</p>

      {onRetry && (
        <button onClick={onRetry}>
          다시 시도
        </button>
      )}
    </div>
  );
}