import KpiCard from './KpiCard.jsx';

function KpiRow({ kpis }) {
  return (
    <div className="kpi-row">
      {kpis.map(({ id, ...kpi }) => (
        <KpiCard key={id} {...kpi} />
      ))}
    </div>
  );
}

export default KpiRow;
