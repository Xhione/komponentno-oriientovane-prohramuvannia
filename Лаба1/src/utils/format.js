const dateTimeFormatter = new Intl.DateTimeFormat('uk-UA', {
  day: '2-digit',
  month: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
});

export const formatTime = (timestamp) => dateTimeFormatter.format(new Date(timestamp));

export const formatMagnitude = (magnitude) => `M ${magnitude.toFixed(1)}`;

export const formatDepth = (depthKm) => `${depthKm.toFixed(1)} км`;
