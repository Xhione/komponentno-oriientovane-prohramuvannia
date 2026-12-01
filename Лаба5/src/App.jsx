import { BrowserRouter, Route, Routes } from 'react-router';
import AppLayout from './components/layout/AppLayout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import EventDetailsPage from './pages/EventDetailsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// Глобальний стан тепер у Zustand-store — Context-провайдери більше не потрібні.
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="event/:id" element={<EventDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
