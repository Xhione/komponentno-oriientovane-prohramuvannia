# Лабораторна робота №5 — Zustand, обране, графіки

**Студент:** Олександр Грибан, група ІПЗк-25-1
**Варіант:** Землетруси (`earthquake.usgs.gov`) — графік: розподіл за магнітудою

## Запуск

```bash
npm install
npm run dev
```

## Менеджер стану — Zustand

`src/store/useDashboardStore.js` — єдине джерело істини для глобального стану:

| Частина стану | Дії |
|---|---|
| `filters` | `setFilters`, `resetFilters` |
| `favorites` | `toggleFavorite`, `removeFavorite`, `clearFavorites` |
| `theme` | `toggleTheme` |
| `chartType` | `setChartType` |

- Компоненти читають стан лише через селектори з `src/store/selectors.js` (`selectFilters`, `selectIsFavorite(id)`, …).
- Усі дії повертають нові об'єкти/масиви (імутабельно).
- `persist` зберігає між сесіями обране, тему й тип графіка (фільтри — ні).
- `ThemeContext` і `FiltersContext` з ЛР4 видалено — їхню роль виконує store.

## Що зроблено

- **Обране** — зірочка ☆/★ у кожному рядку таблиці та на сторінці деталей (`FavoriteButton`), віджет «Обране» на головній з переходом на деталі і видаленням, лічильник ★ у шапці.
- **Графік** (Recharts) — `MagnitudeDistributionWidget`: кількість подій у діапазонах магнітуд (< 1, 1–2, …, 7+). Дані — вже відфільтровані події, тож графік реагує на фільтри зі store.
- **Перемикач типу графіка** — стовпчики / лінія / область; вибір зберігається у store (`chartType`).
- **Переюзабельні компоненти** — `Chart` (тип через `props`, не знає про землетруси) і `ChartTypeSwitcher` (`value + onChange`).

## Потік даних

`FilterPanel` → `setFilters` (action) → store → `selectFilters` → `useDebounce` → `useEarthquakes` → KPI / графік / таблиця.
