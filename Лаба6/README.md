# Лабораторна робота №6 — Власна дизайн-система + Storybook

**Студент:** Олександр Грибан, група ІПЗк-25-1
**Варіант:** Землетруси (`earthquake.usgs.gov`)

## Запуск

```bash
npm install
npm run dev          # дашборд
npm run storybook    # документація компонентів на http://localhost:6006
```

## Дизайн-токени — `src/design-system/tokens/tokens.css`

Єдине джерело всіх візуальних констант (CSS-змінні з префіксом `--ds-`):

- **palette** — сирі кольори (`--ds-palette-orange-700` …), компоненти їх напряму не використовують;
- **semantic colors** — `--ds-color-bg`, `surface`, `text`, `text-muted`, `border`, `primary`, `success`, `warning`, `danger`, `accent` …;
- **typography** — розміри `xs…2xl`, насиченість, міжрядковий інтервал;
- **spacing** — шкала 4px (`--ds-space-1…12`), **radius**, **shadow**, **motion**, **sizes** (висота контролів, ширина колонок сітки…).

Темна тема (`:root[data-theme='dark']`) перевизначає лише семантичні токени — компоненти про тему нічого не знають.

## Бібліотека компонентів (atomic design)

```
src/design-system/
├── tokens/      tokens.css, base.css
├── atoms/       Button, IconButton, Badge, Input, Select, Spinner, Switch, Heading, Text, Grid
├── molecules/   Card, FormField, KpiCard, SegmentedControl, StatusMessage, DescriptionList
├── organisms/   DataTable, AppHeader, Chart
└── index.js     публічний API (застосунок імпортує тільки звідси)
```

Кожен компонент — папка `Component.jsx` + `Component.css` + `Component.stories.jsx`. Варіанти задаються через `props`, наприклад:

- `Button` — `variant: primary | secondary | ghost | danger`, `size: sm | md | lg`, `icon`, `disabled`, `as` (напр. `Link`);
- `Badge` — `tone: neutral | primary | success | warning | danger`, `size`;
- `StatusMessage` — `variant: loading | empty | error`, `action`;
- `DataTable` — `columns` (з `render`), `sort` + `onSortChange`, `onRowClick`, `scrollable`;
- `Chart` — `type: bar | line | area`.

Компоненти не прив'язані до даних дашборду — доменні обгортки живуть у застосунку (`MagnitudeBadge`, `FavoriteButton`, конфігурація колонок у `EarthquakeTable`).

## Storybook

Storybook 10 (`@storybook/react-vite` + `@storybook/addon-docs`). 19 компонентів, для кожного є stories з варіантами/станами та автодокументація (`tags: ['autodocs']`). У тулбарі є перемикач теми (світла/темна) — працює через ті самі токени.

## Рефакторинг дашборду

- Головна сторінка і сторінка деталей зібрані лише з компонентів дизайн-системи.
- Старий `index.css` із дубльованими стилями видалено; на рівні застосунку лишився `app.css` (контейнер сторінки, посилання, карта) — теж тільки на токенах.
- Поведінка збережена: фільтри (react-hook-form + debounce), дрілдаун, тема, обране, графік (Zustand).
