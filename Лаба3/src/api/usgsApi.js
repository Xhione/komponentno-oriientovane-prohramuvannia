// Шар доступу до даних USGS: формування URL і нормалізація відповіді, без React.
import { PERIOD_OPTIONS } from '../constants/filters.js';

const FDSN_QUERY_URL = 'https://earthquake.usgs.gov/fdsnws/event/1/query';
const HOUR_MS = 60 * 60 * 1000;

// GeoJSON Feature → плаский об'єкт, з яким зручно працювати у компонентах.
export function normalizeEarthquake(feature) {
  const { id, properties, geometry } = feature;
  const [longitude, latitude, depth] = geometry.coordinates;

  return {
    id,
    place: properties.place ?? 'Невідоме місце',
    magnitude: properties.mag,
    magType: properties.magType,
    depth,
    latitude,
    longitude,
    time: properties.time,
    tsunami: properties.tsunami === 1,
    significance: properties.sig,
    status: properties.status,
    url: properties.url,
  };
}

export function parseEarthquakes(geojson) {
  return geojson?.features?.map(normalizeEarthquake) ?? [];
}

// Параметри фільтрів → URL запиту до FDSN Event Web Service.
export function buildEarthquakesUrl({ period, minMagnitude, limit }, now = Date.now()) {
  const hours = PERIOD_OPTIONS.find((option) => option.value === period)?.hours ?? 24;
  const params = new URLSearchParams({
    format: 'geojson',
    orderby: 'time',
    starttime: new Date(now - hours * HOUR_MS).toISOString(),
    limit,
  });
  if (minMagnitude !== '') params.set('minmagnitude', minMagnitude);

  return `${FDSN_QUERY_URL}?${params}`;
}
