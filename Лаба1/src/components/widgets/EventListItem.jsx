import { formatDepth, formatMagnitude, formatTime } from '../../utils/format.js';

function EventListItem({ place, magnitude, depth, time, tsunami }) {
  return (
    <li className="event-item">
      <span className="event-item__mag">{formatMagnitude(magnitude)}</span>
      <div className="event-item__body">
        <span className="event-item__place">{place}</span>
        <span className="event-item__meta">
          {formatTime(time)} · глибина {formatDepth(depth)}
          {tsunami && ' · 🌊 цунамі'}
        </span>
      </div>
    </li>
  );
}

export default EventListItem;
