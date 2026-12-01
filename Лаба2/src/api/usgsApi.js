// Шар доступу до даних USGS: лише запит і нормалізація, без React.
const FEED_DAY_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson';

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

export async function fetchEarthquakesForDay({ signal } = {}) {
  const response = await fetch(FEED_DAY_URL, { signal });

  if (!response.ok) {
    throw new Error(`USGS повернув помилку ${response.status}`);
  }

  const geojson = await response.json();
  return geojson.features.map(normalizeEarthquake);
}
