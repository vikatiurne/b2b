export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-black">
      <main className="text-center">
        <h1 className="text-3xl font-bold uppercase tracking-tighter text-primary">
          Сторінка: HOME
        </h1>
        <p className="mt-2 text-slate-500 uppercase text-[10px] tracking-widest">
          Мова: {lang}
        </p>
      </main>
    </div>
  );
}
