import React, { useEffect, useState } from 'react';
import { Calendar, FolderOpen, Loader2, MapPin } from 'lucide-react';
import { translations } from '@/i18n/translations';
import { useLang } from '@/lib/language';
import { api, type ActivityItem } from '@/lib/api';

export default function ActivitiesSection() {
  const [lang] = useLang();
  const t = translations[lang];

  const [items, setItems] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    api
      .listActivities()
      .then((res) => {
        if (active) setItems(res.activities);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : t.activities.error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          {t.activities.title}
        </h1>
        <p className="mt-2 text-sm text-next-muted sm:text-base">
          {t.activities.subtitle}
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-next-border bg-next-card/50 py-16 text-next-muted">
          <Loader2 className="h-7 w-7 animate-spin text-next-accent" />
          <p className="mt-3 text-sm">{t.activities.loading}</p>
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-red-500/30 bg-red-500/10 p-8 text-center">
          <p className="text-sm font-medium text-red-300">{t.activities.error}</p>
          <p className="mt-1 text-xs text-red-200/70">{error}</p>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-next-border bg-next-card/60 p-12 text-center">
          <FolderOpen className="h-10 w-10 text-next-muted" />
          <h2 className="mt-4 text-lg font-bold text-white">{t.activities.emptyTitle}</h2>
          <p className="mt-2 max-w-md text-sm text-next-muted">{t.activities.emptyDesc}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item._id}
              className="overflow-hidden rounded-2xl border border-next-border bg-next-card transition-colors hover:border-white/25"
            >
              <div className="aspect-video w-full overflow-hidden bg-next-secondary">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-next-accent/15 px-2.5 py-1 text-xs font-semibold text-next-accent">
                    {item.category}
                  </span>
                  <span className="rounded-full border border-next-border bg-next-secondary px-2.5 py-0.5 text-[11px] text-next-muted">
                    {t.activities.status[item.status] || item.status}
                  </span>
                </div>

                <h2 className="mt-3 text-lg font-bold text-white">{item.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm text-next-muted">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-next-border/70 pt-3 text-xs text-next-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-next-accent" />
                    {item.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-next-accent" />
                    {new Date(item.date).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
