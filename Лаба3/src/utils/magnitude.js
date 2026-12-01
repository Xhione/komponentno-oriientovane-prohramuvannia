// Класифікація землетрусів за магнітудою (спрощена шкала).
export const MAGNITUDE_CATEGORIES = [
  { value: 'micro', label: 'Мікро (< 2)', min: -Infinity, max: 2 },
  { value: 'minor', label: 'Слабкі (2–4)', min: 2, max: 4 },
  { value: 'light', label: 'Легкі (4–5)', min: 4, max: 5 },
  { value: 'moderate', label: 'Помірні (5–6)', min: 5, max: 6 },
  { value: 'strong', label: 'Сильні (≥ 6)', min: 6, max: Infinity },
];

export const ALL_CATEGORIES = 'all';

export function getMagnitudeCategory(magnitude) {
  const category = MAGNITUDE_CATEGORIES.find(
    ({ min, max }) => magnitude >= min && magnitude < max,
  );
  return category?.value ?? 'micro';
}
