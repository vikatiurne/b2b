export type Locale = "ua" | "en" | "pl" | "de";

const dictionaries = {
  ua: () => import("../../lib/dictionaries/ua.json").then((module) => module.default),
  en: () => import("../../lib/dictionaries/en.json").then((module) => module.default),
  de: () => import("../../lib/dictionaries/de.json").then((module) => module.default),
  pl: () => import("../../lib/dictionaries/pl.json").then((module) => module.default),
};

export const getDictionary = async (locale: string) => {
  const lang = (
    Object.keys(dictionaries).includes(locale) ? locale : "en"
  ) as Locale;

  return dictionaries[lang]();
};
