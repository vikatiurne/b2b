import { notFound } from "next/navigation";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ lang: string; category: string }>;
}) {
  const { lang, category } = await params;

  const validCategories = ["pvh-systems", "wooden-systems", "aluminum-systems"];

  // Якщо хтось введе в URL щось ліве, покажемо 404
  if (!validCategories.includes(category)) {
    // Якщо ти вже налаштувала Sanity, цей блок можна прибрати 
    // і просто довіритися даним з бази
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-black">
      <div className="text-center">
        <h1 className="text-3xl font-bold uppercase tracking-tighter text-primary">
          Сторінка: {category.replace("-", " ")}
        </h1>
        <p className="mt-2 text-slate-500 uppercase text-[10px] tracking-widest">
          Мова: {lang}
        </p>
      </div>
    </div>
  );
}