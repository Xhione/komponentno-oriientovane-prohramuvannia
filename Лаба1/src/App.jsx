import DashboardLayout from './components/layout/DashboardLayout.jsx';
import Widget from './components/layout/Widget.jsx';
import KpiCard from './components/widgets/KpiCard.jsx';
import Counter from './components/widgets/Counter.jsx';
import ThemedSection from './components/widgets/ThemedSection.jsx';
import FilteredList from './components/widgets/FilteredList.jsx';
import { MOCK_EARTHQUAKES, MOCK_KPIS } from './data/mockEarthquakes.js';

function App() {
  return (
    <DashboardLayout
      title="🌍 Моніторинг землетрусів"
      subtitle="Каркас дашборду на mock-даних (USGS earthquake.usgs.gov) · ЛР1"
    >
      <div className="kpi-row">
        {MOCK_KPIS.map(({ id, title, value, change }) => (
          <KpiCard key={id} title={title} value={value} change={change} />
        ))}
      </div>

      <Widget title="Поріг сповіщень">
        <Counter label="Мінімальна магнітуда" initialValue={4.5} step={0.5} min={0} max={9} precision={1} />
      </Widget>

      <Widget title="Радіус моніторингу">
        <Counter label="Радіус, км" initialValue={100} step={50} min={50} max={1000} />
      </Widget>

      <ThemedSection title="Останні події">
        <FilteredList items={MOCK_EARTHQUAKES} />
      </ThemedSection>
    </DashboardLayout>
  );
}

export default App;
