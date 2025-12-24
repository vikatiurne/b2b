"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

interface Category {
  title: string;
  title_en: string;
  href: string;
}

interface DesktopMenuProps {
  lang: string;
  dict: any;
  categories: Category[];
}

export function DesktopMenu({ lang, dict, categories }: DesktopMenuProps) {
  const pathname = usePathname();
  const categoryTitleKey = lang === "ua" ? "title" : `title_${lang}`;

  const navItemStyles = (path: string) =>
    cn(
      "group inline-flex h-10 w-max items-center justify-center px-4 py-2 text-sm font-medium transition-colors hover:text-accent focus:outline-none bg-transparent relative",
      "after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-slate-300 after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100",
      pathname === path && "text-white after:scale-x-100 after:bg-slate-400"
    );

  const links = [
    { href: `/${lang}/objects`, label: dict.nav.objects },
    { href: `/${lang}/certificates`, label: dict.nav.certificates },
    { href: `/${lang}/contacts`, label: dict.nav.contacts },
  ];

  return (
    <NavigationMenu viewport={false} className="hidden md:flex">
      <NavigationMenuList className="gap-2">
        <NavigationMenuItem>
          <Link href={`/${lang}`} className={navItemStyles(`/${lang}`)}>
            {dict.nav.home}
          </Link>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              "bg-transparent hover:bg-transparent focus:bg-transparent data-[state=open]:bg-transparent font-medium text-sm px-4 py-2 transition-colors hover:text-accent",
              "relative after:absolute after:bottom-0 after:left-4 after:right-4 after:h-0.5 after:bg-slate-300 after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100",
              "data-[state=open]:after:scale-x-100 data-[state=open]:after:bg-slate-400"
            )}
          >
            {dict.nav.products}
          </NavigationMenuTrigger>
          <NavigationMenuContent className="bg-white">
            <ul className="flex flex-col w-max min-w-55">
              {categories?.map((category) => (
                <li key={category.href}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={`/${lang}/products/${category.href}`}
                      className="block text-primary rounded-md p-3 text-sm font-medium hover:bg-slate-100 transition-colors"
                    >
                      {category[categoryTitleKey as keyof typeof category] || category.title}
                    </Link>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {links.map((link) => (
          <NavigationMenuItem key={link.href}>
            <Link href={link.href} className={navItemStyles(link.href)}>
              {link.label}
            </Link>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
