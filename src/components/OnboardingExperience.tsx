import React, { useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Download,
  Edit3,
  Info,
  RotateCcw,
  Save,
  Share2,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import {
  INTEREST_OPTIONS,
  PARTICIPATION_OPTIONS,
  SKILL_OPTIONS,
  translations,
} from '@/i18n/translations';
import { useLang } from '@/lib/language';
import { api } from '@/lib/api';
import LucideIcon, { type IconName } from './LucideIcon';

function generateLocalReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `NXT-${code}`;
}

export default function OnboardingExperience() {
  const [lang] = useLang();
  const t = translations[lang];
  const isRtl = lang === 'ar';

  const [step, setStep] = useState<number>(1);
  const [interests, setInterests] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [participation, setParticipation] = useState<string[]>([]);
  const [publicRef, setPublicRef] = useState<string>(generateLocalReference);
  const [createdDate] = useState<string>(() => new Date().toLocaleDateString('en-CA'));

  // Optional profile save state
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [municipality, setMunicipality] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [minorConfirmed, setMinorConfirmed] = useState(false);
  const [savedRef, setSavedRef] = useState<string | null>(null);
  const [saveLoading, setSaveLoading] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState<string | null>(null);

  // Card export/share state
  const cardRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [shareMsg, setShareMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const existingRef = window.localStorage.getItem('nextid_saved_ref');
      if (existingRef) {
        setSavedRef(existingRef);
        setPublicRef(existingRef);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleItem = (
    id: string,
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter(list.includes(id) ? list.filter((item) => item !== id) : [...list, id]);
  };

  const handleRestart = () => {
    setInterests([]);
    setSkills([]);
    setParticipation([]);
    setPublicRef(generateLocalReference());
    setSavedRef(null);
    setSaveSuccess(null);
    setSaveError(null);
    setConsentAccepted(false);
    setMinorConfirmed(false);
    setStep(1);
  };

  const handleDownloadPng = async () => {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#090D15',
      });
      const link = document.createElement('a');
      link.download = `${publicRef}-NEXT-ID.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('PNG generation failed:', err);
    } finally {
      setDownloading(false);
    }
  };

  const handleShare = async () => {
    const summaryText = `${t.brand} (${publicRef}) — ${t.taglineEn}\n${t.taglineAr}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `NEXT ID — ${publicRef}`,
          text: summaryText,
          url: window.location.href,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${summaryText}\n${window.location.href}`);
        setShareMsg(t.steps.card.copied);
        setTimeout(() => setShareMsg(null), 3000);
      }
    } catch {
      // User cancelled share dialog
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    setSaveSuccess(null);

    if (!consentAccepted) {
      setSaveError(t.steps.card.consentLabel);
      return;
    }

    setSaveLoading(true);
    try {
      if (savedRef) {
        const res = await api.updateProfile(savedRef, {
          displayName: displayName || undefined,
          email: email || undefined,
          municipality: municipality || undefined,
          interests,
          skills,
          participationPreferences: participation,
        });
        setPublicRef(res.profile.publicReference);
        setSaveSuccess(`${t.steps.card.savedSuccess} ${res.profile.publicReference}`);
      } else {
        const res = await api.createProfile({
          displayName: displayName || undefined,
          email: email || undefined,
          municipality: municipality || undefined,
          interests,
          skills,
          participationPreferences: participation,
          consent: {
            accepted: true,
            isMinorGuardianConfirmed: minorConfirmed,
            policyVersion: '1.0',
          },
        });
        setSavedRef(res.profile.publicReference);
        setPublicRef(res.profile.publicReference);
        try {
          window.localStorage.setItem('nextid_saved_ref', res.profile.publicReference);
        } catch {
          // ignore
        }
        setSaveSuccess(`${t.steps.card.savedSuccess} ${res.profile.publicReference}`);
      }
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Failed to save profile.');
    } finally {
      setSaveLoading(false);
    }
  };

  const NextArrow = isRtl ? ArrowLeft : ArrowRight;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  return (
    <section className="relative overflow-hidden py-10 sm:py-16">
      {/* Ambient background gradients */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-next-accent/15 blur-[120px]" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Progress Indicator */}
        <div className="mb-8 sm:mb-10">
          <div className="mb-2.5 flex items-center justify-between text-xs font-medium text-next-muted">
            <span>
              {t.steps.label} {step} {t.steps.of} 5
            </span>
            <span className="tracking-widest uppercase text-white/80">NEXT ID</span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((num) => (
              <div
                key={num}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  num <= step ? 'bg-next-accent' : 'bg-next-card'
                }`}
              />
            ))}
          </div>
        </div>

        {/* STEP 1 — WELCOME */}
        {step === 1 && (
          <div className="glass-panel animate-slide-up rounded-3xl p-5 text-center sm:p-14">
            <div className="mx-auto mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-next-accent/30 bg-next-accent/10 px-3.5 py-1.5 text-[11px] font-semibold text-next-accent sm:mb-6 sm:px-4 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{t.steps.welcome.badge}</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-6xl">
              NEXT <span className="text-next-accent">ID</span>
            </h1>

            <p className="mt-3 text-xl font-bold text-white sm:mt-4 sm:text-3xl">
              {t.steps.welcome.headline}
            </p>

            <p className="mx-auto mt-3 max-w-2xl text-sm text-next-muted sm:mt-4 sm:text-lg">
              {t.steps.welcome.subtitle}
            </p>

            <div className="mt-6 flex flex-col items-center justify-center gap-1 text-xs tracking-widest text-next-muted">
              <span>{t.taglineEn}</span>
              <span className="text-sm font-semibold text-white/90">{t.taglineAr}</span>
            </div>

            <div className="mt-10 flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="accent-glow inline-flex items-center gap-2.5 rounded-xl bg-next-accent px-8 py-4 text-base font-bold text-white transition-all hover:bg-next-accent-hover hover:scale-[1.02] active:scale-[0.99]"
              >
                <span>{t.steps.welcome.cta}</span>
                <NextArrow className="h-5 w-5" />
              </button>
              <p className="text-xs text-next-muted">{t.steps.welcome.noAccountNote}</p>
            </div>
          </div>
        )}

        {/* STEP 2 — INTERESTS */}
        {step === 2 && (
          <div className="animate-fade-in">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  {t.steps.interests.title}
                </h2>
                <p className="mt-1.5 text-sm text-next-muted sm:text-base">
                  {t.steps.interests.subtitle}
                </p>
              </div>
              <span className="rounded-lg border border-next-border bg-next-card px-3 py-1.5 text-xs font-semibold text-white">
                {interests.length} {t.steps.selectedCount}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {INTEREST_OPTIONS.map((item) => {
                const selected = interests.includes(item.id);
                const label =
                  t.steps.interests.items[item.id as keyof typeof t.steps.interests.items];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id, interests, setInterests)}
                    className={`group flex items-center justify-between rounded-2xl border p-4 text-start transition-all ${
                      selected
                        ? 'border-next-accent bg-next-accent/15 text-white shadow-lg shadow-next-accent/10'
                        : 'border-next-border bg-next-card text-next-muted hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                          selected
                            ? 'bg-next-accent text-white'
                            : 'bg-next-secondary text-next-muted group-hover:text-white'
                        }`}
                      >
                        <LucideIcon name={item.icon as IconName} className="h-5 w-5" />
                      </div>
                      <span className="font-semibold text-white">{label}</span>
                    </div>
                    <div
                      className={`flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${
                        selected
                          ? 'border-next-accent bg-next-accent text-white'
                          : 'border-next-border bg-next-secondary'
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5" />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 rounded-xl border border-next-border bg-next-card px-5 py-3 text-sm font-semibold text-white hover:bg-next-secondary"
              >
                <BackArrow className="h-4 w-4" />
                <span>{t.steps.back}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 rounded-xl bg-next-accent px-6 py-3 text-sm font-bold text-white hover:bg-next-accent-hover"
              >
                <span>{t.steps.next}</span>
                <NextArrow className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 — SKILLS */}
        {step === 3 && (
          <div className="animate-fade-in">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  {t.steps.skills.title}
                </h2>
                <p className="mt-1.5 text-sm text-next-muted sm:text-base">
                  {t.steps.skills.subtitle}
                </p>
              </div>
              <span className="rounded-lg border border-next-border bg-next-card px-3 py-1.5 text-xs font-semibold text-white">
                {skills.length} {t.steps.selectedCount}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_OPTIONS.map((item) => {
                const selected = skills.includes(item.id);
                const label =
                  t.steps.skills.items[item.id as keyof typeof t.steps.skills.items];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id, skills, setSkills)}
                    className={`flex flex-col items-start gap-3 rounded-2xl border p-4 text-start transition-all ${
                      selected
                        ? 'border-next-accent bg-next-accent/15 text-white'
                        : 'border-next-border bg-next-card text-next-muted hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          selected
                            ? 'bg-next-accent text-white'
                            : 'bg-next-secondary text-next-muted'
                        }`}
                      >
                        <LucideIcon name={item.icon as IconName} className="h-5 w-5" />
                      </div>
                      {selected && (
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-next-accent text-white">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </div>
                    <span className="font-semibold text-white">{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-xl border border-next-border bg-next-card px-5 py-3 text-sm font-semibold text-white hover:bg-next-secondary"
              >
                <BackArrow className="h-4 w-4" />
                <span>{t.steps.back}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="inline-flex items-center gap-2 rounded-xl bg-next-accent px-6 py-3 text-sm font-bold text-white hover:bg-next-accent-hover"
              >
                <span>{t.steps.next}</span>
                <NextArrow className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4 — PARTICIPATION */}
        {step === 4 && (
          <div className="animate-fade-in">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white sm:text-3xl">
                  {t.steps.participation.title}
                </h2>
                <p className="mt-1.5 text-sm text-next-muted sm:text-base">
                  {t.steps.participation.subtitle}
                </p>
              </div>
              <span className="rounded-lg border border-next-border bg-next-card px-3 py-1.5 text-xs font-semibold text-white">
                {participation.length} {t.steps.selectedCount}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PARTICIPATION_OPTIONS.map((item) => {
                const selected = participation.includes(item.id);
                const info =
                  t.steps.participation.items[
                    item.id as keyof typeof t.steps.participation.items
                  ];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id, participation, setParticipation)}
                    className={`flex flex-col items-start gap-3 rounded-2xl border p-5 text-start transition-all ${
                      selected
                        ? 'border-next-accent bg-next-accent/15'
                        : 'border-next-border bg-next-card hover:border-white/25'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                          selected
                            ? 'bg-next-accent text-white'
                            : 'bg-next-secondary text-next-muted'
                        }`}
                      >
                        <LucideIcon name={item.icon as IconName} className="h-5 w-5" />
                      </div>
                      <div
                        className={`flex h-6 w-6 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-next-accent bg-next-accent text-white'
                            : 'border-next-border bg-next-secondary'
                        }`}
                      >
                        {selected && <Check className="h-3.5 w-3.5" />}
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{info.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-next-muted">
                        {info.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 rounded-xl border border-next-border bg-next-card px-5 py-3 text-sm font-semibold text-white hover:bg-next-secondary"
              >
                <BackArrow className="h-4 w-4" />
                <span>{t.steps.back}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep(5)}
                className="inline-flex items-center gap-2 rounded-xl bg-next-accent px-6 py-3 text-sm font-bold text-white hover:bg-next-accent-hover"
              >
                <span>{t.steps.next}</span>
                <NextArrow className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5 — DIGITAL ID CARD & OPTIONAL PROFILE SAVE */}
        {step === 5 && (
          <div className="animate-slide-up space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                {t.steps.card.title}
              </h2>
              <p className="mt-1.5 text-sm text-next-muted">{t.steps.card.subtitle}</p>
            </div>

            {/* Digital Participation Card (exported as PNG) */}
            <div className="mx-auto max-w-2xl">
              <div
                ref={cardRef}
                className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#171D29] via-[#111827] to-[#090D15] p-6 shadow-2xl sm:p-8"
              >
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-next-accent/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

                <div className="relative flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-next-accent text-lg font-extrabold text-white">
                      N
                    </div>
                    <div className="min-w-0">
                      <div className="text-xl font-extrabold tracking-wider text-white">
                        NEXT <span className="text-next-accent">ID</span>
                      </div>
                      <div className="text-xs text-next-muted">
                        {t.parentBrand} • {t.location}
                      </div>
                    </div>
                  </div>

                  <div className="text-start sm:text-end">
                    <div className="text-[11px] uppercase tracking-wider text-next-muted">
                      {t.steps.card.refLabel}
                    </div>
                    <div className="font-mono text-lg font-bold tracking-wider text-next-accent">
                      {publicRef}
                    </div>
                    <div className="mt-0.5 text-[11px] text-next-muted">
                      {t.steps.card.createdLabel}: {createdDate}
                    </div>
                  </div>
                </div>

                <div className="relative mt-6 space-y-5">
                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-next-muted">
                      {t.steps.card.interestsLabel}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {interests.length > 0 ? (
                        interests.map((id) => (
                          <span
                            key={id}
                            className="rounded-lg border border-next-accent/40 bg-next-accent/15 px-3 py-1 text-xs font-medium text-white"
                          >
                            {
                              t.steps.interests.items[
                                id as keyof typeof t.steps.interests.items
                              ]
                            }
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-next-muted">
                          {t.steps.card.noneSelected}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-next-muted">
                      {t.steps.card.skillsLabel}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.length > 0 ? (
                        skills.map((id) => (
                          <span
                            key={id}
                            className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white"
                          >
                            {t.steps.skills.items[id as keyof typeof t.steps.skills.items]}
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-next-muted">
                          {t.steps.card.noneSelected}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-next-muted">
                      {t.steps.card.participationLabel}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {participation.length > 0 ? (
                        participation.map((id) => (
                          <span
                            key={id}
                            className="rounded-lg border border-next-border bg-next-secondary px-3 py-1 text-xs font-medium text-white/90"
                          >
                            {
                              t.steps.participation.items[
                                id as keyof typeof t.steps.participation.items
                              ].title
                            }
                          </span>
                        ))
                      ) : (
                        <span className="text-xs text-next-muted">
                          {t.steps.card.noneSelected}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="relative mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px] text-next-muted">
                  <span>{t.taglineEn}</span>
                  <span className="font-semibold text-white/80">{t.taglineAr}</span>
                </div>
              </div>

              {/* Explicit non-official disclaimer */}
              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-200">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{t.steps.card.disclaimer}</span>
              </div>

              {/* Card Action Buttons */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={downloading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-next-accent px-5 py-3 text-sm font-bold text-white hover:bg-next-accent-hover disabled:opacity-60 sm:w-auto sm:py-2.5"
                >
                  <Download className="h-4 w-4" />
                  <span>
                    {downloading ? t.steps.card.downloading : t.steps.card.downloadPng}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-next-border bg-next-card px-5 py-3 text-sm font-semibold text-white hover:bg-next-secondary sm:w-auto sm:py-2.5"
                >
                  <Share2 className="h-4 w-4" />
                  <span>{t.steps.card.share}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-next-border bg-next-card px-5 py-3 text-sm font-semibold text-white hover:bg-next-secondary sm:w-auto sm:py-2.5"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>{t.steps.card.edit}</span>
                </button>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-next-border bg-next-secondary px-4 py-3 text-sm font-medium text-next-muted hover:text-white sm:w-auto sm:py-2.5"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{t.steps.card.restart}</span>
                </button>
              </div>

              {shareMsg && (
                <p className="mt-3 text-center text-xs font-medium text-emerald-400">
                  {shareMsg}
                </p>
              )}
            </div>

            {/* Optional Profile Save Form */}
            <form
              onSubmit={handleSaveProfile}
              className="mx-auto max-w-2xl rounded-3xl border border-next-border bg-next-card p-6 sm:p-8"
            >
              <div className="flex items-start gap-3">
                <Info className="mt-1 h-5 w-5 shrink-0 text-next-accent" />
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {t.steps.card.saveSectionTitle}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-next-muted">
                    {t.steps.card.saveSectionDesc}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder={t.steps.card.displayName}
                  maxLength={80}
                  className="rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white placeholder-next-muted focus:border-next-accent focus:outline-none"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.steps.card.email}
                  maxLength={120}
                  className="rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white placeholder-next-muted focus:border-next-accent focus:outline-none"
                />
                <input
                  type="text"
                  value={municipality}
                  onChange={(e) => setMunicipality(e.target.value)}
                  placeholder={t.steps.card.municipality}
                  maxLength={80}
                  className="rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white placeholder-next-muted focus:border-next-accent focus:outline-none"
                />
              </div>

              <div className="mt-5 space-y-3 text-xs text-next-muted">
                <label className="flex cursor-pointer items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={consentAccepted}
                    onChange={(e) => setConsentAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-next-border accent-next-accent"
                  />
                  <span>{t.steps.card.consentLabel}</span>
                </label>

                <label className="flex cursor-pointer items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={minorConfirmed}
                    onChange={(e) => setMinorConfirmed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-next-border accent-next-accent"
                  />
                  <span>{t.steps.card.minorLabel}</span>
                </label>
              </div>

              {saveError && (
                <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                  {saveError}
                </div>
              )}

              {saveSuccess && (
                <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-300">
                  {saveSuccess}
                </div>
              )}

              <div className="mt-5 flex justify-end">
                <button
                  type="submit"
                  disabled={saveLoading}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-next-bg transition-colors hover:bg-white/90 disabled:opacity-60"
                >
                  <Save className="h-4 w-4" />
                  <span>
                    {saveLoading
                      ? t.steps.card.saving
                      : savedRef
                        ? t.steps.card.updateBtn
                        : t.steps.card.saveBtn}
                  </span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
