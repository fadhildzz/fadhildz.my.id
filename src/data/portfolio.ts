export interface Profile {
  name: string;
  role: string;
  location: string;
  domain: string;
  email: string;
  github: string;
  linkedin: string;
  kaggle: string;
  sourceUrl: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface HeroContent {
  eyebrow: string;
  headline: string;
  subheadline: string;
  statusLine: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
}

export interface ProofHighlight {
  index: string;
  label: string;
  title: string;
  summary: string;
  slug: string;
}

export interface ProjectComparison {
  caption?: string;
  columns: string[];
  rows: string[][];
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  metrics: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  publication?: string;
  badge?: string;
  image?: string;
  imageAlt?: string;
  sourceNote?: string;
  problem: string;
  architecture: string[];
  decisions?: string[];
  comparison?: ProjectComparison;
  results: string[];
  highlights: string[];
}

export interface ArchiveRepo {
  name: string;
  description: string;
  url: string;
}

export interface ExperienceItem {
  title: string;
  organization: string;
  period?: string;
  description: string;
}

export interface ExperienceGroup {
  title: string;
  items: ExperienceItem[];
}

export interface FocusArea {
  title: string;
  description: string;
}

export interface FocusContent {
  heading: string;
  philosophy: string;
  areas: FocusArea[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface NavLink {
  label: string;
  href: string;
}

export const copyrightYear = 2026;

export const profile: Profile = {
  name: "Fadhil Dzikri Aqila",
  role: "AI/ML & Full-Stack Engineer",
  location: "Indonesia",
  domain: "https://fadhildz.my.id",
  email: "delonfadhil@gmail.com",
  github: "https://github.com/fadhildzz",
  linkedin: "https://linkedin.com/in/fadhil-dzikri",
  kaggle: "https://kaggle.com/fadhildz",
  sourceUrl: "https://github.com/fadhildzz/fadhildz.my.id",
};

export const hero: HeroContent = {
  eyebrow: "AI/ML & Full-Stack Engineer",
  headline:
    "Building rigorous machine learning systems and production web applications.",
  subheadline:
    "Graduate researcher in Electrical Engineering at Telkom University. I bridge leakage-free ML/NLP modeling with fast, maintainable Next.js and FastAPI applications.",
  statusLine: "Based in Indonesia · Open to roles",
  primaryCta: { label: "View Selected Work", href: "#projects" },
  secondaryCta: { label: "Download CV", href: "/cv.pdf" },
};

export const navigation: NavLink[] = [
  { label: "Focus", href: "#focus" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const flagshipProjects: Project[] = [
  {
    slug: "sleepai",
    title: "SleepAI",
    subtitle: "End-to-End Sleep Disorder Risk Predictor",
    category: "AI/ML + Full-Stack",
    summary:
      "Rebuilt a data science capstone into a serverless ML web application using a leakage-free Soft Voting Ensemble and zero-pandas NumPy runtime.",
    metrics: ["89.30% Accuracy", "0.8646 Macro-F1", "0.9109 ROC-AUC"],
    stack: [
      "Next.js 16.5",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "scikit-learn",
      "NumPy",
    ],
    liveUrl: "https://sleepai.vercel.app",
    repoUrl: "https://github.com/fadhildzz/sleepai",
    badge: "Live · 2026",
    image: "/images/projects/sleepai.png",
    imageAlt:
      "SleepAI predictor interface showing the hero and the sleep and health profile form beside the prediction result panel",
    problem:
      "A data audit of the 374-row capstone dataset found only 109 unique profiles behind 242 duplicate records. Random train/test splits placed rows from the same profile on both sides, so identity leaked into evaluation and inflated scores. The rebuild therefore had two constraints: evaluation grouped by profile, and inference that runs as a FastAPI function on Vercel Serverless with pure Python + NumPy feature engineering and zero pandas at runtime.",
    architecture: [
      "Next.js 16.5 (App Router, TypeScript) collects 12 raw inputs and calls a FastAPI inference endpoint deployed as a Python Serverless Function on Vercel.",
      "Pure Python + NumPy transforms the 12 raw inputs into 24 engineered features at runtime — no pandas import, keeping serverless cold starts and deployment size down.",
      "A Soft Voting Ensemble averages predicted probabilities from RandomForest, HistGradientBoosting, and CalibratedSVC.",
      "Offline evaluation uses StratifiedGroupKFold grouped by profile, so no profile appears in both training and validation folds.",
    ],
    decisions: [
      "Detect leakage before tuning: 242 duplicate records across 374 rows (109 unique profiles) invalidated random KFold, so it was discarded as an evaluation protocol.",
      "StratifiedGroupKFold (groups = profile, stratify = label) is the only trusted evaluation — headline metrics are reported under this grouped protocol, not a random split.",
      "CalibratedSVC inside the soft vote: SVC probabilities are calibrated first so they are comparable with the tree ensembles when averaged.",
      "NumPy-only feature engineering at inference replaces DataFrame operations, avoiding the pandas import cost on Vercel Serverless while keeping the 12 → 24 feature transform explicit and testable.",
    ],
    results: [
      "89.30% accuracy with a 0.8646 macro-F1 score.",
      "0.9109 ROC-AUC (OvR) under StratifiedGroupKFold evaluation, replacing the inflated random-split scores caused by duplicate profiles.",
      "Live at sleepai.vercel.app as a unified Next.js 16.5 frontend + FastAPI serverless application with a zero-pandas NumPy runtime.",
    ],
    highlights: [
      "12 raw inputs transformed into 24 engineered features in pure Python + NumPy (no pandas runtime overhead).",
      "Soft Voting Ensemble (RandomForest + HistGradientBoosting + CalibratedSVC) evaluated via StratifiedGroupKFold to eliminate duplicate-row leakage.",
      "Deployed as a unified Next.js App Router frontend + FastAPI Python Serverless Function on Vercel.",
    ],
  },
  {
    slug: "nlp-resume-classification",
    title: "Hybrid NLP Resume Classification & Recommendation",
    subtitle: "IEEE 2026 BTS-I2C Accepted Research Paper",
    category: "NLP Research",
    summary:
      "40-model fair benchmark comparing TF-IDF and fine-tuned Sentence-BERT for multi-class resume classification and top-k job recommendation.",
    metrics: ["83.10% Test Acc", "0.8101 Macro-F1", "95.57% Hit@3", "136.2 ms/CV"],
    stack: ["Python", "PyTorch", "Sentence-BERT", "XGBoost", "scikit-learn", "LaTeX"],
    publication: "Accepted — 2026 3rd BTS-I2C (IEEE)",
    problem:
      "Multi-class resume classification and top-k job recommendation needed a fair benchmark of TF-IDF against fine-tuned Sentence-BERT, audited for minority-class fairness gaps and inference latency.",
    architecture: [
      "Fair cross-validation benchmark across 40 tuned models and 2 hybrid late-fusion ensembles, all scored under the same folds, preprocessing, and metrics.",
      "Two candidate signals compared head-to-head: TF-IDF lexical features and fine-tuned Sentence-BERT (SBERT) semantic embeddings, for multi-class resume classification and top-k job recommendation.",
      "Winning model: Hybrid Late Fusion Calibrated Blend (0.1 TF-IDF XGBoost + 0.9 Fine-Tuned SBERT Ridge), blending calibrated probabilities after each model is trained.",
    ],
    decisions: [
      "One fair protocol for every candidate: shared cross-validation folds and identical ranking metrics (Hit@3, NDCG@3) so TF-IDF and SBERT results are directly comparable across all 40 tuned models.",
      "Late fusion over feature concatenation: the lexical TF-IDF + XGBoost signal (weight 0.1) and semantic fine-tuned SBERT + Ridge signal (weight 0.9) are calibrated, then blended — each view stays interpretable and independently auditable.",
      "Ranking metrics alongside accuracy: job recommendation is a top-k problem, so Hit@3 and NDCG@3 are reported next to classification accuracy and Macro-F1.",
      "Fairness and leakage audit before accepting the headline result: minority-class gaps, shared-fold leakage checks, and warm inference latency (136.2 ms/CV) were reviewed alongside the 83.10% test accuracy.",
    ],
    comparison: {
      caption:
        "Headline figures are the verified results of the submitted hybrid model. Standalone TF-IDF and SBERT baselines were scored in the same 40-model benchmark and are reported in the paper.",
      columns: ["Approach", "Accuracy", "Hit@3", "Latency", "Fairness / leakage audit"],
      rows: [
        [
          "TF-IDF + XGBoost",
          "Baseline",
          "Baseline",
          "—",
          "Lexical baseline in the shared-fold 40-model benchmark; leakage-audited under the same CV protocol",
        ],
        [
          "Fine-tuned SBERT + Ridge",
          "Baseline",
          "Baseline",
          "—",
          "Semantic baseline in the shared-fold 40-model benchmark; minority-class fairness gaps audited",
        ],
        [
          "Hybrid Late Fusion (submitted)",
          "83.10%",
          "95.57%",
          "136.2 ms/CV",
          "0.8101 Macro-F1 · 0.9065 NDCG@3 · statistically significant vs standalone baselines",
        ],
      ],
    },
    results: [
      "83.10% test accuracy with a 0.8101 macro-F1 score.",
      "95.57% Hit@3 and 0.9065 NDCG@3 from the winning hybrid late-fusion blend.",
      "Statistically significant gains over standalone baselines, with 136.2 ms warm median inference latency per CV and full reproducibility.",
    ],
    highlights: [
      "Fair cross-validation benchmark across 40 tuned models and 2 hybrid late-fusion ensembles.",
      "Winning Hybrid Late Fusion Calibrated Blend (0.1 TF-IDF XGBoost + 0.9 Fine-Tuned SBERT Ridge) achieved 0.9065 NDCG@3 and statistically significant gains over standalone baselines.",
      "Audited for minority-class fairness gaps, inference latency (136.2 ms warm median), and full reproducibility.",
    ],
  },
  {
    slug: "tk-medina",
    title: "TK Medina School Portal & Online PPDB",
    subtitle: "Production Full-Stack School Information System",
    category: "Production Full-Stack",
    summary:
      "Live school portal, online student admission (PPDB), media gallery, and role-based admin CMS built for TK Medina.",
    metrics: ["Live Production", "207 Photos · 31 Albums", "~72% Smaller Images"],
    stack: [
      "Next.js 16.5",
      "TypeScript",
      "Prisma",
      "Neon PostgreSQL",
      "Cloudinary",
      "sharp",
      "Cloudflare Turnstile",
      "Tailwind CSS",
    ],
    liveUrl: "https://tkmedinacianjur.sch.id",
    badge: "Production · Live",
    image: "/images/projects/tkmedina.png",
    imageAlt:
      "TK Medina Cianjur homepage showing the school hero with the PPDB 2026/2027 introduction and program highlights",
    sourceNote: "Private repository — production case study",
    problem:
      "TK Medina needed a live school portal with online student admission (PPDB), a large photo gallery, and a staff CMS with strict role separation. Parents submit registrations from public forms, teachers manage content and admissions, and admins control users — all against production data with spam/bot exposure on the public side.",
    architecture: [
      "Public portal (profile, programs, news, lightbox gallery) plus online PPDB registration and live status tracking for applicants.",
      "Next.js 16.5 App Router using Cache Components and Partial Prefetching, with Prisma + Neon PostgreSQL as the data layer and tag-based cache revalidation after CMS writes.",
      "Custom HMAC-signed HTTP-only cookie authentication with ADMIN and TEACHER roles, CSV export of PPDB records, and Cloudflare Turnstile on public forms.",
      "Image pipeline: client-side WebP compression plus server-side sharp processing and Cloudinary transformations, serving 207 gallery photos across 31 albums at roughly 72% smaller size.",
    ],
    decisions: [
      "Cache Components + Partial Prefetching: the public portal shell is prefetched and cached, while PPDB status and CMS views render fresh per request instead of one caching strategy for everything.",
      "HMAC-signed HTTP-only cookies instead of client-readable tokens: the session cannot be read by page JavaScript, and ADMIN / TEACHER authorization is enforced server-side on every CMS action.",
      "Cloudflare Turnstile on public PPDB forms: bot submissions are filtered at the edge without CAPTCHA friction for parents registering on mobile devices.",
      "Optimize images once at upload (sharp + WebP + Cloudinary) rather than resizing per request — about 72% smaller across the 207 photos in 31 albums, with faster gallery loads for every visitor.",
      "Tag-based cache revalidation: a CMS edit invalidates only the affected portal or PPDB views instead of flushing the whole cache.",
    ],
    results: [
      "Live in production at tkmedinacianjur.sch.id.",
      "207 gallery photos in 31 albums served through the sharp/WebP + Cloudinary pipeline at ~72% smaller size.",
      "Role-based ADMIN and TEACHER CMS with CSV export, live PPDB status tracking, and Turnstile-protected public forms.",
    ],
    highlights: [
      "Public portal (profile, programs, news, lightbox gallery) plus online PPDB registration and live status tracking.",
      "Custom HMAC-signed HTTP-only cookie authentication with ADMIN and TEACHER roles, CSV export, and tag-based cache revalidation.",
      "End-to-end image optimization pipeline combining client-side WebP compression and Cloudinary server transformations.",
    ],
  },
];

export const proofHighlights: ProofHighlight[] = [
  {
    index: "01",
    label: "Research",
    title: "IEEE 2026 BTS-I2C",
    summary: "83.10% Acc · 95.57% Hit@3",
    slug: "nlp-resume-classification",
  },
  {
    index: "02",
    label: "Live AI",
    title: "SleepAI",
    summary: "Next.js + FastAPI · 0.9109 AUC",
    slug: "sleepai",
  },
  {
    index: "03",
    label: "Production",
    title: "TK Medina",
    summary: "Next.js + Prisma · Live Portal",
    slug: "tk-medina",
  },
];

export const archiveRepos: ArchiveRepo[] = [
  {
    name: "autonomous-mobile-robot-navigation-webots",
    description:
      "Autonomous mobile robot path planning and navigation simulation in Webots.",
    url: "https://github.com/fadhildzz/autonomous-mobile-robot-navigation-webots",
  },
  {
    name: "MachineLearningTasks",
    description:
      "Collection of machine learning experiments, classification workflows, and model evaluations.",
    url: "https://github.com/fadhildzz/MachineLearningTasks",
  },
  {
    name: "RoboticTasks",
    description:
      "Robotics control and simulation assignments from Computer Engineering coursework.",
    url: "https://github.com/fadhildzz/RoboticTasks",
  },
];

export const experienceGroups: ExperienceGroup[] = [
  {
    title: "Experience",
    items: [
      {
        title: "Independent Full-Stack Developer",
        organization: "TK Medina (tkmedinacianjur.sch.id)",
        description:
          "Designed, built, and deployed production school web platform and PPDB system.",
      },
      {
        title: "Full-Stack Web Developer Intern (Kerja Praktek)",
        organization: "PT Jahida Hijrah Thoyyibah",
        description: "Developed an internal full-stack web application.",
      },
      {
        title: "Practicum Assistant & Laboratory Inventory Staff",
        organization: "SEA Laboratory, Telkom University",
        description:
          "Assisted undergraduate lab sessions and managed laboratory hardware inventory.",
      },
    ],
  },
  {
    title: "Education",
    items: [
      {
        title: "M.Eng. in Electrical Engineering (S2)",
        organization: "Telkom University",
        period: "Ongoing",
        description:
          "Focus: Applied NLP, Resume Classification & Recommendation Systems.",
      },
      {
        title: "B.Eng. in Computer Engineering (S1)",
        organization: "Telkom University",
        description:
          "Graduated with focus on Machine Learning, Robotics, and Software Systems.",
      },
    ],
  },
];

export const focus: FocusContent = {
  heading: "Engineering Focus",
  philosophy:
    "Every project is held to the same engineering standard: evaluation rigor before a model is trusted, clean architecture that stays maintainable as a system grows, and production reliability verified with strict type, lint, and build checks before release.",
  areas: [
    {
      title: "Applied ML & NLP",
      description:
        "Leakage-free cross-validation, hybrid TF-IDF + transformer modeling, fairness and latency auditing.",
    },
    {
      title: "Full-Stack Web Systems",
      description:
        "Next.js App Router, TypeScript, FastAPI serverless endpoints, PostgreSQL/Prisma, and role-based auth.",
    },
    {
      title: "Production Delivery",
      description:
        "End-to-end deployment on Vercel, automated media pipelines, strict type/build verification, and SEO.",
    },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    title: "AI/ML & Data",
    skills: ["Python", "PyTorch", "Sentence-BERT", "scikit-learn", "XGBoost", "NumPy"],
  },
  {
    title: "Full-Stack Web",
    skills: [
      "Next.js 16.5",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Prisma",
      "Neon PostgreSQL",
      "Cloudinary",
      "sharp",
      "Cloudflare Turnstile",
    ],
  },
  {
    title: "Tools & Infrastructure",
    skills: ["Vercel", "GitHub", "Git", "Linux", "CUDA", "uv", "LaTeX", "Webots"],
  },
];
