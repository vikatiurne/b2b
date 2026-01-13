import { Locale } from "@/app/[lang]/dictionaries";
import { Card } from "@/components/ui/card";
import { Softline82Item } from "@/types/queries/softline82";
import { getLocalizedText } from "@/types/shared/locale";
import { CharacteristicsSection } from "./characteristics-section";

interface Softline82Props {
  softline82: Softline82Item;
  lang: Locale;
  t: Record<string, any>;
}

export const Softline82 = ({ softline82, lang, t }: Softline82Props) => {
  console.log(softline82.characteristics);

  return (
    <div className="space-y-3">
      <h2 className="text-xl">{getLocalizedText(softline82, "title", lang)}</h2>
      <Card className="px-3  bg-accent/30 border-0">
        <CharacteristicsSection softline82={softline82} lang={lang} t={t} />
      </Card>
    </div>
  );
};
