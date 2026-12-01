import { cx } from '../../utils/cx.js';
import './Switch.css';

/**
 * Перемикач увімк./вимк. Контрольований: checked + onChange(nextChecked: boolean).
 */
function Switch({ label, checked, onChange, disabled = false, className }) {
  return (
    <label className={cx('ds-switch', disabled && 'ds-switch--disabled', className)}>
      <input
        type="checkbox"
        role="switch"
        className="ds-switch__input"
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span className="ds-switch__track" aria-hidden="true" />
      {label && <span className="ds-switch__label">{label}</span>}
    </label>
  );
}

export default Switch;
