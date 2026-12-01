import { Link } from 'react-router';
import { formatCoordinates, formatDepth, formatMagnitude, formatTime } from '../../utils/format.js';
import { getMagnitudeCategory } from '../../utils/magnitude.js';
import FavoriteButton from '../favorites/FavoriteButton.jsx';

function EarthquakeRow({ event, onSelect }) {
  const { id, time, place, magnitude, magType, depth, latitude, longitude, tsunami } = event;

  return (
    <tr className="table__row--clickable" onClick={() => onSelect(id)}>
      <td>
        <FavoriteButton event={event} />
      </td>
      <td className="nowrap">{formatTime(time)}</td>
      <td>
        {/* Link — для доступності з клавіатури; клік по рядку робить те саме */}
        <Link to={`/event/${id}`} className="table__link" onClick={(e) => e.stopPropagation()}>
          {place}
        </Link>
      </td>
      <td>
        <span className={`mag-badge mag-badge--${getMagnitudeCategory(magnitude)}`}>{formatMagnitude(magnitude)}</span>
        <span className="muted"> {magType}</span>
      </td>
      <td className="nowrap">{formatDepth(depth)}</td>
      <td className="nowrap muted">{formatCoordinates(latitude, longitude)}</td>
      <td>{tsunami ? '🌊 так' : 'ні'}</td>
    </tr>
  );
}

export default EarthquakeRow;
