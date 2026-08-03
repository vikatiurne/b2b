export type Locale = "ua" | "en" | "de" | "pl";
export const LOCALES: Locale[] = ['ua', 'en', 'de', 'pl'];
export const DEFAULT_LOCALE: Locale = 'ua';

export type LocalizedField<T = string> = { [K in Locale]?: T } & { ua: T };

// Dictionary types based on ua.json structure
export interface NavDictionary {
  home: string;
  products: string;
  objects: string;
  certificates: string;
  contacts: string;
}

export interface CertificatesDictionary {
  title: string;
  description: string;
  no_certificate: string;
}

export interface PvcDictionary {
  title?: string;
  one?: string;
  two?: string;
  three?: string;
  width?: string;
  characteristics?: string;
  in_development?: string;
}

export interface WoodDictionary {
  title?: string;
  page_title?: string;
  coming_soon?: string;
}

export interface AlumDictionary {
  title?: string;
  page_title?: string;
  coming_soon?: string;
}

export interface ErrorsDictionary {
  category_load_failed: string;
  category_load_description: string;
  retry_button: string;
}

export interface PagesDictionary {
  home: string;
  objects: string;
  contacts: string;
  page_title: string;
  language: string;
}

export interface GlobalErrorDictionary {
  title: string;
  description: string;
  retry_button: string;
  home_button: string;
}

export interface Dictionary {
  nav: NavDictionary;
  certificates: CertificatesDictionary;
  pvc: PvcDictionary;
  wood: WoodDictionary;
  alum: AlumDictionary;
  errors: ErrorsDictionary;
  pages: PagesDictionary;
  global_error: GlobalErrorDictionary;
}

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
