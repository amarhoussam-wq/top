import { useEffect, useState } from 'react';
import type { Lang } from '@/i18n/translations';

const STORAGE_KEY = 'nextid_lang';
const EVENT_NAME = 'nextid:langchange';

export function getStoredLang(): Lang {
  if (typeof window === 'undefined') return 'ar';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'ar' || saved === 'fr' || saved === 'en') return saved;
  return 'ar';
}

export function applyDocumentLang(lang: Lang): void {
  if (typeof document === 'undefined') return;
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;
}

export function setAppLang(lang: Lang): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, lang);
  applyDocumentLang(lang);
  window.dispatchEvent(new CustomEvent<Lang>(EVENT_NAME, { detail: lang }));
}

export function useLang(): [Lang, (lang: Lang) => void] {
  const [lang, setLang] = useState<Lang>('ar');

  useEffect(() => {
    const initial = getStoredLang();
    setLang(initial);
    applyDocumentLang(initial);

    const handler = (e: Event) => {
      const custom = e as CustomEvent<Lang>;
      if (custom.detail) setLang(custom.detail);
    };
    window.addEventListener(EVENT_NAME, handler);
    return () => window.removeEventListener(EVENT_NAME, handler);
  }, []);

  return [lang, setAppLang];
}
