import { useMemo } from 'react';
import { useFetch } from './useFetch.js';
import { buildEventDetailsUrl, normalizeEarthquakeDetails } from '../api/usgsApi.js';

const NOT_FOUND_STATUSES = [400, 404];

/**
 * Завантажує деталі однієї події за її id.
 * Повертає { data, loading, error, notFound, refetch }.
 */
export function useEarthquakeDetails(eventId) {
  const url = eventId ? buildEventDetailsUrl(eventId) : null;
  const { data: feature, loading, error, refetch } = useFetch(url);

  const data = useMemo(() => (feature ? normalizeEarthquakeDetails(feature) : null), [feature]);
  const notFound = NOT_FOUND_STATUSES.includes(error?.status) || (!loading && !error && feature === null && Boolean(url));

  return { data, loading, error: notFound ? null : error, notFound, refetch };
}
