import { ALL_CATEGORIES } from '../../utils/magnitude.js';

// Контрольований select: значення зберігається у батьківському компоненті.
function CategorySelect({ categories, value, onChange }) {
  return (
    <label className="field">
      <span className="field__label">Категорія магнітуди</span>
      <select className="field__control" value={value} onChange={(event) => onChange(event.target.value)}>
        <option value={ALL_CATEGORIES}>Усі</option>
        {categories.map((category) => (
          <option key={category.value} value={category.value}>
            {category.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default CategorySelect;
