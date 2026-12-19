import React from 'react';
import { translations } from '@/i18n/translations';
import { useLang } from '@/lib/language';

export default function Footer() {
  const [lang] = useLang();
  const t = translations[lang];

  return (
    <footer className="border-t border-next-border bg-next-secondary/60">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-wider text-white">
                NEXT <span className="text-next-accent">ID</span>
              </span>
              <span className="rounded-full border border-next-border bg-next-card px-2.5 py-0.5 text-xs text-next-muted">
                {t.location}
              </span>
            </div>
            <p className="mt-2 text-xs font-medium tracking-widest text-next-muted">
              {t.taglineEn}
            </p>
            <p className="mt-1 text-sm font-semibold text-white/90">{t.taglineAr}</p>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-next-muted">
            <a href="/" className="hover:text-white transition-colors">
              {t.nav.home}
            </a>
            <a href="/opportunities" className="hover:text-white transition-colors">
              {t.nav.opportunities}
            </a>
            <a href="/activities" className="hover:text-white transition-colors">
              {t.nav.activities}
            </a>
            <a href="/hub" className="hover:text-white transition-colors">
              {t.nav.hub}
            </a>
            <a href="/candidate" className="hover:text-white transition-colors">
              {t.nav.candidate}
            </a>
            <a href="/privacy" className="hover:text-white transition-colors">
              {t.nav.privacy}
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-next-border/60 pt-5 text-xs text-next-muted">
          {t.footer.disclaimer}
        </div>
      </div>
    </footer>
  );
}
