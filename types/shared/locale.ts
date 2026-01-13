export type Locale = "ua" | "en" | "de" | "pl";
export const LOCALES: Locale[] = ['ua', 'en', 'de', 'pl'];
export const DEFAULT_LOCALE: Locale = 'ua';

export type LocalizedField<T = string> = { [K in Locale]?: T } & { ua: T };

export function getLocalizedValue<T>(
  obj: Partial<Record<Locale, T>> & { ua: T },
  locale: Locale
): T {
  return obj[locale] || obj.ua;
}

export function createLocalizedField(
  data: Record<string, any>,
  fieldName: string
): LocalizedField<string> {
  const result: Partial<Record<Locale, string>> = {};
  
  LOCALES.forEach(locale => {
    const key = locale === 'ua' ? fieldName : `${fieldName}_${locale}`;
    if (data[key]) {
      result[locale] = data[key];
    }
  });
  
  return {
    ...result,
    ua: data[fieldName] || '',
  } as LocalizedField<string>;
}

export function getLocalizedText(
  data: Record<string, any>,
  field: string,
  locale: Locale,
  fallback: string = ''
): string {
  if (locale === 'ua') {
    return data[field] || fallback;
  }
  
  const localizedField = `${field}_${locale}`;
  return data[localizedField] || data[field] || fallback;
}
