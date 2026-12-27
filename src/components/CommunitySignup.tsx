import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  GraduationCap,
  ImagePlus,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useLang } from '@/lib/language';
import { api } from '@/lib/api';

const copy = {
  ar: {
    badge: 'منصة الشباب الرقمية — المنيعة',
    title: 'NEXT ID',
    headline: 'سجل لدعم ترشح الشاب عمر حسام',
    subtitle:
      'اترك اسمك ووسيلة التواصل للمشاركة في الدورات، الورشات، والمبادرات المحلية في ولاية المنيعة — بكل خصوصية وأمان دون أي وثائق هوية.',
    taglineEn: 'YOUR IDEAS. YOUR FUTURE.',
    taglineAr: 'أفكارك تصنع الفرق.',
    nameLabel: 'الاسم الكامل بالفرنسية *',
    namePlaceholder: 'مثال: Ahmed Benali',
    emailLabel: 'البريد الإلكتروني *',
    emailPlaceholder: 'name@example.com',
    phoneLabel: 'رقم الهاتف *',
    phonePlaceholder: '05XX XX XX XX',
    municipalityLabel: 'البلدية *',
    municipalityPlaceholder: 'المنيعة، حاسي الفحل...',
    educationLabel: 'المستوى الدراسي *',
    educationLevels: {
      primary: 'ابتدائي',
      middle: 'متوسط',
      high: 'ثانوي',
      university: 'جامعي',
    },
    cardFrontLabel: 'رفع صورة البطاقة (من الأمام) *',
    cardBackLabel: 'رفع صورة البطاقة (من الخلف) *',
    cardHint: 'PNG أو JPG أو WEBP — الحد الأقصى 1 ميغابايت',
    cardTooLarge: 'حجم الصورة كبير جداً (الحد الأقصى 1 ميغابايت).',
    cardInvalidType: 'يرجى اختيار صورة بصيغة PNG أو JPG أو WEBP فقط.',
    missingPrefix: 'يرجى إكمال الحقول الناقصة قبل الإرسال:',
    fieldNames: {
      displayName: 'الاسم الكامل بالفرنسية',
      municipality: 'البلدية',
      email: 'البريد الإلكتروني الصحيح',
      phone: 'رقم الهاتف الصحيح',
      educationLevel: 'المستوى الدراسي',
      cardImage: 'صورة البطاقة (من الأمام)',
      cardBackImage: 'صورة البطاقة (من الخلف)',
    },
    consentLabel:
      'أوافق صراحةً على حفظ بيانات التواصل الخاصة بي للتواصل بخصوص المبادرات والأنشطة الشبابية، وأفهم أنه يمكنني حذف ملفي في أي وقت عبر صفحة الخصوصية.',
    minorLabel:
      'إذا كان عمري أقل من 18 عاماً، أؤكد أنني أستخدم المنصة بموافقة ولي الأمر.',
    privacyNote:
      'حماية الخصوصية: لا نطلب أبداً بطاقة التعريف الوطنية أو أي وثائق رسمية، والمشاركة في الفرص متاحة للجميع.',
    submitBtn: 'تسجيل البيانات بأمان',
    submitting: 'جاري الحفظ...',
    contactRequired: 'يرجى إدخال البريد الإلكتروني أو رقم الهاتف على الأقل.',
    consentRequired: 'يرجى الموافقة على سياسة الخصوصية للمتابعة.',
    successTitle: 'تم تسجيل بياناتك بنجاح!',
    successDesc:
      'شكراً لانضمامك إلينا. احتفظ بالرقم المرجعي العام الخاص بك في حال رغبت في تعديل بياناتك أو حذفها لاحقاً:',
    manageLink: 'إدارة أو حذف بياناتي',
    anotherBtn: 'تسجيل مشارك آخر',
  },
  fr: {
    badge: 'Plateforme Jeunesse Numérique — El Menéa',
    title: 'NEXT ID',
    headline: 'Inscrivez-vous pour soutenir la candidature du jeune Amar Houssam',
    subtitle:
      'Laissez vos coordonnées pour rejoindre les formations, ateliers et initiatives locales à El Menéa — en toute sécurité et sans aucun document d’identité.',
    taglineEn: 'YOUR IDEAS. YOUR FUTURE.',
    taglineAr: 'أفكارك تصنع الفرق.',
    nameLabel: 'Nom complet en français *',
    namePlaceholder: 'Ex : Ahmed Benali',
    emailLabel: 'Adresse e-mail *',
    emailPlaceholder: 'nom@exemple.com',
    phoneLabel: 'Numéro de téléphone *',
    phonePlaceholder: '05XX XX XX XX',
    municipalityLabel: 'Commune *',
    municipalityPlaceholder: 'El Menéa, Hassi El Fehal...',
    educationLabel: 'Niveau scolaire / universitaire *',
    educationLevels: {
      primary: 'Primaire',
      middle: 'Moyen (CEM)',
      high: 'Secondaire (Lycée)',
      university: 'Universitaire',
    },
    cardFrontLabel: 'Carte (Recto / Face avant) *',
    cardBackLabel: 'Carte (Verso / Face arrière) *',
    cardHint: 'PNG, JPG ou WEBP — max 1 Mo',
    cardTooLarge: 'L’image dépasse la taille maximale de 1 Mo.',
    cardInvalidType: 'Veuillez sélectionner une image PNG, JPG ou WEBP.',
    missingPrefix: 'Veuillez compléter les champs manquants :',
    fieldNames: {
      displayName: 'Nom complet en français',
      municipality: 'Commune',
      email: 'Adresse e-mail valide',
      phone: 'Numéro de téléphone valide',
      educationLevel: 'Niveau scolaire',
      cardImage: 'Photo de la carte (Recto)',
      cardBackImage: 'Photo de la carte (Verso)',
    },
    consentLabel:
      'J’accepte explicitement l’enregistrement de mes coordonnées pour être informé des activités jeunesse, et je peux supprimer mon profil à tout moment.',
    minorLabel:
      'Si j’ai moins de 18 ans, je confirme utiliser cette plateforme avec l’accord d’un parent ou tuteur.',
    privacyNote:
      'Confidentialité : nous ne demandons jamais de carte d’identité nationale ni de document officiel.',
    submitBtn: 'Enregistrer en toute sécurité',
    submitting: 'Enregistrement...',
    contactRequired: 'Veuillez saisir au moins un e-mail ou un numéro de téléphone.',
    consentRequired: 'Veuillez accepter la politique de confidentialité pour continuer.',
    successTitle: 'Inscription enregistrée avec succès !',
    successDesc:
      'Merci pour votre participation. Conservez votre référence publique pour modifier ou supprimer vos données à tout moment :',
    manageLink: 'Gérer ou supprimer mes données',
    anotherBtn: 'Nouvelle inscription',
  },
  en: {
    badge: 'Digital Youth Platform — El Menia',
    title: 'NEXT ID',
    headline: 'Register to Support the Candidacy of Amar Houssam',
    subtitle:
      'Share your contact details to stay updated on training, workshops, and local youth initiatives in El Menia — safely and without any official ID documents.',
    taglineEn: 'YOUR IDEAS. YOUR FUTURE.',
    taglineAr: 'أفكارك تصنع الفرق.',
    nameLabel: 'Full Name in French *',
    namePlaceholder: 'e.g. Ahmed Benali',
    emailLabel: 'Email Address *',
    emailPlaceholder: 'name@example.com',
    phoneLabel: 'Phone Number *',
    phonePlaceholder: '05XX XX XX XX',
    municipalityLabel: 'Municipality *',
    municipalityPlaceholder: 'El Menia, Hassi El Fehal...',
    educationLabel: 'Education Level *',
    educationLevels: {
      primary: 'Primary',
      middle: 'Middle School',
      high: 'High School',
      university: 'University',
    },
    cardFrontLabel: 'Card Image (Front) *',
    cardBackLabel: 'Card Image (Back) *',
    cardHint: 'PNG, JPG or WEBP — max 1 MB',
    cardTooLarge: 'Image size exceeds the 1 MB limit.',
    cardInvalidType: 'Please select a PNG, JPG, or WEBP image only.',
    missingPrefix: 'Please complete the missing fields before submitting:',
    fieldNames: {
      displayName: 'Full Name in French',
      municipality: 'Municipality',
      email: 'Valid Email Address',
      phone: 'Valid Phone Number',
      educationLevel: 'Education Level',
      cardImage: 'Card Image (Front)',
      cardBackImage: 'Card Image (Back)',
    },
    consentLabel:
      'I explicitly consent to saving my contact details for youth initiatives and updates, and I understand I can delete my profile at any time.',
    minorLabel:
      'If I am under 18, I confirm I am using this platform with a parent or guardian’s consent.',
    privacyNote:
      'Privacy Guarantee: We never request national ID cards or official documents.',
    submitBtn: 'Register Safely',
    submitting: 'Saving...',
    contactRequired: 'Please provide at least an email address or a phone number.',
    consentRequired: 'Please accept the privacy consent to continue.',
    successTitle: 'Successfully Registered!',
    successDesc:
      'Thank you for joining. Keep your public reference if you ever wish to edit or delete your details:',
    manageLink: 'Manage or Delete My Data',
    anotherBtn: 'Register Another Person',
  },
} as const;

interface CommunitySignupProps {
  board?: 'main' | 'partner';
  headlineOverride?: string;
}

export default function CommunitySignup({
  board = 'main',
  headlineOverride,
}: CommunitySignupProps) {
  const [lang] = useLang();
  const c = copy[lang];

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [municipality, setMunicipality] = useState('');
  const [educationLevel, setEducationLevel] = useState<
    'primary' | 'middle' | 'high' | 'university' | ''
  >('');
  const [cardImage, setCardImage] = useState<string | null>(null);
  const [cardBackImage, setCardBackImage] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const [savedRef, setSavedRef] = useState<string | null>(null);

  const compressImageToDataUrl = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error(c.cardInvalidType));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error(c.cardInvalidType));
        img.onload = () => {
          const maxDim = 1280;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(String(reader.result));
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', 0.82);
          resolve(compressed);
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: React.Dispatch<React.SetStateAction<string | null>>
  ) => {
    setError(null);
    setMissingFields([]);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setError(c.cardInvalidType);
      e.target.value = '';
      return;
    }

    try {
      const dataUrl = await compressImageToDataUrl(file);
      if (dataUrl.length > 1_450_000) {
        setError(c.cardTooLarge);
        e.target.value = '';
        return;
      }
      setter(dataUrl);
    } catch {
      setError(c.cardInvalidType);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const missing: string[] = [];
    if (displayName.trim().length < 2) missing.push(c.fieldNames.displayName);
    if (municipality.trim().length < 2) missing.push(c.fieldNames.municipality);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) missing.push(c.fieldNames.email);
    if (!/^[0-9+\s()-]{6,20}$/.test(phone.trim())) missing.push(c.fieldNames.phone);
    if (!educationLevel) missing.push(c.fieldNames.educationLevel);
    if (!cardImage) missing.push(c.fieldNames.cardImage);
    if (!cardBackImage) missing.push(c.fieldNames.cardBackImage);

    setMissingFields(missing);
    if (missing.length > 0) {
      setError(c.missingPrefix);
      return;
    }

    setLoading(true);
    try {
      const res = await api.createProfile({
        displayName: displayName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        municipality: municipality.trim(),
        educationLevel: educationLevel as 'primary' | 'middle' | 'high' | 'university',
        cardImage: cardImage!,
        cardBackImage: cardBackImage!,
        board,
        interests: [],
        skills: [],
        participationPreferences: [],
        consent: {
          accepted: true,
          isMinorGuardianConfirmed: false,
          policyVersion: '1.0',
        },
      });
      setSavedRef(res.profile.publicReference);
      setMissingFields([]);
      setDisplayName('');
      setEmail('');
      setPhone('');
      setMunicipality('');
      setEducationLevel('');
      setCardImage(null);
      setCardBackImage(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden py-10 sm:py-16">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-next-accent/15 blur-[120px]" />

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="glass-panel rounded-3xl border border-white/10 p-5 sm:p-10">
          <div className="text-center">
            <div className="mx-auto mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-next-accent/30 bg-next-accent/10 px-3.5 py-1.5 text-[11px] font-semibold text-next-accent sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{c.badge}</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              NEXT <span className="text-next-accent">ID</span>
            </h1>

            <p className="mt-3 text-xl font-bold text-white sm:text-2xl">
              {headlineOverride || c.headline}
            </p>

            {board !== 'partner' && (
              <div className="mt-4 flex flex-col items-center justify-center gap-0.5 text-[11px] tracking-widest text-next-muted">
                <span>{c.taglineEn}</span>
                <span className="text-xs font-semibold text-white/90">{c.taglineAr}</span>
              </div>
            )}
          </div>

          {savedRef ? (
            <div className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
              <h2 className="mt-3 text-xl font-bold text-white">{c.successTitle}</h2>
              <p className="mt-2 text-sm text-next-muted">{c.successDesc}</p>
              <div className="mt-4 inline-block rounded-xl border border-emerald-500/40 bg-next-bg px-5 py-2.5 font-mono text-lg font-bold tracking-wider text-emerald-300">
                {savedRef}
              </div>

              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="/privacy"
                  className="w-full rounded-xl border border-next-border bg-next-card px-5 py-2.5 text-xs font-semibold text-white hover:bg-next-secondary sm:w-auto"
                >
                  {c.manageLink}
                </a>
                <button
                  type="button"
                  onClick={() => setSavedRef(null)}
                  className="w-full rounded-xl bg-next-accent px-5 py-2.5 text-xs font-bold text-white hover:bg-next-accent-hover sm:w-auto"
                >
                  {c.anotherBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-next-muted">
                    {c.nameLabel}
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-next-muted ltr:left-3.5 rtl:right-3.5" />
                    <input
                      type="text"
                      maxLength={80}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder={c.namePlaceholder}
                      className="w-full rounded-xl border border-next-border bg-next-bg py-3 text-sm text-white placeholder-next-muted focus:border-next-accent focus:outline-none ltr:pl-10 ltr:pr-4 rtl:pr-10 rtl:pl-4"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-next-muted">
                    {c.municipalityLabel}
                  </label>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-next-muted ltr:left-3.5 rtl:right-3.5" />
                    <input
                      type="text"
                      maxLength={80}
                      value={municipality}
                      onChange={(e) => setMunicipality(e.target.value)}
                      placeholder={c.municipalityPlaceholder}
                      className="w-full rounded-xl border border-next-border bg-next-bg py-3 text-sm text-white placeholder-next-muted focus:border-next-accent focus:outline-none ltr:pl-10 ltr:pr-4 rtl:pr-10 rtl:pl-4"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-next-muted">
                    {c.emailLabel}
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-next-muted ltr:left-3.5 rtl:right-3.5" />
                    <input
                      type="email"
                      maxLength={120}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={c.emailPlaceholder}
                      className="w-full rounded-xl border border-next-border bg-next-bg py-3 text-sm text-white placeholder-next-muted focus:border-next-accent focus:outline-none ltr:pl-10 ltr:pr-4 rtl:pr-10 rtl:pl-4"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-next-muted">
                    {c.phoneLabel}
                  </label>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-next-muted ltr:left-3.5 rtl:right-3.5" />
                    <input
                      type="tel"
                      maxLength={20}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={c.phonePlaceholder}
                      dir="ltr"
                      className="w-full rounded-xl border border-next-border bg-next-bg py-3 text-sm text-white placeholder-next-muted focus:border-next-accent focus:outline-none ltr:pl-10 ltr:pr-4 rtl:pr-10 rtl:pl-4"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-2 flex items-center gap-1.5 text-xs font-medium text-next-muted">
                  <GraduationCap className="h-4 w-4 text-next-accent" />
                  <span>{c.educationLabel}</span>
                </label>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {(['primary', 'middle', 'high', 'university'] as const).map((lvl) => {
                    const active = educationLevel === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setEducationLevel(active ? '' : lvl)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                          active
                            ? 'border-next-accent bg-next-accent text-white shadow-lg shadow-next-accent/20'
                            : 'border-next-border bg-next-bg text-next-muted hover:border-white/25 hover:text-white'
                        }`}
                      >
                        {c.educationLevels[lvl]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-next-muted">
                    {c.cardFrontLabel}
                  </label>
                  {cardImage ? (
                    <div className="relative inline-block w-full overflow-hidden rounded-2xl border border-next-border bg-next-bg p-2 text-center">
                      <img
                        src={cardImage}
                        alt="Front card preview"
                        className="mx-auto max-h-40 rounded-xl object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => setCardImage(null)}
                        className="absolute right-3 top-3 rounded-full bg-black/75 p-1 text-white hover:bg-next-accent"
                        aria-label="Remove front image"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-next-border bg-next-bg/60 p-5 text-center transition-colors hover:border-next-accent/60">
                      <ImagePlus className="h-6 w-6 text-next-accent" />
                      <span className="text-xs font-medium text-white">{c.cardHint}</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(e) => handleFileChange(e, setCardImage)}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-next-muted">
                    {c.cardBackLabel}
                  </label>
                  {cardBackImage ? (
                    <div className="relative inline-block w-full overflow-hidden rounded-2xl border border-next-border bg-next-bg p-2 text-center">
                      <img
                        src={cardBackImage}
                        alt="Back card preview"
                        className="mx-auto max-h-40 rounded-xl object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => setCardBackImage(null)}
                        className="absolute right-3 top-3 rounded-full bg-black/75 p-1 text-white hover:bg-next-accent"
                        aria-label="Remove back image"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-next-border bg-next-bg/60 p-5 text-center transition-colors hover:border-next-accent/60">
                      <ImagePlus className="h-6 w-6 text-next-accent" />
                      <span className="text-xs font-medium text-white">{c.cardHint}</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(e) => handleFileChange(e, setCardBackImage)}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 p-3.5 text-xs leading-relaxed text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <div>
                    <p className="font-semibold">{error}</p>
                    {missingFields.length > 0 && (
                      <ul className="mt-1.5 list-disc space-y-0.5 ps-4 text-red-300">
                        {missingFields.map((field) => (
                          <li key={field}>{field}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="accent-glow inline-flex w-full items-center justify-center gap-2 rounded-xl bg-next-accent px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-next-accent-hover disabled:opacity-60"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>{loading ? c.submitting : c.submitBtn}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
