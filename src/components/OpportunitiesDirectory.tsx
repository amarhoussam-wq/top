import React, { useEffect, useState } from 'react';
import {
  Calendar,
  ExternalLink,
  FolderOpen,
  Loader2,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import { OPPORTUNITY_CATEGORIES, translations } from '@/i18n/translations';
import { useLang } from '@/lib/language';
import { api, type OpportunityItem } from '@/lib/api';

export default function OpportunitiesDirectory() {
  const [lang] = useLang();
  const t = translations[lang];

  const [category, setCategory] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [items, setItems] = useState<OpportunityItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<OpportunityItem | null>(null);

  useEffect(() => {
    let active = true;
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await api.listOpportunities({ category, search: search.trim() });
        if (active) setItems(res.opportunities);
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : t.opportunities.error);
        }
      } finally {
        if (active) setLoading(false);
      }
    }, 220);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [category, search]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          {t.opportunities.title}
        </h1>
        <p className="mt-2 text-sm text-next-muted sm:text-base">
          {t.opportunities.subtitle}
        </p>
      </div>

      {/* Filters & Search */}
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {OPPORTUNITY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                category === cat
                  ? 'bg-next-accent text-white'
                  : 'border border-next-border bg-next-card text-next-muted hover:text-white'
              }`}
            >
              {
                t.opportunities.categories[
                  cat as keyof typeof t.opportunities.categories
                ]
              }
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-next-muted ltr:left-3.5 rtl:right-3.5" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.opportunities.searchPlaceholder}
            className="w-full rounded-xl border border-next-border bg-next-card py-2.5 text-sm text-white placeholder-next-muted focus:border-next-accent focus:outline-none ltr:pl-10 ltr:pr-4 rtl:pr-10 rtl:pl-4"
          />
        </div>
      </div>

      {/* States */}
      {loading ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-next-border bg-next-card/50 py-16 text-next-muted">
          <Loader2 className="h-7 w-7 animate-spin text-next-accent" />
          <p className="mt-3 text-sm">{t.opportunities.loading}</p>
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-8 text-center">
          <p className="text-sm font-medium text-red-300">{t.opportunities.error}</p>
          <p className="mt-1 text-xs text-red-200/70">{error}</p>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-next-border bg-next-card/60 p-12 text-center">
          <FolderOpen className="h-10 w-10 text-next-muted" />
          <h2 className="mt-4 text-lg font-bold text-white">
            {t.opportunities.emptyTitle}
          </h2>
          <p className="mt-2 max-w-md text-sm text-next-muted">
            {t.opportunities.emptyDesc}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item._id}
              className="flex flex-col justify-between rounded-2xl border border-next-border bg-next-card p-5 transition-colors hover:border-white/25"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-next-accent/15 px-2.5 py-1 text-xs font-semibold text-next-accent">
                    {t.opportunities.categories[
                      item.category as keyof typeof t.opportunities.categories
                    ] || item.category}
                  </span>
                  <span className="rounded-full border border-next-border bg-next-secondary px-2.5 py-0.5 text-[11px] text-next-muted">
                    {t.opportunities.status[item.status] || item.status}
                  </span>
                </div>

                <h2 className="mt-4 text-lg font-bold text-white">{item.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm text-next-muted">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 space-y-3 border-t border-next-border/70 pt-4">
                <div className="flex flex-wrap items-center gap-4 text-xs text-next-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-next-accent" />
                    {item.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-next-accent" />
                    {new Date(item.startDate).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-center">
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="w-full rounded-xl border border-next-border bg-next-secondary px-3 py-2.5 text-xs font-semibold text-white hover:bg-next-bg sm:flex-1 sm:py-2"
                  >
                    {t.opportunities.viewDetails}
                  </button>
                  <a
                    href={item.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-next-accent px-3.5 py-2.5 text-xs font-bold text-white hover:bg-next-accent-hover sm:w-auto sm:py-2"
                  >
                    <span>{t.opportunities.registerLink}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Details Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-next-border bg-next-card p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-lg bg-next-accent/15 px-2.5 py-1 text-xs font-semibold text-next-accent">
                  {t.opportunities.categories[
                    selected.category as keyof typeof t.opportunities.categories
                  ] || selected.category}
                </span>
                <h3 className="mt-3 text-xl font-bold text-white">{selected.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-next-border p-1.5 text-next-muted hover:text-white"
                aria-label={t.opportunities.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-next-muted">
              {selected.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-4 text-xs text-next-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-next-accent" />
                {selected.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-next-accent" />
                {new Date(selected.startDate).toLocaleDateString()}
              </span>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-xl border border-next-border px-4 py-2 text-xs font-semibold text-white hover:bg-next-secondary"
              >
                {t.opportunities.close}
              </button>
              <a
                href={selected.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-next-accent px-5 py-2 text-xs font-bold text-white hover:bg-next-accent-hover"
              >
                <span>{t.opportunities.registerLink}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
