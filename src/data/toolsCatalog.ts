import { NEW_TOOLS_CATALOG } from './extraToolDefs';

export type ToolCategoryId =
  | 'translation'
  | 'grammar'
  | 'vocabulary'
  | 'writing'
  | 'pronunciation'
  | 'language-learning'
  | 'text-utilities'
  | 'dictionary'
  | 'speaking'
  | 'reading'
  | 'games'
  | 'sentence-paragraph'
  | 'comparison'
  | 'english-learning'
  | 'multilingual';

export type OrbTone = 'burgundy' | 'mustard' | 'grey';
export type ToolType = 'browser-local' | 'server-assisted' | 'browser-speech';

export interface ToolCategory {
  id: ToolCategoryId;
  name: string;
  shortName: string;
  description: string;
  slug: string;
  iconName: string;
  tone: OrbTone;
}

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  id: string;
  slug: string;
  path: string;
  name: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  category: ToolCategoryId;
  secondaryCategory?: ToolCategoryId;
  categories: ToolCategoryId[];
  iconName: string;
  popular?: boolean;
  featured?: boolean;
  toolType: ToolType;
  languages: string[];
  countries: string[];
  apiModeNote: string;
  keywords: string[];
  howToUse: string[];
  practicalExample: {
    inputLabel: string;
    inputSample: string;
    outputLabel: string;
    outputSample: string;
    explanation: string;
  };
  features: string[];
  faqs: ToolFaq[];
  privacyNotice: string;
  relatedSlugs: string[];
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'translation',
    name: 'Translation Tools',
    shortName: 'Translate Tools',
    description: 'Translate words, sentences, and paragraphs across English, Hindi, and global languages.',
    slug: 'translation-tools',
    iconName: 'Languages',
    tone: 'burgundy',
  },
  {
    id: 'grammar',
    name: 'Grammar Tools',
    shortName: 'Grammar Tools',
    description: 'Check grammar, spelling, punctuation, verb forms, plurals, and practice core English rules.',
    slug: 'grammar-tools',
    iconName: 'BookOpen',
    tone: 'mustard',
  },
  {
    id: 'vocabulary',
    name: 'Vocabulary Tools',
    shortName: 'Vocabulary Tools',
    description: 'Build personal word banks, learn daily words, explore synonyms/antonyms, and take quizzes.',
    slug: 'vocabulary-tools',
    iconName: 'BookMarked',
    tone: 'grey',
  },
  {
    id: 'writing',
    name: 'Writing Tools',
    shortName: 'Writing Tools',
    description: 'Rewrite sentences, paraphrase text, build essays and emails, and draft clear paragraphs.',
    slug: 'writing-tools',
    iconName: 'PenLine',
    tone: 'burgundy',
  },
  {
    id: 'pronunciation',
    name: 'Pronunciation Tools',
    shortName: 'Pronunciation',
    description: 'Listen at slow or normal speed, read passages aloud, and convert speech to text.',
    slug: 'pronunciation-tools',
    iconName: 'Mic',
    tone: 'mustard',
  },
  {
    id: 'language-learning',
    name: 'Language Learning Tools',
    shortName: 'Learning Tools',
    description: 'Plan weekly study schedules, track streaks, practice comprehension, and test progress.',
    slug: 'language-learning-tools',
    iconName: 'GraduationCap',
    tone: 'grey',
  },
  {
    id: 'text-utilities',
    name: 'Text & Document Tools',
    shortName: 'Text Tools',
    description: 'Count words, characters, sentences, reading time, and convert text casing instantly.',
    slug: 'text-document-tools',
    iconName: 'FileText',
    tone: 'burgundy',
  },
  {
    id: 'dictionary',
    name: 'Dictionary & Word Tools',
    shortName: 'Dictionary Tools',
    description: 'Look up real definitions, sort word lists A–Z, count frequencies, and find pattern words.',
    slug: 'dictionary-word-tools',
    iconName: 'SearchCode',
    tone: 'mustard',
  },
  {
    id: 'speaking',
    name: 'Speaking & Conversation Tools',
    shortName: 'Speaking Tools',
    description: 'Practice realistic dialogues, daily cue-card topics, and real-world conversation prompts.',
    slug: 'speaking-conversation-tools',
    iconName: 'MessageCircle',
    tone: 'grey',
  },
  {
    id: 'reading',
    name: 'Reading & Comprehension Tools',
    shortName: 'Reading Tools',
    description: 'Check English reading difficulty, estimate read duration, and practice comprehension.',
    slug: 'reading-comprehension-tools',
    iconName: 'Gauge',
    tone: 'burgundy',
  },
  {
    id: 'games',
    name: 'Language Games & Practice',
    shortName: 'Games & Quiz',
    description: 'Interactive vocabulary quizzes, grammar drills, word finders, and random prompt games.',
    slug: 'language-games-practice',
    iconName: 'Dices',
    tone: 'mustard',
  },
  {
    id: 'sentence-paragraph',
    name: 'Sentence & Paragraph Tools',
    shortName: 'Sentence Tools',
    description: 'Generate, rewrite, correct, count, and translate sentences and structured paragraphs.',
    slug: 'sentence-paragraph-tools',
    iconName: 'AlignLeft',
    tone: 'grey',
  },
  {
    id: 'comparison',
    name: 'Language Comparison Tools',
    shortName: 'Compare Tools',
    description: 'Compare writing scripts, length expansion ratios, and vocabulary overlap side-by-side.',
    slug: 'language-comparison-tools',
    iconName: 'ArrowLeftRight',
    tone: 'burgundy',
  },
  {
    id: 'english-learning',
    name: 'English Learning Tools',
    shortName: 'English Tools',
    description: 'Focused English study suite covering grammar, speaking plans, verbs, plurals, and idioms.',
    slug: 'english-learning-tools',
    iconName: 'CalendarCheck2',
    tone: 'mustard',
  },
  {
    id: 'multilingual',
    name: 'Multilingual Utilities',
    shortName: 'Multilingual',
    description: 'Script detection, Unicode cleanup, translation workflows, and cross-language utilities.',
    slug: 'multilingual-utilities',
    iconName: 'Globe',
    tone: 'grey',
  },
];

// Legacy category slug aliases so existing URLs keep working seamlessly.
const CATEGORY_SLUG_ALIASES: Record<string, ToolCategoryId> = {
  translation: 'translation',
  'translation-tools': 'translation',
  'english-learning': 'english-learning',
  'english-learning-tools': 'english-learning',
  grammar: 'grammar',
  'grammar-tools': 'grammar',
  vocabulary: 'vocabulary',
  'vocabulary-tools': 'vocabulary',
  writing: 'writing',
  'writing-tools': 'writing',
  pronunciation: 'pronunciation',
  'pronunciation-tools': 'pronunciation',
  'language-learning': 'language-learning',
  'language-learning-tools': 'language-learning',
  'text-utilities': 'text-utilities',
  'text-document-tools': 'text-utilities',
  'language-analysis': 'comparison',
  dictionary: 'dictionary',
  'dictionary-word-tools': 'dictionary',
  speaking: 'speaking',
  'speaking-conversation-tools': 'speaking',
  reading: 'reading',
  'reading-comprehension-tools': 'reading',
  games: 'games',
  'language-games-practice': 'games',
  'sentence-paragraph': 'sentence-paragraph',
  'sentence-paragraph-tools': 'sentence-paragraph',
  comparison: 'comparison',
  'language-comparison-tools': 'comparison',
  multilingual: 'multilingual',
  'multilingual-utilities': 'multilingual',
};

const CORE_TOOLS_CATALOG: ToolDefinition[] = [
  {
    id: 'text-translator',
    slug: 'text-translator',
    path: '/tools/text-translator',
    name: 'Text Translator',
    shortDescription: 'Translate text cleanly across major world and Indian languages with one-click swap and copy.',
    seoTitle: 'Text Translator – Free Online Multilingual Translator | RajLanguageBox',
    seoDescription: 'Translate paragraphs and phrases between English, Hindi, Spanish, French, German, and more with RajLanguageBox Text Translator.',
    category: 'translation',
    categories: ['translation', 'multilingual'],
    iconName: 'Languages',
    popular: true,
    featured: true,
    toolType: 'server-assisted',
    languages: ['English', 'Hindi', 'Spanish', 'French', 'German', 'Bengali', 'Tamil', 'Arabic', 'Japanese', 'Chinese'],
    countries: ['india', 'usa', 'uk', 'canada', 'australia', 'germany', 'france', 'uae', 'singapore', 'japan'],
    apiModeNote: 'Uses a secure server-side translation provider when configured. Displays an honest notice if no backend provider is active.',
    keywords: ['translate', 'translator', 'multilingual', 'languages', 'hindi', 'english', 'spanish', 'french'],
    howToUse: [
      'Choose your source language or leave it on Auto-Detect.',
      'Select the target language you want your text translated into.',
      'Type or paste your text in the input area and monitor the character count.',
      'Click Translate to generate the output through the configured translation service.',
      'Copy the translated result or use the Swap button to reverse language directions.',
    ],
    practicalExample: {
      inputLabel: 'English Input',
      inputSample: 'Clear communication builds lasting understanding across cultures.',
      outputLabel: 'Hindi Translation',
      outputSample: 'स्पष्ट संवाद विभिन्न संस्कृतियों के बीच स्थायी समझ का निर्माण करता है।',
      explanation: 'Preserves both the formal tone and accurate grammatical structure in the target script.',
    },
    features: [
      'Supports 18+ global and Indian languages including English, Hindi, Bengali, Tamil, Spanish, and French',
      'Instant source-to-target language swap with synchronized text handling',
      'Live character and word counters up to 5,000 characters per request',
      'Phonetic transliteration support for non-Latin scripts where provided',
      'Honest server-side error handling with zero fabricated outputs',
    ],
    faqs: [
      {
        question: 'Which languages are supported by the Text Translator?',
        answer: 'You can translate between English, Hindi, Spanish, French, German, Bengali, Tamil, Telugu, Marathi, Gujarati, Urdu, Arabic, Japanese, Korean, Chinese, Russian, Portuguese, and Italian whenever the server translation provider is configured.',
      },
      {
        question: 'Does the translator work without a configured backend API?',
        answer: 'No. Rather than showing fake or broken machine guesses, RajLanguageBox honestly notifies you if the server translation API is not configured.',
      },
      {
        question: 'Is there a character limit per translation?',
        answer: 'Each translation request supports up to 5,000 characters to ensure quick, reliable server responses.',
      },
    ],
    privacyNotice: 'Text submitted for translation is sent only to the configured backend translation route to generate your output and is not stored in any RajLanguageBox database.',
    relatedSlugs: ['english-to-hindi-translator', 'hindi-to-english-translator', 'language-detector', 'english-grammar-checker'],
  },
  {
    id: 'english-to-hindi-translator',
    slug: 'english-to-hindi-translator',
    path: '/tools/english-to-hindi-translator',
    name: 'English to Hindi Translator',
    shortDescription: 'Translate English sentences and passages into natural Hindi Devanagari script with transliteration.',
    seoTitle: 'English to Hindi Translator – Free Online EN to HI Tool | RajLanguageBox',
    seoDescription: 'Convert English text into clear, natural Hindi Devanagari script online with character counting and easy copy controls.',
    category: 'translation',
    categories: ['translation', 'multilingual'],
    iconName: 'ArrowLeftRight',
    popular: true,
    featured: true,
    toolType: 'server-assisted',
    languages: ['English', 'Hindi'],
    countries: ['india', 'uae', 'usa', 'uk', 'australia'],
    apiModeNote: 'Requires a configured server-side translation provider for live English-to-Hindi output.',
    keywords: ['english to hindi', 'en to hi', 'hindi translation', 'devanagari', 'translate hindi'],
    howToUse: [
      'Type or paste English sentences into the English input box.',
      'Check the character and word counters to verify text length.',
      'Click Translate to Hindi to generate natural Devanagari output.',
      'Review the optional Romanized pronunciation guide if provided.',
      'Click Copy Hindi Text or swap to Hindi-to-English mode.',
    ],
    practicalExample: {
      inputLabel: 'English Sentence',
      inputSample: 'Good morning! How can I help you with your studies today?',
      outputLabel: 'Hindi Output',
      outputSample: 'सुप्रभात! आज मैं आपकी पढ़ाई में कैसे मदद कर सकता हूँ?',
      explanation: 'Translates everyday greetings and polite requests into natural Hindi phrasing rather than rigid word-by-word substitutions.',
    },
    features: [
      'Purpose-built workflow dedicated to English-to-Hindi Devanagari translation',
      'Optional phonetic Roman transliteration to assist Hindi readers and learners',
      'One-click swap to switch directly to Hindi-to-English translation',
      'Quick-insert everyday English sample sentences for rapid testing',
      'Clean copy and clear actions designed for mobile and desktop screens',
    ],
    faqs: [
      {
        question: 'Does it output real Unicode Devanagari Hindi text?',
        answer: 'Yes. All translated Hindi output uses standard Unicode Devanagari characters that you can paste into WhatsApp, emails, documents, and websites.',
      },
      {
        question: 'Can I switch directions to translate Hindi back into English?',
        answer: 'Yes. Use the Swap button directly in the toolbar or visit the dedicated Hindi to English Translator page.',
      },
    ],
    privacyNotice: 'Your English text is processed solely to return the Hindi translation and is never logged or shared with third-party advertisers.',
    relatedSlugs: ['hindi-to-english-translator', 'text-translator', 'language-detector', 'word-meaning-finder'],
  },
  {
    id: 'hindi-to-english-translator',
    slug: 'hindi-to-english-translator',
    path: '/tools/hindi-to-english-translator',
    name: 'Hindi to English Translator',
    shortDescription: 'Convert Hindi Devanagari sentences and paragraphs into clear, grammatically accurate English.',
    seoTitle: 'Hindi to English Translator – Free Online HI to EN Tool | RajLanguageBox',
    seoDescription: 'Translate Hindi text into accurate, natural English online with RajLanguageBox Hindi to English Translator.',
    category: 'translation',
    categories: ['translation', 'multilingual'],
    iconName: 'Globe',
    popular: true,
    toolType: 'server-assisted',
    languages: ['Hindi', 'English'],
    countries: ['india', 'uae', 'usa', 'uk'],
    apiModeNote: 'Requires a configured server-side translation provider for live Hindi-to-English output.',
    keywords: ['hindi to english', 'hi to en', 'devanagari to english', 'hindi translator'],
    howToUse: [
      'Type or paste Hindi text (Devanagari script) into the input box, or load a sample Hindi phrase.',
      'Monitor the live character and word counter below the editor.',
      'Click Translate to English to process the passage through the configured provider.',
      'Copy the translated English result for study, emails, or writing.',
    ],
    practicalExample: {
      inputLabel: 'Hindi Input',
      inputSample: 'नियमित अभ्यास से किसी भी नई भाषा को सीखना आसान हो जाता है।',
      outputLabel: 'English Output',
      outputSample: 'With regular practice, learning any new language becomes easier.',
      explanation: 'Captures Hindi sentence order (SOV) and naturally restructures it into idiomatic English (SVO).',
    },
    features: [
      'Handles full Hindi Unicode Devanagari paragraphs as well as short phrases',
      'Built-in Hindi sample buttons so you can test immediately without a Hindi keyboard',
      'Instant copy button and character/word counters',
      'Direct link to check or polish your translated English grammar',
    ],
    faqs: [
      {
        question: 'Can I paste Hindi text copied from PDFs or messaging apps?',
        answer: 'Yes. Any standard Unicode Devanagari Hindi text can be pasted directly into the input area.',
      },
      {
        question: 'What if I type Romanized Hindi (Hinglish)?',
        answer: 'When the backend translation provider is active, it handles standard Devanagari best and can also interpret clear Romanized Hindi sentences.',
      },
    ],
    privacyNotice: 'Submitted Hindi text is used strictly to generate the requested English translation and is not retained after your request completes.',
    relatedSlugs: ['english-to-hindi-translator', 'text-translator', 'english-grammar-checker', 'sentence-rewriter'],
  },
  {
    id: 'language-detector',
    slug: 'language-detector',
    path: '/tools/language-detector',
    name: 'Language Detector',
    shortDescription: 'Identify the language, ISO code, and writing script of any pasted text snippet.',
    seoTitle: 'Language Detector – Identify Text Language & Script | RajLanguageBox',
    seoDescription: 'Detect the language, ISO 639-1 code, and writing script of pasted text with RajLanguageBox Language Detector.',
    category: 'comparison',
    secondaryCategory: 'multilingual',
    categories: ['comparison', 'multilingual', 'translation'],
    iconName: 'ScanSearch',
    toolType: 'server-assisted',
    languages: ['English', 'Hindi', 'Spanish', 'French', 'German', 'Arabic', 'Japanese', 'Chinese', 'Russian'],
    countries: ['india', 'germany', 'france', 'canada', 'uae', 'singapore', 'japan'],
    apiModeNote: 'Uses the server detection provider when configured, with an honest local Unicode script and vocabulary fallback when offline.',
    keywords: ['language detector', 'identify language', 'detect script', 'iso code', 'what language is this'],
    howToUse: [
      'Paste or type any sentence or paragraph in an unfamiliar language.',
      'Click Detect Language to analyze its script and linguistic markers.',
      'Inspect the identified language name, native script, and ISO code.',
      'Copy the detection report or clear the field to test another passage.',
    ],
    practicalExample: {
      inputLabel: 'Sample Text',
      inputSample: 'नमस्ते, आप आज कैसे हैं? यह एक भाषा पहचान परीक्षण है।',
      outputLabel: 'Detection Result',
      outputSample: 'Hindi · Script: Devanagari · ISO: hi',
      explanation: 'Identifies Devanagari Unicode characters and confirms Hindi vocabulary markers.',
    },
    features: [
      'Detects dozens of languages and major writing scripts (Latin, Devanagari, Arabic, CJK, Cyrillic, Tamil, Bengali, and more)',
      'Works offline via local Unicode script and Latin stopword analysis when no server provider is connected',
      'Displays confidence labels only when supported by the active detection engine',
      'Quick multilingual sample snippets for instant verification',
    ],
    faqs: [
      {
        question: 'Why does the local detector not show a percentage confidence score?',
        answer: 'RajLanguageBox only displays confidence levels when backed by a statistical or server detection engine that genuinely computes them, avoiding arbitrary numbers.',
      },
      {
        question: 'How much text should I provide for accurate detection?',
        answer: 'For non-Latin scripts such as Hindi, Japanese, or Arabic, a single word is usually enough. For Latin-script languages like Spanish or French, entering at least 5–8 words gives the most reliable result.',
      },
    ],
    privacyNotice: 'In local script mode, text never leaves your browser. When the server detector is enabled, text is analyzed strictly for identification and discarded immediately.',
    relatedSlugs: ['text-translator', 'english-to-hindi-translator', 'reading-level-checker', 'sentence-counter'],
  },
  {
    id: 'english-grammar-checker',
    slug: 'english-grammar-checker',
    path: '/tools/english-grammar-checker',
    name: 'English Grammar Checker',
    shortDescription: 'Spot grammar, spelling, and punctuation mistakes with highlighted corrections and clear explanations.',
    seoTitle: 'English Grammar Checker – Spelling & Punctuation Review | RajLanguageBox',
    seoDescription: 'Check English text for grammar, spelling, and punctuation mistakes with inline highlights and suggested corrections on RajLanguageBox.',
    category: 'grammar',
    secondaryCategory: 'english-learning',
    categories: ['grammar', 'english-learning', 'writing'],
    iconName: 'CheckCircle2',
    popular: true,
    featured: true,
    toolType: 'server-assisted',
    languages: ['English'],
    countries: ['india', 'usa', 'uk', 'canada', 'australia', 'germany', 'uae'],
    apiModeNote: 'Uses the configured server grammar engine when available, or transparently operates as a Basic Rule-Based Grammar Checker locally.',
    keywords: ['grammar checker', 'english grammar', 'spell check', 'punctuation checker', 'proofread'],
    howToUse: [
      'Type or paste your English draft into the editor.',
      'Click Check Grammar to scan for grammar, spelling, and punctuation issues.',
      'Review each flagged suggestion along with its plain-language rule explanation.',
      'Inspect the corrected version and click Copy Corrected Text when satisfied.',
    ],
    practicalExample: {
      inputLabel: 'Original Draft',
      inputSample: 'i beleive he dont have a apple for lunch today',
      outputLabel: 'Corrected Output',
      outputSample: "I believe he doesn't have an apple for lunch today.",
      explanation: 'Fixes pronoun capitalization, spelling ("believe"), subject-verb agreement ("doesn\'t"), article choice ("an apple"), and terminal punctuation.',
    },
    features: [
      'Detects spelling errors, subject-verb agreement, article usage (a/an), repeated words, and punctuation spacing',
      'Categorized issue cards showing original phrase, suggested fix, and grammar explanation',
      'Clear mode indicator distinguishing between Server Grammar Engine and Local Rule-Based Mode',
      'One-click copy for corrected text and sample error-rich draft for testing',
    ],
    faqs: [
      {
        question: 'What is the difference between Server Mode and Basic Rule-Based Mode?',
        answer: 'When a server language provider is configured, contextual grammar checks cover complex tense and phrasing nuances. Without an external service, the tool honestly switches to a built-in rule-based checker covering common misspellings, capitalization, punctuation, and frequent agreement rules.',
      },
      {
        question: 'Does the grammar checker change my writing voice?',
        answer: 'No. Suggestions focus strictly on grammatical accuracy, spelling, and punctuation while keeping your original meaning intact.',
      },
    ],
    privacyNotice: 'In local rule-based mode, your draft stays 100% inside your browser. In server mode, text is sent only to generate corrections and is never stored.',
    relatedSlugs: ['sentence-rewriter', 'text-paraphraser', 'reading-level-checker', 'verb-forms-finder'],
  },
  {
    id: 'vocabulary-builder',
    slug: 'vocabulary-builder',
    path: '/tools/vocabulary-builder',
    name: 'Vocabulary Builder',
    shortDescription: 'Build your personal word bank with meanings, example sentences, categories, and flashcard practice.',
    seoTitle: 'Vocabulary Builder – Personal Word List & Flashcards | RajLanguageBox',
    seoDescription: 'Save new English words, add meanings and example sentences, categorize terms, and practice with built-in flashcards saved locally.',
    category: 'vocabulary',
    secondaryCategory: 'language-learning',
    categories: ['vocabulary', 'language-learning', 'english-learning'],
    iconName: 'BookMarked',
    popular: true,
    featured: true,
    toolType: 'browser-local',
    languages: ['English', 'Hindi', 'Spanish', 'French', 'German', 'Japanese'],
    countries: ['india', 'usa', 'uk', 'canada', 'australia', 'singapore', 'japan'],
    apiModeNote: '100% local tool. All saved vocabulary words and mastery progress are stored privately in your browser localStorage.',
    keywords: ['vocabulary builder', 'word list', 'flashcards', 'learn words', 'english vocabulary'],
    howToUse: [
      'Enter a new word, its meaning, an example sentence, and choose a category.',
      'Click Save Word to store it in your personal browser vocabulary notebook.',
      'Use search and category tabs to locate, edit, or delete saved entries anytime.',
      'Switch to Practice Mode to quiz yourself with interactive flip flashcards.',
    ],
    practicalExample: {
      inputLabel: 'Saved Entry',
      inputSample: 'Concise (Academic) — Expressing much in few, clear words.',
      outputLabel: 'Flashcard Practice',
      outputSample: 'Front: "Concise" → Flip to reveal meaning, example, and mark Mastered.',
      explanation: 'Active recall via spaced review reinforces new words far better than passive reading.',
    },
    features: [
      'Create, edit, search, categorize, and delete custom vocabulary entries',
      'Interactive Flashcard Practice Mode with card flip and mastery tracking',
      'Pre-loaded starter set of useful academic and everyday words',
      'Export your personal word list as a clean CSV file for backup or printing',
      'Automatic localStorage persistence with zero login required',
    ],
    faqs: [
      {
        question: 'Where is my saved vocabulary list stored?',
        answer: 'All entries are saved directly in your browser’s localStorage on your device. Clearing browser site data will remove local entries unless you export a CSV backup.',
      },
      {
        question: 'Can I categorize words for exams like IELTS or TOEFL?',
        answer: 'Yes. You can tag words under categories such as Academic, Business, Daily Life, Literature, or Exam Prep and filter your practice session by category.',
      },
    ],
    privacyNotice: 'Your vocabulary notebook is stored exclusively on your own device using browser localStorage and is never transmitted to any server.',
    relatedSlugs: ['english-vocabulary-quiz', 'word-meaning-finder', 'synonym-finder', 'english-speaking-practice-planner'],
  },
  {
    id: 'english-vocabulary-quiz',
    slug: 'english-vocabulary-quiz',
    path: '/tools/english-vocabulary-quiz',
    name: 'English Vocabulary Quiz',
    shortDescription: 'Test your knowledge of word meanings, synonyms, and antonyms across three difficulty levels.',
    seoTitle: 'English Vocabulary Quiz – Free Word Meaning & Synonym Test | RajLanguageBox',
    seoDescription: 'Challenge yourself with interactive English vocabulary quizzes covering meanings, synonyms, and antonyms at Beginner, Intermediate, and Advanced levels.',
    category: 'vocabulary',
    secondaryCategory: 'games',
    categories: ['vocabulary', 'language-learning', 'games', 'english-learning'],
    iconName: 'GraduationCap',
    featured: true,
    toolType: 'browser-local',
    languages: ['English'],
    countries: ['india', 'usa', 'uk', 'australia', 'canada', 'japan'],
    apiModeNote: '100% offline-capable tool powered by RajLanguageBox’s built-in curated vocabulary question bank.',
    keywords: ['vocabulary quiz', 'english test', 'word quiz', 'synonyms quiz', 'antonyms quiz'],
    howToUse: [
      'Choose a difficulty tier: Beginner, Intermediate, or Advanced (or All Levels).',
      'Optionally filter by question type: Meanings, Synonyms, Antonyms, or Mixed.',
      'Select an answer for each question to receive immediate explanation feedback.',
      'View your final accuracy score and review every answer at the end of the quiz.',
    ],
    practicalExample: {
      inputLabel: 'Sample Question (Intermediate)',
      inputSample: 'Which word is the closest synonym for "Eloquent"?',
      outputLabel: 'Feedback',
      outputSample: 'Correct: Articulate — Both describe fluent, clear, persuasive expression.',
      explanation: 'Immediate explanations turn every missed question into a memorable vocabulary lesson.',
    },
    features: [
      '30 curated multiple-choice questions spanning Beginner, Intermediate, and Advanced tiers',
      'Covers Word Meanings, Synonyms, and Antonyms with clear post-answer explanations',
      'Live progress tracker, score calculation, and full question-by-question final summary',
      'Instant restart and level switching for unlimited practice sessions',
    ],
    faqs: [
      {
        question: 'Are explanations shown when I pick the wrong option?',
        answer: 'Yes. Every question immediately highlights the correct answer and explains why it fits.',
      },
      {
        question: 'Can I practice only synonyms or only antonyms?',
        answer: 'Yes. Use the category filter before starting a quiz to focus on Word Meanings, Synonyms, Antonyms, or a mixed set.',
      },
    ],
    privacyNotice: 'Quiz sessions run completely in your browser without collecting personal scores or tracking identifiers.',
    relatedSlugs: ['vocabulary-builder', 'word-meaning-finder', 'synonym-finder', 'antonym-finder'],
  },
  {
    id: 'word-meaning-finder',
    slug: 'word-meaning-finder',
    path: '/tools/word-meaning-finder',
    name: 'Word Meaning Finder',
    shortDescription: 'Look up clear English definitions, parts of speech, pronunciation, examples, synonyms, and antonyms.',
    seoTitle: 'Word Meaning Finder – Free English Dictionary Lookup | RajLanguageBox',
    seoDescription: 'Search any English word to find its definition, part of speech, phonetic pronunciation, example sentences, synonyms, and antonyms.',
    category: 'dictionary',
    secondaryCategory: 'vocabulary',
    categories: ['dictionary', 'vocabulary', 'english-learning', 'comparison'],
    iconName: 'BookOpen',
    popular: true,
    featured: true,
    toolType: 'browser-local',
    languages: ['English'],
    countries: ['india', 'usa', 'uk', 'canada', 'australia', 'singapore'],
    apiModeNote: 'Queries the public Free Dictionary API & Datamuse with a curated built-in English dictionary dataset fallback. Never invents fake definitions.',
    keywords: ['word meaning', 'dictionary', 'definition', 'pronunciation', 'english dictionary'],
    howToUse: [
      'Type any English word in the search field and press Enter or click Find Meaning.',
      'Review the phonetic transcription and listen using browser speech synthesis where supported.',
      'Read definitions grouped by part of speech (noun, verb, adjective, adverb) alongside real examples.',
      'Explore linked synonyms and antonyms or click any related word to look it up instantly.',
    ],
    practicalExample: {
      inputLabel: 'Word Searched',
      inputSample: 'Resilient',
      outputLabel: 'Dictionary Result',
      outputSample: '/rɪˈzɪl.jənt/ · adjective — Able to withstand or recover quickly from difficult conditions.',
      explanation: 'Combines pronunciation, part of speech, usage examples, and related thesaurus words in one structured view.',
    },
    features: [
      'Real definitions from Free Dictionary API backed by a curated offline dictionary dataset',
      'Phonetic IPA spelling and optional browser spoken pronunciation button',
      'Grouped parts of speech with clear usage example sentences',
      'Clickable synonyms and antonyms for fast lexical exploration',
      'Honest "Word not found" message when an entry does not exist in the dataset',
    ],
    faqs: [
      {
        question: 'Where do the word definitions come from?',
        answer: 'Lookups query the public Free Dictionary API and Datamuse thesaurus, supplemented by a genuine built-in curated English dictionary dataset for common learning vocabulary.',
      },
      {
        question: 'Why did a rare or misspelled word return no result?',
        answer: 'RajLanguageBox never fabricates dictionary definitions. If a word is misspelled or absent from the dictionary dataset, it clearly tells you so you can check the spelling.',
      },
    ],
    privacyNotice: 'Word lookups query only the dictionary endpoint needed to retrieve definitions and do not store your search history on any server.',
    relatedSlugs: ['synonym-finder', 'antonym-finder', 'vocabulary-builder', 'verb-forms-finder'],
  },
  {
    id: 'sentence-rewriter',
    slug: 'sentence-rewriter',
    path: '/tools/sentence-rewriter',
    name: 'Sentence Rewriter',
    shortDescription: 'Rewrite individual sentences into formal, concise, simple, clear, or academic phrasing.',
    seoTitle: 'Sentence Rewriter – Improve Clarity & Tone Online | RajLanguageBox',
    seoDescription: 'Rewrite English sentences in formal, casual, concise, clear, or academic styles with RajLanguageBox Sentence Rewriter.',
    category: 'writing',
    secondaryCategory: 'sentence-paragraph',
    categories: ['writing', 'sentence-paragraph', 'grammar'],
    iconName: 'PenLine',
    toolType: 'server-assisted',
    languages: ['English'],
    countries: ['usa', 'uk', 'india', 'canada', 'singapore'],
    apiModeNote: 'Uses the server rewriting provider when configured, and transparently falls back to a Basic Rule-Based Rewriting Mode locally.',
    keywords: ['sentence rewriter', 'rewrite sentence', 'improve sentence', 'formal writing', 'clarity'],
    howToUse: [
      'Enter or paste the original English sentence you want to refine.',
      'Select your preferred rewriting style: Clear, Formal, Concise, Simple, or Academic.',
      'Click Rewrite Sentence to produce fresh phrasing options.',
      'Compare the generated variations and copy the version that fits best.',
    ],
    practicalExample: {
      inputLabel: 'Original Sentence',
      inputSample: 'In order to get a good result, you really have to practice a lot of days.',
      outputLabel: 'Concise Style',
      outputSample: 'To get a good result, practice consistently every day.',
      explanation: 'Eliminates wordy filler phrases ("in order to", "really") for crisp, direct prose.',
    },
    features: [
      'Five purposeful rewriting tones: Clear, Formal, Concise, Simple, and Academic',
      'Produces primary and alternative sentence options for side-by-side selection',
      'Honest disclosure of whether Server Engine or Local Rule-Based Mode generated the output',
      'Instant one-click copy on every rewritten variation',
    ],
    faqs: [
      {
        question: 'Does this tool claim AI rewriting when running offline?',
        answer: 'No. If no backend rewriting provider is configured, the tool clearly labels itself as Local Rule-Based Mode and applies deterministic phrasing improvements.',
      },
      {
        question: 'How is Sentence Rewriter different from Text Paraphraser?',
        answer: 'Sentence Rewriter is tailored for polishing a single sentence into multiple selectable tone variations, while Text Paraphraser focuses on multi-sentence passages.',
      },
    ],
    privacyNotice: 'In local mode, sentences stay entirely in your browser. When server rewriting is active, text is processed on demand and never saved.',
    relatedSlugs: ['text-paraphraser', 'english-grammar-checker', 'synonym-finder', 'reading-level-checker'],
  },
  {
    id: 'text-paraphraser',
    slug: 'text-paraphraser',
    path: '/tools/text-paraphraser',
    name: 'Text Paraphraser',
    shortDescription: 'Rephrase paragraphs for fluency, formality, or conciseness while keeping your original meaning intact.',
    seoTitle: 'Text Paraphraser – Free Online Paragraph Rephraser | RajLanguageBox',
    seoDescription: 'Paraphrase English paragraphs into Standard, Fluency, Formal, Simple, or Concise styles with honest local fallback and copy controls.',
    category: 'writing',
    secondaryCategory: 'sentence-paragraph',
    categories: ['writing', 'sentence-paragraph'],
    iconName: 'RefreshCw',
    toolType: 'server-assisted',
    languages: ['English'],
    countries: ['usa', 'uk', 'india', 'canada', 'france'],
    apiModeNote: 'Uses the configured server writing provider when available, with an honest local rule-based fallback when offline.',
    keywords: ['text paraphraser', 'paraphrase', 'rephrase paragraph', 'rewrite text', 'fluency'],
    howToUse: [
      'Paste or write your paragraph in the original text panel.',
      'Select a paraphrasing style: Standard, Fluency, Formal, Simple, or Concise.',
      'Click Paraphrase Text to generate a refreshed version.',
      'Compare word counts between original and paraphrased passages and click Copy Output.',
    ],
    practicalExample: {
      inputLabel: 'Original Passage',
      inputSample: 'Due to the fact that reading daily is very important, students can obtain a big vocabulary quickly.',
      outputLabel: 'Simple & Concise Paraphrase',
      outputSample: 'Because daily reading is essential, students can build a large vocabulary quickly.',
      explanation: 'Streamlines stiff phrasing while keeping every core fact intact.',
    },
    features: [
      'Side-by-side original and paraphrased workspace with live word count comparison',
      'Five distinct paraphrasing modes tailored for study, workplace, and plain English',
      'Optional alternative paraphrase variation when provided',
      'Transparent provider indicator and one-click copy and clear buttons',
    ],
    faqs: [
      {
        question: 'Does paraphrasing preserve factual accuracy?',
        answer: 'Yes. The paraphraser is designed to improve phrasing, structure, and tone without inventing facts. Always review academic or professional text before publishing.',
      },
      {
        question: 'Can I paraphrase without an external API key?',
        answer: 'Yes. When no server API is configured, RajLanguageBox provides a transparent local rule-based fallback that trims wordiness and refines phrasing locally.',
      },
    ],
    privacyNotice: 'No submitted passages are stored or reused. Local mode operates strictly inside your browser tab.',
    relatedSlugs: ['sentence-rewriter', 'english-grammar-checker', 'sentence-counter', 'reading-level-checker'],
  },
  {
    id: 'synonym-finder',
    slug: 'synonym-finder',
    path: '/tools/synonym-finder',
    name: 'Synonym Finder',
    shortDescription: 'Discover accurate English synonyms grouped cleanly to enrich essays, emails, and speech.',
    seoTitle: 'Synonym Finder – Free Online English Thesaurus | RajLanguageBox',
    seoDescription: 'Search any English word to find accurate synonyms from genuine dictionary and thesaurus datasets on RajLanguageBox.',
    category: 'vocabulary',
    secondaryCategory: 'dictionary',
    categories: ['vocabulary', 'dictionary', 'writing'],
    iconName: 'CopyPlus',
    toolType: 'browser-local',
    languages: ['English'],
    countries: ['uk', 'usa', 'india', 'canada', 'france'],
    apiModeNote: 'Uses Datamuse & Free Dictionary API alongside our built-in curated English thesaurus dataset.',
    keywords: ['synonym finder', 'synonyms', 'thesaurus', 'similar words', 'word alternatives'],
    howToUse: [
      'Enter an English word such as "important", "clear", or "eloquent".',
      'Click Find Synonyms to query real thesaurus and dictionary datasets.',
      'Browse synonyms grouped by part of speech where available.',
      'Click any synonym to copy it immediately or inspect its own synonyms.',
    ],
    practicalExample: {
      inputLabel: 'Search Word',
      inputSample: 'Concise',
      outputLabel: 'Synonyms Found',
      outputSample: 'brief, succinct, compact, terse, crisp, pithy, short',
      explanation: 'Offers nuanced alternatives so you can avoid repetition without losing precision.',
    },
    features: [
      'Real thesaurus entries from Datamuse & Free Dictionary API plus curated offline coverage',
      'Displays brief word context alongside grouped synonyms where supported',
      'One-click copy for individual synonyms or the full comma-separated list',
      'Quick-try suggestion words for instant exploration',
    ],
    faqs: [
      {
        question: 'Can every synonym replace the original word in any sentence?',
        answer: 'Not always. Synonyms often differ in formality or subtle connotation. Check the word meaning and example sentences before substituting a term in formal writing.',
      },
      {
        question: 'Can I copy all found synonyms at once?',
        answer: 'Yes. Use the Copy All Synonyms button to place the entire list onto your clipboard.',
      },
    ],
    privacyNotice: 'Searches are not tied to any user account and are never tracked across sites.',
    relatedSlugs: ['antonym-finder', 'word-meaning-finder', 'vocabulary-builder', 'english-vocabulary-quiz'],
  },
  {
    id: 'antonym-finder',
    slug: 'antonym-finder',
    path: '/tools/antonym-finder',
    name: 'Antonym Finder',
    shortDescription: 'Find opposite words (antonyms) along with word meanings to sharpen contrast and vocabulary.',
    seoTitle: 'Antonym Finder – Find Opposite Words & Meanings | RajLanguageBox',
    seoDescription: 'Search English words to discover accurate antonyms and word definitions using genuine dictionary datasets on RajLanguageBox.',
    category: 'vocabulary',
    secondaryCategory: 'dictionary',
    categories: ['vocabulary', 'dictionary'],
    iconName: 'Contrast',
    toolType: 'browser-local',
    languages: ['English'],
    countries: ['uk', 'usa', 'india', 'canada', 'australia'],
    apiModeNote: 'Uses Datamuse & Free Dictionary API with a curated built-in antonym and definition dataset.',
    keywords: ['antonym finder', 'antonyms', 'opposite words', 'contrast words', 'english opposites'],
    howToUse: [
      'Enter an English adjective, verb, or noun (for example, "abundant", "brave", or "expand").',
      'Click Find Antonyms to search our genuine dictionary and thesaurus sources.',
      'Review the word’s primary meaning alongside its opposite terms.',
      'Copy individual antonyms or copy the full list in one click.',
    ],
    practicalExample: {
      inputLabel: 'Search Word',
      inputSample: 'Abundant',
      outputLabel: 'Antonyms Found',
      outputSample: 'scarce, sparse, insufficient, rare, meager, limited',
      explanation: 'Shows precise opposites paired with the original definition so you choose the right contrast.',
    },
    features: [
      'Accurate opposite words backed by real lexical datasets—never invented guesses',
      'Displays the searched word’s primary definition when available',
      'Copy any individual antonym or the complete list instantly',
      'Honest notice when a concrete noun (such as "table") has no true antonym',
    ],
    faqs: [
      {
        question: 'Why do some words have no antonyms?',
        answer: 'Many concrete nouns (like "pencil" or "river") do not have logical opposites in English. Antonyms are most common among adjectives, verbs, adverbs, and abstract nouns.',
      },
      {
        question: 'How does studying antonyms help English learners?',
        answer: 'Learning words in contrasting pairs—such as "concise" vs. "verbose"—strengthens memory retention and clarifies subtle boundaries of meaning.',
      },
    ],
    privacyNotice: 'Antonym queries are anonymous and are never stored in personal profiles.',
    relatedSlugs: ['synonym-finder', 'word-meaning-finder', 'english-vocabulary-quiz', 'vocabulary-builder'],
  },
  {
    id: 'plural-converter',
    slug: 'plural-converter',
    path: '/tools/plural-converter',
    name: 'Plural Converter',
    shortDescription: 'Convert singular English nouns to plural forms—including irregulars—with rule explanations.',
    seoTitle: 'Plural Converter – Singular to Plural Rules & Irregulars | RajLanguageBox',
    seoDescription: 'Convert singular English words into plural forms with support for irregular nouns, Latin/Greek endings, and clear grammar rule explanations.',
    category: 'grammar',
    categories: ['grammar', 'english-learning'],
    iconName: 'ListPlus',
    toolType: 'browser-local',
    languages: ['English'],
    countries: ['india', 'japan', 'uk', 'usa'],
    apiModeNote: '100% local deterministic English morphology engine. Works instantly offline.',
    keywords: ['plural converter', 'singular to plural', 'irregular plurals', 'english grammar rules', 'pluralizer'],
    howToUse: [
      'Enter one singular English noun—or multiple words separated by commas or new lines.',
      'Click Convert to Plural (or view instant live conversion).',
      'Read the plural result together with the exact English spelling rule applied.',
      'Copy the converted results for study sheets, writing, or coding.',
    ],
    practicalExample: {
      inputLabel: 'Singular Words',
      inputSample: 'child, city, leaf, box, analysis, sheep',
      outputLabel: 'Plural Results',
      outputSample: 'children, cities, leaves, boxes, analyses, sheep',
      explanation: 'Automatically distinguishes irregular nouns, consonant + y rules, -f/-fe shifts, sibilant -es, Greek -is → -es, and invariant nouns.',
    },
    features: [
      'Covers 60+ irregular English plurals (child → children, mouse → mice, tooth → teeth, cactus → cacti)',
      'Handles invariant/uncountable nouns (sheep, deer, aircraft, species, information)',
      'Explains the exact English grammar rule applied for every single converted word',
      'Supports batch conversion of multiple words at once with one-click copy',
    ],
    faqs: [
      {
        question: 'Does the converter handle irregular words like "person" or "cactus"?',
        answer: 'Yes. It includes a comprehensive lookup table of irregular, invariant, and classical Latin/Greek plural forms before applying regular spelling rules.',
      },
      {
        question: 'Why does "roof" become "roofs" while "leaf" becomes "leaves"?',
        answer: 'English has well-known exceptions to the -f/-fe → -ves rule (such as roof, chief, belief, chef, cliff). The converter accounts for these standard exceptions and explains them clearly.',
      },
    ],
    privacyNotice: 'All plural conversions happen locally inside your browser with zero external requests.',
    relatedSlugs: ['verb-forms-finder', 'english-grammar-checker', 'word-meaning-finder', 'text-case-converter'],
  },
  {
    id: 'verb-forms-finder',
    slug: 'verb-forms-finder',
    path: '/tools/verb-forms-finder',
    name: 'Verb Forms Finder',
    shortDescription: 'Look up V1 base, past simple, past participle, -ing present participle, and 3rd-person verb forms.',
    seoTitle: 'Verb Forms Finder – V1 V2 V3 Irregular & Regular Verbs | RajLanguageBox',
    seoDescription: 'Search English verbs to view Base (V1), Past Simple (V2), Past Participle (V3), Present Participle (-ing), 3rd-person singular, and example sentences.',
    category: 'grammar',
    secondaryCategory: 'english-learning',
    categories: ['grammar', 'english-learning', 'dictionary'],
    iconName: 'TableProperties',
    popular: true,
    toolType: 'browser-local',
    languages: ['English'],
    countries: ['india', 'japan', 'france', 'germany', 'uk', 'usa'],
    apiModeNote: 'Powered by a built-in dataset of 125+ irregular and common English verbs with honest regular-verb conjugation notes.',
    keywords: ['verb forms', 'v1 v2 v3', 'irregular verbs', 'past participle', 'english verbs', 'conjugation'],
    howToUse: [
      'Type any English verb (in base, past, or participle form—like "write", "wrote", or "speak").',
      'Click Find Verb Forms or pick from the quick irregular verb chips.',
      'Inspect all five verb forms (V1–V5), verb classification, and an example sentence.',
      'Browse or filter the complete built-in irregular verb reference table below the lookup.',
    ],
    practicalExample: {
      inputLabel: 'Verb Searched',
      inputSample: 'write',
      outputLabel: 'Verb Forms',
      outputSample: 'Base: write · Past: wrote · Past Participle: written · -ing: writing · 3rd Person: writes',
      explanation: 'Displays all five essential English tense forms alongside a natural usage sentence.',
    },
    features: [
      'Complete 5-form breakdown: Base (V1), Past Simple (V2), Past Participle (V3), Present Participle (-ing), and 3rd-Person Singular (-s/-es)',
      'Matches searches even if you type a past form like "went", "spoken", or "taught"',
      'Honest distinction between curated dataset entries and standard regular-verb suffix rules',
      'Searchable built-in irregular verb quick-reference browser',
    ],
    faqs: [
      {
        question: 'Can I search using the past tense instead of the base verb?',
        answer: 'Yes. Searching "went", "bought", or "written" automatically locates the corresponding verb record ("go", "buy", "write").',
      },
      {
        question: 'What happens if I type a rare verb not in the built-in dataset?',
        answer: 'If the word looks like a valid English verb not in our irregular dataset, the tool honestly indicates that it is applying standard regular English conjugation rules and invites you to verify unusual words in a dictionary.',
      },
    ],
    privacyNotice: 'Verb lookups run completely offline in your browser with no data sent to any server.',
    relatedSlugs: ['plural-converter', 'english-grammar-checker', 'word-meaning-finder', 'english-vocabulary-quiz'],
  },
  {
    id: 'sentence-counter',
    slug: 'sentence-counter',
    path: '/tools/sentence-counter',
    name: 'Sentence Counter',
    shortDescription: 'Count sentences, words, characters, paragraphs, average sentence length, and reading time live.',
    seoTitle: 'Sentence Counter – Count Sentences, Words & Paragraphs | RajLanguageBox',
    seoDescription: 'Instantly count sentences, words, characters with and without spaces, paragraphs, and estimated reading time in your browser.',
    category: 'text-utilities',
    categories: ['text-utilities', 'sentence-paragraph', 'reading'],
    iconName: 'Hash',
    toolType: 'browser-local',
    languages: ['English', 'Hindi', 'Spanish', 'French', 'German'],
    countries: ['usa', 'uk', 'india', 'canada', 'singapore'],
    apiModeNote: '100% browser-local instant text counter. Works offline with zero delay.',
    keywords: ['sentence counter', 'word counter', 'character counter', 'paragraph counter', 'text stats'],
    howToUse: [
      'Paste or type your essay, article, social post, or notes into the text box.',
      'Watch live counts update immediately for sentences, words, characters, and paragraphs.',
      'Check average words per sentence and estimated reading and speaking duration.',
      'Copy the formatted summary or your text, or click Clear to start fresh.',
    ],
    practicalExample: {
      inputLabel: 'Sample Text',
      inputSample: 'Clear sentences improve reading speed. Short paragraphs keep readers engaged.',
      outputLabel: 'Statistics',
      outputSample: '2 sentences · 10 words · 77 characters · 1 paragraph · Avg 5.0 words/sentence',
      explanation: 'Handles standard abbreviations (such as Dr. or Mr.) carefully to avoid false sentence splits.',
    },
    features: [
      'Instant live counting for sentences, words, characters (with & without spaces), and paragraphs',
      'Average words per sentence metric to spot overly long run-on passages',
      'Estimated silent reading time (200 wpm) and aloud speaking time (130 wpm)',
      'Abbreviation-aware sentence boundary detection with one-click copy and clear',
    ],
    faqs: [
      {
        question: 'How does the Sentence Counter handle abbreviations like "Dr." or "U.S.A."?',
        answer: 'Common honorifics and abbreviations are recognized so they do not artificially inflate your sentence total.',
      },
      {
        question: 'Does this counter work for long essays and blog posts?',
        answer: 'Yes. Because all calculations run locally in your browser, even multi-thousand-word documents are counted instantaneously.',
      },
    ],
    privacyNotice: 'Your text is counted entirely inside your browser memory and never leaves your device.',
    relatedSlugs: ['reading-level-checker', 'text-case-converter', 'english-grammar-checker', 'text-paraphraser'],
  },
  {
    id: 'text-case-converter',
    slug: 'text-case-converter',
    path: '/tools/text-case-converter',
    name: 'Text Case Converter',
    shortDescription: 'Convert text between UPPERCASE, lowercase, Title Case, Sentence case, Capitalized, and Alternating Case.',
    seoTitle: 'Text Case Converter – Uppercase, Title Case & Sentence Case | RajLanguageBox',
    seoDescription: 'Transform any text into Uppercase, Lowercase, Title Case, Sentence Case, Capitalized Case, or Alternating Case online for free.',
    category: 'text-utilities',
    categories: ['text-utilities', 'writing'],
    iconName: 'CaseSensitive',
    toolType: 'browser-local',
    languages: ['English', 'Spanish', 'French', 'German'],
    countries: ['usa', 'uk', 'india', 'uae', 'canada'],
    apiModeNote: '100% browser-local text utility. Instant formatting with zero server calls.',
    keywords: ['text case converter', 'uppercase', 'lowercase', 'title case', 'sentence case', 'capitalize'],
    howToUse: [
      'Enter or paste the text you want to reformat.',
      'Click any case button: UPPERCASE, lowercase, Title Case, Sentence case, Capitalized Case, or Alternating Case.',
      'Preview the transformed text immediately in the output panel.',
      'Click Copy Converted Text or apply another transformation directly.',
    ],
    practicalExample: {
      inputLabel: 'Original Text',
      inputSample: 'break language barriers with free online language tools',
      outputLabel: 'Title Case Output',
      outputSample: 'Break Language Barriers with Free Online Language Tools',
      explanation: 'Smart Title Case keeps short prepositions and conjunctions lowercase unless they begin or end the title.',
    },
    features: [
      'Six core case modes: UPPERCASE, lowercase, Title Case, Sentence case, Capitalized Case, and aLtErNaTiNg cAsE',
      'Smart Title Case handling minor articles and prepositions properly',
      'Live character and word counters alongside instant output preview',
      'One-click Copy Converted Text and Clear controls',
    ],
    faqs: [
      {
        question: 'What is the difference between Title Case and Capitalized Case?',
        answer: 'Capitalized Case capitalizes the first letter of every single word, whereas Title Case follows editorial conventions by keeping short articles and prepositions (like "of", "the", "and", "with") lowercase unless they start or end the heading.',
      },
      {
        question: 'Will Sentence Case preserve line breaks and paragraphs?',
        answer: 'Yes. Paragraph spacing and line breaks are preserved while capitalizing the start of each sentence.',
      },
    ],
    privacyNotice: 'All case conversions execute locally in your browser without sending text over the network.',
    relatedSlugs: ['sentence-counter', 'english-grammar-checker', 'sentence-rewriter', 'reading-level-checker'],
  },
  {
    id: 'reading-level-checker',
    slug: 'reading-level-checker',
    path: '/tools/reading-level-checker',
    name: 'Reading Level Checker',
    shortDescription: 'Estimate English reading difficulty with Flesch Reading Ease, Grade Level, and sentence statistics.',
    seoTitle: 'Reading Level Checker – Flesch Reading Ease & Grade Level | RajLanguageBox',
    seoDescription: 'Measure English readability using Flesch Reading Ease, Flesch-Kincaid Grade Level, and syllable statistics with clear explanations of limitations.',
    category: 'reading',
    secondaryCategory: 'text-utilities',
    categories: ['reading', 'text-utilities', 'comparison'],
    iconName: 'Gauge',
    toolType: 'browser-local',
    languages: ['English'],
    countries: ['usa', 'uk', 'australia', 'canada', 'singapore'],
    apiModeNote: '100% browser-local English readability calculator using documented Flesch formulas.',
    keywords: ['reading level', 'readability checker', 'flesch reading ease', 'grade level', 'flesch kincaid'],
    howToUse: [
      'Paste an English passage (ideally 50–100+ words for stable formula scores).',
      'View the calculated Flesch Reading Ease score, Flesch-Kincaid Grade Level, and difficulty tier.',
      'Inspect average words per sentence, syllables per word, and complex word counts.',
      'Revise long sentences or multi-syllable jargon to match your target audience.',
    ],
    practicalExample: {
      inputLabel: 'English Passage',
      inputSample: 'Short sentences make complex ideas easy to read. Clear words help every learner stay focused.',
      outputLabel: 'Readability Estimate',
      outputSample: 'Flesch Reading Ease: ~79 (Fairly Easy) · Flesch-Kincaid Grade: ~4.7',
      explanation: 'Shorter average sentence length and familiar 1–2 syllable words keep reading ease high.',
    },
    features: [
      'Documented Flesch Reading Ease (0–100 scale) and Flesch-Kincaid Grade Level formulas',
      'Word, sentence, syllable, and multi-syllable complex word breakdowns',
      'Automatic script warning if non-English/Devanagari text is pasted',
      'Transparent explanation of readability formula limitations',
    ],
    faqs: [
      {
        question: 'Can I use Flesch Reading Ease to measure Hindi text readability?',
        answer: 'No. Flesch Reading Ease and Flesch-Kincaid Grade Level were calibrated strictly for English syllable structure and sentence patterns. They are not valid measurements for Hindi or other non-English languages.',
      },
      {
        question: 'What Flesch Reading Ease score should general web articles aim for?',
        answer: 'Most accessible web articles, guides, and educational blog posts score between 60 and 75 (roughly 7th to 9th grade reading level).',
      },
    ],
    privacyNotice: 'All readability calculations run purely inside your browser without transmitting your text.',
    relatedSlugs: ['sentence-counter', 'english-grammar-checker', 'sentence-rewriter', 'language-detector'],
  },
  {
    id: 'english-speaking-practice-planner',
    slug: 'english-speaking-practice-planner',
    path: '/tools/english-speaking-practice-planner',
    name: 'English Speaking Practice Planner',
    shortDescription: 'Set daily speaking goals, plan topics, time your sessions, and track weekly streaks in localStorage.',
    seoTitle: 'English Speaking Practice Planner – Daily Goals & Streak Tracker | RajLanguageBox',
    seoDescription: 'Plan daily English speaking sessions, manage practice topics, track durations, and monitor weekly streaks locally in your browser.',
    category: 'speaking',
    categories: ['speaking', 'pronunciation', 'language-learning', 'english-learning'],
    iconName: 'CalendarCheck2',
    popular: true,
    toolType: 'browser-local',
    languages: ['English'],
    countries: ['india', 'australia', 'canada', 'uk', 'usa', 'japan'],
    apiModeNote: '100% browser-local study planner saved in localStorage. Does not record audio or claim automated pronunciation scoring.',
    keywords: ['english speaking', 'speaking practice', 'daily speaking goals', 'streak tracker', 'fluency planner'],
    howToUse: [
      'Set your daily speaking minute target (for example, 15 or 20 minutes per day).',
      'Add your own practice topics or insert curated conversation prompts.',
      'Use the built-in session timer while speaking aloud, then mark the session complete.',
      'Monitor your active daily streak and 7-day weekly completion chart saved in localStorage.',
    ],
    practicalExample: {
      inputLabel: 'Daily Practice Plan',
      inputSample: 'Topic: Introduce your favorite book in 2 minutes · Duration: 10 mins · Goal: 15 mins/day',
      outputLabel: 'Weekly Tracking',
      outputSample: 'Session logged → Daily goal progress updated and streak incremented automatically.',
      explanation: 'Short, consistent daily speaking blocks build spontaneous fluency far faster than occasional long sessions.',
    },
    features: [
      'Customizable daily speaking minute goal with live progress bar',
      'Add, check off, time, and remove custom speaking topics with categories',
      'Built-in countdown practice timer for focused monologue or dialogue drills',
      'Automatic daily streak counter and 7-day weekly minutes bar chart saved in localStorage',
      'Curated starter prompts for Daily Life, Job Interviews, Presentations, and Debates',
    ],
    faqs: [
      {
        question: 'Does this planner listen to my microphone or score my pronunciation?',
        answer: 'No. RajLanguageBox Speaking Practice Planner is a structured goal, topic, timer, and streak tracker. It does not record your voice or claim automated pronunciation grading.',
      },
      {
        question: 'Will my speaking streak remain saved if I close the browser?',
        answer: 'Yes. Your daily goal, topics, completed sessions, and weekly history are stored in your browser’s localStorage on this device.',
      },
    ],
    privacyNotice: 'Your practice planner data stays strictly inside your browser localStorage. No audio is captured and no personal data is uploaded.',
    relatedSlugs: ['vocabulary-builder', 'english-vocabulary-quiz', 'word-meaning-finder', 'english-grammar-checker'],
  },
];

export const TOOLS_CATALOG: ToolDefinition[] = [...CORE_TOOLS_CATALOG, ...NEW_TOOLS_CATALOG];

export function resolveCategoryBySlug(slug?: string): ToolCategory | undefined {
  if (!slug) return undefined;
  const cleaned = slug.toLowerCase();
  const mappedId = CATEGORY_SLUG_ALIASES[cleaned];
  if (mappedId) return TOOL_CATEGORIES.find((c) => c.id === mappedId);
  return TOOL_CATEGORIES.find((c) => c.slug === cleaned || c.id === cleaned);
}

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS_CATALOG.find((t) => t.slug === slug);
}

export function getToolsByCategory(categoryId: ToolCategoryId): ToolDefinition[] {
  return TOOLS_CATALOG.filter(
    (t) =>
      t.category === categoryId ||
      t.secondaryCategory === categoryId ||
      t.categories.includes(categoryId)
  );
}

export function getRelatedTools(tool: ToolDefinition): ToolDefinition[] {
  return tool.relatedSlugs
    .map((slug) => getToolBySlug(slug))
    .filter((t): t is ToolDefinition => Boolean(t));
}

export function getCategoryName(categoryId: ToolCategoryId): string {
  return TOOL_CATEGORIES.find((c) => c.id === categoryId)?.name ?? 'Language Tools';
}

export function getCategoryById(categoryId: ToolCategoryId): ToolCategory | undefined {
  return TOOL_CATEGORIES.find((c) => c.id === categoryId);
}

export function getAllSupportedLanguages(): string[] {
  const langs = new Set<string>();
  TOOLS_CATALOG.forEach((t) => t.languages.forEach((l) => langs.add(l)));
  return Array.from(langs).sort((a, b) => a.localeCompare(b));
}
