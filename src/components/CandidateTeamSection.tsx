import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  HeartPulse,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useLang } from '@/lib/language';

interface CandidateTeamSectionProps {
  compact?: boolean;
}

const content = {
  ar: {
    badge: 'عن المترشح والفريق — ولاية المنيعة',
    title: 'من فكرة مشتركة... إلى قرار نمضي به معاً',
    compactDesc:
      'لم يكن هذا القرار وليد رغبة فردية أو طموح شخص واحد، بل جاء نتيجة رؤية نتقاسمها، ونقاشات جمعت مجموعة من خيرة شباب المنيعة، ممن يؤمنون بأن التغيير يبدأ بالمبادرة، وأن طاقات الشباب تحتاج إلى من يؤمن بها ويسعى إلى فتح المجال أمامها.',
    ctaButton: 'تعرف على المترشح والفريق',
    introParagraphs: [
      'بعد فترة من التشاور والنقاش وتبادل الأفكار، وبعد تفكير في واقع الشباب بولاية المنيعة، وما تزخر به منطقتنا من طاقات وكفاءات وإمكانات تستحق فرصاً أكبر للظهور والمشاركة، توصلنا إلى قرار خضناه بروح جماعية، وهو خوض تجربة الترشح لتمثيل شبابنا، والعمل على إيصال تطلعاتهم وانشغالاتهم والمساهمة في بناء مبادرات تستجيب لاحتياجاتهم.',
      'لم يكن هذا القرار وليد رغبة فردية أو طموح شخص واحد، بل جاء نتيجة رؤية نتقاسمها، ونقاشات جمعت مجموعة من خيرة شباب المنيعة، ممن يؤمنون بأن التغيير يبدأ بالمبادرة، وأن طاقات الشباب تحتاج إلى من يؤمن بها ويسعى إلى فتح المجال أمامها.',
      'لسنا وحدنا في هذه الرؤية... خلف هذه المبادرة فريق من خيرة شباب المنيعة، يجمعنا هدف واحد، وتساندنا كفاءات وطاقات تؤمن بإمكانية إحداث أثر إيجابي في واقع شباب الولاية.',
      'هذه المبادرة ليست مشروع شخص واحد، ولا رؤية فردية، بل ثمرة عمل جماعي يجمع أعضاءً وشباباً من تخصصات واهتمامات مختلفة، يتقاسمون الطموح نفسه، ويساهم كل واحد منهم بما يمتلكه من معرفة ومهارات وأفكار في سبيل تجسيد هذه الرؤية.',
      'ومن هذا المنطلق، لا أرى دوري باعتباري صاحب القرار أو الممثل الوحيد لهذه المبادرة وهذا المشروع، بل باعتباري أحد أفراد هذا الفريق، والمكلّف بتمثيل رؤيته الجماعية، وإيصال صوت أعضائه وتطلعاتهم، والعمل على التنسيق بينهم وفتح المجال أمام المزيد من الشباب للانضمام والمساهمة في تحقيق أهدافنا.',
      'فنجاح هذه المبادرة لن يُنسب إلى فرد واحد، بل سيكون ثمرة جهود كل من آمن بها، وساندها، وأسهم في بنائها وتطويرها.',
    ],
    whoTitle: 'من أنا؟ وما الذي يمكن أن أقدمه لهذه الرؤية؟',
    pillars: [
      {
        icon: 'health',
        title: 'في مجال الصحة',
        text: 'مخبري للصحة العامة، خريج التكوين العالي بالمعهد الوطني للتكوين العالي شبه الطبي، وهو مسار جعلني قريباً من انشغالات الطلبة والمتخرجين والعاملين في القطاع الصحي، ومهتماً بالتكوين والتوعية والابتكار في المجال الصحي.',
      },
      {
        icon: 'tech',
        title: 'في المجال الأكاديمي والتكنولوجي',
        text: 'طالب سنة رابعة مهندس في أمن المعلومات، مهتم بالتكنولوجيا الحديثة والذكاء الاصطناعي والأمن السيبراني والتحول الرقمي، وأسعى إلى توظيف هذه المعارف في خدمة المجتمع المحلي.',
      },
      {
        icon: 'innovation',
        title: 'في مجال الابتكار',
        text: 'صاحب ومؤسس مشروعي LabNexa وHayatLink، وهما تجربتان في مجال الابتكار الرقمي والصحة الرقمية، أؤمن من خلالهما بأن أفكار الشباب يمكن أن تتحول إلى نماذج أولية ومشاريع قابلة للتطوير والتجسيد.',
      },
      {
        icon: 'association',
        title: 'في المجال الجمعوي والعمل الشبابي',
        text: 'مؤسس ورئيس جمعية «نواة الولائية للمعارف الرقمية والابتكار»، أعمل على بناء فضاء يجمع الكفاءات والمواهب، ويتيح للشباب فرص التعلم والمشاركة والإبداع. كما تشرفت بتمثيل ولاية المنيعة في عدد من المسابقات والتظاهرات الوطنية، وهي تجارب أتاحت لي الاحتكاك بمبادرات شبابية مختلفة والتعريف بإمكانات ولايتنا وطاقاتها.',
      },
    ],
    teamTitle: 'فريقنا يجمع تخصصات متعددة',
    teamIntro:
      'ما يميز هذه المبادرة هو تنوع أعضاء الفريق واهتماماتهم، حيث نطمح إلى جمع الشباب المهتمين بمجالات مختلفة، من بينها:',
    teamFields: [
      'الذكاء الاصطناعي والتكنولوجيا الحديثة',
      'البرمجة وتطوير تطبيقات الهاتف والمواقع الإلكترونية',
      'الأمن السيبراني وأمن المعلومات',
      'التصميم الرقمي وصناعة المحتوى',
      'التصوير والإنتاج الإعلامي',
      'الصحة والابتكار الرقمي',
      'المبادرات الشبابية والمشاريع المبتكرة',
    ],
    teamOutro:
      'نؤمن أن هذا التنوع ليس اختلافاً في الاتجاهات، بل مصدر قوة يسمح لنا بتبادل الخبرات والعمل بصورة تكاملية.',
    nawatTitle: 'جمعية نواة للمعارف الرقمية والابتكار... أكثر من مجرد جمعية',
    nawatIntro:
      'نطمح من خلال جمعية «نواة» إلى بناء فضاء معرفي وشبابي مفتوح، يتيح للشباب اكتساب المهارات وتطوير قدراتهم، ويمنح أصحاب الأفكار فرصة للالتقاء والتعاون وتحويل أفكارهم إلى مبادرات ومشاريع.',
    nawatGoals: [
      'تنظيم دورات وورشات تكوينية في الذكاء الاصطناعي والبرمجة والأمن السيبراني والتكنولوجيا الرقمية.',
      'تنظيم لقاءات علمية وثقافية مع أصحاب الخبرة والتجارب الناجحة.',
      'اكتشاف المواهب الشبابية وتوجيهها ومرافقتها.',
      'تشجيع الشباب على تطوير مشاريع مبتكرة انطلاقاً من أفكارهم واحتياجات مجتمعهم.',
      'دعم المبادرات الصحية والرقمية والعلمية والتطوعية.',
      'خلق جسور تعاون بين الطلبة والمختصين والمهتمين بمختلف المجالات.',
    ],
    nawatOutro:
      'هدفنا ليس إنشاء فضاء للتكوين فقط، بل المساهمة في بناء بيئة شبابية منتجة، يكون فيها التعلم بداية للإبداع، وتكون فيها الأفكار نقطة انطلاق لمشاريع تخدم ولاية المنيعة.',
    closingTitle: 'كلمة أخيرة',
    closingText:
      'نحن لا ندّعي امتلاك جميع الحلول، ولا نزعم أن الطريق سهل، لكننا نؤمن بأن العمل الجماعي الصادق، والاستماع إلى الشباب، واستثمار الكفاءات والطاقات، يمكن أن يصنع فارقاً حقيقياً. نرحب بكل شاب وشابة يمتلك الرغبة في التعلم، أو الخبرة التي يريد مشاركتها، أو فكرة يبحث عن فرصة لتجسيدها.',
    transparencyNote:
      'ملاحظة شفافية: هذه الصفحة تعريفية بالمترشح وفريقه وتُعرض للجميع بالتساوي، ولا يُشترط أي تسجيل أو دعم سياسي للاستفادة من منصة NEXT ID.',
  },
  fr: {
    badge: 'À propos du Candidat & de l’Équipe — El Menéa',
    title: 'D’une idée partagée... à une décision collective',
    compactDesc:
      'Cette démarche n’est pas un projet individuel, mais le fruit d’une vision partagée et de discussions réunissant des jeunes compétences d’El Menéa convaincus que le changement commence par l’initiative.',
    ctaButton: 'Découvrir le candidat et l’équipe',
    introParagraphs: [
      'Après une période de concertation et d’échanges sur la réalité de la jeunesse à El Menéa et les compétences que recèle notre région, nous avons pris la décision collective de présenter une candidature pour représenter nos jeunes, porter leurs aspirations et bâtir des initiatives adaptées à leurs besoins.',
      'Cette initiative est le fruit d’un travail d’équipe réunissant des jeunes de spécialités complémentaires. Mon rôle est de représenter cette vision collective, coordonner les efforts et ouvrir l’espace à davantage de jeunes.',
    ],
    whoTitle: 'Qui suis-je ? Et que puis-je apporter ?',
    pillars: [
      {
        icon: 'health',
        title: 'Santé Publique',
        text: 'Laborantin de santé publique, diplômé de la formation supérieure paramédicale (INFSPM), proche des préoccupations des étudiants, diplômés et professionnels de la santé.',
      },
      {
        icon: 'tech',
        title: 'Académique & Technologie',
        text: 'Étudiant en 4e année d’ingénierie en sécurité de l’information, passionné par l’IA, la cybersécurité et la transformation numérique au service de la communauté.',
      },
      {
        icon: 'innovation',
        title: 'Innovation (LabNexa & HayatLink)',
        text: 'Fondateur des projets LabNexa et HayatLink dans l’innovation et la santé numérique, prouvant que les idées des jeunes peuvent devenir des prototypes concrets.',
      },
      {
        icon: 'association',
        title: 'Vie Associative (Association Nawat)',
        text: 'Fondateur et président de l’association de wilaya « Nawat pour les connaissances numériques et l’innovation », et représentant d’El Menéa dans plusieurs compétitions nationales.',
      },
    ],
    teamTitle: 'Une équipe pluridisciplinaire',
    teamIntro: 'Notre force réside dans la diversité des compétences réunies autour du projet :',
    teamFields: [
      'Intelligence artificielle & technologies modernes',
      'Développement web et applications mobiles',
      'Cybersécurité et sécurité de l’information',
      'Design numérique et création de contenu',
      'Photographie et production média',
      'Santé et innovation numérique',
      'Initiatives jeunesse et projets innovants',
    ],
    teamOutro: 'Cette complémentarité nous permet d’échanger nos expertises et d’agir efficacement.',
    nawatTitle: 'Association Nawat — Bien plus qu’une association',
    nawatIntro:
      'Construire un espace ouvert où les jeunes acquièrent des compétences et transforment leurs idées en projets locaux :',
    nawatGoals: [
      'Formations et ateliers en IA, programmation et cybersécurité.',
      'Rencontres scientifiques et culturelles avec des experts.',
      'Détection, orientation et accompagnement des jeunes talents.',
      'Soutien aux initiatives sanitaires, numériques, scientifiques et bénévoles.',
    ],
    nawatOutro: 'Faire de l’apprentissage le point de départ de la créativité à El Menéa.',
    closingTitle: 'Mot de la fin',
    closingText:
      'Nous ne prétendons pas détenir toutes les solutions, mais nous croyons au travail collectif sincère et à l’écoute des jeunes. Chaque jeune souhaitant apprendre, partager ou concrétiser une idée est le bienvenu.',
    transparencyNote:
      'Transparence : cette page présente de façon factuelle le candidat et son équipe à tous les visiteurs, sans aucune condition d’adhésion ou de soutien politique.',
  },
  en: {
    badge: 'About the Candidate & Team — El Menia',
    title: 'From a Shared Idea... to a Decision We Walk Together',
    compactDesc:
      'This decision was never an individual ambition—it grew out of a shared vision and collective discussions among committed youth in El Menia who believe change begins with initiative.',
    ctaButton: 'Meet the Candidate & Team',
    introParagraphs: [
      'Following a period of consultation and reflection on the reality of youth in El Menia and the talent across our wilaya, we made a collective decision to step forward to represent our youth, voice their aspirations, and build initiatives that respond to their real needs.',
      'This initiative belongs to a multidisciplinary team, not one person. My role is to represent this collective vision, coordinate among members, and open the door for more young people to contribute.',
    ],
    whoTitle: 'Who Am I & What Do I Bring?',
    pillars: [
      {
        icon: 'health',
        title: 'Public Health',
        text: 'Public Health Laboratory Specialist, graduate of higher paramedical training (INFSPM), closely connected to students, graduates, and healthcare workers.',
      },
      {
        icon: 'tech',
        title: 'Academic & Tech',
        text: '4th-year Information Security Engineering student focused on AI, cybersecurity, and digital transformation in service of the local community.',
      },
      {
        icon: 'innovation',
        title: 'Innovation (LabNexa & HayatLink)',
        text: 'Founder of LabNexa and HayatLink in digital innovation and digital health—turning youth ideas into real, scalable prototypes.',
      },
      {
        icon: 'association',
        title: 'Youth & Civic Work (Nawat Association)',
        text: 'Founder & President of the Wilaya Association "Nawat for Digital Knowledge and Innovation", having represented El Menia in national competitions and events.',
      },
    ],
    teamTitle: 'A Multidisciplinary Team',
    teamIntro: 'Our initiative brings together youth across complementary fields:',
    teamFields: [
      'Artificial Intelligence & Emerging Tech',
      'Programming, Mobile & Web Development',
      'Cybersecurity & Information Security',
      'Digital Design & Content Creation',
      'Photography & Media Production',
      'Health & Digital Innovation',
      'Youth Initiatives & Innovative Projects',
    ],
    teamOutro: 'This diversity is our strength, enabling collaboration and knowledge sharing.',
    nawatTitle: 'Nawat Association — More Than Just an Association',
    nawatIntro:
      'Building an open knowledge space where youth gain skills and turn ideas into community-serving projects:',
    nawatGoals: [
      'Training courses and workshops in AI, programming, and cybersecurity.',
      'Scientific and cultural meetups with experienced mentors.',
      'Discovering, guiding, and mentoring young talents.',
      'Supporting health, digital, scientific, and volunteering initiatives.',
    ],
    nawatOutro: 'Making learning the starting point for creativity and impact in El Menia.',
    closingTitle: 'A Final Word',
    closingText:
      'We do not claim to have every answer, but we believe in sincere teamwork, listening to youth, and investing in local talent. Every young person with a desire to learn, share expertise, or build an idea is welcome.',
    transparencyNote:
      'Transparency Notice: This factual profile is equally available to all visitors. Using NEXT ID is never conditional on registration or political support.',
  },
} as const;

function PillarIcon({ kind }: { kind: string }) {
  switch (kind) {
    case 'health':
      return <HeartPulse className="h-5 w-5 text-next-accent" />;
    case 'tech':
      return <ShieldCheck className="h-5 w-5 text-next-accent" />;
    case 'innovation':
      return <Lightbulb className="h-5 w-5 text-next-accent" />;
    default:
      return <Award className="h-5 w-5 text-next-accent" />;
  }
}

export default function CandidateTeamSection({ compact = false }: CandidateTeamSectionProps) {
  const [lang] = useLang();
  const c = content[lang];
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  if (compact) {
    return (
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-4 sm:px-6">
        <div className="glass-panel relative overflow-hidden rounded-3xl border border-white/10 p-6 sm:p-10">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-next-accent/15 blur-3xl" />

          <div className="relative flex flex-col items-center gap-8 md:flex-row">
            <div className="relative shrink-0">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-next-accent via-rose-500/40 to-transparent opacity-75 blur-sm" />
              <img
                src="/images/candidate.jpg"
                alt={c.title}
                className="relative h-44 w-44 rounded-3xl border border-white/15 object-cover object-top shadow-2xl sm:h-52 sm:w-52"
                loading="lazy"
              />
            </div>

            <div className="flex-1 min-w-0 text-center md:text-start">
              <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-next-accent/30 bg-next-accent/10 px-3 py-1 text-[11px] font-semibold text-next-accent sm:text-xs">
                <Users className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{c.badge}</span>
              </span>

              <h2 className="mt-3 text-xl font-extrabold leading-snug text-white sm:text-3xl">
                {c.title}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-next-muted sm:text-base">
                {c.compactDesc}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                <a
                  href="/candidate"
                  className="accent-glow inline-flex items-center gap-2 rounded-xl bg-next-accent px-6 py-3 text-sm font-bold text-white transition-all hover:bg-next-accent-hover hover:scale-[1.02]"
                >
                  <span>{c.ctaButton}</span>
                  <Arrow className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl space-y-12 px-4 py-12 sm:px-6">
      {/* Hero Profile Card */}
      <div className="glass-panel relative overflow-hidden rounded-3xl border border-white/10 p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-next-accent/15 blur-3xl" />

        <div className="relative flex flex-col items-center gap-8 md:flex-row md:items-start">
          <div className="relative shrink-0">
            <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-next-accent via-rose-500/40 to-transparent opacity-80 blur-md" />
            <img
              src="/images/candidate.jpg"
              alt={c.title}
              className="relative h-64 w-56 rounded-3xl border border-white/20 object-cover object-top shadow-2xl sm:h-72 sm:w-64"
            />
          </div>

          <div className="flex-1 min-w-0 space-y-4">
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-next-accent/30 bg-next-accent/10 px-3.5 py-1 text-[11px] font-semibold text-next-accent sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{c.badge}</span>
            </span>

            <h1 className="text-2xl font-extrabold leading-snug text-white sm:text-4xl">
              {c.title}
            </h1>

            <div className="space-y-3 text-sm leading-relaxed text-next-muted sm:text-base">
              {c.introParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4 Pillars */}
      <div>
        <h2 className="mb-6 text-2xl font-extrabold text-white sm:text-3xl">
          {c.whoTitle}
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {c.pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-next-border bg-next-card p-6 transition-colors hover:border-white/20"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-next-accent/15">
                <PillarIcon kind={pillar.icon} />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-next-muted">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Multidisciplinary Team */}
      <div className="rounded-3xl border border-next-border bg-next-card p-6 sm:p-8">
        <div className="flex items-center gap-2.5">
          <Users className="h-5 w-5 text-next-accent" />
          <h2 className="text-2xl font-bold text-white">{c.teamTitle}</h2>
        </div>
        <p className="mt-2 text-sm text-next-muted sm:text-base">{c.teamIntro}</p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {c.teamFields.map((field, idx) => (
            <span
              key={idx}
              className="rounded-xl border border-next-accent/30 bg-next-accent/10 px-3.5 py-2 text-xs font-semibold text-white sm:text-sm"
            >
              {field}
            </span>
          ))}
        </div>

        <p className="mt-5 text-sm leading-relaxed text-next-muted">{c.teamOutro}</p>
      </div>

      {/* Nawat Association */}
      <div className="rounded-3xl border border-next-border bg-next-card p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-white">{c.nawatTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-next-muted sm:text-base">
          {c.nawatIntro}
        </p>

        <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          {c.nawatGoals.map((goal, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 rounded-2xl border border-next-border bg-next-secondary p-4 text-sm text-white/90"
            >
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-next-accent" />
              <span>{goal}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 text-sm leading-relaxed text-next-muted">{c.nawatOutro}</p>
      </div>

      {/* Closing Word & Transparency */}
      <div className="rounded-3xl border border-next-accent/30 bg-gradient-to-br from-next-card to-next-secondary p-6 sm:p-8">
        <h2 className="text-xl font-bold text-white">{c.closingTitle}</h2>
        <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
          {c.closingText}
        </p>
        <div className="mt-5 border-t border-white/10 pt-4 text-xs text-next-muted">
          {c.transparencyNote}
        </div>
      </div>
    </section>
  );
}
