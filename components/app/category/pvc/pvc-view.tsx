"use client";

import { useState } from "react";
import { PageContainer } from "../../layout/page-container";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Softline82 } from "./softline-82";
import { CategoryItem } from "@/types/queries/categories";
import { Softline82Item } from "@/types/queries/softline82";
import { Locale } from "@/app/[lang]/dictionaries";
import {  getLocalizedText } from "@/types/shared/locale";


interface PvcViewProps {
  category: CategoryItem;
  lang:  Locale;
  softline82: Softline82Item;
  t: Record<string,any>
}

export const PvcView = ({ category, lang, softline82 ,t}: PvcViewProps) => {
  const [activeTab, setActiveTab] = useState<string>("82");

  
  return (
    <PageContainer title={t.title}>
      <h2 className="text-2xl font-bold tracking-tight">{t.width}</h2>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="">
          <TabsList className="grid w-full  h-full md:w-auto sm:grid-cols-3 grid-cols-1  my-6">
            <TabsTrigger value="82">
             {getLocalizedText(softline82, 'title', lang)}
            </TabsTrigger>
            <TabsTrigger value="76">{t.two}</TabsTrigger>
            <TabsTrigger value="60">{t.three}</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="82" className="space-y-6">
          <Softline82 softline82={softline82} lang={lang} t={t}/>
        </TabsContent>
        <TabsContent value="76" className="space-y-6">
          <div>76</div>
        </TabsContent>
        <TabsContent value="60" className="space-y-6">
          <div>60</div>
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
};
