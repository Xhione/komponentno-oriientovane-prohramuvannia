import { BrowserRouter, Route, Routes } from 'react-router';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { FiltersProvider } from './context/FiltersContext.jsx';
import AppLayout from './components/layout/AppLayout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import EventDetailsPage from './pages/EventDetailsPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// Провайдери обгортають усе дерево (композиція через children), роутер описує сторінки.
function App() {
  return (
    <ThemeProvider>
      <FiltersProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="event/:id" element={<EventDetailsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FiltersProvider>
    </ThemeProvider>
  );
}

export default App;
