import { Suspense, lazy } from 'react';
import { useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { getToolBySlug } from '../data/toolsCatalog';
import { ToolPageLayout } from '../layouts/ToolPageLayout';
import { NotFoundPage } from './NotFoundPage';

const TranslatorWorkspace = lazy(() =>
  import('../tools/TranslatorWorkspace').then((m) => ({ default: m.TranslatorWorkspace }))
);
const LanguageDetectorTool = lazy(() =>
  import('../tools/LanguageDetectorTool').then((m) => ({ default: m.LanguageDetectorTool }))
);
const GrammarCheckerTool = lazy(() =>
  import('../tools/GrammarCheckerTool').then((m) => ({ default: m.GrammarCheckerTool }))
);
const VocabularyBuilderTool = lazy(() =>
  import('../tools/VocabularyBuilderTool').then((m) => ({ default: m.VocabularyBuilderTool }))
);
const VocabularyQuizTool = lazy(() =>
  import('../tools/VocabularyQuizTool').then((m) => ({ default: m.VocabularyQuizTool }))
);
const WordMeaningFinderTool = lazy(() =>
  import('../tools/WordMeaningFinderTool').then((m) => ({ default: m.WordMeaningFinderTool }))
);
const RewriteParaphraseTool = lazy(() =>
  import('../tools/RewriteParaphraseTool').then((m) => ({ default: m.RewriteParaphraseTool }))
);
const ThesaurusLookupTool = lazy(() =>
  import('../tools/ThesaurusLookupTool').then((m) => ({ default: m.ThesaurusLookupTool }))
);
const PluralConverterTool = lazy(() =>
  import('../tools/PluralConverterTool').then((m) => ({ default: m.PluralConverterTool }))
);
const VerbFormsFinderTool = lazy(() =>
  import('../tools/VerbFormsFinderTool').then((m) => ({ default: m.VerbFormsFinderTool }))
);
const SentenceCounterTool = lazy(() =>
  import('../tools/SentenceCounterTool').then((m) => ({ default: m.SentenceCounterTool }))
);
const TextCaseConverterTool = lazy(() =>
  import('../tools/TextCaseConverterTool').then((m) => ({ default: m.TextCaseConverterTool }))
);
const ReadingLevelCheckerTool = lazy(() =>
  import('../tools/ReadingLevelCheckerTool').then((m) => ({ default: m.ReadingLevelCheckerTool }))
);
const SpeakingPracticePlannerTool = lazy(() =>
  import('../tools/SpeakingPracticePlannerTool').then((m) => ({
    default: m.SpeakingPracticePlannerTool,
  }))
);

function ToolLoader() {
  return (
    <div className="py-16 flex flex-col items-center justify-center gap-2 text-[#0D9488]">
      <Loader2 className="w-6 h-6 animate-spin" />
      <span className="text-sm font-medium text-[#64748B] dark:text-slate-400">
        Loading workspace...
      </span>
    </div>
  );
}

export function ToolDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const tool = slug ? getToolBySlug(slug) : undefined;

  if (!tool) {
    return <NotFoundPage />;
  }

  const renderToolInterface = () => {
    switch (tool.slug) {
      case 'text-translator':
        return <TranslatorWorkspace mode="multi" />;
      case 'english-to-hindi-translator':
        return <TranslatorWorkspace mode="en-hi" />;
      case 'hindi-to-english-translator':
        return <TranslatorWorkspace mode="hi-en" />;
      case 'language-detector':
        return <LanguageDetectorTool />;
      case 'english-grammar-checker':
        return <GrammarCheckerTool />;
      case 'vocabulary-builder':
        return <VocabularyBuilderTool />;
      case 'english-vocabulary-quiz':
        return <VocabularyQuizTool />;
      case 'word-meaning-finder':
        return <WordMeaningFinderTool />;
      case 'sentence-rewriter':
        return <RewriteParaphraseTool mode="sentence" />;
      case 'text-paraphraser':
        return <RewriteParaphraseTool mode="paraphrase" />;
      case 'synonym-finder':
        return <ThesaurusLookupTool mode="synonym" />;
      case 'antonym-finder':
        return <ThesaurusLookupTool mode="antonym" />;
      case 'plural-converter':
        return <PluralConverterTool />;
      case 'verb-forms-finder':
        return <VerbFormsFinderTool />;
      case 'sentence-counter':
        return <SentenceCounterTool />;
      case 'text-case-converter':
        return <TextCaseConverterTool />;
      case 'reading-level-checker':
        return <ReadingLevelCheckerTool />;
      case 'english-speaking-practice-planner':
        return <SpeakingPracticePlannerTool />;
      default:
        return null;
    }
  };

  return (
    <ToolPageLayout tool={tool}>
      <Suspense fallback={<ToolLoader />}>{renderToolInterface()}</Suspense>
    </ToolPageLayout>
  );
}
