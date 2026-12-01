import { formatCoordinates, formatDepth, formatMagnitude, formatTime } from '../../utils/format.js';
import { getMagnitudeCategory } from '../../utils/magnitude.js';

function EarthquakeRow({ event }) {
  const { time, place, magnitude, magType, depth, latitude, longitude, tsunami } = event;

  return (
    <tr>
      <td className="nowrap">{formatTime(time)}</td>
      <td>{place}</td>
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
