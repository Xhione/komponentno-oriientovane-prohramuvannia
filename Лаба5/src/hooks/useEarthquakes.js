import { useMemo } from 'react';
import { useFetch } from './useFetch.js';
import { buildEarthquakesUrl, parseEarthquakes } from '../api/usgsApi.js';

/**
 * Доменний хук: композиція useFetch + перетворення даних USGS + пошук за назвою місця.
 * Приймає об'єкт фільтрів, повертає { data, loading, error, refetch }.
 */
export function useEarthquakes({ search, period, minMagnitude, limit }) {
  // URL перераховується лише при зміні серверних параметрів (а не на кожен рендер).
  const url = useMemo(
    () => buildEarthquakesUrl({ period, minMagnitude, limit }),
    [period, minMagnitude, limit],
  );
  const { data: geojson, loading, error, refetch } = useFetch(url);

  const earthquakes = useMemo(() => parseEarthquakes(geojson), [geojson]);

  // USGS API не підтримує текстовий пошук — фільтруємо за місцем на клієнті (похідні дані).
  const data = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return earthquakes;
    return earthquakes.filter((event) => event.place.toLowerCase().includes(query));
  }, [earthquakes, search]);

  return { data, loading, error, refetch };
}
