import './DescriptionList.css';

const isEmpty = (value) => value == null || value === false || value === '';

/**
 * Список "назва — значення" (для сторінок деталей).
 * @param items        масив { label, value } — value може бути будь-яким React-вузлом
 * @param placeholder  що показувати для порожніх значень
 */
function DescriptionList({ items, placeholder = '—' }) {
  return (
    <dl className="ds-description-list">
      {items.map(({ label, value }) => (
        <div key={label} className="ds-description-list__row">
          <dt className="ds-description-list__label">{label}</dt>
          <dd className="ds-description-list__value">{isEmpty(value) ? placeholder : value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default DescriptionList;
