# Інструкція з розробки проекту B2B

Цей документ містить детальні інструкції з додавання нових розділів та внесення змін в існуючі компоненти проекту.

## Зміст
1. [Структура проекту](#структура-проекту)
2. [Додавання нової сторінки](#додавання-нової-сторінки)
3. [Додавання нової категорії продуктів](#додавання-нової-категорії-продуктів)
4. [Додавання нового типу контенту в Sanity](#додавання-нового-типу-контенту-в-sanity)
5. [Додавання перекладів](#додавання-перекладів)
6. [Модифікація існуючих сторінок](#модифікація-існуючих-сторінок)
7. [Робота з компонентами](#робота-з-компонентами)
8. [Важливі примітки](#важливі-примітки)

---

## Структура проекту

### Технології
- **Framework**: Next.js 16.1.0 (App Router)
- **CMS**: Sanity v4
- **Стилі**: Tailwind CSS v4 + styled-components
- **Мова**: TypeScript
- **Інтернаціоналізація**: Власна реалізація з JSON-словарями

### Основні папки
```
app/
├── [lang]/                    # Всі сторінки з підтримкою мов
│   ├── layout.tsx            # Кореневий layout з Header
│   ├── page.tsx              # Головна сторінка
│   ├── dictionaries.ts       # Типи та функції для перекладів
│   ├── products/             # Сторінки продуктів
│   │   └── [category]/       # Динамичний маршрут для категорій
│   ├── certificates/         # Сторінка сертифікатів
│   ├── objects/              # Сторінка об'єктів
│   └── contacts/             # Сторінка контактів
├── studio/                   # Sanity Studio
└── globals.css

components/
├── layout/                   # Layout компоненти (header, navbar)
├── app/                      # Компоненти сторінок
│   ├── category/             # Компоненти категорій продуктів
│   │   ├── index.ts         # Експорт всіх view
│   │   ├── alum/            # Алюмінієві системи
│   │   ├── pvc/             # ПВХ системи
│   │   └── wood/            # Дерев'яні системи
│   └── page-container.tsx   # Контейнер для сторінок
└── ui/                       # Базові UI компоненти (shadcn/ui)

sanity/
├── schemaTypes/              # Схеми Sanity
│   ├── index.ts             # Реєстрація всіх схем
│   ├── category.ts          # Схема категорій
│   ├── certificate.ts       # Схема сертифікатів
│   └── softline-82.ts       # Схема для Softline 82
├── lib/
│   ├── client.ts            # Sanity клієнт
│   ├── queries.ts           # GROQ запити
│   └── image.ts             # Обробка зображень
└── structure.ts             # Структура Sanity Studio

lib/
└── dictionaries/            # JSON файли з перекладами
    ├── ua.json
    ├── en.json
    ├── de.json
    └── pl.json

types/                       # TypeScript типи
├── shared/
│   ├── locale.ts
│   └── sanity.ts
└── queries/
    ├── categories.ts
    └── softline82.ts
```

---

## Додавання нової сторінки

### Крок 1: Створіть папку та файл сторінки

```bash
# Приклад: додавання сторінки "Про нас"
mkdir -p app/[lang]/about
touch app/[lang]/about/page.tsx
```

### Крок 2: Створіть компонент сторінки

**app/[lang]/about/page.tsx:**
```typescript
import { getDictionary, Locale } from "../dictionaries";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-black">
      <main className="text-center">
        <h1 className="text-3xl font-bold uppercase tracking-tighter text-primary">
          {dict.about?.title || "Про нас"}
        </h1>
        <p className="mt-2 text-slate-500">
          {dict.about?.description || ""}
        </p>
      </main>
    </div>
  );
}
```

### Крок 3: Додайте переклади

Відредагуйте всі JSON файли в `lib/dictionaries/`:

**lib/dictionaries/ua.json:**
```json
{
  "nav": {
    "home": "Головна",
    "about": "Про нас",
    ...
  },
  "about": {
    "title": "Про нас",
    "description": "Опис компанії..."
  }
}
```

Повторіть для `en.json`, `de.json`, `pl.json`.

### Крок 4: Додайте посилання в навігацію

Відредагуйте `components/layout/navbar/desktop-menu.tsx` та `mobile-menu.tsx`:

```typescript
import Link from "next/link";
import { getDictionary } from "@/app/[lang]/dictionaries";

// Додайте пункт меню
<Link href={`/${lang}/about`} className="...">
  {dict.nav.about}
</Link>
```

### Крок 5: Оновіть статичні параметри (опціонально)

Якщо сторінка має динамічні сегменти, додайте `generateStaticParams`:

```typescript
export async function generateStaticParams() {
  return [{ lang: 'ua' }, { lang: 'en' }, { lang: 'de' }, { lang: 'pl' }];
}
```

---

## Додавання нової категорії продуктів

### Крок 1: Додайте systemId в Sanity схему

**sanity/schemaTypes/category.ts:**
```typescript
defineField({
  name: "systemId",
  title: "Системний ідентифікатор",
  type: "string",
  options: {
    list: [
      { title: "ПВХ системи", value: "pvc" },
      { title: "Алюмінієві системи", value: "alum" },
      { title: "Дерев'яні системи", value: "wood" },
      { title: "Нова категорія", value: "new-category" }, // ДОДАТИ
    ],
  },
  validation: (Rule) => Rule.required(),
}),
```

### Крок 2: Створіть компонент view

Створіть папку та файл:

```bash
mkdir -p components/app/category/new-category
touch components/app/category/new-category/new-category-view.tsx
```

**components/app/category/new-category/new-category-view.tsx:**
```typescript
import { CategoryItem } from "@/types/queries/categories";
import { Locale } from "@/app/[lang]/dictionaries";

interface NewCategoryViewProps {
  category: CategoryItem;
  lang: Locale;
  categoryDict: any; // або визначіть тип
}

export default function NewCategoryView({
  category,
  lang,
  categoryDict
}: NewCategoryViewProps) {
  // Виберіть заголовок відповідно до мови
  const title = lang === "ua" ? category.title :
                lang === "en" ? category.title_en :
                lang === "de" ? category.title_de :
                category.title_pl;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">{title}</h1>
      {/* Ваш контент тут */}
    </div>
  );
}
```

### Крок 3: Експортуйте компонент

**components/app/category/index.ts:**
```typescript
export * from "./alum/alum-view";
export * from "./pvc/pvc-view";
export * from "./wood/wood-view";
export * from "./new-category/new-category-view"; // ДОДАТИ
```

### Крок 4: Додайте обробку в CategoryPage

**app/[lang]/products/[category]/page.tsx:**
```typescript
const ALLOWED_CATEGORIES = ["pvc", "alum", "wood", "new-category"]; // ДОДАТИ

// В switch додайте новий case:
switch (categoryData.systemId) {
  case "pvc":
    return <PvcView category={categoryData} lang={lang as Locale} t={dict.pvc} softline82={softline82Data}/>;
  case "alum":
    return <AlumView category={categoryData} categoryDict={dict.alum} />;
  case "wood":
    return <WoodView category={categoryData} categoryDict={dict.wood} />;
  case "new-category": // ДОДАТИ
    return <NewCategoryView category={categoryData} lang={lang as Locale} categoryDict={dict.newCategory} />;
  default:
    notFound();
}
```

### Крок 5: Додайте переклади

**lib/dictionaries/ua.json:**
```json
{
  "newCategory": {
    "title": "Нова категорія",
    "description": "Опис категорії"
  }
}
```

Повторіть для інших мов.

### Крок 6: Оновіть типи (опціонально)

Якщо потрібно, створіть новий тип в `types/queries/`:

**types/queries/new-category.ts:**
```typescript
export interface NewCategoryItem {
  _id: string;
  title: string;
  title_en: string;
  title_de: string;
  title_pl: string;
  systemId: string;
  slug: {
    current: string;
  };
  order?: number;
  // інші поля з Sanity
}
```

---

## Додавання нового типу контенту в Sanity

### Крок 1: Створіть схему

**sanity/schemaTypes/new-type.ts:**
```typescript
import { defineField, defineType } from "sanity";

export const newTypeSchema = defineType({
  name: "newType",
  title: "Новий тип контенту",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Назва (UA)",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title_en",
      title: "Назва (EN)",
      type: "string",
    }),
    defineField({
      name: "title_de",
      title: "Назва (DE)",
      type: "string",
    }),
    defineField({
      name: "title_pl",
      title: "Назва (PL)",
      type: "string",
    }),
    defineField({
      name: "slug",
      title: "URL шлях (Slug)",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "Зображення",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "order",
      title: "Порядок сортування",
      type: "number",
    }),
  ],

  preview: {
    select: {
      title: "title",
      media: "image",
    },
  },
});
```

### Крок 2: Зареєструйте схему

**sanity/schemaTypes/index.ts:**
```typescript
import { type SchemaTypeDefinition } from 'sanity'
import { categorySchema } from './category'
import certificate from './certificate'
import { softline82Schema } from './softline-82'
import { newTypeSchema } from './new-type' // ДОДАТИ

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [categorySchema, softline82Schema, certificate, newTypeSchema], // ДОДАТИ
}
```

### Крок 3: Створіть GROQ запит

**sanity/lib/queries.ts:**
```typescript
export const newTypeQuery = groq`*[_type == "newType"] | order(order asc) {
  _id,
  title,
  title_en,
  title_de,
  title_pl,
  slug,
  image,
  order
}`;
```

### Крок 4: Створіть TypeScript тип

**types/queries/new-type.ts:**
```typescript
export interface NewTypeItem {
  _id: string;
  title: string;
  title_en: string;
  title_de: string;
  title_pl: string;
  slug: {
    current: string;
  };
  image?: {
    asset: {
      _ref: string;
      _type: string;
    };
  };
  order?: number;
}
```

### Крок 5: Створіть сторінку для відображення

```bash
mkdir -p app/[lang]/new-type
touch app/[lang]/new-type/page.tsx
```

**app/[lang]/new-type/page.tsx:**
```typescript
import { client } from "@/sanity/lib/client";
import { newTypeQuery } from "@/sanity/lib/queries";
import { NewTypeItem } from "@/types/queries/new-type";
import { getDictionary, Locale } from "../dictionaries";

export default async function NewTypePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const [data, dict] = await Promise.all([
    client.fetch<NewTypeItem[]>(newTypeQuery),
    getDictionary(lang as Locale),
  ]);

  const title = lang === "ua" ? data[0]?.title :
                lang === "en" ? data[0]?.title_en :
                lang === "de" ? data[0]?.title_de :
                data[0]?.title_pl;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">{title}</h1>
      {/* Відображення контенту */}
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'ua' }, { lang: 'en' }, { lang: 'de' }, { lang: 'pl' }];
}
```

---

## Додавання перекладів

### Крок 1: Відредагуйте словники

Всі тексти для інтерфейсу зберігаються в JSON файлах:

**lib/dictionaries/ua.json** (українська):
```json
{
  "nav": {
    "home": "Головна",
    "products": "Продукція",
    ...
  },
  "pageName": {
    "key": "Значення українською"
  }
}
```

**lib/dictionaries/en.json** (англійська):
```json
{
  "nav": {
    "home": "Home",
    "products": "Products",
    ...
  },
  "pageName": {
    "key": "English value"
  }
}
```

**lib/dictionaries/de.json** (німецька):
```json
{
  "nav": {
    "home": "Startseite",
    "products": "Produkte",
    ...
  },
  "pageName": {
    "key": "Deutscher Wert"
  }
}
```

**lib/dictionaries/pl.json** (польська):
```json
{
  "nav": {
    "home": "Strona główna",
    "products": "Produkty",
    ...
  },
  "pageName": {
    "key": "Wartość polska"
  }
}
```

### Крок 2: Використання в компонентах

```typescript
import { getDictionary, Locale } from "@/app/[lang]/dictionaries";

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return <h1>{dict.pageName.key}</h1>;
}
```

### Важливо!
- Завжди додавайте переклад для ВСІХ 4 мов
- Використовуйте вкладені об'єкти для організації
- Зберігайте структуру однакову в усіх файлах

---

## Модифікація існуючих сторінок

### Приклад: Додавання нового блоку на головну сторінку

**app/[lang]/page.tsx:**
```typescript
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-black">
      <main className="text-center">
        <h1 className="text-3xl font-bold uppercase tracking-tighter text-primary">
          {dict.home?.title || "HOME"}
        </h1>
        
        {/* НОВИЙ БЛОК */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold mb-4">
            {dict.home?.featuresTitle || "Наші переваги"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Картки переваг */}
          </div>
        </section>
      </main>
    </div>
  );
}
```

### Додайте переклади для нового блоку

**lib/dictionaries/ua.json:**
```json
{
  "home": {
    "title": "Головна",
    "featuresTitle": "Наші переваги",
    "feature1": "Якість",
    "feature2": "Надійність",
    "feature3": "Досвід"
  }
}
```

---

## Робота з компонентами

### Структура компонента

```typescript
// components/app/example/example-component.tsx
import { CategoryItem } from "@/types/queries/categories";
import { Locale } from "@/app/[lang]/dictionaries";

// 1. Визначте Props інтерфейс
interface ExampleComponentProps {
  category: CategoryItem;
  lang: Locale;
  someData?: string; // опціональний проп
}

// 2. Створіть компонент
export default function ExampleComponent({
  category,
  lang,
  someData = "default value"
}: ExampleComponentProps) {
  // 3. Логіка компонента
  
  // 4. Вибір тексту відповідно до мови
  const title = lang === "ua" ? category.title :
                lang === "en" ? category.title_en :
                lang === "de" ? category.title_de :
                category.title_pl;

  // 5. Поверніть JSX
  return (
    <div className="container mx-auto px-4">
      <h1>{title}</h1>
    </div>
  );
}
```

### Експорт компонента

**components/app/example/index.ts:**
```typescript
export { default as ExampleComponent } from "./example-component";
```

Або в існуючому файлі:
```typescript
export { default } from "./example-component";
```

### Використання в сторінці

```typescript
import ExampleComponent from "@/components/app/example/example-component";

export default async function Page({ params }) {
  const { lang } = await params;
  
  return (
    <ExampleComponent 
      category={categoryData} 
      lang={lang as Locale}
      someData="value"
    />
  );
}
```

---

## Важливі примітки

### 1. Мови проєкту
Проєкт підтримує 4 мови:
- **ua** - українська
- **en** - англійська
- **de** - німецька
- **pl** - польська

Завжди додавайте переклади для всіх мов!

### 2. Роутинг
- Всі роути знаходяться в `app/[lang]/`
- `[lang]` - динамічний сегмент для мови
- `[category]` - динамічний сегмент для категорій
- Middleware автоматично визначає мову користувача

### 3. Sanity CMS
- Всі типи контенту зберігаються в Sanity
- Для багатомовності використовуються окремі поля: `title`, `title_en`, `title_de`, `title_pl`
- systemId використовується для роутінгу категорій
- Slug автоматично генерується з поля title

### 4. Статична генерація
- Проєкт використовує SSG (Static Site Generation)
- Для динамічних роутів потрібен `generateStaticParams`
- Дані завантажуються на бекенді через `async/await`

### 5. Стилі
- Використовуйте Tailwind CSS класи
- Підтримка dark mode: `dark:bg-black`
- Основні кольори визначені в `tailwind.config`
- Для складних стилів можна використовувати styled-components

### 6. Типізація
- Всі Props повинні мати TypeScript інтерфейси
- Використовуйте `Locale` тип для мов: `"ua" | "en" | "de" | "pl"`
- створюйте типи для даних з Sanity в `types/queries/`

### 7. Порядок роботи

При додаванні нової сторінки/функціоналу:

1. **Спер Sanity** (якщо потрібно):
   - Створіть схему в `sanity/schemaTypes/`
   - Зареєструйте в `sanity/schemaTypes/index.ts`
   - Додайте GROQ запит в `sanity/lib/queries.ts`

2. **Створіть типи** (якщо потрібно):
   - Додайте TypeScript інтерфейси в `types/`

3. **Створіть компоненти**:
   - Створіть view компонент в `components/app/`
   - Експортуйте в `index.ts`

4. **Створіть сторінку**:
   - Створіть `page.tsx` в `app/[lang]/`
   - Завантажте дані з Sanity
   - Відобразіть компонент

5. **Додайте переклади**:
   - Оновіть всі 4 JSON файли в `lib/dictionaries/`

6. **Оновіть навігацію** (якщо потрібно):
   - Додайте посилання в `components/layout/navbar/`

7. **Протестуйте**:
   - Перевірте всі 4 мови
   - Перевірте роботу в Sanity Studio
   - Зробіть `npm run build` для перевірки помилок

### 8. Поширені помилки

❌ **НЕ** робіть:
- Не додавайте тексти напряму в компоненти (використовуйте словники)
- Не забувайте про всі 4 мови
- Не змінюйте `systemId` існуючих категорій
- Не використовуйте `any` тип без необхідності
- Не забувайте про `generateStaticParams` для динамічних роутів

✅ **ЗАВЖДИ**:
- Додавайте переклади для всіх мов
- Використовуйте TypeScript типи
- Тестуйте на всіх мовах
- Перевіряйте `npm run build` перед комітом
- Документуйте складну логіку

---

## Швидкий старт: Додавання простої сторінки

```bash
# 1. Створіть файл
touch app/[lang]/about/page.tsx

# 2. Додайте вміст
cat > app/[lang]/about/page.tsx << 'EOF'
import { getDictionary, Locale } from "../dictionaries";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">
        {dict.about?.title || "Про нас"}
      </h1>
      <p className="text-lg text-slate-600">
        {dict.about?.description || ""}
      </p>
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'ua' }, { lang: 'en' }, { lang: 'de' }, { lang: 'pl' }];
}
EOF

# 3. Додайте переклади в lib/dictionaries/ua.json, en.json, de.json, pl.json
# В кожен файл додайте:
# "about": { "title": "...", "description": "..." }

# 4. Додайте посилання в навігацію (desktop-menu.tsx, mobile-menu.tsx)
```

---

## Корисні команди

```bash
# Запуск development серверу
npm run dev

# Збірка проекту (перевірка помилок)
npm run build

# Лінтинг
npm run lint

# Відкриття Sanity Studio
npm run dev  # потім перейдіть на /studio
```

---

## Контакти та підтримка

При виникненні питань звертайтеся до команди розробки.

**Останнє оновлення:** 2026