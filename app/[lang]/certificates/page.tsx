import Image from "next/image";
import { client } from "@/sanity/lib/client";
import { certificatesQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import { getDictionary } from "../dictionaries";

export default async function PermissionsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  const [certificates, dict] = await Promise.all([
    client.fetch(certificatesQuery),
    getDictionary(lang as any),
  ]);

  return (
    <div className="bg-white dark:bg-black min-h-screen py-20">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="mb-16">
          <h1 className="text-4xl font-bold tracking-tighter uppercase text-primary">
            {dict.certificates.title}
          </h1>
          <div className="h-1 w-20 bg-slate-300 mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-12">
          {certificates?.map((cert: any) => (
            <div key={cert._id} className="flex flex-col space-y-4">
              <div className="relative aspect-3/4 group cursor-zoom-in border border-slate-100 overflow-hidden bg-slate-50">
                <Image
                  src={urlFor(cert.image).width(800).url()}
                  alt={cert[`title_${lang}`] || cert.title_en || cert.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <h3 className="text-sm font-bold uppercase tracking-widest text-primary leading-tight">
                {cert[`title_${lang}`] || cert.title_en || cert.title}
              </h3>
            </div>
          ))}
        </div>

        {(!certificates || certificates.length === 0) && (
          <p className="text-slate-400 italic">{dict.certificates.no_certificate}</p>
        )}
      </div>
    </div>
  );
}
