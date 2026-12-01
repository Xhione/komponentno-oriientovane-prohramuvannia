import { cx } from '../../utils/cx.js';
import './Badge.css';

/**
 * Значок/тег для статусів і категорій.
 * @param tone  'neutral' | 'primary' | 'success' | 'warning' | 'danger'
 * @param size  'sm' | 'md' | 'lg'
 */
function Badge({ tone = 'neutral', size = 'md', className, children }) {
  return <span className={cx('ds-badge', `ds-badge--${tone}`, `ds-badge--${size}`, className)}>{children}</span>;
}

export default Badge;
