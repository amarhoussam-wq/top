import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { translations, type Lang } from '@/i18n/translations';
import { useLang } from '@/lib/language';

interface NavbarProps {
  currentPath?: string;
}

export default function Navbar({ currentPath = '/' }: NavbarProps) {
  const [lang, setLang] = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const t = translations[lang];

  const links = [
    { href: '/', label: t.nav.home },
    { href: '/opportunities', label: t.nav.opportunities },
    { href: '/activities', label: t.nav.activities },
    { href: '/hub', label: t.nav.hub },
    { href: '/candidate', label: t.nav.candidate },
    { href: '/privacy', label: t.nav.privacy },
  ];

  const languages: { code: Lang; label: string }[] = [
    { code: 'ar', label: 'العربية' },
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-next-border/80 bg-next-bg/85 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:px-6 sm:py-3.5">
        <a href="/" className="flex min-w-0 items-center gap-2 group">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-next-accent font-bold text-white shadow-lg shadow-next-accent/25 transition-transform group-hover:scale-105 sm:h-9 sm:w-9">
            N
          </div>
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-bold tracking-wider text-white sm:text-base">
              NEXT <span className="text-next-accent">ID</span>
            </span>
            <span className="hidden truncate text-[10px] uppercase tracking-widest text-next-muted sm:block">
              {t.location}
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active =
              link.href === '/'
                ? currentPath === '/'
                : currentPath.startsWith(link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-next-card text-white border border-next-border'
                    : 'text-next-muted hover:bg-next-secondary hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center rounded-lg border border-next-border bg-next-secondary p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="mx-1.5 h-3.5 w-3.5 text-next-muted hidden sm:block" />
            {languages.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                className={`rounded-md px-2 py-1 text-xs font-semibold transition-colors ${
                  lang === item.code
                    ? 'bg-next-accent text-white'
                    : 'text-next-muted hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-next-border bg-next-secondary p-2 text-next-muted hover:text-white md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-next-border bg-next-secondary px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => {
              const active =
                link.href === '/'
                  ? currentPath === '/'
                  : currentPath.startsWith(link.href);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-next-card text-white border border-next-border'
                      : 'text-next-muted hover:bg-next-bg hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
