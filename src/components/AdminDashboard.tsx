import React, { useEffect, useState } from 'react';
import {
  BarChart3,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  FolderPlus,
  Lock,
  LogOut,
  RefreshCw,
  Trash2,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import { translations } from '@/i18n/translations';
import { useLang } from '@/lib/language';
import { api, type ActivityItem, type OpportunityItem } from '@/lib/api';

const API_BASE =
  (typeof import.meta !== 'undefined' && import.meta.env?.PUBLIC_API_URL) ||
  (typeof window !== 'undefined' && window.location.port === '4321'
    ? 'http://localhost:4000/api'
    : '/api');

interface CountItem {
  key: string;
  count: number;
}

interface AdminOverview {
  stats: {
    totalProfiles: number;
    totalOpportunities: number;
    totalActivities: number;
    totalSubmissions: number;
  };
  analytics: {
    interests: CountItem[];
    skills: CountItem[];
    participation: CountItem[];
    educationLevels?: CountItem[];
    municipalities: CountItem[];
  };
  profiles: Array<{
    _id: string;
    publicReference: string;
    displayName?: string;
    email?: string;
    phone?: string;
    municipality?: string;
    educationLevel?: string;
    cardImage?: string;
    cardBackImage?: string;
    isRegistered?: boolean;
    interests: string[];
    skills: string[];
    participationPreferences: string[];
    createdAt: string;
  }>;
  submissions: Array<{
    _id: string;
    referenceCode: string;
    type: string;
    category: string;
    description: string;
    municipality?: string;
    status: 'received' | 'under_review' | 'archived';
    createdAt: string;
  }>;
}

function encodeAdminKey(key: string): Record<string, string> {
  const bytes = new TextEncoder().encode(key);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return { 'x-admin-key-b64': btoa(binary) };
}

interface AdminDashboardProps {
  apiPrefix?: '/admin' | '/partner-admin';
  storageKey?: string;
  title?: string;
  passwordEnvName?: string;
}

export default function AdminDashboard({
  apiPrefix = '/admin',
  storageKey = 'nextid_admin_key',
  title = 'لوحة تحكم NEXT ID',
  passwordEnvName = 'ADMIN_PASSWORD',
}: AdminDashboardProps) {
  const [lang] = useLang();
  const t = translations[lang];

  const [password, setPassword] = useState('');
  const [adminKey, setAdminKey] = useState<string | null>(null);
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [opportunities, setOpportunities] = useState<OpportunityItem[]>([]);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<
    'analytics' | 'profiles' | 'submissions' | 'manage'
  >('profiles');
  const [profileFilter, setProfileFilter] = useState<'all' | 'pending' | 'registered'>('all');
  const [zoomedImage, setZoomedImage] = useState<{ src: string; label: string } | null>(null);

  // New Opportunity form
  const [oppTitle, setOppTitle] = useState('');
  const [oppDesc, setOppDesc] = useState('');
  const [oppCat, setOppCat] = useState('training');
  const [oppLoc, setOppLoc] = useState('المنيعة');
  const [oppDate, setOppDate] = useState('');
  const [oppUrl, setOppUrl] = useState('');
  const [manageMsg, setManageMsg] = useState<string | null>(null);

  // New Activity form
  const [actTitle, setActTitle] = useState('');
  const [actDesc, setActDesc] = useState('');
  const [actCat, setActCat] = useState('ورشة عمل');
  const [actImg, setActImg] = useState('/images/candidate.jpg');
  const [actDate, setActDate] = useState('');
  const [actLoc, setActLoc] = useState('المنيعة');

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(storageKey);
      if (saved) {
        setAdminKey(saved);
        void fetchAll(saved);
      }
    } catch {
      // ignore
    }
  }, [storageKey]);

  useEffect(() => {
    if (!adminKey) return;
    const interval = window.setInterval(() => {
      void fetchAll(adminKey, true);
    }, 15000);
    return () => window.clearInterval(interval);
  }, [adminKey]);

  const fetchAll = async (key: string, silent = false) => {
    if (!silent) setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}${apiPrefix}/overview?t=${Date.now()}`, {
        headers: encodeAdminKey(key),
        cache: 'no-store',
      });
      const text = await res.text();
      let data: AdminOverview & { error?: string };
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(text || `Request failed with status ${res.status}`);
      }
      if (!res.ok) {
        if (res.status === 401) {
          setOverview(null);
          setAdminKey(null);
          try {
            window.sessionStorage.removeItem(storageKey);
          } catch {
            // ignore
          }
        }
        throw new Error(data.error || 'Authentication failed');
      }
      setOverview(data);

      if (!silent) {
        const [oppRes, actRes] = await Promise.all([
          api.listOpportunities(),
          api.listActivities(),
        ]);
        setOpportunities(oppRes.opportunities);
        setActivities(actRes.activities);
      }
    } catch (err) {
      if (!silent) {
        setError(err instanceof Error ? err.message : 'Failed to load dashboard');
      }
    } finally {
      if (!silent) setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const key = password.trim();
    if (!key) return;
    try {
      window.sessionStorage.setItem(storageKey, key);
    } catch {
      // ignore
    }
    setAdminKey(key);
    await fetchAll(key);
  };

  const handleLogout = () => {
    setAdminKey(null);
    setOverview(null);
    setPassword('');
    try {
      window.sessionStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  const labelInterest = (id: string) =>
    t.steps.interests.items[id as keyof typeof t.steps.interests.items] || id;

  const labelSkill = (id: string) =>
    t.steps.skills.items[id as keyof typeof t.steps.skills.items] || id;

  const labelParticipation = (id: string) =>
    t.steps.participation.items[id as keyof typeof t.steps.participation.items]?.title || id;

  const labelEducation = (id: string) => {
    const map: Record<string, string> = {
      primary: 'ابتدائي',
      middle: 'متوسط',
      high: 'ثانوي',
      university: 'جامعي',
    };
    return map[id] || id;
  };

  const handleToggleRegistered = async (id: string, nextValue: boolean) => {
    if (!adminKey) return;
    setOverview((prev) =>
      prev
        ? {
            ...prev,
            profiles: prev.profiles.map((p) =>
              p._id === id ? { ...p, isRegistered: nextValue } : p
            ),
          }
        : prev
    );
    await fetch(`${API_BASE}${apiPrefix}/profiles/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...encodeAdminKey(adminKey) },
      body: JSON.stringify({ isRegistered: nextValue }),
    });
  };

  const handleSubmissionStatus = async (
    id: string,
    status: 'received' | 'under_review' | 'archived'
  ) => {
    if (!adminKey) return;
    await fetch(`${API_BASE}${apiPrefix}/submissions/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...encodeAdminKey(adminKey) },
      body: JSON.stringify({ status }),
    });
    await fetchAll(adminKey);
  };

  const handleAddOpportunity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminKey) return;
    setManageMsg(null);
    const res = await fetch(`${API_BASE}${apiPrefix}/opportunities`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...encodeAdminKey(adminKey) },
      body: JSON.stringify({
        title: oppTitle,
        description: oppDesc,
        category: oppCat,
        location: oppLoc,
        startDate: oppDate,
        registrationUrl: oppUrl,
        status: 'open',
      }),
    });
    if (res.ok) {
      setOppTitle('');
      setOppDesc('');
      setOppDate('');
      setOppUrl('');
      setManageMsg('تمت إضافة الفرصة بنجاح.');
      await fetchAll(adminKey);
    } else {
      const err = await res.json().catch(() => ({}));
      setManageMsg(err.error || 'تعذر إضافة الفرصة.');
    }
  };

  const handleDeleteOpportunity = async (id: string) => {
    if (!adminKey) return;
    await fetch(`${API_BASE}${apiPrefix}/opportunities/${id}`, {
      method: 'DELETE',
      headers: encodeAdminKey(adminKey),
    });
    await fetchAll(adminKey);
  };

  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminKey) return;
    setManageMsg(null);
    const res = await fetch(`${API_BASE}${apiPrefix}/activities`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...encodeAdminKey(adminKey) },
      body: JSON.stringify({
        title: actTitle,
        description: actDesc,
        category: actCat,
        image: actImg,
        date: actDate,
        location: actLoc,
        status: 'upcoming',
      }),
    });
    if (res.ok) {
      setActTitle('');
      setActDesc('');
      setActDate('');
      setManageMsg('تمت إضافة النشاط بنجاح.');
      await fetchAll(adminKey);
    } else {
      const err = await res.json().catch(() => ({}));
      setManageMsg(err.error || 'تعذر إضافة النشاط.');
    }
  };

  const handleDeleteActivity = async (id: string) => {
    if (!adminKey) return;
    await fetch(`${API_BASE}${apiPrefix}/activities/${id}`, {
      method: 'DELETE',
      headers: encodeAdminKey(adminKey),
    });
    await fetchAll(adminKey);
  };

  if (!adminKey || !overview) {
    return (
      <section className="mx-auto max-w-md px-4 py-16 sm:px-6">
        <div className="glass-panel rounded-3xl border border-white/10 p-6 sm:p-8">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-next-accent/15 text-next-accent">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="text-center text-2xl font-extrabold text-white">
            {title}
          </h1>
          <p className="mt-2 text-center text-xs text-next-muted">
            أدخل كلمة مرور الإدارة ({passwordEnvName}) لعرض الطلبات وإدارة المحتوى.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="كلمة مرور الإدارة"
              className="w-full rounded-xl border border-next-border bg-next-bg px-4 py-3 text-sm text-white placeholder-next-muted focus:border-next-accent focus:outline-none"
            />
            {error && (
              <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-next-accent py-3 text-sm font-bold text-white hover:bg-next-accent-hover disabled:opacity-60"
            >
              {loading ? 'جاري التحقق...' : 'دخول إلى لوحة التحكم'}
            </button>
          </form>
        </div>
      </section>
    );
  }

  const renderBarList = (
    title: string,
    items: CountItem[],
    labelFn: (key: string) => string
  ) => {
    const max = items[0]?.count || 1;
    return (
      <div className="rounded-3xl border border-next-border bg-next-card p-5 sm:p-6">
        <h3 className="text-base font-bold text-white">{title}</h3>
        {items.length === 0 ? (
          <p className="mt-4 text-xs text-next-muted">لا توجد بيانات محفوظة بعد.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {items.map((item) => (
              <div key={item.key}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-white">{labelFn(item.key)}</span>
                  <span className="font-mono text-next-accent">{item.count}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-next-secondary">
                  <div
                    className="h-full rounded-full bg-next-accent"
                    style={{ width: `${Math.round((item.count / max) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1 text-xs text-next-muted sm:text-sm">
            متابعة اختيارات واهتمامات الشباب، المقترحات، والفرص والأنشطة.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => fetchAll(adminKey)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-next-border bg-next-card px-3.5 py-2 text-xs font-semibold text-white hover:bg-next-secondary"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>تحديث</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-semibold text-red-300 hover:bg-red-500/20"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>خروج</span>
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-next-border bg-next-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-next-muted">
            <span>ملفات الشباب المحفوظة</span>
            <Users className="h-4 w-4 text-next-accent" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">
            {overview.stats.totalProfiles}
          </div>
        </div>
        <div className="rounded-2xl border border-next-border bg-next-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-next-muted">
            <span>الأفكار والمقترحات</span>
            <FileText className="h-4 w-4 text-next-accent" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">
            {overview.stats.totalSubmissions}
          </div>
        </div>
        <div className="rounded-2xl border border-next-border bg-next-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-next-muted">
            <span>الفرص المنشورة</span>
            <BarChart3 className="h-4 w-4 text-next-accent" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">
            {overview.stats.totalOpportunities}
          </div>
        </div>
        <div className="rounded-2xl border border-next-border bg-next-card p-4 sm:p-5">
          <div className="flex items-center justify-between text-xs text-next-muted">
            <span>الأنشطة</span>
            <Calendar className="h-4 w-4 text-next-accent" />
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white">
            {overview.stats.totalActivities}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-next-border pb-3">
        {[
          { id: 'analytics', label: 'تحليل الاهتمامات والمهارات' },
          { id: 'profiles', label: `ملفات الشباب (${overview.profiles.length})` },
          { id: 'submissions', label: `الأفكار والمبادرات (${overview.submissions.length})` },
          { id: 'manage', label: 'إضافة الفرص والأنشطة' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
              activeTab === tab.id
                ? 'bg-next-accent text-white'
                : 'border border-next-border bg-next-card text-next-muted hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Analytics */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {renderBarList('أكثر الاهتمامات اختياراً', overview.analytics.interests, labelInterest)}
          {renderBarList('أكثر المهارات المطلوبة', overview.analytics.skills, labelSkill)}
          {renderBarList(
            'طرق المشاركة المفضلة',
            overview.analytics.participation,
            labelParticipation
          )}
          {renderBarList(
            'المستوى الدراسي',
            overview.analytics.educationLevels || [],
            labelEducation
          )}
          {renderBarList('توزيع البلديات', overview.analytics.municipalities, (k) => k)}
        </div>
      )}

      {/* Tab 2: Profiles */}
      {activeTab === 'profiles' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: `الكل (${overview.profiles.length})` },
              {
                id: 'pending',
                label: `لم يُسجّل بعد (${overview.profiles.filter((p) => !p.isRegistered).length})`,
              },
              {
                id: 'registered',
                label: `تم التسجيل (${overview.profiles.filter((p) => p.isRegistered).length})`,
              },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setProfileFilter(f.id as typeof profileFilter)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  profileFilter === f.id
                    ? 'bg-white text-next-bg'
                    : 'border border-next-border bg-next-card text-next-muted hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {overview.profiles.filter((p) => {
              if (profileFilter === 'pending') return !p.isRegistered;
              if (profileFilter === 'registered') return Boolean(p.isRegistered);
              return true;
            }).length === 0 ? (
              <p className="text-sm text-next-muted">لا توجد ملفات مطابقة حالياً.</p>
            ) : (
              overview.profiles
                .filter((p) => {
                  if (profileFilter === 'pending') return !p.isRegistered;
                  if (profileFilter === 'registered') return Boolean(p.isRegistered);
                  return true;
                })
                .map((p) => (
                  <div
                    key={p._id}
                    className={`rounded-2xl border p-5 space-y-3 transition-colors ${
                      p.isRegistered
                        ? 'border-emerald-500/40 bg-emerald-500/5'
                        : 'border-next-border bg-next-card'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-next-accent">
                        {p.publicReference}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-next-muted">
                          {new Date(p.createdAt).toLocaleDateString()}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleToggleRegistered(p._id, !p.isRegistered)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                            p.isRegistered
                              ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                              : 'border border-next-border bg-next-secondary text-white hover:border-emerald-500/60 hover:bg-emerald-500/15'
                          }`}
                        >
                          {p.isRegistered ? (
                            <>
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              <span>تم التسجيل</span>
                            </>
                          ) : (
                            <>
                              <Clock className="h-3.5 w-3.5 text-amber-400" />
                              <span>تحديد كـ تم التسجيل</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {p.displayName || 'مشارك بدون اسم'}{' '}
                      {p.municipality && (
                        <span className="text-xs font-normal text-next-muted">
                          • {p.municipality}
                        </span>
                      )}
                      {p.educationLevel && (
                        <span className="ms-2 inline-block rounded-md bg-next-accent/15 px-2 py-0.5 text-[11px] font-semibold text-next-accent">
                          {labelEducation(p.educationLevel)}
                        </span>
                      )}
                    </div>
                    {(p.email || p.phone) && (
                      <div className="flex flex-wrap gap-3 text-xs text-next-muted">
                        {p.email && <span>📧 {p.email}</span>}
                        {p.phone && <span dir="ltr">📞 {p.phone}</span>}
                      </div>
                    )}
                    {(p.cardImage || p.cardBackImage) && (
                      <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
                        {p.cardImage && (
                          <div>
                            <span className="mb-1 block text-[10px] text-next-muted">الأمام (اضغط للتكبير)</span>
                            <button
                              type="button"
                              onClick={() =>
                                setZoomedImage({
                                  src: p.cardImage!,
                                  label: `${p.displayName || p.publicReference} — الأمام`,
                                })
                              }
                              className="group relative block w-full overflow-hidden rounded-xl border border-next-border bg-next-bg text-start transition-colors hover:border-next-accent"
                            >
                              <img
                                src={p.cardImage}
                                alt={`${p.publicReference} front`}
                                className="max-h-36 w-full object-contain"
                                loading="lazy"
                              />
                              <span className="absolute bottom-2 left-2 rounded-lg bg-black/70 p-1 text-white opacity-80 transition-opacity group-hover:opacity-100">
                                <ZoomIn className="h-3.5 w-3.5" />
                              </span>
                            </button>
                          </div>
                        )}
                        {p.cardBackImage && (
                          <div>
                            <span className="mb-1 block text-[10px] text-next-muted">الخلف (اضغط للتكبير)</span>
                            <button
                              type="button"
                              onClick={() =>
                                setZoomedImage({
                                  src: p.cardBackImage!,
                                  label: `${p.displayName || p.publicReference} — الخلف`,
                                })
                              }
                              className="group relative block w-full overflow-hidden rounded-xl border border-next-border bg-next-bg text-start transition-colors hover:border-next-accent"
                            >
                              <img
                                src={p.cardBackImage}
                                alt={`${p.publicReference} back`}
                                className="max-h-36 w-full object-contain"
                                loading="lazy"
                              />
                              <span className="absolute bottom-2 left-2 rounded-lg bg-black/70 p-1 text-white opacity-80 transition-opacity group-hover:opacity-100">
                                <ZoomIn className="h-3.5 w-3.5" />
                              </span>
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {p.interests.map((id) => (
                        <span
                          key={id}
                          className="rounded-md bg-next-accent/15 px-2 py-0.5 text-[11px] text-white"
                        >
                          {labelInterest(id)}
                        </span>
                      ))}
                      {p.skills.map((id) => (
                        <span
                          key={id}
                          className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-next-muted"
                        >
                          {labelSkill(id)}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Submissions */}
      {activeTab === 'submissions' && (
        <div className="space-y-4">
          {overview.submissions.length === 0 ? (
            <p className="text-sm text-next-muted">لا توجد مقترحات مرسلة بعد.</p>
          ) : (
            overview.submissions.map((s) => (
              <div
                key={s._id}
                className="rounded-2xl border border-next-border bg-next-card p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-next-accent">
                      {s.referenceCode}
                    </span>
                    <span className="rounded-md bg-next-secondary px-2 py-0.5 text-xs text-white">
                      {s.type} • {s.category}
                    </span>
                  </div>
                  <select
                    value={s.status}
                    onChange={(e) =>
                      handleSubmissionStatus(
                        s._id,
                        e.target.value as 'received' | 'under_review' | 'archived'
                      )
                    }
                    className="rounded-lg border border-next-border bg-next-bg px-2.5 py-1 text-xs text-white"
                  >
                    <option value="received">مستلم</option>
                    <option value="under_review">قيد المراجعة</option>
                    <option value="archived">مؤرشف</option>
                  </select>
                </div>
                <p className="text-sm text-white/90">{s.description}</p>
                {s.municipality && (
                  <p className="text-xs text-next-muted">البلدية: {s.municipality}</p>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 4: Manage Opportunities & Activities */}
      {activeTab === 'manage' && (
        <div className="space-y-8">
          {manageMsg && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-300">
              {manageMsg}
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Add Opportunity */}
            <form
              onSubmit={handleAddOpportunity}
              className="rounded-3xl border border-next-border bg-next-card p-6 space-y-4"
            >
              <div className="flex items-center gap-2">
                <FolderPlus className="h-5 w-5 text-next-accent" />
                <h3 className="text-lg font-bold text-white">إضافة فرصة جديدة</h3>
              </div>
              <input
                type="text"
                required
                placeholder="عنوان الفرصة"
                value={oppTitle}
                onChange={(e) => setOppTitle(e.target.value)}
                className="w-full rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white"
              />
              <textarea
                required
                minLength={10}
                rows={3}
                placeholder="وصف الفرصة"
                value={oppDesc}
                onChange={(e) => setOppDesc(e.target.value)}
                className="w-full rounded-xl border border-next-border bg-next-bg p-3.5 text-sm text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={oppCat}
                  onChange={(e) => setOppCat(e.target.value)}
                  className="rounded-xl border border-next-border bg-next-bg px-3 py-2.5 text-sm text-white"
                >
                  <option value="training">تدريب</option>
                  <option value="workshops">ورش عمل</option>
                  <option value="competitions">مسابقات</option>
                  <option value="volunteering">تطوع</option>
                  <option value="innovation">ابتكار</option>
                  <option value="entrepreneurship">ريادة أعمال</option>
                </select>
                <input
                  type="text"
                  required
                  placeholder="المكان"
                  value={oppLoc}
                  onChange={(e) => setOppLoc(e.target.value)}
                  className="rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="date"
                  required
                  value={oppDate}
                  onChange={(e) => setOppDate(e.target.value)}
                  className="rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white"
                />
                <input
                  type="url"
                  required
                  placeholder="https://..."
                  value={oppUrl}
                  onChange={(e) => setOppUrl(e.target.value)}
                  className="rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-next-accent py-2.5 text-sm font-bold text-white hover:bg-next-accent-hover"
              >
                نشر الفرصة
              </button>
            </form>

            {/* Add Activity */}
            <form
              onSubmit={handleAddActivity}
              className="rounded-3xl border border-next-border bg-next-card p-6 space-y-4"
            >
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-next-accent" />
                <h3 className="text-lg font-bold text-white">إضافة نشاط جديد</h3>
              </div>
              <input
                type="text"
                required
                placeholder="عنوان النشاط"
                value={actTitle}
                onChange={(e) => setActTitle(e.target.value)}
                className="w-full rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white"
              />
              <textarea
                required
                minLength={10}
                rows={3}
                placeholder="وصف النشاط"
                value={actDesc}
                onChange={(e) => setActDesc(e.target.value)}
                className="w-full rounded-xl border border-next-border bg-next-bg p-3.5 text-sm text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="التصنيف"
                  value={actCat}
                  onChange={(e) => setActCat(e.target.value)}
                  className="rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white"
                />
                <input
                  type="text"
                  required
                  placeholder="المكان"
                  value={actLoc}
                  onChange={(e) => setActLoc(e.target.value)}
                  className="rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="date"
                  required
                  value={actDate}
                  onChange={(e) => setActDate(e.target.value)}
                  className="rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white"
                />
                <input
                  type="text"
                  required
                  placeholder="رابط الصورة"
                  value={actImg}
                  onChange={(e) => setActImg(e.target.value)}
                  className="rounded-xl border border-next-border bg-next-bg px-3.5 py-2.5 text-sm text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-white py-2.5 text-sm font-bold text-next-bg hover:bg-white/90"
              >
                نشر النشاط
              </button>
            </form>
          </div>

          {/* Existing items list for quick deletion */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-next-border bg-next-card p-5 space-y-3">
              <h4 className="font-bold text-white">الفرص الحالية ({opportunities.length})</h4>
              {opportunities.map((o) => (
                <div
                  key={o._id}
                  className="flex items-center justify-between gap-2 rounded-xl bg-next-secondary px-3 py-2 text-xs"
                >
                  <span className="truncate text-white">{o.title}</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteOpportunity(o._id)}
                    className="text-red-400 hover:text-red-300"
                    aria-label="Delete opportunity"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-next-border bg-next-card p-5 space-y-3">
              <h4 className="font-bold text-white">الأنشطة الحالية ({activities.length})</h4>
              {activities.map((a) => (
                <div
                  key={a._id}
                  className="flex items-center justify-between gap-2 rounded-xl bg-next-secondary px-3 py-2 text-xs"
                >
                  <span className="truncate text-white">{a.title}</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteActivity(a._id)}
                    className="text-red-400 hover:text-red-300"
                    aria-label="Delete activity"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Image Zoom Modal */}
      {zoomedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomedImage(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-next-card p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="truncate text-sm font-bold text-white">
                {zoomedImage.label}
              </span>
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                className="rounded-xl border border-next-border bg-next-secondary p-2 text-white hover:bg-next-accent"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[80vh] overflow-auto rounded-2xl bg-next-bg p-2 text-center">
              <img
                src={zoomedImage.src}
                alt={zoomedImage.label}
                className="mx-auto max-h-[76vh] w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
