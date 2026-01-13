import { notFound } from "next/navigation";
import { client } from "@/sanity/lib/client";
import { AlumView,  PvcView, WoodView } from "@/components/app/category";
import { getDictionary, Locale } from "../../dictionaries";
import { categoriesQuery, softline82Query } from "@/sanity/lib/queries";
import { Softline82Item } from "@/types/queries/softline82";
import { CategoryItem } from "@/types/queries/categories";
import { groq } from "next-sanity";

const ALLOWED_CATEGORIES = ["pvc", "alum", "wood"];

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ lang: string; category: string }>;
}) {
  const { lang, category: categorySlug } = await params;

  const [softline82Data, categoryData, dict] = await Promise.all([
    client.fetch<Softline82Item>(softline82Query),
    client.fetch<CategoryItem | null>(categoriesQuery, { systemId: categorySlug }),
    getDictionary(lang as  Locale),
  ]);


  if (!ALLOWED_CATEGORIES.includes(categorySlug)) {
    notFound();
  }

  if (!categoryData) {
    notFound();
  }

  switch (categoryData.systemId) {
    case "pvc":
      return <PvcView category={categoryData} lang={lang  as Locale} t={dict.pvc} softline82={softline82Data}/>;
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
