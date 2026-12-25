import { GuideEntry, buildGuide } from './types';

export const FUNDAMENTALS_AND_GRAMMAR_GUIDES: GuideEntry[] = [
  // A. Language Learning Fundamentals (11)
  buildGuide({
    slug: 'introduction-to-language-learning',
    title: 'Introduction to Language Learning',
    category: 'fundamentals',
    summary: 'Understand the four core language skills—listening, speaking, reading, and writing—and how they reinforce each other.',
    intro: 'Learning a new language means building a practical system for receiving and sharing meaning. Instead of memorizing isolated rules, effective learners balance four connected skills: listening, speaking, reading, and writing.',
    coreHeading: 'The Four Core Language Skills',
    coreParagraphs: [
      'Linguists group language ability into receptive skills (listening and reading) and productive skills (speaking and writing). Receptive exposure teaches your brain natural phrasing, rhythm, and vocabulary; productive practice turns passive recognition into active recall.',
      'Even 15 minutes of daily contact outperforms an intense weekend cram session because memory strengthens through spaced repetition and real usage.',
    ],
    keyPoints: [
      'Listening trains your ear for rhythm, stress, and natural word boundaries.',
      'Reading expands vocabulary and exposes you to authentic sentence structure.',
      'Speaking builds spontaneous retrieval and pronunciation confidence.',
      'Writing forces precision with spelling, grammar, and word choice.',
    ],
    examples: [
      { label: 'Balanced 20-Minute Session', text: '5 min listening → 5 min reading aloud → 5 min new words → 5 min short sentence writing.' },
      { label: 'Active vs Passive', text: 'Passive: recognizing "concise" in a paragraph. Active: using "concise" naturally in an email.' },
    ],
    practiceHeading: 'Starting Without Overwhelm',
    practiceParagraphs: [
      'Choose one clear goal—such as everyday conversation, exam reading, or workplace writing—and track consistent weekly sessions rather than chasing unrealistic perfection in week one.',
    ],
    tips: [
      'Pair every new word with a short personal sentence.',
      'Read slightly easier material daily to build effortless speed.',
      'Keep a small digital word bank using browser storage tools.',
    ],
    relatedToolSlugs: ['english-learning-planner', 'vocabulary-builder', 'language-practice-tracker'],
    faqs: [
      { question: 'Which language skill should I practice first?', answer: 'Start with listening and high-frequency vocabulary alongside simple speaking, then expand reading and structured writing as familiarity grows.' },
      { question: 'Is 15 minutes a day enough to make progress?', answer: 'Yes. Consistent daily practice creates steady habit loops and stronger retention than irregular marathon sessions.' },
    ],
  }),
  buildGuide({
    slug: 'how-to-learn-a-new-language',
    title: 'How to Learn a New Language',
    category: 'fundamentals',
    summary: 'A step-by-step roadmap from basic sounds and core phrases to intermediate comprehension and confident expression.',
    intro: 'Every successful language learner follows a clear sequence: master high-frequency words, absorb comprehensible input, practice speaking early, and review mistakes constructively.',
    coreHeading: 'A Practical Five-Stage Roadmap',
    coreParagraphs: [
      'Most languages reuse a relatively small core of words in everyday speech. Learning the most common 500 to 1,000 words unlocks a surprisingly high share of daily conversation.',
      'At the same time, understanding how the target language orders subjects, verbs, and objects prevents awkward word-for-word mental translation.',
    ],
    keyPoints: [
      'Stage 1: Learn the script, key sounds, and greeting phrases.',
      'Stage 2: Build a foundation of 300–500 high-frequency words and basic sentence frames.',
      'Stage 3: Practice daily listening and short reading passages.',
      'Stage 4: Start speaking short answers and recording self-checks.',
      'Stage 5: Add formal grammar rules to refine accuracy and nuance.',
    ],
    examples: [
      { label: 'Sentence Frame Technique', text: '"I would like to ___" → learn, order, explain, book, visit.' },
      { label: 'Word Order Contrast', text: 'English (SVO): "I read books." vs Hindi (SOV): "मैं किताबें पढ़ता हूँ।" (literally: I books read.)' },
    ],
    practiceHeading: 'Measuring Real Progress',
    practiceParagraphs: [
      'Instead of asking "Am I fluent yet?", track concrete milestones: introducing yourself for one minute, ordering food, writing a clear email, or understanding a short news summary.',
    ],
    tips: [
      'Use spaced flashcards to review words right before you forget them.',
      'Notice patterns rather than memorizing every exception upfront.',
      'Log weekly minutes so progress stays visible.',
    ],
    relatedToolSlugs: ['english-learning-planner', 'vocabulary-builder', 'pronunciation-practice-tool'],
    faqs: [
      { question: 'Should I memorize grammar tables before speaking?', answer: 'No. Basic patterns and everyday phrases let you communicate immediately; detailed grammar rules make more sense once you have seen examples.' },
    ],
  }),
  buildGuide({
    slug: 'beginners-guide-to-learning-languages',
    title: "Beginner's Guide to Learning Languages",
    category: 'fundamentals',
    summary: 'Essential first steps for absolute beginners starting a second or third language without feeling lost.',
    intro: 'Starting a new language from zero can feel intimidating when every sound and letter looks unfamiliar. Focusing on small, repeatable wins builds confidence right from day one.',
    coreHeading: 'Your First 30 Days as a Beginner',
    coreParagraphs: [
      'During your first month, prioritize clarity over complexity. Learn how to pronounce vowels and consonants accurately, memorize polite greetings, numbers, time expressions, and common question words (who, what, where, when, why, how).',
      'Mistakes are normal feedback—every corrected sentence permanently sharpens your mental model of the language.',
    ],
    keyPoints: [
      'Master polite survival phrases: hello, thank you, excuse me, please repeat.',
      'Learn pronouns (I, you, he, she, we, they) and 20 everyday verbs.',
      'Use audio playback to hear authentic stress before reading silently.',
      'Avoid studying two completely new scripts on the exact same day.',
    ],
    examples: [
      { label: 'Core Beginner Questions', text: '"What does this mean?", "How do you pronounce this?", "Could you speak slowly?"' },
    ],
    practiceHeading: 'Keeping Motivation Steady',
    practiceParagraphs: [
      'Pair study with personal interests—sports, cooking, travel, or technology—so the words you collect feel immediately useful.',
    ],
    tips: [
      'Stick to one primary study resource per week to avoid clutter.',
      'Say new phrases out loud at least three times.',
    ],
    relatedToolSlugs: ['word-of-the-day', 'conversation-practice-prompts', 'text-to-speech-reader'],
    faqs: [
      { question: 'How many words should a beginner learn per day?', answer: '5 to 10 useful words reviewed consistently beats 50 words forgotten by next week.' },
    ],
  }),
  buildGuide({
    slug: 'how-language-learning-works',
    title: 'How Language Learning Works',
    category: 'fundamentals',
    summary: 'Explore comprehensible input, spaced repetition, active recall, and how memory builds lasting fluency.',
    intro: 'Your brain acquires language through meaningful exposure combined with repeated retrieval. Knowing the science behind acquisition helps you replace slow study habits with effective ones.',
    coreHeading: 'Key Mechanisms Behind Fluency',
    coreParagraphs: [
      'Comprehensible input means listening to or reading material where you already understand roughly 80–90% of the words and can infer the rest from context.',
      'Active recall—forcing yourself to retrieve a word or construct a sentence from memory—creates far stronger neural pathways than passively rereading a highlighted page.',
    ],
    keyPoints: [
      'Comprehensible input feeds natural phrasing to your brain.',
      'Spaced repetition schedules reviews just before memory fades.',
      'Noticing helps you spot grammar differences in real sentences.',
      'Output (speaking and writing) exposes gaps you can immediately fix.',
    ],
    examples: [
      { label: 'Spacing Schedule', text: 'Review a new word after 1 day → 3 days → 7 days → 21 days.' },
    ],
    practiceHeading: 'Applying Cognitive Science Daily',
    practiceParagraphs: [
      'Close your notes before testing yourself. Write two original sentences using a newly learned word, and read them aloud once to engage visual, motor, and auditory memory simultaneously.',
    ],
    tips: [
      'Test yourself with quizzes instead of rereading vocabulary lists.',
      'Sleep well after heavy study—consolidation happens during rest.',
    ],
    relatedToolSlugs: ['english-vocabulary-quiz', 'grammar-quiz', 'vocabulary-builder'],
    faqs: [
      { question: 'Why do I understand more than I can speak?', answer: 'Recognition requires fewer memory cues than active recall. Speaking regularly closes this gap.' },
    ],
  }),
  buildGuide({
    slug: 'native-language-vs-second-language',
    title: 'Native Language vs Second Language',
    category: 'fundamentals',
    summary: 'Compare first-language acquisition in childhood with deliberate second-language learning as a teen or adult.',
    intro: 'A native language (L1) is absorbed organically over thousands of childhood hours, while a second language (L2) is usually learned alongside existing knowledge, reading skills, and life responsibilities.',
    coreHeading: 'Key Differences Between L1 and L2',
    coreParagraphs: [
      'Adults often worry they cannot learn languages as easily as children. While children naturally absorb accent nuances effortlessly, adults actually bring huge advantages: abstract reasoning, reading strategies, disciplined routines, and existing vocabulary concepts.',
      'One common challenge is L1 interference—applying native grammar rules or sound habits directly to the second language.',
    ],
    keyPoints: [
      'L1 develops before literacy; L2 learners can leverage dictionaries and writing tools.',
      'L2 learners already understand concepts like tense, politeness, and cause-and-effect.',
      'Comparing L1 and L2 directly highlights predictable error zones (e.g., articles or prepositions).',
    ],
    examples: [
      { label: 'L1 Interference Example', text: 'Hindi has no "a/an/the" articles, so learners may omit "the" when writing English ("I went to market" → "I went to the market").' },
    ],
    practiceHeading: 'Turning Your Native Language Into an Asset',
    practiceParagraphs: [
      'Recognize shared roots, loanwords, and parallel idioms rather than fearing your first language. Gradually switch daily internal thoughts into your target language as comfort increases.',
    ],
    tips: [
      'Keep a short list of your top 5 L1-to-L2 interference habits.',
      'Read bilingual examples side-by-side when learning tricky structures.',
    ],
    relatedToolSlugs: ['script-language-comparator', 'english-grammar-checker', 'text-translator'],
    faqs: [
      { question: 'Can adults reach high fluency in a second language?', answer: 'Yes. With steady input, feedback, and speaking practice, adults routinely achieve strong professional and conversational fluency.' },
    ],
  }),
  buildGuide({
    slug: 'understanding-language-families',
    title: 'Understanding Language Families',
    category: 'fundamentals',
    summary: 'Discover how Indo-European, Dravidian, Sino-Tibetan, Afroasiatic, and other major families group related languages.',
    intro: 'Languages evolve from shared ancestors much like biological families. Recognizing language families explains why Hindi, Sanskrit, Spanish, and English share ancient words while Tamil and Telugu belong to a distinct lineage.',
    coreHeading: 'Major Language Families Worldwide',
    coreParagraphs: [
      'A language family groups tongues that descended from a common historical proto-language. Shared ancestry shows up in core vocabulary (numbers, family members), verb patterns, and sound shifts.',
      'Importantly, sharing a writing script or borrowing words does not necessarily mean two languages belong to the same family.',
    ],
    keyPoints: [
      'Indo-European: English, Spanish, French, German, Russian, Hindi, Bengali, Marathi, Punjabi, Sanskrit.',
      'Dravidian: Tamil, Telugu, Kannada, Malayalam.',
      'Sino-Tibetan: Mandarin Chinese, Cantonese, Burmese, Tibetan.',
      'Afroasiatic: Arabic, Hebrew, Amharic.',
      'Japonic & Koreanic: Japanese and Korean (distinct families with distinct grammar).',
    ],
    examples: [
      { label: 'Indo-European Cognate', text: 'English "mother", Spanish "madre", German "Mutter", Sanskrit "मातृ (mātṛ)", Hindi "माता (mātā)".' },
      { label: 'Dravidian vs Indo-Aryan', text: 'Tamil and Hindi share Sanskrit/English loanwords historically, yet belong to different language families with different roots.' },
    ],
    practiceHeading: 'Using Families to Learn Faster',
    practiceParagraphs: [
      'Learning a language within a familiar family (for example, Spanish after French) lets you reuse cognates and grammatical intuitions immediately. Moving across families rewards extra attention to sentence order and new sound patterns.',
    ],
    tips: [
      'Watch out for false cognates ("false friends") that look alike but mean different things.',
      'Respect each language’s unique script and grammar rather than forcing one template onto another.',
    ],
    relatedToolSlugs: ['language-detector', 'script-language-comparator', 'text-translator'],
    faqs: [
      { question: 'Do Hindi and Urdu belong to the same family?', answer: 'Yes. Both belong to the Indo-Aryan branch of Indo-European and share core everyday grammar, though they use different writing scripts (Devanagari and Perso-Arabic Nastaliq) and distinct formal vocabularies.' },
    ],
  }),
  buildGuide({
    slug: 'how-to-build-a-daily-language-learning-routine',
    title: 'How to Build a Daily Language Learning Routine',
    category: 'fundamentals',
    summary: 'Design a realistic 20- to 45-minute daily language study habit you can stick with for months.',
    intro: 'Consistency creates fluency. A sustainable routine attaches small language tasks to habits you already do every day, such as morning coffee, commuting, or evening wind-down.',
    coreHeading: 'Designing Your Daily Blocks',
    coreParagraphs: [
      'Relying on willpower alone leads to skipped days. Anchor specific micro-tasks to fixed time cues and keep a visible checklist so completing each session feels rewarding.',
      'Balance input, recall, and output every week instead of spending 100% of your time on one passive activity.',
    ],
    keyPoints: [
      'Morning (5–10 min): Review saved flashcards and Word of the Day.',
      'Midday (10 min): Read one short passage or listen to audio aloud.',
      'Evening (10 min): Speak for 2 minutes on a daily topic and write 3 clean sentences.',
    ],
    examples: [
      { label: 'Weekly Focus Rotation', text: 'Mon: Grammar · Tue: Listening · Wed: Vocabulary · Thu: Writing · Fri: Speaking · Sat: Review · Sun: Light reading.' },
    ],
    practiceHeading: 'Protecting Your Streak on Busy Days',
    practiceParagraphs: [
      'Define a "minimum viable day" (even 3 minutes of flashcards) so hectic schedules never break your habit chain.',
    ],
    tips: [
      'Prepare tomorrow’s reading snippet before closing your browser.',
      'Track completed sessions locally to spot momentum trends.',
    ],
    relatedToolSlugs: ['english-learning-planner', 'language-practice-tracker', 'daily-speaking-topics'],
    faqs: [
      { question: 'Is morning or evening better for studying languages?', answer: 'Whichever slot you can protect reliably every day. Many learners prefer mornings for recall and evenings for relaxed reading.' },
    ],
  }),
  buildGuide({
    slug: 'common-language-learning-mistakes',
    title: 'Common Language Learning Mistakes',
    category: 'fundamentals',
    summary: 'Avoid the biggest traps that slow progress: passive cramming, fear of mistakes, word-for-word translation, and skipping audio.',
    intro: 'Slow progress usually stems from ineffective habits rather than lack of talent. Spotting common traps early saves months of frustration.',
    coreHeading: 'Six Mistakes to Avoid',
    coreParagraphs: [
      'Many learners collect dozens of apps and grammar PDFs without practicing real recall or speaking aloud. Depth with one clear routine beats scattered browsing.',
      'Translating every single word mentally slows speech and causes unnatural sentences built around your native grammar.',
    ],
    keyPoints: [
      'Waiting until you feel "ready" before speaking aloud.',
      'Memorizing isolated word lists with zero example sentences.',
      'Ignoring pronunciation until advanced levels.',
      'Translating idioms literally word-for-word.',
      'Studying sporadically in long exhausted marathons.',
      'Never reviewing corrected errors.',
    ],
    examples: [
      { label: 'Better Habit Swap', text: 'Instead of rereading 30 words silently → pick 5 words, say them aloud, and write 1 real sentence for each.' },
    ],
    practiceHeading: 'Turning Errors Into Fast Feedback',
    practiceParagraphs: [
      'Keep a tiny "Correction Log" documenting repeated grammar or spelling slips. Reviewing just that log once a week eliminates stubborn mistakes rapidly.',
    ],
    tips: [
      'Record short voice notes or read aloud to hear stress clearly.',
      'Use spelling and grammar checkers to explain mistakes, not just auto-fix them.',
    ],
    relatedToolSlugs: ['english-grammar-checker', 'spelling-checker', 'grammar-practice-tool'],
    faqs: [
      { question: 'Should I stop translating in my head?', answer: 'Early on, translating helps anchor meaning. As vocabulary stabilizes, link words directly to images, actions, and target-language definitions.' },
    ],
  }),
  buildGuide({
    slug: 'how-to-improve-language-skills',
    title: 'How to Improve Language Skills',
    category: 'fundamentals',
    summary: 'Practical drills to push past the intermediate plateau in listening, speaking, reading, and writing.',
    intro: 'After mastering basics, many learners hit an intermediate plateau where everyday sentences feel easy yet nuanced expression still feels out of reach. Targeted deliberate practice breaks that plateau.',
    coreHeading: 'Upgrading Each Core Skill',
    coreParagraphs: [
      'To improve systematically, pinpoint which specific skill lags behind the others and dedicate half your weekly practice to focused drills for that bottleneck.',
    ],
    keyPoints: [
      'Listening: Shadow short audio clips by repeating one second behind the speaker.',
      'Speaking: Time yourself answering daily cue cards without pausing to translate.',
      'Reading: Summarize each paragraph in one clear sentence in your own words.',
      'Writing: Draft short paragraphs, trim filler words, and review grammar rules.',
    ],
    examples: [
      { label: 'Concise Editing Upgrade', text: '"In order to make an improvement in my skills" → "To improve my skills."' },
    ],
    practiceHeading: 'Combining Tools for Deliberate Feedback',
    practiceParagraphs: [
      'Read a passage aloud using text-to-speech playback as a model, rewrite a clunky paragraph for clarity, and quiz yourself on newly encountered vocabulary.',
    ],
    tips: [
      'Step slightly above your comfort zone with authentic articles and dialogues.',
      'Compare your writing before and after revision to internalize cleaner style.',
    ],
    relatedToolSlugs: ['reading-comprehension-practice', 'sentence-rewriter', 'pronunciation-practice-tool'],
    faqs: [
      { question: 'How long does it take to break an intermediate plateau?', answer: 'With consistent deliberate speaking and editing feedback, most learners notice clear gains within 6 to 10 weeks.' },
    ],
  }),
  buildGuide({
    slug: 'tips-for-learning-languages-faster',
    title: 'Tips for Learning Languages Faster',
    category: 'fundamentals',
    summary: 'High-leverage study techniques—frequency lists, shadowing, sentence mining, and active immersion—that accelerate retention.',
    intro: 'Speed in language learning comes from prioritizing high-frequency structures and eliminating low-value busywork.',
    coreHeading: 'High-Impact Acceleration Techniques',
    coreParagraphs: [
      'Focus first on words and verb forms you actually use every week. Combining audio, text, and physical writing engages multiple memory cues at once.',
    ],
    keyPoints: [
      'Learn phrases in natural chunks instead of lone words.',
      'Practice "shadowing" aloud to improve rhythm and muscle memory.',
      'Switch phone menus or note labels to your target language once familiar.',
      'Use spaced flashcards with context sentences on the back.',
    ],
    examples: [
      { label: 'Chunk Learning', text: 'Learn "make a decision" and "take a break" as complete collocations instead of memorizing "make" and "take" alone.' },
    ],
    practiceHeading: 'Consistency Beats Intensity',
    practiceParagraphs: [
      'Faster learning never means skipping comprehension. Solidify core verbs and pronunciation early so future progress compounds effortlessly.',
    ],
    tips: [
      'Narrate simple daily actions in your target language ("I am preparing lunch").',
      'Review mistakes immediately while the context is still fresh.',
    ],
    relatedToolSlugs: ['random-word-generator', 'vocabulary-builder', 'word-of-the-day'],
    faqs: [
      { question: 'Do fast language hacks replace daily practice?', answer: 'No. Smart methods double the return on every study minute, but real daily exposure remains essential.' },
    ],
  }),
  buildGuide({
    slug: 'how-to-practice-a-language-every-day',
    title: 'How to Practice a Language Every Day',
    category: 'fundamentals',
    summary: 'Easy everyday micro-habits to weave reading, listening, speaking, and writing naturally into your schedule.',
    intro: 'Daily language practice does not require hours at a desk. Turning ordinary moments into micro-sessions makes staying consistent effortless.',
    coreHeading: 'Micro-Practice Ideas That Fit Any Day',
    coreParagraphs: [
      'Think in 3-minute bursts: checking one unfamiliar word, speaking one prompt aloud, or rewriting one message more politely.',
    ],
    keyPoints: [
      'Read one Word of the Day entry and say its example sentence aloud.',
      'Write a 3-sentence daily journal summarizing what you did.',
      'Describe an object in the room using adjectives and prepositions.',
      'Check a tricky email or caption with a spelling and punctuation checker.',
    ],
    examples: [
      { label: '3-Sentence Daily Journal', text: 'Today I finished my presentation draft. Next, I practiced ten new vocabulary words. Tomorrow I will review past tense verbs.' },
    ],
    practiceHeading: 'Tracking Daily Habits Without Stress',
    practiceParagraphs: [
      'Log finished days in a simple tracker so small daily efforts visually build into strong monthly streaks.',
    ],
    tips: [
      'Keep flashcards and speaking prompts one tap away in Saved Tools.',
      'Celebrate weekly consistency rather than perfection.',
    ],
    relatedToolSlugs: ['language-practice-tracker', 'english-speaking-practice-planner', 'word-of-the-day'],
    faqs: [
      { question: 'What should I do if I miss a day?', answer: 'Resume calmly the next day with a short 5-minute session. Never try to punish yourself with an exhausting catch-up marathon.' },
    ],
  }),

  // B. English Grammar Guides (20)
  buildGuide({
    slug: 'complete-english-grammar-basics',
    title: 'Complete English Grammar Basics',
    category: 'english-grammar',
    summary: 'A clear overview of English word order, subjects, predicates, clauses, tenses, and core agreement rules.',
    intro: 'English grammar organizes words so readers immediately know who performs an action, when it happens, and how ideas connect. Mastering a handful of core patterns eliminates most everyday errors.',
    coreHeading: 'How Basic English Sentences Work',
    coreParagraphs: [
      'Standard English statements follow Subject + Verb + Object (SVO) word order. Unlike languages that rely heavily on word endings, English uses word order and helping verbs (be, do, have, will, can) to signal meaning.',
    ],
    keyPoints: [
      'Every complete sentence needs a subject and a finite verb.',
      'Time is expressed through verb tense (past, present, future) and aspect (simple, continuous, perfect).',
      'Singular subjects take singular verbs; plural subjects take plural verbs.',
      'Clauses connect smoothly using conjunctions and proper punctuation.',
    ],
    examples: [
      { label: 'Basic SVO Pattern', text: '[Subject] Students + [Verb] practice + [Object] grammar + [Time] every day.' },
      { label: 'Negative with Helper', text: 'She reads daily. → She does not read daily.' },
    ],
    practiceHeading: 'Checking Your Own Sentences',
    practiceParagraphs: [
      'When editing any draft, run a quick three-step check: find the subject and verb, verify tense consistency across the paragraph, and confirm punctuation clearly separates clauses.',
    ],
    tips: [
      'Start by writing clear, short simple sentences before combining complex clauses.',
      'Test your draft in a grammar checker to spot agreement and article slips.',
    ],
    relatedToolSlugs: ['english-grammar-checker', 'grammar-practice-tool', 'grammar-quiz'],
    faqs: [
      { question: 'What is the most important English grammar rule for beginners?', answer: 'Mastering basic Subject–Verb–Object word order and present/past/future verb forms unlocks clear everyday communication.' },
    ],
  }),
  buildGuide({
    slug: 'parts-of-speech-explained',
    title: 'Parts of Speech Explained',
    category: 'english-grammar',
    summary: 'Learn all eight traditional English parts of speech with concise definitions and practical sentence examples.',
    intro: 'Every word in an English sentence plays a specific grammatical role. Recognizing the eight parts of speech makes dictionary definitions and grammar explanations easy to follow.',
    coreHeading: 'The Eight Parts of Speech',
    coreParagraphs: [
      'Many English words can serve as more than one part of speech depending on context—for example, "work" can be a noun ("my work") or a verb ("I work"). Always look at how a word behaves inside the full sentence.',
    ],
    keyPoints: [
      'Noun: names a person, place, thing, or idea (teacher, library, clarity).',
      'Pronoun: replaces a noun (he, she, they, it, which).',
      'Verb: expresses an action or state (write, learn, is, seem).',
      'Adjective: describes a noun or pronoun (clear, tall, careful).',
      'Adverb: modifies a verb, adjective, or adverb (quickly, very, carefully).',
      'Preposition: shows time, place, or direction (in, on, at, under, through).',
      'Conjunction: connects words or clauses (and, but, because, although).',
      'Interjection: expresses sudden feeling (oh!, wow!, alas!).',
    ],
    examples: [
      { label: 'Full Sentence Breakdown', text: '"She (pronoun) carefully (adverb) placed the new (adjective) book (noun) on (preposition) the desk and (conjunction) smiled (verb)."' },
    ],
    practiceHeading: 'Spotting Roles in Reading',
    practiceParagraphs: [
      'Pick one sentence from any paragraph and label the noun, main verb, and describing words. Doing this briefly sharpens both reading comprehension and writing precision.',
    ],
    tips: [
      'Check a word’s part of speech in the dictionary before using it in a formal sentence.',
    ],
    relatedToolSlugs: ['word-meaning-finder', 'grammar-practice-tool', 'sentence-rewriter'],
    faqs: [
      { question: 'Are articles like "a", "an", and "the" a separate part of speech?', answer: 'Traditional lists often treat them with adjectives, while modern grammar classifies them as determiners.' },
    ],
  }),
  buildGuide({
    slug: 'nouns-and-their-types',
    title: 'Nouns and Their Types',
    category: 'english-grammar',
    summary: 'Master common, proper, concrete, abstract, countable, uncountable, and collective nouns with plural rules.',
    intro: 'Nouns name everything we talk or write about—people, objects, places, feelings, and groups. Knowing whether a noun is countable or uncountable prevents common errors with articles and plural forms.',
    coreHeading: 'Main Categories of Nouns',
    coreParagraphs: [
      'A single noun often belongs to more than one type. For example, "team" is both a common noun and a collective noun, while "happiness" is both abstract and uncountable.',
    ],
    keyPoints: [
      'Common vs Proper: "city" vs "Jaipur"; "river" vs "Ganga". Proper nouns are capitalized.',
      'Concrete vs Abstract: "book" (tangible) vs "patience" (idea/feeling).',
      'Countable vs Uncountable: "two chairs" vs "information, advice, water" (no plural -s).',
      'Collective nouns: "committee, family, audience, flock."',
    ],
    examples: [
      { label: 'Uncountable Trap', text: 'Incorrect: "She gave me useful advices." → Correct: "She gave me useful advice / pieces of advice."' },
      { label: 'Irregular Plurals', text: 'child → children, tooth → teeth, analysis → analyses, leaf → leaves.' },
    ],
    practiceHeading: 'Checking Noun Agreement',
    practiceParagraphs: [
      'Remember that uncountable nouns take singular verbs ("The information is helpful") and pair with "much/a little" rather than "many/a few".',
    ],
    tips: [
      'Use the Plural Converter whenever unsure about irregular or Greek/Latin endings.',
    ],
    relatedToolSlugs: ['plural-converter', 'english-grammar-checker', 'word-meaning-finder'],
    faqs: [
      { question: 'Do collective nouns take singular or plural verbs?', answer: 'In American English they usually take singular verbs ("The team is winning"). British English allows plural verbs when emphasizing individual members.' },
    ],
  }),
  buildGuide({
    slug: 'pronouns-and-their-types',
    title: 'Pronouns and Their Types',
    category: 'english-grammar',
    summary: 'Understand subject, object, possessive, reflexive, demonstrative, relative, and indefinite pronouns clearly.',
    intro: 'Pronouns replace nouns so writing avoids awkward repetition. Choosing the right pronoun case (such as "I" vs "me" or "who" vs "whom") keeps sentences crisp and grammatically accurate.',
    coreHeading: 'Essential Pronoun Groups',
    coreParagraphs: [
      'Every pronoun must clearly match its antecedent—the noun it refers to—in number and meaning. Ambiguous pronouns confuse readers immediately.',
    ],
    keyPoints: [
      'Subject pronouns: I, you, he, she, it, we, they.',
      'Object pronouns: me, you, him, her, it, us, them.',
      'Possessive adjectives vs pronouns: my/mine, your/yours, their/theirs, its (no apostrophe!).',
      'Reflexive: myself, yourself, himself, themselves.',
      'Relative: who, whom, whose, which, that.',
      'Indefinite: everyone, someone, each, neither, few.',
    ],
    examples: [
      { label: 'Subject vs Object Case', text: 'Correct: "My friend and I attended." · "She invited my friend and me."' },
      { label: 'Its vs It’s', text: '"The dog wagged its tail." (possessive) vs "It’s raining." (= it is).' },
    ],
    practiceHeading: 'Eliminating Vague Pronoun Reference',
    practiceParagraphs: [
      'If two people are named in a sentence, avoid starting the next clause with an ambiguous "he" or "she"—repeat the name or rephrase for total clarity.',
    ],
    tips: [
      'Drop the other person’s name to test "I vs me": "She called [Riya and] me" → "She called me."',
    ],
    relatedToolSlugs: ['english-grammar-checker', 'sentence-correction-tool', 'grammar-quiz'],
    faqs: [
      { question: 'Is "everyone" singular or plural?', answer: '"Everyone" is grammatically singular and takes a singular verb: "Everyone is ready."' },
    ],
  }),
  buildGuide({
    slug: 'verbs-and-their-types',
    title: 'Verbs and Their Types',
    category: 'english-grammar',
    summary: 'Learn action, linking, auxiliary, modal, transitive, intransitive, regular, and irregular verbs.',
    intro: 'Verbs are the engine of every sentence. They express action, occurrence, or state of being and anchor the timeline of every statement.',
    coreHeading: 'Core Verb Classifications',
    coreParagraphs: [
      'Understanding whether a verb is regular (walk → walked) or irregular (go → went → gone) prevents the most frequent past-tense mistakes.',
    ],
    keyPoints: [
      'Action verbs: run, write, design, explain.',
      'Linking verbs: be, seem, appear, become (connect subject to complement).',
      'Auxiliary (helping) verbs: be, do, have (build tenses, questions, negatives).',
      'Modal verbs: can, could, may, might, must, should, will, would.',
      'Transitive (require an object: "She wrote a note") vs Intransitive ("She arrived early").',
    ],
    examples: [
      { label: 'Five Verb Forms (V1–V5)', text: 'Base: write · Past: wrote · Past Participle: written · -ing: writing · 3rd-person: writes.' },
    ],
    practiceHeading: 'Building Irregular Verb Recall',
    practiceParagraphs: [
      'Group irregular verbs by sound pattern (sing–sang–sung; drink–drank–drunk; buy–bought–bought) instead of memorizing them alphabetically.',
    ],
    tips: [
      'Use the Verb Forms Finder anytime you need V1, V2, V3, -ing, or 3rd-person forms.',
    ],
    relatedToolSlugs: ['verb-forms-finder', 'english-grammar-checker', 'grammar-practice-tool'],
    faqs: [
      { question: 'What is the difference between "past simple" and "past participle"?', answer: 'Past simple (V2) stands alone ("She wrote a letter"). Past participle (V3) works with "have/had" or passive "be" ("She has written a letter").' },
    ],
  }),
  buildGuide({
    slug: 'adjectives-and-adverbs',
    title: 'Adjectives and Adverbs',
    category: 'english-grammar',
    summary: 'Spot the exact difference between adjectives and adverbs, plus comparative, superlative, and word-order rules.',
    intro: 'Adjectives describe nouns and pronouns; adverbs modify verbs, adjectives, or other adverbs. Mixing them up ("She speaks fluent" instead of "She speaks fluently") is a common error in both speech and writing.',
    coreHeading: 'Adjective vs Adverb Roles',
    coreParagraphs: [
      'Most adverbs of manner are formed by adding -ly to an adjective (careful → carefully), though notable irregulars exist—such as "good" (adjective) vs "well" (adverb) and "fast/hard" (same form for both).',
    ],
    keyPoints: [
      'Adjective answers: What kind? Which one? How many?',
      'Adverb answers: How? When? Where? How often? To what degree?',
      'Use linking verbs with adjectives: "The soup tastes good" (not "well").',
      'Form comparatives with -er or "more" (never both: not "more faster").',
    ],
    examples: [
      { label: 'Correct Pairs', text: '"He is a careful driver." (adjective) vs "He drives carefully." (adverb).' },
      { label: 'Irregular Comparison', text: 'good → better → best · bad → worse → worst · far → farther/further.' },
    ],
    practiceHeading: 'Trimming Weak Intensifiers',
    practiceParagraphs: [
      'Replace stacked adverbs like "very very good" with a single stronger adjective such as "excellent" or "outstanding" for crisp prose.',
    ],
    tips: [
      'Watch out for "hard" (with effort) vs "hardly" (barely/almost not).',
    ],
    relatedToolSlugs: ['synonym-finder', 'sentence-rewriter', 'english-grammar-checker'],
    faqs: [
      { question: 'Is it "I feel good" or "I feel well"?', answer: '"I feel good" describes mood/general state; "I feel well" specifically describes physical health.' },
    ],
  }),
  buildGuide({
    slug: 'prepositions-explained',
    title: 'Prepositions Explained',
    category: 'english-grammar',
    summary: 'Understand in, on, at, for, since, by, until, and common prepositional phrases for time and place.',
    intro: 'Prepositions are tiny words that show precise relationships of time, location, direction, and logic. Because they rarely translate word-for-word between languages, learning them in visual groups helps dramatically.',
    coreHeading: 'The IN / ON / AT Pyramid',
    coreParagraphs: [
      'One reliable memory trick for both time and place is moving from broad/enclosed ("in") to surface/specific day ("on") to exact point ("at").',
    ],
    keyPoints: [
      'IN (broad/enclosed): in 2026, in July, in the morning, in India, in a room.',
      'ON (days/surfaces): on Monday, on July 4, on the table, on the bus.',
      'AT (exact point): at 7:30 PM, at night, at noon, at the door, at school.',
      'FOR vs SINCE: "for" gives duration ("for two hours"); "since" gives starting point ("since 9 AM").',
    ],
    examples: [
      { label: 'Time & Duration', text: '"We started at 9 AM on Monday and practiced for two hours since I arrived in June."' },
    ],
    practiceHeading: 'Learning Verb + Preposition Pairs',
    practiceParagraphs: [
      'Memorize common collocations together: depend on, interested in, good at, listen to, apologize for, arrive at/in.',
    ],
    tips: [
      'Avoid redundant prepositions like "discuss about" → simply say "discuss the topic."',
    ],
    relatedToolSlugs: ['grammar-practice-tool', 'english-grammar-checker', 'grammar-quiz'],
    faqs: [
      { question: 'When should I use "arrive in" vs "arrive at"?', answer: 'Use "arrive in" for cities and countries ("arrive in Tokyo") and "arrive at" for specific buildings or points ("arrive at the station").' },
    ],
  }),
  buildGuide({
    slug: 'conjunctions-explained',
    title: 'Conjunctions Explained',
    category: 'english-grammar',
    summary: 'Join words and clauses smoothly using coordinating, subordinating, and correlative conjunctions.',
    intro: 'Conjunctions act as logical bridges between ideas—showing addition, contrast, cause, effect, or choice. Smooth conjunctions transform choppy sentences into flowing paragraphs.',
    coreHeading: 'Three Types of Conjunctions',
    coreParagraphs: [
      'Matching the right conjunction prevents run-on sentences and comma splices while clarifying how two statements relate to each other.',
    ],
    keyPoints: [
      'Coordinating (FANBOYS): for, and, nor, but, or, yet, so.',
      'Subordinating: because, although, though, while, unless, until, if, since.',
      'Correlative (pairs): either...or, neither...nor, both...and, not only...but also.',
    ],
    examples: [
      { label: 'Contrast Rule', text: 'Incorrect: "Although it rained, but we went out." → Correct: "Although it rained, we went out."' },
      { label: 'Correlative Pair', text: '"She speaks not only Hindi but also French."' },
    ],
    practiceHeading: 'Punctuating Clauses Connected by Conjunctions',
    practiceParagraphs: [
      'Put a comma before a FANBOYS conjunction only when it joins two complete independent clauses. Put a comma after a dependent clause when it begins the sentence.',
    ],
    tips: [
      'Never pair "although" with "but" in the same English sentence.',
    ],
    relatedToolSlugs: ['punctuation-checker', 'sentence-rewriter', 'english-grammar-checker'],
    faqs: [
      { question: 'Can I start a formal sentence with "Because"?', answer: 'Yes, as long as the dependent clause is followed by a comma and a complete main clause ("Because practice matters, we review daily.").' },
    ],
  }),
  buildGuide({
    slug: 'articles-a-an-and-the',
    title: 'Articles: A, An and The',
    category: 'english-grammar',
    summary: 'Master indefinite articles (a/an), the definite article (the), and zero-article rules with sound-based examples.',
    intro: 'English articles tell listeners whether you are referring to any general item or a specific, already-known one. Learners from languages without articles gain huge clarity once sound and specificity rules click.',
    coreHeading: 'Sound Rule for A vs An',
    coreParagraphs: [
      'Choose "a" or "an" by the INITIAL SOUND—never just the spelling letter. "Hour" starts with a silent H (vowel sound → "an hour"), while "university" begins with a Y consonant sound ("a university").',
      'Use "the" when both speaker and listener know the exact item, when something is unique ("the sun"), or with superlatives ("the best").',
    ],
    keyPoints: [
      'Use "a" before consonant sounds: a book, a European city, a useful tip.',
      'Use "an" before vowel sounds: an apple, an honest mistake, an MBA.',
      'Use "the" for specific items, second mentions, oceans, rivers, and superlatives.',
      'Zero article for general plurals and uncountable ideas: "Books are helpful." "Patience matters."',
    ],
    examples: [
      { label: 'First vs Second Mention', text: '"I bought a dictionary yesterday. The dictionary includes phonetic guides."' },
    ],
    practiceHeading: 'Proofreading Articles Quickly',
    practiceParagraphs: [
      'Check every singular countable noun in your sentence: it almost always needs a determiner (a, an, the, my, this, each).',
    ],
    tips: [
      'Say tricky phrases aloud—your ear catches "a apple" immediately.',
    ],
    relatedToolSlugs: ['english-grammar-checker', 'pronunciation-practice-tool', 'grammar-quiz'],
    faqs: [
      { question: 'Why is it "an umbrella" but "a university"?', answer: 'Umbrella begins with an /ʌ/ vowel sound, whereas university begins with a /j/ consonant sound.' },
    ],
  }),
  buildGuide({
    slug: 'tenses-explained',
    title: 'Tenses Explained',
    category: 'english-grammar',
    summary: 'A complete roadmap of the 12 English verb tenses organized across past, present, and future timelines.',
    intro: 'English combines three time frames (Present, Past, Future) with four aspects (Simple, Continuous, Perfect, Perfect Continuous), creating 12 clear tense patterns.',
    coreHeading: 'The 3 × 4 Tense Grid',
    coreParagraphs: [
      'Rather than memorizing 12 isolated formulas, focus on what each aspect means: Simple states facts/habits, Continuous shows actions in progress, Perfect links an action to a later point, and Perfect Continuous highlights ongoing duration.',
    ],
    keyPoints: [
      'Simple: habits, facts, finished past events, future plans.',
      'Continuous (be + V-ing): actions happening right around a moment.',
      'Perfect (have + V3): completed actions with relevance to a reference time.',
      'Perfect Continuous (have been + V-ing): duration leading up to a reference time.',
    ],
    examples: [
      { label: 'Same Verb Across Aspects (Present)', text: 'I read (habit) · I am reading (now) · I have read (experience/result) · I have been reading for an hour (duration).' },
    ],
    practiceHeading: 'Keeping Tense Consistent in Paragraphs',
    practiceParagraphs: [
      'Pick one anchor tense for each story or report and shift only when the timeline genuinely moves earlier or later.',
    ],
    tips: [
      'Master the 5 highest-frequency tenses first: Present Simple, Present Continuous, Past Simple, Present Perfect, and Future Simple.',
    ],
    relatedToolSlugs: ['verb-forms-finder', 'grammar-practice-tool', 'english-grammar-checker'],
    faqs: [
      { question: 'Do native speakers use all 12 tenses daily?', answer: 'Mostly about 6 to 8 tenses handle the majority of everyday speech, while perfect continuous tenses appear in specific duration contexts.' },
    ],
  }),
  buildGuide({
    slug: 'present-tense',
    title: 'Present Tense',
    category: 'english-grammar',
    summary: 'Master Present Simple, Present Continuous, Present Perfect, and Present Perfect Continuous with clear contrasts.',
    intro: 'Present tenses describe not just what is happening this second, but also timeless facts, daily routines, ongoing projects, and past actions that still matter now.',
    coreHeading: 'The Four Present Forms',
    coreParagraphs: [
      'A classic learner mistake is mixing up Present Simple ("I live in Delhi" — permanent habit/fact) with Present Continuous ("I am living in Delhi" — temporary stay).',
    ],
    keyPoints: [
      'Present Simple: "Water boils at 100°C." / "She studies every evening." (Add -s/-es for he/she/it.)',
      'Present Continuous: "He is writing an email right now."',
      'Present Perfect: "I have finished the draft." (Result matters now; no finished past time word like "yesterday".)',
      'Present Perfect Continuous: "They have been practicing since 6 PM."',
    ],
    examples: [
      { label: 'Present Perfect vs Past Simple', text: 'Correct: "I saw her yesterday." · "I have seen that film twice."' },
    ],
    practiceHeading: 'Avoiding Stative Verb Traps',
    practiceParagraphs: [
      'Verbs describing thoughts or ownership (know, understand, believe, own, like) are usually NOT used in continuous -ing form ("I know the answer," not "I am knowing").',
    ],
    tips: [
      'Remember third-person singular -s: "It works," "She speaks," "He watches."',
    ],
    relatedToolSlugs: ['verb-forms-finder', 'grammar-practice-tool', 'english-grammar-checker'],
    faqs: [
      { question: 'Can I say "I have visited Paris last year"?', answer: 'No. Because "last year" pins the event to a finished past time, use Past Simple: "I visited Paris last year."' },
    ],
  }),
  buildGuide({
    slug: 'past-tense',
    title: 'Past Tense',
    category: 'english-grammar',
    summary: 'Learn Past Simple, Past Continuous, Past Perfect, and Past Perfect Continuous for clear storytelling.',
    intro: 'Past tenses let you recount completed events, set background scenes, and order two past actions accurately so readers never lose track of what happened first.',
    coreHeading: 'The Four Past Forms',
    coreParagraphs: [
      'When telling a story, Past Simple carries the main events forward while Past Continuous paints the background activity interrupted by an event.',
    ],
    keyPoints: [
      'Past Simple: finished actions at a specific time ("She sent the file yesterday.").',
      'Past Continuous: ongoing action in the past ("I was reading when the phone rang.").',
      'Past Perfect: the earlier of two past actions ("The train had left before we arrived.").',
      'Past Perfect Continuous: duration before another past moment ("She had been studying for hours before dinner.").',
    ],
    examples: [
      { label: 'Did + Base Verb Rule', text: 'Incorrect: "I didn’t went." → Correct: "I didn’t go."' },
    ],
    practiceHeading: 'Mastering Past Tense Questions',
    practiceParagraphs: [
      'Whenever "did" or "didn’t" appears, always keep the main verb in its base V1 form ("Did you finish?" not "Did you finished?").',
    ],
    tips: [
      'Practice irregular V2 forms in small daily sets with Verb Forms Finder.',
    ],
    relatedToolSlugs: ['verb-forms-finder', 'english-grammar-checker', 'grammar-quiz'],
    faqs: [
      { question: 'Do I always need Past Perfect when telling a story?', answer: 'No. If events are already listed in chronological order with "then" or "after," Past Simple is completely clear.' },
    ],
  }),
  buildGuide({
    slug: 'future-tense',
    title: 'Future Tense',
    category: 'english-grammar',
    summary: 'Choose accurately between will, going to, Present Continuous for plans, Future Continuous, and Future Perfect.',
    intro: 'English has several natural ways to express the future, each carrying a slightly different nuance—spontaneous decision, prior plan, schedule, or milestone deadline.',
    coreHeading: 'Will vs Going To vs Present Continuous',
    coreParagraphs: [
      'Choosing the most natural future expression makes your English sound fluent rather than textbook-stiff.',
    ],
    keyPoints: [
      'Will + V1: instant decisions, promises, general predictions ("I’ll answer the door.").',
      'Be going to + V1: prior intentions or visible evidence ("Look at those clouds; it’s going to rain.").',
      'Present Continuous: fixed calendar arrangements ("We are meeting at 4 PM tomorrow.").',
      'Future Continuous: in progress at a future time ("This time tomorrow, I will be flying.").',
      'Future Perfect: completed before a deadline ("By Friday, I will have finished the essay.").',
    ],
    examples: [
      { label: 'Schedule Contrast', text: 'Use Present Simple for fixed timetables: "The train departs at 6:15 AM."' },
    ],
    practiceHeading: 'Avoiding "Will" in Time Clauses',
    practiceParagraphs: [
      'After words like when, before, after, as soon as, and if, English uses Present Simple even when referring to the future: "I will call you when I arrive" (not "when I will arrive").',
    ],
    tips: [
      'Check time-clause verbs every time you write a future sentence.',
    ],
    relatedToolSlugs: ['grammar-practice-tool', 'english-grammar-checker', 'sentence-generator'],
    faqs: [
      { question: 'Is "shall" still used in modern English?', answer: 'Mostly in formal legal writing or polite British offers ("Shall we begin?"). "Will" is standard elsewhere.' },
    ],
  }),
  buildGuide({
    slug: 'active-voice-and-passive-voice',
    title: 'Active Voice and Passive Voice',
    category: 'english-grammar',
    summary: 'Know how to convert active to passive voice cleanly—and when to prefer direct active phrasing.',
    intro: 'In active voice, the subject performs the action ("The author revised the chapter"). In passive voice, the object receives the action ("The chapter was revised by the author").',
    coreHeading: 'How to Build Passive Voice',
    coreParagraphs: [
      'Passive voice always follows the formula: appropriate form of "be" + Past Participle (V3). Only transitive verbs (verbs taking an object) can become passive.',
    ],
    keyPoints: [
      'Use active voice for clear, energetic, direct writing and emails.',
      'Use passive voice when the doer is unknown, obvious, or less important than the result.',
      'Common in scientific reports, safety rules, and formal news summaries.',
    ],
    examples: [
      { label: 'Conversion Pair', text: 'Active: "The team completed the report." → Passive: "The report was completed by the team."' },
      { label: 'Unknown Doer', text: '"The window was broken overnight."' },
    ],
    practiceHeading: 'Spotting Overused Passive Voice',
    practiceParagraphs: [
      'Read drafts aloud and watch for strings of "was/were + V3." Switching unnecessary passives back to active voice cuts word count and sharpens accountability.',
    ],
    tips: [
      'Keep your V3 past participles handy when practicing passive conversions.',
    ],
    relatedToolSlugs: ['verb-forms-finder', 'sentence-rewriter', 'text-paraphraser'],
    faqs: [
      { question: 'Is passive voice grammatically wrong?', answer: 'Not at all—it is a standard English tool. Good writers simply use it purposefully rather than by accident.' },
    ],
  }),
  buildGuide({
    slug: 'direct-and-indirect-speech',
    title: 'Direct and Indirect Speech',
    category: 'english-grammar',
    summary: 'Report statements, questions, and commands accurately with tense backshift and pronoun adjustment rules.',
    intro: 'Direct speech quotes a speaker’s exact words inside quotation marks. Indirect (reported) speech conveys the message without quotation marks, adjusting pronouns, tenses, and time words.',
    coreHeading: 'Core Conversion Rules',
    coreParagraphs: [
      'When the reporting verb is in the past ("said," "told," "asked"), tenses usually step one stage backward (backshift). Universal truths often remain in present tense.',
    ],
    keyPoints: [
      'Present Simple → Past Simple: "I like tea." → She said she liked tea.',
      'Present Continuous → Past Continuous: "I am studying." → He said he was studying.',
      'Will → Would; Can → Could; Today → that day; Tomorrow → the next day.',
      'Reported questions drop question word order: "Where do you live?" → She asked where I lived.',
    ],
    examples: [
      { label: 'Command Conversion', text: 'Direct: "Close the door." → Indirect: "He asked me to close the door."' },
    ],
    practiceHeading: 'Say vs Tell',
    practiceParagraphs: [
      'Remember that "tell" requires a listener object ("She told me that..."), whereas "say" does not ("She said that...").',
    ],
    tips: [
      'Double-check punctuation: remove quotation marks and question marks in indirect statements.',
    ],
    relatedToolSlugs: ['punctuation-checker', 'english-grammar-checker', 'grammar-quiz'],
    faqs: [
      { question: 'Do I backshift tenses when the reporting verb is present ("says")?', answer: 'No. "She says she is busy" keeps the original present tense.' },
    ],
  }),
  buildGuide({
    slug: 'subject-verb-agreement',
    title: 'Subject-Verb Agreement',
    category: 'english-grammar',
    summary: 'Fix tricky singular/plural verb agreement with compound subjects, prepositional phrases, and indefinite pronouns.',
    intro: 'Subject-verb agreement ensures singular subjects pair with singular verbs and plural subjects pair with plural verbs—even when extra phrases sit in between.',
    coreHeading: 'Six Agreement Rules That Matter Most',
    coreParagraphs: [
      'Errors usually happen when writers accidentally match the verb to the nearest noun inside a descriptive phrase instead of the true subject.',
    ],
    keyPoints: [
      'Ignore intervening phrases: "The list of items IS on the table." (not "are").',
      'Subjects joined by "and" are usually plural: "Riya and Aman are ready."',
      'With "either/or" or "neither/nor," match the verb to the closer subject.',
      'Each, everyone, everybody, someone, nobody take singular verbs.',
      'Words ending in -s that represent one subject take singular verbs: "Physics is interesting."',
    ],
    examples: [
      { label: 'Either/Or Rule', text: '"Neither the teacher nor the students WERE late." vs "Neither the students nor the teacher WAS late."' },
    ],
    practiceHeading: 'Quick Editing Drill',
    practiceParagraphs: [
      'Cross out phrases beginning with "of," "with," "along with," or "as well as" mentally to verify the true subject-verb pair immediately.',
    ],
    tips: [
      'Scan every long sentence for distance between subject and verb.',
    ],
    relatedToolSlugs: ['english-grammar-checker', 'sentence-correction-tool', 'grammar-practice-tool'],
    faqs: [
      { question: 'Is "data" singular or plural?', answer: 'In general writing "data is" is widely accepted; in strict scientific writing "data are" is still often preferred.' },
    ],
  }),
  buildGuide({
    slug: 'modal-verbs',
    title: 'Modal Verbs',
    category: 'english-grammar',
    summary: 'Use can, could, may, might, must, should, ought to, will, and would with precision for tone and politeness.',
    intro: 'Modal verbs modify a main verb to express ability, permission, possibility, obligation, advice, or polite requests—all without taking -s or "to".',
    coreHeading: 'Golden Rules of Modals',
    coreParagraphs: [
      'Modals are followed directly by the base verb (V1) with no "to" ("She can swim," never "She can to swim" or "She cans swim").',
    ],
    keyPoints: [
      'Ability: can (present), could (past).',
      'Possibility: might / may / could.',
      'Obligation vs Advice: must / have to (strong rule) vs should / ought to (advice).',
      'Polite requests: "Could you share the file?" / "Would you mind repeating that?"',
    ],
    examples: [
      { label: 'Must Not vs Don’t Have To', text: '"You must not enter" (forbidden) vs "You don’t have to come" (optional, not required).' },
    ],
    practiceHeading: 'Using Modals for Polite Workplace Tone',
    practiceParagraphs: [
      'Soften direct commands in emails with "could" or "would": "Send the invoice" → "Could you please send the invoice by Friday?"',
    ],
    tips: [
      'Never stack two standard modals together ("might can" is non-standard; say "might be able to").',
    ],
    relatedToolSlugs: ['email-writing-helper', 'english-grammar-checker', 'grammar-quiz'],
    faqs: [
      { question: 'What is the difference between "may" and "might"?', answer: '"May" sounds slightly more formal for permission and marginally higher likelihood, though both express possibility.' },
    ],
  }),
  buildGuide({
    slug: 'conditional-sentences',
    title: 'Conditional Sentences',
    category: 'english-grammar',
    summary: 'Master Zero, First, Second, and Third English conditionals with exact if-clause and main-clause formulas.',
    intro: 'Conditional ("if") sentences connect a condition with its result—ranging from universal scientific facts to imaginary scenarios and regrets about the past.',
    coreHeading: 'The Four Standard Conditionals',
    coreParagraphs: [
      'Matching the tense in the "if" clause with the right modal in the result clause keeps hypothetical thinking completely clear.',
    ],
    keyPoints: [
      'Zero (general truth): If + Present Simple, Present Simple. ("If you heat ice, it melts.")',
      'First (real future possibility): If + Present Simple, will + V1. ("If it rains, we will stay inside.")',
      'Second (unreal/imaginary present): If + Past Simple, would + V1. ("If I had more time, I would learn Japanese.")',
      'Third (imaginary past): If + Past Perfect, would have + V3. ("If we had left earlier, we would have caught the train.")',
    ],
    examples: [
      { label: 'Comma Placement', text: 'If-clause first → use comma. Result first → no comma ("We will stay inside if it rains.").' },
    ],
    practiceHeading: 'Avoiding "If I would"',
    practiceParagraphs: [
      'Do not put "will" or "would" inside standard English if-clauses. Keep "if" with Present Simple (First) or Past Simple/Perfect (Second/Third).',
    ],
    tips: [
      'Create one personal example sentence for each of the four conditionals.',
    ],
    relatedToolSlugs: ['grammar-practice-tool', 'sentence-generator', 'english-grammar-checker'],
    faqs: [
      { question: 'Why do people say "If I were you"?', answer: 'That uses the traditional English subjunctive form "were" for hypothetical situations.' },
    ],
  }),
  buildGuide({
    slug: 'punctuation-rules',
    title: 'Punctuation Rules',
    category: 'english-grammar',
    summary: 'Use periods, commas, apostrophes, colons, semicolons, quotation marks, and hyphens accurately.',
    intro: 'Punctuation marks act like road signs for readers—signaling pauses, ownership, lists, emphasis, and sentence endings so your intended meaning comes through instantly.',
    coreHeading: 'Essential Punctuation Marks',
    coreParagraphs: [
      'Spacing matters just as much as mark choice: never put a space before a comma, period, semicolon, or colon—place one space after it.',
    ],
    keyPoints: [
      'Period (.): ends declarative sentences.',
      'Comma (,): separates list items, introductory phrases, and clauses before FANBOYS.',
      'Apostrophe (’): shows contractions (don’t) and possession (student’s book), NOT simple plurals.',
      'Semicolon (;): joins two closely related complete sentences.',
      'Colon (:): introduces a list, quote, or explanation after a complete clause.',
      'Question / Exclamation (? / !): end questions or strong emphasis sparingly.',
    ],
    examples: [
      { label: 'Apostrophe Precision', text: '"The students’ books" (multiple students) vs "The student’s book" (one student).' },
    ],
    practiceHeading: 'Fixing Comma Splices',
    practiceParagraphs: [
      'Never join two complete sentences with just a comma ("I studied, I passed."). Replace the comma with a period, semicolon, or comma + conjunction ("I studied, so I passed.").',
    ],
    tips: [
      'Run important emails through the Punctuation Checker before hitting Send.',
    ],
    relatedToolSlugs: ['punctuation-checker', 'english-grammar-checker', 'spelling-checker'],
    faqs: [
      { question: 'Do I need the Oxford (serial) comma before "and"?', answer: 'Both styles exist; using it consistently ("red, white, and blue") often eliminates list ambiguity.' },
    ],
  }),
  buildGuide({
    slug: 'common-english-grammar-mistakes',
    title: 'Common English Grammar Mistakes',
    category: 'english-grammar',
    summary: 'Fix the top everyday errors: their/there/they’re, your/you’re, affect/effect, double negatives, and tense shifts.',
    intro: 'A surprisingly small set of recurring mistakes causes most grammar issues in student essays and workplace messages. Fixing them brings an immediate boost in polish and credibility.',
    coreHeading: 'Top Errors and Clean Fixes',
    coreParagraphs: [
      'Read each pair below carefully and notice the simple memory cue that keeps them straight.',
    ],
    keyPoints: [
      'Their (possession) vs There (place) vs They’re (they are).',
      'Your (possession) vs You’re (you are).',
      'Affect (usually verb: influence) vs Effect (usually noun: result).',
      'No double negatives: "I don’t know nothing" → "I don’t know anything."',
      'Avoid "revert back" or "return back" → simply use "reply" or "return."',
      'Match "much" (uncountable) vs "many" (countable).',
    ],
    examples: [
      { label: 'Before & After', text: '"He don’t know there coming." → "He doesn’t know they’re coming."' },
    ],
    practiceHeading: 'Building a Personal Proofreading Checklist',
    practiceParagraphs: [
      'Identify the 3 mistakes you make most often and scan specifically for those three during your final edit pass.',
    ],
    tips: [
      'Test drafts slowly—your eye misses typos more easily when reading fast.',
    ],
    relatedToolSlugs: ['english-grammar-checker', 'spelling-checker', 'grammar-quiz'],
    faqs: [
      { question: 'Is "alot" a real English word?', answer: 'No. Always write it as two separate words: "a lot."' },
    ],
  }),
];
