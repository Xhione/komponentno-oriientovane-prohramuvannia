import { cx } from '../../utils/cx.js';
import './IconButton.css';

/**
 * Кнопка-іконка з обовʼязковим доступним підписом (label → aria-label + title).
 * @param active  стан "увімкнено" (напр. обране) — змінює колір і aria-pressed
 * @param size    'sm' | 'md'
 */
function IconButton({ icon, label, active = false, size = 'md', className, ...rest }) {
  return (
    <button
      type="button"
      className={cx('ds-icon-button', `ds-icon-button--${size}`, active && 'ds-icon-button--active', className)}
      aria-label={label}
      aria-pressed={active}
      title={label}
      {...rest}
    >
      <span aria-hidden="true">{icon}</span>
    </button>
  );
}

export default IconButton;
