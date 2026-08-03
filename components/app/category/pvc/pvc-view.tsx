"use client";

import { PageContainer } from "../../layout/page-container";
import { PvcTabs } from "./pvc-tabs";
import { CategoryItem } from "@/types/queries/categories";
import { Softline82Item } from "@/types/queries/softline82";
import { Locale } from "@/app/[lang]/dictionaries";

interface PvcViewProps {
  category: CategoryItem;
  lang: Locale;
  softline82: Softline82Item;
  t: Record<string, any>;
}

export const PvcView = ({ category, lang, softline82, t }: PvcViewProps) => {
  return (
    <PageContainer title={t.title}>
      <h2 className="text-2xl font-bold tracking-tight">{t.width}</h2>
      <PvcTabs softline82={softline82} lang={lang} t={t} />
    </PageContainer>
  );
};
