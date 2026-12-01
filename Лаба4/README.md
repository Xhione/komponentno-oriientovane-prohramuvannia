# Лабораторна робота №4 — React Router, дрілдаун, Context

**Студент:** Олександр Грибан, група ІПЗк-25-1
**Варіант:** Землетруси (`earthquake.usgs.gov`) — дрілдаун: подія → глибина, координати, регіон

## Запуск

```bash
npm install
npm run dev
```

## Маршрути (React Router v7)

| Шлях | Сторінка |
|---|---|
| `/` | `DashboardPage` — фільтри, KPI, таблиця |
| `/event/:id` | `EventDetailsPage` — деталі події (id з `useParams`) |
| `*` | `NotFoundPage` |

Спільний каркас — `AppLayout` (шапка з `NavLink` і перемикачем теми + `<Outlet/>`).

## Що зроблено

- **Дрілдаун** — клік по рядку таблиці (`useNavigate`) або по назві місця (`<Link>`) → `/event/<id>`.
- **Сторінка деталей** — окремий запит `fdsnws/event/1/query?eventid=<id>`; показує регіон (Flinn-Engdahl з продукту `origin`), координати, глибину ± похибку, спосіб визначення глибини, горизонтальну похибку, тип магнітуди, значущість, статус, мережу, кількість станцій, азимутальний розрив, цунамі, PAGER alert, «відчули», CDI/MMI, час оновлення, посилання на USGS і карту OpenStreetMap. Кнопка «← Назад до дашборду».
- **Неіснуючий id** — USGS повертає 404 → `useEarthquakeDetails` віддає `notFound: true` → повідомлення «Подію … не знайдено».
- **`ThemeContext`** (`src/context/ThemeContext.jsx`) — світла/темна тема на всіх сторінках, ставиться `data-theme` на `<html>`, зберігається в `localStorage`.
- **`FiltersContext`** (`src/context/FiltersContext.jsx`) — активні фільтри; панель фільтрів і сторінка читають їх через `useFilters()`, тож після повернення з деталей фільтри зберігаються.

## Практики

URL як стан (`:id` у маршруті), provider pattern + композиція через `children`, `useContext` замість prop drilling (кастомні хуки `useTheme`/`useFilters` з перевіркою наявності провайдера), `useMemo` для значень контексту.
