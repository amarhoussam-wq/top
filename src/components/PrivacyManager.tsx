import React, { useEffect, useState } from 'react';
import { Save, Search, ShieldCheck, Trash2 } from 'lucide-react';
import {
  INTEREST_OPTIONS,
  PARTICIPATION_OPTIONS,
  SKILL_OPTIONS,
  translations,
} from '@/i18n/translations';
import { useLang } from '@/lib/language';
import { api, type PublicProfile } from '@/lib/api';

export default function PrivacyManager() {
  const [lang] = useLang();
  const t = translations[lang];

  const [refInput, setRefInput] = useState('');
  const [profile, setProfile] = useState<PublicProfile | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  // Editable fields
  const [displayName, setDisplayName] = useState('');
  const [municipality, setMunicipality] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [participation, setParticipation] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('nextid_saved_ref');
      if (saved) setRefInput(saved);
    } catch {
      // ignore
    }
  }, []);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);
    try {
      const res = await api.getProfile(refInput.trim().toUpperCase());
      setProfile(res.profile);
      setDisplayName(res.profile.displayName || '');
      setMunicipality(res.profile.municipality || '');
      setInterests(res.profile.interests || []);
      setSkills(res.profile.skills || []);
      setParticipation(res.profile.participationPreferences || []);
    } catch (err) {
      setProfile(null);
      setError(err instanceof Error ? err.message : 'Profile lookup failed.');
    } finally {
      setLoading(false);
    }
  };

  const toggle = (
    id: string,
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter(list.includes(id) ? list.filter((i) => i !== id) : [...list, id]);
  };

  const handleUpdate = async () => {
    if (!profile) return;
    setError(null);
    setMessage(null);
    setSaving(true);
    try {
      const res = await api.updateProfile(profile.publicReference, {
        displayName: displayName.trim() || undefined,
        municipality: municipality.trim() || undefined,
        interests,
        skills,
        participationPreferences: participation,
      });
      setProfile(res.profile);
      setMessage(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!profile) return;
    setError(null);
    setMessage(null);
    setDeleting(true);
    try {
      await api.deleteProfile(profile.publicReference);
      setProfile(null);
      try {
        window.localStorage.removeItem('nextid_saved_ref');
      } catch {
        // ignore
      }
      setMessage(t.privacy.deleteSuccess);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <section className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6">
      <div>
        <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
          {t.privacy.title}
        </h1>
        <p className="mt-2 text-sm text-next-muted sm:text-base">
          {t.privacy.subtitle}
        </p>
      </div>

      {/* Privacy Rules */}
      <div className="rounded-3xl border border-next-border bg-next-card p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="h-5 w-5 text-next-accent" />
          <h2 className="text-xl font-bold text-white">{t.privacy.rulesTitle}</h2>
        </div>
        <ul className="mt-4 space-y-2.5 text-sm text-next-muted">
          {t.privacy.rules.map((rule, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-next-accent" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Profile Lookup, Edit & Delete */}
      <div className="rounded-3xl border border-next-border bg-next-card p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white">{t.privacy.manageTitle}</h2>
        <p className="mt-1 text-sm text-next-muted">{t.privacy.manageDesc}</p>

        <form onSubmit={handleLookup} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            required
            value={refInput}
            onChange={(e) => setRefInput(e.target.value)}
            placeholder={t.privacy.refPlaceholder}
            className="flex-1 rounded-xl border border-next-border bg-next-bg px-4 py-2.5 font-mono text-sm uppercase text-white placeholder-next-muted focus:border-next-accent focus:outline-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-next-accent px-5 py-2.5 text-sm font-bold text-white hover:bg-next-accent-hover disabled:opacity-60"
          >
            <Search className="h-4 w-4" />
            <span>{loading ? t.privacy.lookingUp : t.privacy.lookupBtn}</span>
          </button>
        </form>

        {error && (
          <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
            {error}
          </div>
        )}

        {message && (
          <div className="mt-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-300">
            {message}
          </div>
        )}

        {profile && (
          <div className="mt-6 space-y-6 border-t border-next-border pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-base font-bold text-next-accent">
                {profile.publicReference}
              </span>
              <span className="text-xs text-next-muted">
                {new Date(profile.createdAt).toLocaleDateString()}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder={t.steps.card.displayName}
                className="rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white placeholder-next-muted focus:border-next-accent focus:outline-none"
              />
              <input
                type="text"
                value={municipality}
                onChange={(e) => setMunicipality(e.target.value)}
                placeholder={t.steps.card.municipality}
                className="rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white placeholder-next-muted focus:border-next-accent focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-2 text-xs font-semibold text-next-muted">
                {t.steps.card.interestsLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {INTEREST_OPTIONS.map((item) => {
                  const active = interests.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggle(item.id, interests, setInterests)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-next-accent bg-next-accent/20 text-white'
                          : 'border-next-border bg-next-secondary text-next-muted'
                      }`}
                    >
                      {
                        t.steps.interests.items[
                          item.id as keyof typeof t.steps.interests.items
                        ]
                      }
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-semibold text-next-muted">
                {t.steps.card.skillsLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {SKILL_OPTIONS.map((item) => {
                  const active = skills.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggle(item.id, skills, setSkills)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-next-accent bg-next-accent/20 text-white'
                          : 'border-next-border bg-next-secondary text-next-muted'
                      }`}
                    >
                      {t.steps.skills.items[item.id as keyof typeof t.steps.skills.items]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-semibold text-next-muted">
                {t.steps.card.participationLabel}
              </div>
              <div className="flex flex-wrap gap-2">
                {PARTICIPATION_OPTIONS.map((item) => {
                  const active = participation.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggle(item.id, participation, setParticipation)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-next-accent bg-next-accent/20 text-white'
                          : 'border-next-border bg-next-secondary text-next-muted'
                      }`}
                    >
                      {
                        t.steps.participation.items[
                          item.id as keyof typeof t.steps.participation.items
                        ].title
                      }
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-2.5 text-xs font-bold text-red-300 hover:bg-red-500/20 disabled:opacity-60"
              >
                <Trash2 className="h-4 w-4" />
                <span>{deleting ? t.privacy.deleting : t.privacy.deleteBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleUpdate}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-next-bg hover:bg-white/90 disabled:opacity-60"
              >
                <Save className="h-4 w-4" />
                <span>{saving ? t.steps.card.saving : t.privacy.saveChangesBtn}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
