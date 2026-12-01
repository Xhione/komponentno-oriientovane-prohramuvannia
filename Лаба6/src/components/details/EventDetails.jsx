import { Card, DescriptionList, Grid, Heading, Text } from '../../design-system/index.js';
import LocationMap from './LocationMap.jsx';
import FavoriteButton from '../favorites/FavoriteButton.jsx';
import MagnitudeBadge from '../MagnitudeBadge.jsx';
import { formatCoordinates, formatDateTime, formatDepth, formatMagnitude, formatNumber } from '../../utils/format.js';
import { getMagnitudeCategory } from '../../utils/magnitude.js';

const ALERT_LABELS = { green: '🟢 зелений', yellow: '🟡 жовтий', orange: '🟠 помаранчевий', red: '🔴 червоний' };

const withUnit = (value, unit, digits = 1) => (value != null ? `${formatNumber(value, digits)} ${unit}` : null);

// Presentational: розширена інформація про подію (поля, яких немає в таблиці).
function EventDetails({ event }) {
  const location = [
    { label: 'Регіон', value: event.region },
    { label: 'Координати', value: formatCoordinates(event.latitude, event.longitude) },
    {
      label: 'Глибина',
      value: `${formatDepth(event.depth)}${event.depthError != null ? ` ± ${formatNumber(event.depthError, 1)} км` : ''}`,
    },
    { label: 'Спосіб визначення глибини', value: event.depthType },
    { label: 'Горизонтальна похибка', value: withUnit(event.horizontalError, 'км') },
  ];

  const parameters = [
    { label: 'Магнітуда / тип', value: `${formatMagnitude(event.magnitude)} (${event.magType})` },
    { label: 'Значущість (sig)', value: event.significance },
    { label: 'Тип події', value: event.eventType },
    { label: 'Статус', value: event.status },
    { label: 'Мережа', value: event.network },
    { label: 'Станцій', value: event.stationsCount },
    { label: 'Азимутальний розрив', value: event.azimuthalGap != null ? `${event.azimuthalGap}°` : null },
  ];

  const impact = [
    { label: 'Цунамі', value: event.tsunami ? '🌊 можливе' : 'ні' },
    { label: 'PAGER alert', value: event.alert && ALERT_LABELS[event.alert] },
    { label: 'Відчули (звітів)', value: event.felt },
    { label: 'Інтенсивність CDI', value: event.cdi },
    { label: 'Інтенсивність MMI', value: event.mmi },
    { label: 'Оновлено', value: formatDateTime(event.updated) },
    {
      label: 'Джерело',
      value: (
        <a href={event.url} target="_blank" rel="noreferrer">
          Сторінка USGS ↗
        </a>
      ),
    },
  ];

  return (
    <Grid direction="column" gap="4">
      <Grid direction="row" gap="4" align="center" justify="between">
        <Grid direction="row" gap="4" align="center">
          <MagnitudeBadge magnitude={event.magnitude} size="lg" />
          <div>
            <Heading level={1}>{event.place}</Heading>
            <Text tone="muted" size="sm">
              {formatDateTime(event.time)} · {getMagnitudeCategory(event.magnitude).label}
            </Text>
          </div>
        </Grid>
        <FavoriteButton event={event} withLabel />
      </Grid>

      <Grid>
        <Card title="📍 Розташування">
          <DescriptionList items={location} />
        </Card>
        <Card title="📈 Параметри події">
          <DescriptionList items={parameters} />
        </Card>
        <Card title="⚠️ Вплив">
          <DescriptionList items={impact} />
        </Card>
        <Card title="🗺️ Епіцентр на карті" fullWidth>
          <LocationMap latitude={event.latitude} longitude={event.longitude} title={event.place} />
        </Card>
      </Grid>
    </Grid>
  );
}

export default EventDetails;
