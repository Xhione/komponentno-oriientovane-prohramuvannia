function EmptyState({ text = 'Даних немає.' }) {
  return <div className="status status--empty">🔍 {text}</div>;
}

export default EmptyState;
