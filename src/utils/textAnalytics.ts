import { VERB_DATASET, VerbRecord } from '../data/verbsData';

// 1. PLURAL CONVERTER ENGINE
export interface PluralConversionResult {
  singular: string;
  plural: string;
  rule: string;
}

const IRREGULAR_PLURALS: Record<string, string> = {
  child: 'children',
  person: 'people',
  man: 'men',
  woman: 'women',
  foot: 'feet',
  tooth: 'teeth',
  goose: 'geese',
  mouse: 'mice',
  louse: 'lice',
  ox: 'oxen',
  die: 'dice',
  penny: 'pence / pennies',
  cactus: 'cacti / cactuses',
  focus: 'foci / focuses',
  fungus: 'fungi',
  nucleus: 'nuclei',
  syllabus: 'syllabi / syllabuses',
  alumnus: 'alumni',
  radius: 'radii',
  stimulus: 'stimuli',
  analysis: 'analyses',
  basis: 'bases',
  crisis: 'crises',
  diagnosis: 'diagnoses',
  ellipsis: 'ellipses',
  hypothesis: 'hypotheses',
  oasis: 'oases',
  parenthesis: 'parentheses',
  synopsis: 'synopses',
  thesis: 'theses',
  criterion: 'criteria',
  phenomenon: 'phenomena',
  datum: 'data',
  medium: 'media / mediums',
  curriculum: 'curricula / curriculums',
  memorandum: 'memoranda / memorandums',
  bacterium: 'bacteria',
  millennium: 'millennia / millenniums',
  appendix: 'appendices / appendixes',
  index: 'indices / indexes',
  matrix: 'matrices / matrixes',
  vertex: 'vertices / vertexes',
  formula: 'formulae / formulas',
  antenna: 'antennae / antennas',
  larva: 'larvae',
  alumna: 'alumnae',
  quiz: 'quizzes',
  fez: 'fezzes',
  loaf: 'loaves',
  leaf: 'leaves',
  wolf: 'wolves',
  half: 'halves',
  calf: 'calves',
  elf: 'elves',
  shelf: 'shelves',
  self: 'selves',
  thief: 'thieves',
  sheaf: 'sheaves',
  knife: 'knives',
  wife: 'wives',
  life: 'lives',
  scarf: 'scarves / scarfs',
  hoof: 'hooves / hoofs',
  dwarf: 'dwarves / dwarfs',
  potato: 'potatoes',
  tomato: 'tomatoes',
  hero: 'heroes',
  echo: 'echoes',
  torpedo: 'torpedoes',
  veto: 'vetoes',
  embargo: 'embargoes',
  mosquito: 'mosquitoes',
  volcano: 'volcanoes / volcanos',
};

const INVARIANT_NOUNS = new Set([
  'sheep',
  'deer',
  'fish',
  'species',
  'series',
  'aircraft',
  'spacecraft',
  'hovercraft',
  'moose',
  'bison',
  'swine',
  'trout',
  'salmon',
  'offspring',
  'headquarters',
  'means',
  'crossroads',
  'information',
  'equipment',
  'furniture',
  'luggage',
  'advice',
  'knowledge',
  'news',
  'rice',
  'homework',
]);

const F_EXCEPTIONS = new Set([
  'roof',
  'belief',
  'chef',
  'chief',
  'cliff',
  'proof',
  'brief',
  'grief',
  'reef',
  'safe',
  'giraffe',
  'cafe',
  'handkerchief',
]);

function matchCase(source: string, target: string): string {
  if (source === source.toUpperCase() && source.length > 1) return target.toUpperCase();
  if (source[0] === source[0].toUpperCase()) {
    return target[0].toUpperCase() + target.slice(1);
  }
  return target;
}

export function convertToPlural(rawWord: string): PluralConversionResult {
  const clean = rawWord.trim();
  const lower = clean.toLowerCase();

  if (!clean) {
    return { singular: '', plural: '', rule: '' };
  }

  if (INVARIANT_NOUNS.has(lower)) {
    return {
      singular: clean,
      plural: clean,
      rule: 'Invariant / Uncountable noun — singular and plural forms remain identical.',
    };
  }

  if (IRREGULAR_PLURALS[lower]) {
    let rule = 'Irregular English plural form (memorized stem or classical origin).';
    if (lower.endsWith('is') && IRREGULAR_PLURALS[lower].endsWith('es')) {
      rule = 'Greek-origin noun ending in -is changes to -es in the plural.';
    } else if (lower.endsWith('f') || lower.endsWith('fe')) {
      rule = 'Noun ending in -f or -fe changes to -ves in the plural.';
    } else if (lower.endsWith('o') && IRREGULAR_PLURALS[lower].includes('oes')) {
      rule = 'Common consonant + -o noun that takes -es in the plural.';
    } else if (lower.endsWith('us') || lower.endsWith('um') || lower.endsWith('on')) {
      rule = 'Classical Latin/Greek noun using traditional plural inflection.';
    }
    return {
      singular: clean,
      plural: matchCase(clean, IRREGULAR_PLURALS[lower]),
      rule,
    };
  }

  if (F_EXCEPTIONS.has(lower)) {
    return {
      singular: clean,
      plural: matchCase(clean, lower + 's'),
      rule: 'Exception to the -f/-fe → -ves rule: simply add -s.',
    };
  }

  // Sibilant endings: -s, -ss, -sh, -ch, -x, -z
  if (/(s|ss|sh|ch|x|z)$/.test(lower)) {
    // Hard ch exception like stomach, monarch
    if (['stomach', 'monarch', 'epoch', 'patriarch', 'matriarch'].includes(lower)) {
      return {
        singular: clean,
        plural: matchCase(clean, lower + 's'),
        rule: 'Hard /k/ sound in -ch ending: add -s instead of -es.',
      };
    }
    return {
      singular: clean,
      plural: matchCase(clean, lower + 'es'),
      rule: 'Ends in sibilant sound (-s, -ss, -sh, -ch, -x, or -z): add -es.',
    };
  }

  // Consonant + y -> -ies
  if (/[^aeiou]y$/.test(lower)) {
    return {
      singular: clean,
      plural: matchCase(clean, lower.slice(0, -1) + 'ies'),
      rule: 'Ends in a consonant + -y: drop -y and add -ies.',
    };
  }

  // Vowel + y -> -s
  if (/[aeiou]y$/.test(lower)) {
    return {
      singular: clean,
      plural: matchCase(clean, lower + 's'),
      rule: 'Ends in a vowel + -y: keep -y and add -s.',
    };
  }

  // Regular -o nouns (piano, photo, radio, studio, etc.)
  if (lower.endsWith('o')) {
    return {
      singular: clean,
      plural: matchCase(clean, lower + 's'),
      rule: 'Modern, shortened, or vowel + -o noun: add -s.',
    };
  }

  // Default regular plural
  return {
    singular: clean,
    plural: matchCase(clean, lower + 's'),
    rule: 'Standard regular English plural rule: add -s to the singular noun.',
  };
}

// 2. VERB FORMS LOOKUP & REGULAR RULE HANDLER
export interface VerbLookupOutcome {
  record: VerbRecord;
  fromDataset: boolean;
  note?: string;
}

export function findVerbForms(rawInput: string): VerbLookupOutcome | null {
  const query = rawInput.trim().toLowerCase().replace(/^to\s+/, '');
  if (!query || !/^[a-z\-]{2,32}$/.test(query)) return null;

  const exact = VERB_DATASET.find(
    (v) =>
      v.base === query ||
      v.pastSimple.split('/').some((p) => p.trim() === query) ||
      v.pastParticiple.split('/').some((p) => p.trim() === query) ||
      v.presentParticiple === query ||
      v.thirdPerson === query
  );

  if (exact) {
    return { record: exact, fromDataset: true };
  }

  // Honest regular verb rule conjugation for verbs outside the curated dataset
  const base = query;
  const endsWithSilentE = /[^aeiou]e$/.test(base) && !base.endsWith('ee');
  const endsWithConsonantY = /[^aeiou]y$/.test(base);
  const endsWithSibilant = /(s|ss|sh|ch|x|z|o)$/.test(base);
  const shortCvc = /^[bcdfghjklmnpqrstvwxyz]*[aeiou][bcdfghjklmnpqrstvz]$/.test(base) && base.length <= 5;

  let past = base + 'ed';
  let ing = base + 'ing';
  let third = base + 's';

  if (endsWithSilentE) {
    past = base + 'd';
    ing = base.slice(0, -1) + 'ing';
  } else if (endsWithConsonantY) {
    past = base.slice(0, -1) + 'ied';
    third = base.slice(0, -1) + 'ies';
  } else if (shortCvc) {
    const last = base[base.length - 1];
    past = base + last + 'ed';
    ing = base + last + 'ing';
  }

  if (endsWithSibilant) {
    third = base + 'es';
  }

  return {
    record: {
      base,
      pastSimple: past,
      pastParticiple: past,
      presentParticiple: ing,
      thirdPerson: third,
      type: 'Regular',
      example: `Example pattern: They ${past} carefully while practicing English.`,
    },
    fromDataset: false,
    note: `"${base}" was not found in our built-in irregular verb dataset, so standard regular English conjugation rules were applied. Please double-check uncommon or non-verb words in the Word Meaning Finder.`,
  };
}

// 3. SENTENCE & TEXT STATISTICS
export interface TextStats {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  sentences: number;
  paragraphs: number;
  avgWordsPerSentence: number;
  readingTimeMinutes: number;
  speakingTimeMinutes: number;
}

export function analyzeTextStats(input: string): TextStats {
  const trimmed = input.trim();
  const characters = input.length;
  const charactersNoSpaces = input.replace(/\s/g, '').length;

  if (!trimmed) {
    return {
      characters: 0,
      charactersNoSpaces: 0,
      words: 0,
      sentences: 0,
      paragraphs: 0,
      avgWordsPerSentence: 0,
      readingTimeMinutes: 0,
      speakingTimeMinutes: 0,
    };
  }

  const wordTokens = trimmed.match(/[\p{L}\p{N}’'-]+/gu) || [];
  const words = wordTokens.length;

  const paragraphs = trimmed
    .split(/\n\s*\n+/)
    .map((p) => p.trim())
    .filter(Boolean).length;

  // Mask common abbreviations before splitting sentences
  const masked = trimmed.replace(
    /\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|e\.g|i\.e|U\.S|U\.K)\./gi,
    '$1<DOT>'
  );
  const sentenceParts = masked
    .split(/[.!?।]+(?:\s+|$)/)
    .map((s) => s.trim())
    .filter(Boolean);
  const sentences = Math.max(sentenceParts.length, words > 0 ? 1 : 0);

  const avgWordsPerSentence = sentences > 0 ? Number((words / sentences).toFixed(1)) : 0;
  const readingTimeMinutes = Number((words / 200).toFixed(1));
  const speakingTimeMinutes = Number((words / 130).toFixed(1));

  return {
    characters,
    charactersNoSpaces,
    words,
    sentences,
    paragraphs,
    avgWordsPerSentence,
    readingTimeMinutes,
    speakingTimeMinutes,
  };
}

// 4. TEXT CASE CONVERTER
export type CaseType =
  | 'upper'
  | 'lower'
  | 'title'
  | 'sentence'
  | 'capitalized'
  | 'alternating';

const MINOR_TITLE_WORDS = new Set([
  'a', 'an', 'the', 'and', 'but', 'or', 'nor', 'for', 'yet', 'so',
  'at', 'by', 'in', 'of', 'on', 'to', 'up', 'as', 'from', 'into', 'with',
]);

export function convertTextCase(input: string, type: CaseType): string {
  if (!input) return '';
  switch (type) {
    case 'upper':
      return input.toUpperCase();
    case 'lower':
      return input.toLowerCase();
    case 'capitalized':
      return input
        .toLowerCase()
        .replace(/(^|[\s\-/(["'])([a-z])/g, (_, sep, ch) => sep + ch.toUpperCase());
    case 'title': {
      return input
        .split('\n')
        .map((line) => {
          const tokens = line.split(/(\s+)/);
          const wordIndices = tokens
            .map((t, idx) => (/\S/.test(t) ? idx : -1))
            .filter((idx) => idx !== -1);
          const firstWordIdx = wordIndices[0];
          const lastWordIdx = wordIndices[wordIndices.length - 1];

          return tokens
            .map((token, idx) => {
              if (!/\S/.test(token)) return token;
              const lower = token.toLowerCase();
              const stripped = lower.replace(/^[^a-z]+|[^a-z]+$/g, '');
              if (
                idx !== firstWordIdx &&
                idx !== lastWordIdx &&
                MINOR_TITLE_WORDS.has(stripped)
              ) {
                return lower;
              }
              return lower.replace(/[a-z]/, (c) => c.toUpperCase());
            })
            .join('');
        })
        .join('\n');
    }
    case 'sentence': {
      const lowered = input.toLowerCase();
      return lowered.replace(/(^\s*|[.!?]\s+|\n\s*)([a-z])/g, (_, prefix, ch) => prefix + ch.toUpperCase());
    }
    case 'alternating': {
      let toggle = false;
      return Array.from(input)
        .map((ch) => {
          if (/[a-zA-Z]/.test(ch)) {
            const res = toggle ? ch.toUpperCase() : ch.toLowerCase();
            toggle = !toggle;
            return res;
          }
          return ch;
        })
        .join('');
    }
    default:
      return input;
  }
}

// 5. ENGLISH READABILITY ANALYZER (Flesch Reading Ease & Flesch-Kincaid Grade)
export interface ReadabilityReport {
  words: number;
  sentences: number;
  syllables: number;
  complexWords: number;
  avgWordsPerSentence: number;
  avgSyllablesPerWord: number;
  fleschReadingEase: number;
  fleschKincaidGrade: number;
  gunningFog: number;
  levelLabel: string;
  audienceSummary: string;
  hasNonLatinWarning: boolean;
  isShortSample: boolean;
}

export function countEnglishSyllables(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return 0;
  if (clean.length <= 3) return 1;

  let processed = clean
    .replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '')
    .replace(/^y/, '');
  const matches = processed.match(/[aeiouy]{1,2}/g);
  const count = matches ? matches.length : 1;
  return Math.max(1, count);
}

export function analyzeEnglishReadability(input: string): ReadabilityReport {
  const trimmed = input.trim();
  const nonLatinChars = (trimmed.match(/[\u0900-\u097F\u0600-\u06FF\u4E00-\u9FFF\u3040-\u30FF\u0400-\u04FF]/g) || []).length;
  const latinChars = (trimmed.match(/[a-zA-Z]/g) || []).length;
  const hasNonLatinWarning = nonLatinChars > 3 && nonLatinChars >= latinChars * 0.25;

  const wordsList = trimmed.match(/[a-zA-Z]+(?:['’-][a-zA-Z]+)*/g) || [];
  const words = wordsList.length;

  const masked = trimmed.replace(/\b(Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|e\.g|i\.e)\./gi, '$1<DOT>');
  const sentenceParts = masked
    .split(/[.!?]+(?:\s+|$)/)
    .map((s) => s.trim())
    .filter(Boolean);
  const sentences = Math.max(sentenceParts.length, words > 0 ? 1 : 0);

  let syllables = 0;
  let complexWords = 0;
  for (const w of wordsList) {
    const syl = countEnglishSyllables(w);
    syllables += syl;
    if (syl >= 3) complexWords++;
  }

  if (words === 0) {
    return {
      words: 0,
      sentences: 0,
      syllables: 0,
      complexWords: 0,
      avgWordsPerSentence: 0,
      avgSyllablesPerWord: 0,
      fleschReadingEase: 0,
      fleschKincaidGrade: 0,
      gunningFog: 0,
      levelLabel: 'No English text entered',
      audienceSummary: 'Enter an English paragraph to estimate reading difficulty.',
      hasNonLatinWarning,
      isShortSample: false,
    };
  }

  const avgWordsPerSentence = words / sentences;
  const avgSyllablesPerWord = syllables / words;

  const rawEase = 206.835 - 1.015 * avgWordsPerSentence - 84.6 * avgSyllablesPerWord;
  const fleschReadingEase = Number(Math.max(0, Math.min(100, rawEase)).toFixed(1));

  const rawGrade = 0.39 * avgWordsPerSentence + 11.8 * avgSyllablesPerWord - 15.59;
  const fleschKincaidGrade = Number(Math.max(1, Math.min(18, rawGrade)).toFixed(1));

  const gunningFog = Number(
    Math.max(1, Math.min(20, 0.4 * (avgWordsPerSentence + 100 * (complexWords / words)))).toFixed(1)
  );

  let levelLabel = 'Standard';
  let audienceSummary = 'Accessible to most high school and general adult readers.';
  if (fleschReadingEase >= 80) {
    levelLabel = 'Easy to Read';
    audienceSummary = 'Conversational plain English, easy for 5th–6th grade readers and beginners.';
  } else if (fleschReadingEase >= 65) {
    levelLabel = 'Plain English';
    audienceSummary = 'Clear and direct—ideal for general articles, study guides, and everyday communication.';
  } else if (fleschReadingEase >= 50) {
    levelLabel = 'Fairly Difficult';
    audienceSummary = 'Suitable for senior high school, university essays, and professional reports.';
  } else if (fleschReadingEase >= 30) {
    levelLabel = 'Difficult (Academic)';
    audienceSummary = 'Dense vocabulary or long sentences; typical of university and specialist texts.';
  } else {
    levelLabel = 'Very Difficult (Technical)';
    audienceSummary = 'Highly technical or legal prose best read by subject-matter specialists.';
  }

  return {
    words,
    sentences,
    syllables,
    complexWords,
    avgWordsPerSentence: Number(avgWordsPerSentence.toFixed(1)),
    avgSyllablesPerWord: Number(avgSyllablesPerWord.toFixed(2)),
    fleschReadingEase,
    fleschKincaidGrade,
    gunningFog,
    levelLabel,
    audienceSummary,
    hasNonLatinWarning,
    isShortSample: words < 40,
  };
}
