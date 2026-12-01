import { Link } from 'react-router';
import EmptyState from '../components/status/EmptyState.jsx';

function NotFoundPage() {
  return (
    <div className="page">
      <EmptyState text="Сторінку не знайдено (404)." />
      <Link to="/" className="btn back-link">
        ← На головну
      </Link>
    </div>
  );
}

export default NotFoundPage;
