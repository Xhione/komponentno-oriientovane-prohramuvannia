import { Link } from 'react-router';
import { Button, StatusMessage } from '../design-system/index.js';

function NotFoundPage() {
  return (
    <StatusMessage
      variant="empty"
      title="Сторінку не знайдено (404)"
      action={
        <Button as={Link} to="/" variant="primary" icon="←">
          На головну
        </Button>
      }
    />
  );
}

export default NotFoundPage;
