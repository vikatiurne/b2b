import { client } from "@/sanity/lib/client";
import { allCategoriesQuery } from "@/sanity/lib/queries";
import Navbar from "./navbar/navbar";
import { getDictionary } from "@/app/[lang]/dictionaries";

export default async function Header({ lang }: { lang: string }) {
  const [categories, dict] = await Promise.all([
    client.fetch(allCategoriesQuery),
    getDictionary(lang),
  ]);

  return <Navbar lang={lang} dict={dict} initialCategories={categories} />;
}
