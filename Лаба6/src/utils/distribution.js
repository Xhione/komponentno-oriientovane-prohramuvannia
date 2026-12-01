// Межі "кошиків" магнітуди для гістограми.
const MAGNITUDE_BUCKETS = [
  { label: '< 1', min: -Infinity, max: 1 },
  { label: '1–2', min: 1, max: 2 },
  { label: '2–3', min: 2, max: 3 },
  { label: '3–4', min: 3, max: 4 },
  { label: '4–5', min: 4, max: 5 },
  { label: '5–6', min: 5, max: 6 },
  { label: '6–7', min: 6, max: 7 },
  { label: '7+', min: 7, max: Infinity },
];

// Чиста функція: масив подій → [{ range, count }] для графіка.
export function getMagnitudeDistribution(events) {
  return MAGNITUDE_BUCKETS.map(({ label, min, max }) => ({
    range: label,
    count: events.filter(({ magnitude }) => magnitude != null && magnitude >= min && magnitude < max).length,
  }));
}
