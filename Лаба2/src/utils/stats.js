import { formatDepth, formatMagnitude } from './format.js';

const HOUR_MS = 60 * 60 * 1000;
const SIGNIFICANT_MAGNITUDE = 4.5;

// Обчислює KPI з реальних даних. Чиста функція: вхід — масив подій, вихід — масив KPI.
export function computeKpis(events, now = Date.now()) {
  const magnitudes = events.map((event) => event.magnitude).filter((mag) => mag != null);
  const depths = events.map((event) => event.depth).filter((depth) => depth != null);

  const strongest = events.reduce(
    (best, event) => (event.magnitude != null && event.magnitude > (best?.magnitude ?? -Infinity) ? event : best),
    null,
  );
  const lastHourCount = events.filter((event) => now - event.time <= HOUR_MS).length;
  const significantCount = magnitudes.filter((mag) => mag >= SIGNIFICANT_MAGNITUDE).length;
  const averageDepth = depths.length ? depths.reduce((sum, depth) => sum + depth, 0) / depths.length : null;
  const tsunamiCount = events.filter((event) => event.tsunami).length;

  return [
    { id: 'count', title: 'Землетрусів за добу', value: String(events.length), change: `+${lastHourCount} за годину` },
    {
      id: 'max-mag',
      title: 'Макс. магнітуда',
      value: formatMagnitude(strongest?.magnitude),
      hint: strongest?.place,
    },
    { id: 'significant', title: `Подій M ≥ ${SIGNIFICANT_MAGNITUDE}`, value: String(significantCount) },
    { id: 'avg-depth', title: 'Середня глибина', value: formatDepth(averageDepth), hint: `цунамі-сигналів: ${tsunamiCount}` },
  ];
}
