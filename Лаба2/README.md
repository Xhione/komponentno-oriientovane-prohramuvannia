# Лабораторна робота №2 — Дані з API, таблиця, сортування

**Студент:** Олександр Грибан, група ІПЗк-25-1
**Варіант:** Землетруси (`earthquake.usgs.gov`)

## Запуск

```bash
npm install
npm run dev
```

## Що зроблено

| Завдання | Де |
|---|---|
| Завантаження при монтуванні через `useEffect`, дані у `useState` | `src/containers/EarthquakeDashboardContainer.jsx` |
| Стани loading / error (з кнопкою «Спробувати ще раз») / empty | `src/components/status/*` |
| Таблиця: час, місце, магнітуда (+тип), глибина, координати, цунамі | `src/components/table/EarthquakeTable.jsx`, `EarthquakeRow.jsx` |
| Сортування за часом, місцем, магнітудою, глибиною з перемиканням напрямку | `src/utils/sort.js`, `SortableEarthquakeTable.jsx` |
| Живі KPI: к-ть за добу, макс. магнітуда, к-ть M ≥ 4.5, середня глибина | `src/utils/stats.js` |

Джерело даних: `https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson` (усі події за останні 24 год).

## Структура

```
src/
├── api/usgsApi.js                  # запит + нормалізація GeoJSON → плаский об'єкт (без React)
├── containers/
│   └── EarthquakeDashboardContainer.jsx   # container: useEffect, стани, вибір що показати
├── components/
│   ├── layout/ (DashboardLayout, Widget)
│   ├── widgets/ (KpiCard, KpiRow, Toggle, ThemedSection)
│   ├── table/  (SortableEarthquakeTable, EarthquakeTable, EarthquakeRow, SortableHeader)
│   └── status/ (Loader, ErrorMessage, EmptyState)
└── utils/ (format, magnitude, sort, stats)
```

## Практики

- **Ізоляція side-effects** — запит лише у `useEffect`, з `AbortController` для скасування при розмонтуванні.
- **Container / presentational** — контейнер знає про API і стани, таблиця й KPI-картки лише відображають `props`.
- **Derived state** — `sortEvents()` повертає новий масив (`[...events].sort(...)`), оригінал не мутується; стан сортування — `{ field, direction }`, оновлюється імутабельно (`getNextSort`).
- **`key`** — рядки таблиці мають `key={event.id}` (id події USGS).
