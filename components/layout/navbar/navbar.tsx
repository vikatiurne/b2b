"use client";

import Link from "next/link";
import { ChevronDown, Menu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../ui/dropdown-menu";
import { DropdownMenuContent } from "@radix-ui/react-dropdown-menu";
import { LangSwitcher } from "./lang-switcher";
import { MobileMenu } from "./mobile-menu";
import { usePathname } from "next/navigation";
import { DesktopMenu } from "./desktop-menu";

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
  dict: any;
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
