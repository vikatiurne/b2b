"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { usePathname } from "next/navigation";

export function LangSwitcher({ lang }: { lang: string }) {
  const pathname = usePathname()
  const locales = ["ua", "en", "de", "pl"];

  const redirectedPathname = (locale: string) => {
    if (!pathname) return "/";
    const segments = pathname.split("/");
    segments[1] = locale; 
    return segments.join("/");
  };

  if (locales.length > 2) {
    return (
      <div className="relative flex items-center">
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-1 text-xs font-bold text-white outline-none uppercase transition-opacity hover:opacity-70 focus:outline-none bg-transparent border-none p-0 cursor-pointer">
              {lang}
              <ChevronDown className="h-3 w-3 opacity-50" />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            // sideOffset={12}
            className="min-w-20 bg-white shadow-xl border z-110"
            onCloseAutoFocus={(e) => e.preventDefault()}
          >
            {locales.map((l) => (
              <DropdownMenuItem key={l} asChild>
                <Link
                  href={redirectedPathname(l)}
                  className={cn(
                    "w-full px-3 py-2 text-xs cursor-pointer block transition-colors outline-none",
                    lang === l
                      ? "text-primary font-bold bg-slate-50"
                      : "text-slate-500 hover:bg-slate-100"
                  )}
                >
                  {l.toUpperCase()}
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }

  return (
    <div className="flex text-xs font-medium space-x-2 items-center mr-2">
      {locales.map((l, index) => (
        <div key={l} className="flex items-center">
          <Link
            href={redirectedPathname(l)}
            className={cn(
              "transition-colors hover:text-slate-100 uppercase",
              lang === l ? "text-white font-bold" : "text-gray-400"
            )}
          >
            {l}
          </Link>
          {index < locales.length - 1 && (
            <span className="text-gray-500 ml-2">|</span>
          )}
        </div>
      ))}
    </div>
  );
}
