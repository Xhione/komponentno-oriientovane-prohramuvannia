// Класифікація землетрусів за магнітудою (спрощена шкала) + тон бейджа дизайн-системи.
export const MAGNITUDE_CATEGORIES = [
  { value: 'micro', label: 'Мікро (< 2)', min: -Infinity, max: 2, tone: 'neutral' },
  { value: 'minor', label: 'Слабкі (2–4)', min: 2, max: 4, tone: 'success' },
  { value: 'light', label: 'Легкі (4–5)', min: 4, max: 5, tone: 'warning' },
  { value: 'moderate', label: 'Помірні (5–6)', min: 5, max: 6, tone: 'primary' },
  { value: 'strong', label: 'Сильні (≥ 6)', min: 6, max: Infinity, tone: 'danger' },
];

export function getMagnitudeCategory(magnitude) {
  return (
    MAGNITUDE_CATEGORIES.find(({ min, max }) => magnitude >= min && magnitude < max) ?? MAGNITUDE_CATEGORIES[0]
  );
}
