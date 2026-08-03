import { notFound } from "next/navigation";
import { client, cachedClient } from "@/sanity/lib/client";
import { AlumView,  PvcView, WoodView } from "@/components/app/category";
import { getDictionary, Locale } from "../../dictionaries";
import { categoriesQuery, softline82Query } from "@/sanity/lib/queries";
import { Softline82Item } from "@/types/queries/softline82";
import { CategoryItem } from "@/types/queries/categories";
import { Dictionary } from "@/types/shared/locale";

const ALLOWED_CATEGORIES = ["pvc", "alum", "wood"] as const;
type AllowedCategory = typeof ALLOWED_CATEGORIES[number];

export const revalidate = 1800; // Revalidate every 30 minutes

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ lang: string; category: string }>;
}) {
  const { lang, category: categorySlug } = await params;

  if (!ALLOWED_CATEGORIES.includes(categorySlug as AllowedCategory)) {
    notFound();
  }

  let categoryData: CategoryItem | null = null;
  let dict: Dictionary;

  try {
    [categoryData, dict] = await Promise.all([
      cachedClient.fetch<CategoryItem | null>(categoriesQuery, { systemId: categorySlug }, {
        next: { 
          revalidate: 1800,
          tags: ['categories'],
        },
      }),
      getDictionary(lang as Locale),
    ]);
  } catch (error) {
    console.error("Failed to fetch category data:", error);
    notFound();
  }

  if (!categoryData) {
    notFound();
  }

  // Load softline82 only for PVC category
  let softline82Data: Softline82Item | null = null;
  if (categoryData.systemId === "pvc") {
    try {
      softline82Data = await cachedClient.fetch<Softline82Item>(softline82Query, {}, {
        next: { 
          revalidate: 1800,
          tags: ['softline82'],
        },
      });
    } catch (error) {
      console.error("Failed to fetch softline82 data:", error);
      // Continue without softline82 data
    }
  }

  switch (categoryData.systemId) {
    case "pvc":
      return <PvcView category={categoryData} lang={lang as Locale} t={dict.pvc} softline82={softline82Data!}/>;
    case "alum":
      return <AlumView category={categoryData} categoryDict={dict.alum} />;
    case "wood":
      return <WoodView category={categoryData} categoryDict={dict.wood} />;
    default:
      notFound();
  }
}

export async function generateStaticParams() {
  const query = `*[_type == "category"]{systemId}`;

  const allCategories = await client.fetch(query);

  return allCategories
    .filter((cat: any) => ALLOWED_CATEGORIES.includes(cat.systemId))
    .map((cat: any) => ({
      category: cat.systemId,
    }));
}
