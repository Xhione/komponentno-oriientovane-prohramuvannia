import { Badge } from '../design-system/index.js';
import { formatMagnitude } from '../utils/format.js';
import { getMagnitudeCategory } from '../utils/magnitude.js';

// Доменна обгортка над Badge: магнітуда → текст і тон бейджа.
function MagnitudeBadge({ magnitude, size = 'md' }) {
  return (
    <Badge tone={getMagnitudeCategory(magnitude).tone} size={size}>
      {formatMagnitude(magnitude)}
    </Badge>
  );
}

export default MagnitudeBadge;
