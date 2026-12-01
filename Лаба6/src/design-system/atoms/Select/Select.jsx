import { cx } from '../../utils/cx.js';
import '../formControl.css';

/**
 * Випадаючий список. Опції — масив { value, label }.
 * @param size 'sm' | 'md' | 'lg'
 */
function Select({ options, size = 'md', invalid = false, className, ...rest }) {
  return (
    <select
      className={cx('ds-control', `ds-control--${size}`, invalid && 'ds-control--invalid', className)}
      aria-invalid={invalid || undefined}
      {...rest}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default Select;
