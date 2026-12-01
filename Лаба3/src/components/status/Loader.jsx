function Loader({ text = 'Завантаження…' }) {
  return (
    <div className="status status--loading" role="status">
      <span className="spinner" aria-hidden="true" />
      {text}
    </div>
  );
}

export default Loader;
