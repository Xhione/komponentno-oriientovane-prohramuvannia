import { Grid, KpiCard } from '../../design-system/index.js';

function KpiRow({ kpis }) {
  return (
    <Grid minItemWidth="sm" fullWidth>
      {kpis.map(({ id, ...kpi }) => (
        <KpiCard key={id} {...kpi} />
      ))}
    </Grid>
  );
}

export default KpiRow;
