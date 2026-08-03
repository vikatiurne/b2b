"use client";

import Link from "next/link";
import { LangSwitcher } from "./lang-switcher";
import { MobileMenu } from "./mobile-menu";
import { DesktopMenu } from "./desktop-menu";
import { Dictionary } from "@/types/shared/locale";

interface Category {
  title: string;
  title_en: string;
  title_de?: string;
  title_pl?: string;
  href: string;
}

export default function Navbar({
  lang,
  dict,
  initialCategories,
}: {
  lang: string;
  dict: Dictionary;
  initialCategories: Category[];
}) {



  return (
    <header className="border-b bg-primary sticky top-0 z-100 text-white">
      <div className=" mx-auto px-4 h-16 flex items-center justify-between">
        {/* LOGO */}
        <Link
          href={`/${lang}`}
          className="font-bold text-xl tracking-tighter text-accent "
        >
          WINDOWS <span className="text-accent">B2B</span>
        </Link>
        <DesktopMenu lang={lang} dict={dict} categories={initialCategories} />

        <div className="flex items-center gap-2">
          <LangSwitcher lang={lang} />
          <MobileMenu dict={dict} lang={lang} categories={initialCategories} />
        </div>
      </div>
    </header>
  );
}
