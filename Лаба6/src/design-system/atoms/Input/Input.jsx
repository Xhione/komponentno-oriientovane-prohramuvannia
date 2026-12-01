import { cx } from '../../utils/cx.js';
import '../formControl.css';

/**
 * Текстове поле. Контрольоване ззовні: value + onChange(event) як у нативного input.
 * @param size     'sm' | 'md' | 'lg'
 * @param invalid  підсвічує поле як помилкове
 */
function Input({ size = 'md', invalid = false, type = 'text', className, ...rest }) {
  return (
    <input
      type={type}
      className={cx('ds-control', `ds-control--${size}`, invalid && 'ds-control--invalid', className)}
      aria-invalid={invalid || undefined}
      {...rest}
    />
  );
}

export default Input;
