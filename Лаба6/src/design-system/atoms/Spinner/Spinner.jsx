import { cx } from '../../utils/cx.js';
import './Spinner.css';

/**
 * Індикатор завантаження.
 * @param size  'sm' | 'md' | 'lg'
 * @param label текст для скрінрідерів
 */
function Spinner({ size = 'md', label = 'Завантаження', className }) {
  return (
    <span className={cx('ds-spinner', `ds-spinner--${size}`, className)} role="status" aria-label={label} />
  );
}

export default Spinner;
