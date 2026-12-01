// Presentational: сегментований перемикач типу графіка (value + onChange).
function ChartTypeSwitcher({ options, value, onChange }) {
  return (
    <div className="segmented" role="radiogroup" aria-label="Тип графіка">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={option.value === value}
          className={`segmented__item ${option.value === value ? 'segmented__item--active' : ''}`}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default ChartTypeSwitcher;
