// Mock-дані, що імітують структуру майбутніх даних USGS (GeoJSON feature → плаский об'єкт).
// На ЛР2 цей файл буде замінено на реальний запит до earthquake.usgs.gov.

export const MOCK_KPIS = [
  { id: 'count', title: 'Землетрусів за добу', value: '247', change: '+3.2%' },
  { id: 'max-mag', title: 'Макс. магнітуда', value: 'M 6.1', change: '+0.8' },
  { id: 'avg-depth', title: 'Середня глибина', value: '18.4 км', change: '−1.5%' },
  { id: 'tsunami', title: 'Попередження про цунамі', value: '1', change: '0' },
];

export const MOCK_EARTHQUAKES = [
  { id: 'ak0251a', place: '45 km NW of Anchorage, Alaska', magnitude: 3.4, depth: 35.2, time: 1764590400000, tsunami: false },
  { id: 'us7000p1', place: 'Kermadec Islands, New Zealand', magnitude: 6.1, depth: 10.0, time: 1764586800000, tsunami: true },
  { id: 'nc7311b', place: '5 km N of The Geysers, CA', magnitude: 1.2, depth: 2.1, time: 1764583200000, tsunami: false },
  { id: 'us7000p2', place: '120 km S of Tokyo, Japan', magnitude: 4.8, depth: 54.6, time: 1764579600000, tsunami: false },
  { id: 'hv7442c', place: '8 km SW of Volcano, Hawaii', magnitude: 2.6, depth: 1.9, time: 1764576000000, tsunami: false },
  { id: 'us7000p3', place: 'Southern Sumatra, Indonesia', magnitude: 5.3, depth: 98.0, time: 1764572400000, tsunami: false },
  { id: 'ci4012d', place: '12 km E of Ridgecrest, CA', magnitude: 0.9, depth: 6.4, time: 1764568800000, tsunami: false },
  { id: 'us7000p4', place: 'Central Chile', magnitude: 4.1, depth: 30.5, time: 1764565200000, tsunami: false },
  { id: 'tx2026e', place: '12 km SW of Jal, New Mexico', magnitude: 2.8, depth: 7.3, time: 1764561600000, tsunami: false },
  { id: 'us7000p5', place: 'Fiji region', magnitude: 5.7, depth: 560.2, time: 1764558000000, tsunami: false },
];
