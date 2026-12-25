export type GuideCategoryId =
  | 'fundamentals'
  | 'english-grammar'
  | 'vocabulary'
  | 'translation'
  | 'pronunciation'
  | 'writing'
  | 'multilingual-regional'
  | 'international'
  | 'professional-academic'
  | 'language-tech';

export interface GuideCategory {
  id: GuideCategoryId;
  code: string;
  name: string;
  shortName: string;
  description: string;
  iconName: string;
  tone: 'burgundy' | 'mustard' | 'grey';
}

export interface GuideExample {
  label: string;
  text: string;
  note?: string;
  dir?: 'ltr' | 'rtl';
}

export interface GuideSection {
  heading: string;
  subheading?: string;
  paragraphs: string[];
  bullets?: string[];
  examples?: GuideExample[];
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface GuideEntry {
  slug: string;
  title: string;
  category: GuideCategoryId;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  readTimeMinutes: number;
  intro: string;
  sections: GuideSection[];
  tips: string[];
  relatedToolSlugs: string[];
  faqs: GuideFaq[];
}

export interface GuideSeed {
  slug: string;
  title: string;
  category: GuideCategoryId;
  summary: string;
  intro: string;
  coreHeading: string;
  coreParagraphs: string[];
  keyPoints: string[];
  examples: GuideExample[];
  practiceHeading: string;
  practiceParagraphs: string[];
  tips: string[];
  relatedToolSlugs: string[];
  faqs: GuideFaq[];
  readTimeMinutes?: number;
}

export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    id: 'fundamentals',
    code: 'A',
    name: 'Language Learning Fundamentals',
    shortName: 'Fundamentals',
    description: 'Core concepts, routines, language families, and proven habits for learning any language steadily.',
    iconName: 'GraduationCap',
    tone: 'burgundy',
  },
  {
    id: 'english-grammar',
    code: 'B',
    name: 'English Grammar Guides',
    shortName: 'Grammar',
    description: 'Structured explanations of parts of speech, tenses, voice, speech, modals, punctuation, and agreement.',
    iconName: 'BookOpen',
    tone: 'mustard',
  },
  {
    id: 'vocabulary',
    code: 'C',
    name: 'Vocabulary and Word Learning',
    shortName: 'Vocabulary',
    description: 'Strategies and patterns for synonyms, antonyms, idioms, phrasal verbs, roots, and academic words.',
    iconName: 'BookMarked',
    tone: 'grey',
  },
  {
    id: 'translation',
    code: 'D',
    name: 'Translation Guides',
    shortName: 'Translation',
    description: 'How human and machine translation work, handling idioms, context, accuracy checks, and limitations.',
    iconName: 'Languages',
    tone: 'burgundy',
  },
  {
    id: 'pronunciation',
    code: 'E',
    name: 'Pronunciation and Speaking',
    shortName: 'Pronunciation',
    description: 'Sounds, IPA symbols, word and sentence stress, intonation, silent letters, and speaking confidence.',
    iconName: 'Mic',
    tone: 'mustard',
  },
  {
    id: 'writing',
    code: 'F',
    name: 'Writing and Communication',
    shortName: 'Writing',
    description: 'Sentence structure, paragraphs, essays, letters, emails, editing, proofreading, and concise clarity.',
    iconName: 'PenLine',
    tone: 'grey',
  },
  {
    id: 'multilingual-regional',
    code: 'G',
    name: 'Multilingual and Regional Languages',
    shortName: 'Regional Languages',
    description: 'Accurate script- and grammar-specific guides for Indian regional languages, Devanagari, and transliteration.',
    iconName: 'Globe',
    tone: 'burgundy',
  },
  {
    id: 'international',
    code: 'H',
    name: 'International Languages',
    shortName: 'World Languages',
    description: 'Foundational guides for Spanish, French, German, Japanese, Korean, Chinese, Arabic, Russian, and writing systems.',
    iconName: 'ArrowLeftRight',
    tone: 'mustard',
  },
  {
    id: 'professional-academic',
    code: 'I',
    name: 'Professional and Academic Language',
    shortName: 'Pro & Academic',
    description: 'Workplace English, interviews, exams, meetings, resumes, travel phrases, and IELTS/TOEFL/PTE basics.',
    iconName: 'FileText',
    tone: 'grey',
  },
  {
    id: 'language-tech',
    code: 'J',
    name: 'Digital Language Technology',
    shortName: 'Language Tech',
    description: 'NLP, AI translation, TTS/STT, OCR, Unicode, UTF-8, spell/grammar engines, and multilingual web development.',
    iconName: 'SearchCode',
    tone: 'burgundy',
  },
];

export function buildGuide(seed: GuideSeed): GuideEntry {
  const seoTitle = `${seed.title} – Language Guide | RajLanguageBox`;
  const seoDescription = seed.summary.length > 158 ? `${seed.summary.slice(0, 155)}...` : seed.summary;
  return {
    slug: seed.slug,
    title: seed.title,
    category: seed.category,
    summary: seed.summary,
    seoTitle,
    seoDescription,
    readTimeMinutes: seed.readTimeMinutes ?? 4,
    intro: seed.intro,
    sections: [
      {
        heading: seed.coreHeading,
        paragraphs: seed.coreParagraphs,
        bullets: seed.keyPoints,
      },
      {
        heading: 'Clear Examples in Practice',
        paragraphs: [
          'Reviewing concrete examples alongside definitions helps you recognize how the concept works in everyday reading, speaking, and writing.',
        ],
        examples: seed.examples,
      },
      {
        heading: seed.practiceHeading,
        paragraphs: seed.practiceParagraphs,
      },
    ],
    tips: seed.tips,
    relatedToolSlugs: seed.relatedToolSlugs,
    faqs: seed.faqs,
  };
}
