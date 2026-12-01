// Контрольоване текстове поле: контракт value + onChange.
function TextField({ label, value, onChange, placeholder, type = 'text', name }) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      <input
        className="field__control"
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export default TextField;
