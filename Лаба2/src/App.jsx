import DashboardLayout from './components/layout/DashboardLayout.jsx';
import EarthquakeDashboardContainer from './containers/EarthquakeDashboardContainer.jsx';

function App() {
  return (
    <DashboardLayout
      title="🌍 Моніторинг землетрусів"
      subtitle="Реальні дані USGS (earthquake.usgs.gov) за останні 24 години · ЛР2"
    >
      <EarthquakeDashboardContainer />
    </DashboardLayout>
  );
}

export default App;
