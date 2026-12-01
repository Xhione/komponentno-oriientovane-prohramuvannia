import Heading from '../../atoms/Heading/Heading.jsx';
import { cx } from '../../utils/cx.js';
import './Card.css';

/**
 * Картка-поверхня: заголовок + дії (праворуч) + довільний вміст (children).
 * @param fullWidth розтягнути на всю ширину батьківської Grid-сітки
 * @param padding   'none' | 'md' | 'lg'
 */
function Card({ title, actions, fullWidth = false, padding = 'md', as: Component = 'section', className, children }) {
  return (
    <Component className={cx('ds-card', `ds-card--padding-${padding}`, fullWidth && 'ds-span-full', className)}>
      {(title || actions) && (
        <header className="ds-card__header">
          {title && (
            <Heading level={2} size="lg">
              {title}
            </Heading>
          )}
          {actions && <div className="ds-card__actions">{actions}</div>}
        </header>
      )}
      {children}
    </Component>
  );
}

export default Card;
