import { getDictionary } from "../dictionaries";
import { Locale } from "../dictionaries";

export default async function ContactsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);
  
  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-black">
      <div className="text-center">
        <h1 className="text-3xl font-bold uppercase tracking-tighter text-primary">
          {dict.pages.page_title}: {dict.pages.contacts}
        </h1>
        <p className="mt-2 text-slate-500 uppercase text-[10px] tracking-widest">
          {dict.pages.language}: {lang}
        </p>
      </div>
    </div>
  );
}
