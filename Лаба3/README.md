# Лабораторна робота №3 — Форми та custom hooks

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
| Контрольована форма (react-hook-form, 4 поля): пошук за місцем, мін. магнітуда, період, ліміт | `src/components/filters/FilterPanel.jsx` |
| `useDebounce(value, delay)` — затримка 400 мс | `src/hooks/useDebounce.js` |
| `useFetch(url)` → `{ data, loading, error, refetch }` | `src/hooks/useFetch.js` |
| `useEarthquakes(filters)` — композиція `useFetch` + нормалізація + пошук | `src/hooks/useEarthquakes.js` |
| Інтеграція: форма → стан → debounce → хук → таблиця і KPI | `src/containers/EarthquakeDashboardContainer.jsx` |
| Кнопка «Скинути фільтри» (`reset(DEFAULT_FILTERS)`) | `FilterPanel.jsx` |

Запит іде до FDSN Event Web Service:
`https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&orderby=time&starttime=…&minmagnitude=…&limit=…`.
USGS не підтримує текстовий пошук, тому пошук за назвою місця виконується на клієнті як похідні дані (теж після debounce).

## Практики

- **Controlled components** — кожне поле рендериться через `<Controller>`: `value={field.value}`, `onChange={field.onChange}`; `TextField`/`SelectField` — презентаційні компоненти з контрактом `value + onChange`.
- **Single source of truth** — стан фільтрів у контейнері, форма повідомляє про зміни через підписку `watch(...)`.
- **Custom hooks** — `useDebounce` і `useFetch` не знають про землетруси, їх можна перевикористати; контейнер не містить `fetch` чи `setTimeout`.
- **Композиція хуків** — `useEarthquakes` = `useMemo(buildUrl)` + `useFetch` + `useMemo(parse/filter)`.
- Попередні дані показуються під час оновлення (індикатор «оновлення…»), повний лоадер — лише при першому завантаженні.
