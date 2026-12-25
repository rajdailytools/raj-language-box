import { Suspense, lazy } from 'react';
import { useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { getToolBySlug } from '../data/toolsCatalog';
import { ToolPageLayout } from '../layouts/ToolPageLayout';
import { NotFoundPage } from './NotFoundPage';

// Core 18 tools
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

// New 30 tool suites
const MultiLanguageConverterTool = lazy(() =>
  import('../tools/MultilingualConverterTool').then((m) => ({ default: m.MultiLanguageConverterTool }))
);
const ScriptComparatorTool = lazy(() =>
  import('../tools/MultilingualConverterTool').then((m) => ({ default: m.ScriptComparatorTool }))
);
const SpellingCheckerTool = lazy(() =>
  import('../tools/SpellingPunctuationTool').then((m) => ({ default: m.SpellingCheckerTool }))
);
const PunctuationCheckerTool = lazy(() =>
  import('../tools/SpellingPunctuationTool').then((m) => ({ default: m.PunctuationCheckerTool }))
);
const GrammarPracticeQuizTool = lazy(() =>
  import('../tools/GrammarPracticeQuizTool').then((m) => ({ default: m.GrammarPracticeQuizTool }))
);
const WordOfDayTool = lazy(() =>
  import('../tools/WordOfDayAndFinderTool').then((m) => ({ default: m.WordOfDayTool }))
);
const WordFinderTool = lazy(() =>
  import('../tools/WordOfDayAndFinderTool').then((m) => ({ default: m.WordFinderTool }))
);
const RandomWordGeneratorTool = lazy(() =>
  import('../tools/WordOfDayAndFinderTool').then((m) => ({ default: m.RandomWordGeneratorTool }))
);
const SentenceGeneratorTool = lazy(() =>
  import('../tools/WritingBuildersTool').then((m) => ({ default: m.SentenceGeneratorTool }))
);
const ParagraphGeneratorTool = lazy(() =>
  import('../tools/WritingBuildersTool').then((m) => ({ default: m.ParagraphGeneratorTool }))
);
const EssayWritingHelperTool = lazy(() =>
  import('../tools/WritingBuildersTool').then((m) => ({ default: m.EssayWritingHelperTool }))
);
const EmailWritingHelperTool = lazy(() =>
  import('../tools/WritingBuildersTool').then((m) => ({ default: m.EmailWritingHelperTool }))
);
const PronunciationPracticeTool = lazy(() =>
  import('../tools/SpeechToolsSuite').then((m) => ({ default: m.PronunciationPracticeTool }))
);
const TextToSpeechReaderTool = lazy(() =>
  import('../tools/SpeechToolsSuite').then((m) => ({ default: m.TextToSpeechReaderTool }))
);
const SpeechToTextConverterTool = lazy(() =>
  import('../tools/SpeechToolsSuite').then((m) => ({ default: m.SpeechToTextConverterTool }))
);
const EnglishLearningPlannerTool = lazy(() =>
  import('../tools/LearningTrackersTool').then((m) => ({ default: m.EnglishLearningPlannerTool }))
);
const LanguagePracticeTrackerTool = lazy(() =>
  import('../tools/LearningTrackersTool').then((m) => ({ default: m.LanguagePracticeTrackerTool }))
);
const ReadingComprehensionTool = lazy(() =>
  import('../tools/LearningTrackersTool').then((m) => ({ default: m.ReadingComprehensionTool }))
);
const WordCounterTool = lazy(() =>
  import('../tools/TextUtilitiesSuite').then((m) => ({ default: m.WordCounterTool }))
);
const CharacterCounterTool = lazy(() =>
  import('../tools/TextUtilitiesSuite').then((m) => ({ default: m.CharacterCounterTool }))
);
const ReadingTimeCalculatorTool = lazy(() =>
  import('../tools/TextUtilitiesSuite').then((m) => ({ default: m.ReadingTimeCalculatorTool }))
);
const AlphabeticalWordSorterTool = lazy(() =>
  import('../tools/TextUtilitiesSuite').then((m) => ({ default: m.AlphabeticalWordSorterTool }))
);
const WordFrequencyCounterTool = lazy(() =>
  import('../tools/TextUtilitiesSuite').then((m) => ({ default: m.WordFrequencyCounterTool }))
);
const ConversationPromptsTool = lazy(() =>
  import('../tools/SpeakingSuite').then((m) => ({ default: m.ConversationPromptsTool }))
);
const DailySpeakingTopicsTool = lazy(() =>
  import('../tools/SpeakingSuite').then((m) => ({ default: m.DailySpeakingTopicsTool }))
);
const DialoguePracticeTool = lazy(() =>
  import('../tools/SpeakingSuite').then((m) => ({ default: m.DialoguePracticeTool }))
);

function ToolLoader() {
  return (
    <div className="py-16 flex flex-col items-center justify-center gap-2 text-[#800F35] dark:text-[#F2C14E]">
      <Loader2 className="w-6 h-6 animate-spin" />
      <span className="text-sm font-semibold text-[#69717D] dark:text-[#C8BBC0]">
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
      case 'sentence-translator':
      case 'paragraph-translator':
        return <TranslatorWorkspace mode="multi" />;
      case 'english-to-hindi-translator':
        return <TranslatorWorkspace mode="en-hi" />;
      case 'hindi-to-english-translator':
        return <TranslatorWorkspace mode="hi-en" />;
      case 'multi-language-text-converter':
        return <MultiLanguageConverterTool />;
      case 'script-language-comparator':
        return <ScriptComparatorTool />;
      case 'language-detector':
        return <LanguageDetectorTool />;
      case 'english-grammar-checker':
      case 'sentence-correction-tool':
        return <GrammarCheckerTool />;
      case 'spelling-checker':
        return <SpellingCheckerTool />;
      case 'punctuation-checker':
        return <PunctuationCheckerTool />;
      case 'grammar-practice-tool':
        return <GrammarPracticeQuizTool mode="practice" />;
      case 'grammar-quiz':
        return <GrammarPracticeQuizTool mode="quiz" />;
      case 'vocabulary-builder':
        return <VocabularyBuilderTool />;
      case 'english-vocabulary-quiz':
        return <VocabularyQuizTool />;
      case 'word-of-the-day':
        return <WordOfDayTool />;
      case 'word-meaning-finder':
        return <WordMeaningFinderTool />;
      case 'word-finder':
        return <WordFinderTool />;
      case 'random-word-generator':
        return <RandomWordGeneratorTool />;
      case 'sentence-rewriter':
        return <RewriteParaphraseTool mode="sentence" />;
      case 'text-paraphraser':
        return <RewriteParaphraseTool mode="paraphrase" />;
      case 'sentence-generator':
        return <SentenceGeneratorTool />;
      case 'paragraph-generator':
        return <ParagraphGeneratorTool />;
      case 'essay-writing-helper':
        return <EssayWritingHelperTool />;
      case 'email-writing-helper':
        return <EmailWritingHelperTool />;
      case 'synonym-finder':
        return <ThesaurusLookupTool mode="synonym" />;
      case 'antonym-finder':
        return <ThesaurusLookupTool mode="antonym" />;
      case 'plural-converter':
        return <PluralConverterTool />;
      case 'verb-forms-finder':
        return <VerbFormsFinderTool />;
      case 'pronunciation-practice-tool':
        return <PronunciationPracticeTool />;
      case 'text-to-speech-reader':
        return <TextToSpeechReaderTool />;
      case 'speech-to-text-converter':
        return <SpeechToTextConverterTool />;
      case 'english-learning-planner':
        return <EnglishLearningPlannerTool />;
      case 'language-practice-tracker':
        return <LanguagePracticeTrackerTool />;
      case 'reading-comprehension-practice':
        return <ReadingComprehensionTool />;
      case 'sentence-counter':
        return <SentenceCounterTool />;
      case 'word-counter':
        return <WordCounterTool />;
      case 'character-counter':
        return <CharacterCounterTool />;
      case 'reading-time-calculator':
        return <ReadingTimeCalculatorTool />;
      case 'alphabetical-word-sorter':
        return <AlphabeticalWordSorterTool />;
      case 'word-frequency-counter':
        return <WordFrequencyCounterTool />;
      case 'text-case-converter':
        return <TextCaseConverterTool />;
      case 'reading-level-checker':
        return <ReadingLevelCheckerTool />;
      case 'english-speaking-practice-planner':
        return <SpeakingPracticePlannerTool />;
      case 'conversation-practice-prompts':
        return <ConversationPromptsTool />;
      case 'daily-speaking-topics':
        return <DailySpeakingTopicsTool />;
      case 'dialogue-practice-generator':
        return <DialoguePracticeTool />;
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
