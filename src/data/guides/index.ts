import { GUIDE_CATEGORIES, GuideCategory, GuideCategoryId, GuideEntry } from './types';
import { FUNDAMENTALS_AND_GRAMMAR_GUIDES } from './fundamentalsAndGrammar';
import { VOCAB_AND_TRANSLATION_GUIDES } from './vocabAndTranslation';
import { PRONUNCIATION_AND_WRITING_GUIDES } from './pronunciationAndWriting';
import { REGIONAL_AND_INTERNATIONAL_GUIDES } from './regionalAndInternational';
import { PRO_AND_TECH_GUIDES } from './proAndTech';

export type { GuideCategory, GuideCategoryId, GuideEntry, GuideExample, GuideFaq, GuideSection } from './types';
export { GUIDE_CATEGORIES };

export const GUIDES_CATALOG: GuideEntry[] = [
  ...FUNDAMENTALS_AND_GRAMMAR_GUIDES,
  ...VOCAB_AND_TRANSLATION_GUIDES,
  ...PRONUNCIATION_AND_WRITING_GUIDES,
  ...REGIONAL_AND_INTERNATIONAL_GUIDES,
  ...PRO_AND_TECH_GUIDES,
];

export function getGuideBySlug(slug: string): GuideEntry | undefined {
  return GUIDES_CATALOG.find((g) => g.slug === slug);
}

export function getGuidesByCategory(categoryId: GuideCategoryId): GuideEntry[] {
  return GUIDES_CATALOG.filter((g) => g.category === categoryId);
}

export function getGuideCategoryById(categoryId: GuideCategoryId): GuideCategory | undefined {
  return GUIDE_CATEGORIES.find((c) => c.id === categoryId);
}

export function getRelatedGuides(guide: GuideEntry, limit = 4): GuideEntry[] {
  return GUIDES_CATALOG.filter((g) => g.category === guide.category && g.slug !== guide.slug).slice(0, limit);
}
