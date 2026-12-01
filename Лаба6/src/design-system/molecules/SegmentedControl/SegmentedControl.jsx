import { cx } from '../../utils/cx.js';
import './SegmentedControl.css';

/**
 * Сегментований перемикач (одиничний вибір). Контрольований: value + onChange(nextValue).
 * @param options масив { value, label }
 * @param label   доступна назва групи (aria-label)
 */
function SegmentedControl({ options, value, onChange, label, size = 'md' }) {
  return (
    <div className={cx('ds-segmented', `ds-segmented--${size}`)} role="radiogroup" aria-label={label}>
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            className={cx('ds-segmented__item', isActive && 'ds-segmented__item--active')}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export default SegmentedControl;
