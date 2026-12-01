// Контрольований select: контракт value + onChange, опції — через props.
function SelectField({ label, value, onChange, options, name }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <select
        className="field__control"
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default SelectField;
