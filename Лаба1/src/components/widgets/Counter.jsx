import { useState } from 'react';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

// Степпер із власним станом. Межі, крок та підпис налаштовуються через props.
function Counter({ label, initialValue = 0, step = 1, min = -Infinity, max = Infinity, precision = 0 }) {
  const [value, setValue] = useState(initialValue);

  const handleDecrement = () => setValue((prev) => clamp(prev - step, min, max));
  const handleIncrement = () => setValue((prev) => clamp(prev + step, min, max));
  const handleReset = () => setValue(initialValue);

  return (
    <div className="counter">
      <span className="counter__label">{label}</span>
      <div className="counter__controls">
        <button type="button" className="btn" onClick={handleDecrement} disabled={value <= min}>
          −
        </button>
        <output className="counter__value">{value.toFixed(precision)}</output>
        <button type="button" className="btn" onClick={handleIncrement} disabled={value >= max}>
          +
        </button>
      </div>
      <button type="button" className="btn btn--ghost" onClick={handleReset}>
        Скинути
      </button>
    </div>
  );
}

export default Counter;
