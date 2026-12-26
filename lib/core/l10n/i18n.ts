import { I18nManager } from 'react-native';
import en from '../../../assets/translations/en.json';
import ar from '../../../assets/translations/ar.json';

type NestedKeyOf<T> = {
  [K in keyof T & string]: T[K] extends Record<string, unknown>
    ? `${K}.${NestedKeyOf<T[K]>}`
    : K;
}[keyof T & string];

export type TranslationKey = NestedKeyOf<typeof en>;
export type SupportedLocale = 'en' | 'ar';
export type InterpolationParams = Record<string, string | number>;

const dictionaries: Record<SupportedLocale, Record<string, unknown>> = {
  en,
  ar,
};

function resolvePath(
  dict: Record<string, unknown>,
  key: string,
): string | undefined {
  const parts = key.split('.');
  let current: unknown = dict;
  for (const part of parts) {
    if (typeof current !== 'object' || current === null) {
      return undefined;
    }
    current = (current as Record<string, unknown>)[part];
  }
  return typeof current === 'string' ? current : undefined;
}

export function getActiveLocale(): SupportedLocale {
  return I18nManager.isRTL ? 'ar' : 'en';
}

export function t(
  key: TranslationKey,
  params?: InterpolationParams,
  locale: SupportedLocale = getActiveLocale(),
): string {
  const raw =
    resolvePath(dictionaries[locale], key) ??
    resolvePath(dictionaries.en, key) ??
    key;
  if (!params) {
    return raw;
  }
  return raw.replace(/\{\{(\w+)\}\}/g, (_, token: string) =>
    params[token] !== undefined ? String(params[token]) : `{{${token}}}`,
  );
}

export { en, ar };
