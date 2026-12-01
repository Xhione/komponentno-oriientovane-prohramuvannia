import { cx } from '../../utils/cx.js';
import './Text.css';

/**
 * Текст із токенізованими розміром, кольором і насиченістю.
 * @param size   'xs' | 'sm' | 'md' | 'lg'
 * @param tone   'default' | 'muted' | 'primary' | 'danger' | 'success'
 * @param weight 'regular' | 'medium' | 'semibold' | 'bold'
 * @param as     тег ('p' | 'span' | 'div' …)
 */
function Text({ size = 'md', tone = 'default', weight = 'regular', as: Component = 'p', className, children }) {
  return (
    <Component className={cx('ds-text', `ds-text--${size}`, `ds-text--${tone}`, `ds-text--${weight}`, className)}>
      {children}
    </Component>
  );
}

export default Text;
