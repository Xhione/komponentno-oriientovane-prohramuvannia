import Spinner from '../../atoms/Spinner/Spinner.jsx';
import Text from '../../atoms/Text/Text.jsx';
import { cx } from '../../utils/cx.js';
import './StatusMessage.css';

const ICONS = { empty: '🔍', error: '⚠️' };

/**
 * Повідомлення про стан даних: loading / empty / error.
 * @param variant 'loading' | 'empty' | 'error'
 * @param action  необовʼязковий елемент дії (напр. <Button>Спробувати ще раз</Button>)
 */
function StatusMessage({ variant = 'empty', title, description, action }) {
  const isError = variant === 'error';

  return (
    <div
      className={cx('ds-status', `ds-status--${variant}`, 'ds-span-full')}
      role={isError ? 'alert' : 'status'}
    >
      {variant === 'loading' ? (
        <Spinner size="md" label={title} />
      ) : (
        <span className="ds-status__icon" aria-hidden="true">
          {ICONS[variant]}
        </span>
      )}
      <Text weight="semibold" tone={isError ? 'danger' : 'default'}>
        {title}
      </Text>
      {description && (
        <Text size="sm" tone="muted">
          {description}
        </Text>
      )}
      {action}
    </div>
  );
}

export default StatusMessage;
