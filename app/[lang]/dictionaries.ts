import { Locale, LOCALES, type Dictionary } from "@/types/shared/locale";

export type { Locale };

const dictionaries = {
  ua: () => import("../../lib/dictionaries/ua.json").then((module) => module.default),
  en: () => import("../../lib/dictionaries/en.json").then((module) => module.default),
  de: () => import("../../lib/dictionaries/de.json").then((module) => module.default),
  pl: () => import("../../lib/dictionaries/pl.json").then((module) => module.default),
};

// Cache for loaded dictionaries
const dictionaryCache = new Map<string, Dictionary>();

export const getDictionary = async (locale: string): Promise<Dictionary> => {
  const lang = LOCALES.includes(locale as Locale) ? locale as Locale : "en";

  // Return cached dictionary if available
  if (dictionaryCache.has(lang)) {
    return dictionaryCache.get(lang)!;
  }

  // Load and cache the dictionary
  const dictionary = await dictionaries[lang]();
  dictionaryCache.set(lang, dictionary as Dictionary);
  
  return dictionary as Dictionary;
};

// Pre-load dictionaries for better performance (optional)
export const preloadDictionaries = async (locales: Locale[] = LOCALES): Promise<void> => {
  const promises: Promise<Dictionary>[] = locales.map(locale => dictionaries[locale]());
  const loadedDictionaries: Dictionary[] = await Promise.all(promises);
  
  loadedDictionaries.forEach((dict: Dictionary, index: number) => {
    dictionaryCache.set(locales[index], dict);
  });
};
