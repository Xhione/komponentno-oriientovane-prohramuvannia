import { cx } from '../../utils/cx.js';
import './FormField.css';

/**
 * Поле форми: підпис + контрол (Input / Select / …) + підказка або помилка.
 * Контрол передається через children — композиція замість конфігурації.
 */
function FormField({ label, hint, error, className, children }) {
  return (
    <label className={cx('ds-field', className)}>
      <span className="ds-field__label">{label}</span>
      {children}
      {error ? (
        <span className="ds-field__message ds-field__message--error" role="alert">
          {error}
        </span>
      ) : (
        hint && <span className="ds-field__message">{hint}</span>
      )}
    </label>
  );
}

export default FormField;
