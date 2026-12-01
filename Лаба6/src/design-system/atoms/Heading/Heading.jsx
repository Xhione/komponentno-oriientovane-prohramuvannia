import { cx } from '../../utils/cx.js';
import './Heading.css';

const DEFAULT_SIZE_BY_LEVEL = { 1: 'xl', 2: 'lg', 3: 'md', 4: 'sm' };

/**
 * Заголовок. Семантичний рівень (level) і візуальний розмір (size) — незалежні.
 * @param level 1 | 2 | 3 | 4
 * @param size  'sm' | 'md' | 'lg' | 'xl' | '2xl'
 */
function Heading({ level = 2, size, className, children }) {
  const Tag = `h${level}`;
  const visualSize = size ?? DEFAULT_SIZE_BY_LEVEL[level];

  return <Tag className={cx('ds-heading', `ds-heading--${visualSize}`, className)}>{children}</Tag>;
}

export default Heading;
