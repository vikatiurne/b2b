"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

interface Category {
  title: string;
  title_en: string;
  href: string;
}

interface MobileMenuProps {
  lang: string;
  dict: any;
  categories: Category[];
}

export function MobileMenu({ lang, dict, categories }: MobileMenuProps) {
  const categoryTitleKey = lang === "ua" ? "title" : `title_${lang}`;
  
  const mainLinks = [
    { href: "objects", label: dict.nav.objects },
    { href: "certificates", label: dict.nav.certificates },
    { href: "contacts", label: dict.nav.contacts },
  ];

  return (
    <div className="md:hidden flex items-center">
      <Sheet modal={false}>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 p-0 hover:bg-transparent"
          >
            <Menu className="h-6 w-6" />
          </Button>
        </SheetTrigger>

        <SheetContent
          side="right"
          className="w-75 p-0 flex flex-col gap-0 border-l shadow-2xl bg-white"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>

          <div className="h-16 flex items-center px-6 border-b shrink-0">
            <p className="font-bold text-lg tracking-tighter">
              WINDOWS <span className="text-blue-600">B2B</span>
            </p>
          </div>

          <nav className="flex-1 overflow-y-auto">
            <div className="flex flex-col">
              <Link
                href={`/${lang}`}
                className="px-6 py-4 text-sm font-semibold hover:bg-slate-50 border-b transition-colors"
              >
                {dict.nav.home}
              </Link>

              <div className="flex flex-col border-b bg-slate-50/30">
                <div className="px-6 py-3 text-sm font-semibold">
                  {dict.nav.products}
                </div>
                <div className="flex flex-col pb-4">
                  {categories?.map((cat) => (
                    <Link
                      key={cat.href}
                      href={`/${lang}/products/${cat.href}`}
                      className="px-10 py-2.5 text-sm text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      {cat[categoryTitleKey as keyof typeof cat] || cat.title}
                    </Link>
                  ))}
                </div>
              </div>

              {mainLinks.map((link) => (
                <Link
                  key={link.href}
                  href={`/${lang}/products/${link.href}`}
                  className="px-6 py-4 text-sm font-semibold hover:bg-slate-50 border-b transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
