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

export const buildEventDetailsUrl = (eventId) =>
  `${FDSN_QUERY_URL}?${new URLSearchParams({ eventid: eventId, format: 'geojson' })}`;

const toNumber = (value) => (value == null || value === '' ? null : Number(value));

// Регіон: Flinn-Engdahl назва з продукту origin, інакше — частина `place` після коми.
function extractRegion(place, originProps) {
  if (originProps?.title) return originProps.title;
  if (!place) return null;
  const parts = place.split(', ');
  return parts[parts.length - 1];
}

// Детальна відповідь USGS (один Feature з products) → розширений об'єкт події.
export function normalizeEarthquakeDetails(feature) {
  const base = normalizeEarthquake(feature);
  const { properties } = feature;
  const origin = properties.products?.origin?.[0]?.properties;

  return {
    ...base,
    title: properties.title,
    region: extractRegion(properties.place, origin),
    updated: properties.updated,
    network: properties.net?.toUpperCase(),
    felt: properties.felt,
    cdi: properties.cdi,
    mmi: properties.mmi,
    alert: properties.alert,
    stationsCount: properties.nst ?? toNumber(origin?.['num-stations-used']),
    azimuthalGap: properties.gap,
    minDistance: properties.dmin,
    rms: properties.rms,
    depthType: origin?.['depth-type'] ?? null,
    depthError: toNumber(origin?.['vertical-error']),
    horizontalError: toNumber(origin?.['horizontal-error']),
    eventType: properties.type,
  };
}
