import DetailItem from './DetailItem.jsx';
import LocationMap from './LocationMap.jsx';
import Widget from '../layout/Widget.jsx';
import FavoriteButton from '../favorites/FavoriteButton.jsx';
import { formatCoordinates, formatDateTime, formatDepth, formatMagnitude, formatNumber } from '../../utils/format.js';
import { MAGNITUDE_CATEGORIES, getMagnitudeCategory } from '../../utils/magnitude.js';

const ALERT_LABELS = { green: '🟢 зелений', yellow: '🟡 жовтий', orange: '🟠 помаранчевий', red: '🔴 червоний' };

// Presentational: розширена інформація про подію (поля, яких немає в таблиці).
function EventDetails({ event }) {
  const category = getMagnitudeCategory(event.magnitude);
  const categoryLabel = MAGNITUDE_CATEGORIES.find((item) => item.value === category)?.label;

  return (
    <div className="details">
      <header className="details__header">
        <span className={`mag-badge mag-badge--${category} details__mag`}>{formatMagnitude(event.magnitude)}</span>
        <div>
          <h1 className="details__title">{event.place}</h1>
          <p className="muted">
            {formatDateTime(event.time)} · {categoryLabel}
          </p>
        </div>
        <FavoriteButton event={event} withLabel />
      </header>

      <div className="dashboard__grid">
        <Widget title="📍 Розташування">
          <dl className="detail-list">
            <DetailItem label="Регіон">{event.region}</DetailItem>
            <DetailItem label="Координати">{formatCoordinates(event.latitude, event.longitude)}</DetailItem>
            <DetailItem label="Глибина">
              {formatDepth(event.depth)}
              {event.depthError != null && ` ± ${formatNumber(event.depthError, 1)} км`}
            </DetailItem>
            <DetailItem label="Спосіб визначення глибини">{event.depthType}</DetailItem>
            <DetailItem label="Горизонтальна похибка">
              {event.horizontalError != null && `${formatNumber(event.horizontalError, 1)} км`}
            </DetailItem>
          </dl>
        </Widget>

        <Widget title="📈 Параметри події">
          <dl className="detail-list">
            <DetailItem label="Магнітуда / тип">
              {formatMagnitude(event.magnitude)} ({event.magType})
            </DetailItem>
            <DetailItem label="Значущість (sig)">{event.significance}</DetailItem>
            <DetailItem label="Тип події">{event.eventType}</DetailItem>
            <DetailItem label="Статус">{event.status}</DetailItem>
            <DetailItem label="Мережа">{event.network}</DetailItem>
            <DetailItem label="Станцій / азимутальний розрив">
              {event.stationsCount ?? '—'} / {event.azimuthalGap != null ? `${event.azimuthalGap}°` : '—'}
            </DetailItem>
          </dl>
        </Widget>

        <Widget title="⚠️ Вплив">
          <dl className="detail-list">
            <DetailItem label="Цунамі">{event.tsunami ? '🌊 можливе' : 'ні'}</DetailItem>
            <DetailItem label="PAGER alert">{event.alert && ALERT_LABELS[event.alert]}</DetailItem>
            <DetailItem label="Відчули (звітів)">{event.felt}</DetailItem>
            <DetailItem label="Інтенсивність CDI / MMI">
              {event.cdi ?? '—'} / {event.mmi ?? '—'}
            </DetailItem>
            <DetailItem label="Оновлено">{formatDateTime(event.updated)}</DetailItem>
            <DetailItem label="Джерело">
              <a href={event.url} target="_blank" rel="noreferrer">
                Сторінка USGS ↗
              </a>
            </DetailItem>
          </dl>
        </Widget>

        <Widget title="🗺️ Епіцентр на карті" wide>
          <LocationMap latitude={event.latitude} longitude={event.longitude} title={event.place} />
        </Widget>
      </div>
    </div>
  );
}

export default EventDetails;
