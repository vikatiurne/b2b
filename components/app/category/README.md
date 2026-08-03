# Category Components

Цей розділ містить компоненти для відображення категорій продуктів.

## Структура

```
components/app/category/
├── index.ts                    # Експорти всіх view компонентів
├── loading.tsx                 # Skeleton loader для category pages
├── error.tsx                   # Error boundary для category pages
├── layout/
│   └── page-container.tsx      # Контейнер для сторінок категорій
├── pvc/
│   ├── pvc-view.tsx            # Головний компонент PVC категорії
│   ├── pvc-tabs.tsx            # Таби для PVC (82/76/60)
│   ├── softline-82.tsx         # Softline 82 контент
│   ├── characteristics-section.tsx  # Технічні характеристики
│   └── ...
├── alum/
│   └── alum-view.tsx
└── wood/
    └── wood-view.tsx
```

## Використання

```tsx
import { PvcView } from "@/components/app/category";

<PvcView 
  category={categoryData}
  lang="ua"
  softline82={softline82Data}
  t={dict.pvc}
/>
```

## Оптимізації

- **React.memo**: `Softline82` компонент обгорнутий в `React.memo` для запобігання зайвих рендерів
- **Lazy loading**: Сторінки категорій використовують Next.js dynamic imports
- **Caching**: Дані кешуються через ISR (Incremental Static Regeneration)
- **Error handling**: Вбудовані error boundaries для кращого UX

## Типи

```typescript
interface PvcViewProps {
  category: CategoryItem;
  lang: Locale;
  softline82: Softline82Item;
  t: PvcDictionary;
}