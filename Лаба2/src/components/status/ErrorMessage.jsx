function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status status--error" role="alert">
      <p>⚠️ Не вдалося завантажити дані: {message}</p>
      {onRetry && (
        <button type="button" className="btn" onClick={onRetry}>
          Спробувати ще раз
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
