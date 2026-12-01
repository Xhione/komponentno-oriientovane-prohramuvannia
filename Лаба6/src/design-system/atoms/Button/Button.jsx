import { cx } from '../../utils/cx.js';
import './Button.css';

/**
 * Кнопка дизайн-системи.
 * @param variant  'primary' | 'secondary' | 'ghost' | 'danger'
 * @param size     'sm' | 'md' | 'lg'
 * @param icon     необовʼязкова іконка перед текстом
 * @param as       елемент/компонент для рендеру (напр. Link з react-router)
 */
function Button({
  variant = 'secondary',
  size = 'md',
  fullWidth = false,
  icon,
  as: Component = 'button',
  className,
  children,
  ...rest
}) {
  const elementProps = Component === 'button' ? { type: 'button', ...rest } : rest;

  return (
    <Component
      className={cx('ds-button', `ds-button--${variant}`, `ds-button--${size}`, fullWidth && 'ds-button--full', className)}
      {...elementProps}
    >
      {icon && (
        <span className="ds-button__icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </Component>
  );
}

export default Button;
