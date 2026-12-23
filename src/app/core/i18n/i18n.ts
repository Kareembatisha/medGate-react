import i18n from 'i18next';
import HttpBackend from 'i18next-http-backend';
import { initReactI18next } from 'react-i18next';

export const LANGUAGES = [
  { code: 'en', label: 'EN', htmlLang: 'en' },
  { code: 'zh', label: '中文', htmlLang: 'zh-CN' },
  { code: 'de', label: 'DE', htmlLang: 'de' },
  { code: 'fr', label: 'FR', htmlLang: 'fr' },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]['code'];

void i18n
  .use(HttpBackend)
  .use(initReactI18next)
  .init({
    lng: 'en',
    fallbackLng: 'en',
    supportedLngs: LANGUAGES.map((language) => language.code),
    nsSeparator: false,
    interpolation: { escapeValue: false },
    backend: { loadPath: './assets/i18n/{{lng}}.json' },
    react: { useSuspense: false },
  });

export function switchLanguage(code: LanguageCode): void {
  void i18n.changeLanguage(code);
  document.documentElement.dir = 'ltr';
  document.documentElement.lang = LANGUAGES.find((language) => language.code === code)?.htmlLang ?? code;
}
