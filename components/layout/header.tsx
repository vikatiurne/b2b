import { cachedClient } from "@/sanity/lib/client";
import { allCategoriesQuery } from "@/sanity/lib/queries";
import Navbar from "./navbar/navbar";
import { getDictionary } from "@/app/[lang]/dictionaries";

export const revalidate = 3600; // Revalidate categories every hour

export default async function Header({ lang }: { lang: string }) {
  const [categories, dict] = await Promise.all([
    cachedClient.fetch(allCategoriesQuery, {}, {
      next: { 
        revalidate: 3600, // Cache for 1 hour
        tags: ['categories'],
      },
    }),
    getDictionary(lang),
  ]);

  return <Navbar lang={lang} dict={dict} initialCategories={categories} />;
}
