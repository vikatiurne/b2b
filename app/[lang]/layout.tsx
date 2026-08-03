import "../globals.css";
import Header from "@/components/layout/header";

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
 params: Promise<{ lang: string }>
}) {
  const { lang } = await params;

  return (
    <html lang={lang} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Header lang={lang} />
        <main>{children}</main>
      </body>
    </html>
  );
}
