import React, { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  HelpCircle,
  Layers,
  Mail,
  MapPin,
  Send,
  Target,
  UserCheck,
} from 'lucide-react';
import { translations } from '@/i18n/translations';
import { useLang } from '@/lib/language';
import { api } from '@/lib/api';

export default function InfoHub() {
  const [lang] = useLang();
  const t = translations[lang];

  const [type, setType] = useState<'idea' | 'initiative' | 'feedback'>('idea');
  const [category, setCategory] = useState('innovation');
  const [municipality, setMunicipality] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);
    setSubmitting(true);

    try {
      const res = await api.createSubmission({
        type,
        category,
        description,
        municipality: municipality.trim() || undefined,
      });
      setSubmitSuccess(`${t.hub.submitSuccess} ${res.submission.referenceCode}`);
      setDescription('');
      setMunicipality('');
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6">
      <div>
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">{t.hub.title}</h1>
        <p className="mt-2 text-sm text-next-muted sm:text-base">{t.hub.subtitle}</p>
      </div>

      {/* Intro & Vision */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-next-border bg-next-card p-6 sm:p-8">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-next-accent/15 text-next-accent">
            <Compass className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-white">{t.hub.introTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-next-muted">{t.hub.introText}</p>
        </div>

        <div className="rounded-3xl border border-next-border bg-next-card p-6 sm:p-8">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-next-accent/15 text-next-accent">
            <Target className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-white">{t.hub.visionTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-next-muted">{t.hub.visionText}</p>
        </div>
      </div>

      {/* Objectives & Programs */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-next-border bg-next-card p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white">{t.hub.objectivesTitle}</h2>
          <ul className="mt-4 space-y-3">
            {t.hub.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-next-muted">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-next-accent" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-next-border bg-next-card p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-next-accent" />
            <h2 className="text-xl font-bold text-white">{t.hub.programsTitle}</h2>
          </div>
          <div className="mt-4 space-y-3">
            {t.hub.programs.map((prog, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-next-border bg-next-secondary p-4"
              >
                <h3 className="text-sm font-bold text-white">{prog.name}</h3>
                <p className="mt-1 text-xs text-next-muted">{prog.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio, Founder & Public Contact */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-next-border bg-next-card p-6">
          <h2 className="text-lg font-bold text-white">{t.hub.portfolioTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed text-next-muted">
            {t.hub.portfolioDesc}
          </p>
        </div>

        <div className="rounded-3xl border border-next-border bg-next-card p-6">
          <div className="flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-next-accent" />
            <h2 className="text-lg font-bold text-white">{t.hub.founderTitle}</h2>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-next-muted">
            {t.hub.founderText}
          </p>
        </div>

        <div className="rounded-3xl border border-next-border bg-next-card p-6">
          <h2 className="text-lg font-bold text-white">{t.hub.contactTitle}</h2>
          <div className="mt-3 space-y-2.5 text-sm text-next-muted">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-next-accent" />
              <span>{t.hub.contactLocation}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-next-accent" />
              <span>{t.hub.contactEmail}</span>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="rounded-3xl border border-next-border bg-next-card p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-next-accent" />
          <h2 className="text-xl font-bold text-white">{t.hub.faqTitle}</h2>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.hub.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-next-border bg-next-secondary p-4"
            >
              <h3 className="text-sm font-bold text-white">{faq.q}</h3>
              <p className="mt-2 text-xs leading-relaxed text-next-muted">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Idea / Initiative Submission Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-next-border bg-next-card p-6 sm:p-8"
      >
        <h2 className="text-xl font-bold text-white">{t.hub.submitTitle}</h2>
        <p className="mt-1 text-sm text-next-muted">{t.hub.submitSubtitle}</p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-next-muted">
              {t.hub.submitType}
            </label>
            <select
              value={type}
              onChange={(e) =>
                setType(e.target.value as 'idea' | 'initiative' | 'feedback')
              }
              className="w-full rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white focus:border-next-accent focus:outline-none"
            >
              <option value="idea">{t.hub.submitTypes.idea}</option>
              <option value="initiative">{t.hub.submitTypes.initiative}</option>
              <option value="feedback">{t.hub.submitTypes.feedback}</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-next-muted">
              {t.hub.submitCategory}
            </label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white focus:border-next-accent focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-next-muted">
              {t.hub.submitMunicipality}
            </label>
            <input
              type="text"
              maxLength={80}
              value={municipality}
              onChange={(e) => setMunicipality(e.target.value)}
              className="w-full rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white focus:border-next-accent focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-xs font-medium text-next-muted">
            {t.hub.submitDesc}
          </label>
          <textarea
            required
            minLength={10}
            maxLength={2000}
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-xl border border-next-border bg-next-bg p-3.5 text-sm text-white focus:border-next-accent focus:outline-none"
          />
        </div>

        {submitError && (
          <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
            {submitError}
          </div>
        )}

        {submitSuccess && (
          <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-300">
            {submitSuccess}
          </div>
        )}

        <div className="mt-5 flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-next-accent px-6 py-2.5 text-sm font-bold text-white hover:bg-next-accent-hover disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>{submitting ? t.hub.submitting : t.hub.submitBtn}</span>
          </button>
        </div>
      </form>
    </section>
  );
}
