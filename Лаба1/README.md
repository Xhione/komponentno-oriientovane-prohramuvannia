# Лабораторна робота №1 — Simple dashboard widgets

**Студент:** Олександр Грибан, група ІПЗк-25-1
**Варіант:** Землетруси (`earthquake.usgs.gov`) — KPI: к-ть за добу, макс. магнітуда; таблиця подій; графік розподілу за магнітудою; дрілдаун: подія → глибина, координати, регіон.

## Запуск

```bash
npm install
npm run dev
```

## Структура

```
src/
├── App.jsx                       # збирає layout із віджетів
├── main.jsx
├── index.css
├── data/mockEarthquakes.js       # mock-дані у форматі майбутніх даних USGS
├── utils/
│   ├── format.js                 # форматування часу, магнітуди, глибини
│   └── magnitude.js              # категорії магнітуд
└── components/
    ├── layout/
    │   ├── DashboardLayout.jsx   # шапка + сітка (children)
    │   └── Widget.jsx            # картка-обгортка віджета (children)
    └── widgets/
        ├── KpiCard.jsx           # 1. KPI-картка (presentational, 4 екземпляри)
        ├── Counter.jsx           # 2. Степпер (+ / − / скинути, useState)
        ├── Toggle.jsx            # 3. Контрольований перемикач
        ├── ThemedSection.jsx     # 3. Секція зі світлою/темною темою (стан + умовний рендеринг)
        ├── FilteredList.jsx      # 4. Список із фільтром (стан категорії піднято сюди)
        ├── CategorySelect.jsx    #    контрольований select
        └── EventListItem.jsx     #    елемент списку
```

## Які практики застосовано

- **Декомпозиція / single responsibility** — кожен віджет в окремому файлі, layout зібраний із них.
- **props як контракт** — `KpiCard` перевикористовується 4 рази з різними `props`, `Counter` — 2 рази з різними межами/кроком.
- **Композиція через `children`** — `DashboardLayout`, `Widget`, `ThemedSection`.
- **Локальний стан** — `Counter` (число), `ThemedSection` (тема секції), `FilteredList` (категорія).
- **Lifting state up** — стан категорії живе у `FilteredList` — спільному батьку `CategorySelect` і списку.
- **Controlled inputs** — `Toggle` і `CategorySelect` отримують `value/checked` + `onChange`.
- **Імутабельність** — оновлення через функціональні `setValue(prev => …)`, фільтрація — похідний масив через `filter`.
- **`key`** — усі списки рендеряться з унікальним `id`.
