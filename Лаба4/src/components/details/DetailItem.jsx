const isEmpty = (value) => value == null || value === false || value === '';

function DetailItem({ label, children }) {
  return (
    <div className="detail-item">
      <dt className="detail-item__label">{label}</dt>
      <dd className="detail-item__value">{isEmpty(children) ? '—' : children}</dd>
    </div>
  );
}

export default DetailItem;
