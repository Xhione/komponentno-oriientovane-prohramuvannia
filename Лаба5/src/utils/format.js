const dateTimeFormatter = new Intl.DateTimeFormat('uk-UA', {
  day: '2-digit',
  month: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
});

const isNumber = (value) => typeof value === 'number' && Number.isFinite(value);

export const formatTime = (timestamp) => dateTimeFormatter.format(new Date(timestamp));

export const formatMagnitude = (magnitude) => (isNumber(magnitude) ? `M ${magnitude.toFixed(1)}` : '—');

export const formatDepth = (depthKm) => (isNumber(depthKm) ? `${depthKm.toFixed(1)} км` : '—');

export const formatCoordinates = (latitude, longitude) => {
  const lat = `${Math.abs(latitude).toFixed(2)}° ${latitude >= 0 ? 'пн. ш.' : 'пд. ш.'}`;
  const lon = `${Math.abs(longitude).toFixed(2)}° ${longitude >= 0 ? 'сх. д.' : 'зх. д.'}`;
  return `${lat}, ${lon}`;
};

const fullDateTimeFormatter = new Intl.DateTimeFormat('uk-UA', {
  dateStyle: 'long',
  timeStyle: 'medium',
});

export const formatDateTime = (timestamp) => (timestamp ? fullDateTimeFormatter.format(new Date(timestamp)) : '—');

export const formatNumber = (value, digits = 0) => (isNumber(value) ? value.toFixed(digits) : '—');
