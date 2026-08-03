"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Softline82 } from "./softline-82";
import { Softline82Item } from "@/types/queries/softline82";
import { Locale } from "@/app/[lang]/dictionaries";
import { getLocalizedText } from "@/types/shared/locale";

interface PvcTabsProps {
  softline82: Softline82Item;
  lang: Locale;
  t: Record<string, any>;
}

export const PvcTabs = ({ softline82, lang, t }: PvcTabsProps) => {
  return (
    <Tabs defaultValue="82" className="w-full">
      <TabsList className="grid w-full h-full md:w-auto sm:grid-cols-3 grid-cols-1 my-6">
        <TabsTrigger value="82">
          {getLocalizedText(softline82, 'title', lang)}
        </TabsTrigger>
        <TabsTrigger value="76">{t.two}</TabsTrigger>
        <TabsTrigger value="60">{t.three}</TabsTrigger>
      </TabsList>
      <TabsContent value="82" className="space-y-6">
        <Softline82 softline82={softline82} lang={lang} t={t}/>
      </TabsContent>
      <TabsContent value="76" className="space-y-6">
        <div className="text-center py-8 text-gray-500">
          {t.two} - {t.in_development || "In development"}
        </div>
      </TabsContent>
      <TabsContent value="60" className="space-y-6">
        <div className="text-center py-8 text-gray-500">
          {t.three} - {t.in_development || "In development"}
        </div>
      </TabsContent>
    </Tabs>
  );
};