import { GuideEntry, buildGuide } from './types';

export const VOCAB_AND_TRANSLATION_GUIDES: GuideEntry[] = [
  // C. Vocabulary and Word Learning (14)
  buildGuide({
    slug: 'how-to-improve-vocabulary',
    title: 'How to Improve Vocabulary',
    category: 'vocabulary',
    summary: 'Grow an active, accurate vocabulary through reading in context, word families, active recall, and daily usage.',
    intro: 'A strong vocabulary lets you say precisely what you mean without hesitation. Growing it reliably relies on encountering words in real context and actively reusing them.',
    coreHeading: 'Active vs Passive Vocabulary',
    coreParagraphs: [
      'Most readers recognize thousands more words than they comfortably speak or write. Moving words from passive recognition into active use requires deliberate recall and sentence practice.',
    ],
    keyPoints: [
      'Read varied material slightly above your comfort level.',
      'Record the word, short meaning, part of speech, and one real sentence.',
      'Learn word families together (analyze, analysis, analytical, analyst).',
      'Review saved words with spaced flashcards instead of cramming.',
    ],
    examples: [
      { label: 'Word Family Cluster', text: 'Create (v) → Creation (n) → Creative (adj) → Creatively (adv).' },
    ],
    practiceHeading: 'The Rule of Three Uses',
    practiceParagraphs: [
      'Try using every new word naturally three times within the first week—once aloud, once in a short note, and once in a summary sentence.',
    ],
    tips: [
      'Quality beats quantity: 5 mastered words beat 40 forgotten words.',
    ],
    relatedToolSlugs: ['vocabulary-builder', 'word-of-the-day', 'english-vocabulary-quiz'],
    faqs: [
      { question: 'Should I memorize rare dictionary words?', answer: 'Focus first on high-utility academic and everyday words that appear repeatedly across books, news, and workplace discussions.' },
    ],
  }),
  buildGuide({
    slug: 'daily-english-vocabulary',
    title: 'Daily English Vocabulary',
    category: 'vocabulary',
    summary: 'Build a steady habit with practical everyday English words grouped by home, work, travel, and study contexts.',
    intro: 'Learning English vocabulary by real-life theme creates instant mental anchors so the right word pops up right when you need it.',
    coreHeading: 'High-Utility Everyday Themes',
    coreParagraphs: [
      'Instead of random alphabetical lists, organize daily words around situations you actually experience each week.',
    ],
    keyPoints: [
      'Daily routine: schedule, commute, errand, unwind, organize.',
      'Opinions & clarity: practical, reliable, concise, flexible, essential.',
      'Problem solving: clarify, resolve, adjust, confirm, prioritize.',
    ],
    examples: [
      { label: 'Everyday Upgrades', text: '"very big" → substantial · "very tired" → exhausted · "very clear" → transparent/concise.' },
    ],
    practiceHeading: 'Five-Minute Daily Word Habit',
    practiceParagraphs: [
      'Open Word of the Day, listen to its pronunciation, save it to your Vocabulary Builder, and speak two original sentences aloud.',
    ],
    tips: [
      'Tag saved entries by category (Daily Life, Exam Prep, Business) for fast filtering.',
    ],
    relatedToolSlugs: ['word-of-the-day', 'vocabulary-builder', 'random-word-generator'],
    faqs: [
      { question: 'How do I remember daily words long term?', answer: 'Flip through flashcards from the past 7 days once every weekend to lock them into long-term memory.' },
    ],
  }),
  buildGuide({
    slug: 'synonyms-and-antonyms',
    title: 'Synonyms and Antonyms',
    category: 'vocabulary',
    summary: 'Use similar and opposite words accurately while respecting tone, nuance, and context.',
    intro: 'Synonyms help you avoid repetitive writing, while antonyms sharpen contrast. Yet very few synonyms are 100% interchangeable in every sentence.',
    coreHeading: 'Understanding Nuance in Synonyms',
    coreParagraphs: [
      'Think of synonyms as cousins rather than identical twins. "Cheap" and "affordable" both mean low price, yet "affordable" sounds positive while "cheap" can imply poor quality.',
    ],
    keyPoints: [
      'Check register: "start" (neutral), "kick off" (casual), "commence" (formal).',
      'Check connotation: "curious" (positive) vs "nosy" (negative).',
      'Pair new adjectives with their exact antonym to remember both twice as fast.',
    ],
    examples: [
      { label: 'Synonym & Antonym Pair', text: 'Abundant (adj) · Synonyms: plentiful, ample · Antonyms: scarce, limited.' },
    ],
    practiceHeading: 'Testing Substitutions Before Publishing',
    practiceParagraphs: [
      'Whenever swapping a word with a thesaurus suggestion, look up its definition and example sentence to confirm it fits naturally.',
    ],
    tips: [
      'Avoid "thesaurus bloat"—simple exact words beat stiff obscure ones.',
    ],
    relatedToolSlugs: ['synonym-finder', 'antonym-finder', 'word-meaning-finder'],
    faqs: [
      { question: 'Do all words have antonyms?', answer: 'No. Concrete nouns like "table" or "river" have no logical opposite; adjectives, verbs, and abstract nouns usually do.' },
    ],
  }),
  buildGuide({
    slug: 'homophones-and-homonyms',
    title: 'Homophones and Homonyms',
    category: 'vocabulary',
    summary: 'Distinguish sound-alike words (homophones) and identical-spelling multi-meaning words (homonyms) easily.',
    intro: 'English spelling is notorious for words that sound identical yet have completely different meanings and spellings—a major cause of sneaky proofreading errors that spellcheckers sometimes miss.',
    coreHeading: 'Homophones vs Homonyms vs Homographs',
    coreParagraphs: [
      'Understanding these three categories helps you catch context mistakes automatically while reading.',
    ],
    keyPoints: [
      'Homophones (same sound, different spelling/meaning): pair/pear, sea/see, peace/piece, brake/break.',
      'Homographs (same spelling, different sound or meaning): lead (verb) vs lead (metal), tear (cry) vs tear (rip).',
      'Homonyms: often used broadly for words sharing spelling and sound with distinct meanings (bark of a tree / bark of a dog).',
    ],
    examples: [
      { label: 'Context Check', text: '"Please bear with me" (tolerate) vs "bare feet" (uncovered).' },
    ],
    practiceHeading: 'Catching Homophone Errors',
    practiceParagraphs: [
      'Spellcheckers flag misspelled non-words, not valid wrong words like "their" in place of "there." Always proofread homophones manually or with a contextual checker.',
    ],
    tips: [
      'Link tricky homophones to a short phrase: "a piece of pie" (both have "pie").',
    ],
    relatedToolSlugs: ['spelling-checker', 'english-grammar-checker', 'word-meaning-finder'],
    faqs: [
      { question: 'Why does English have so many homophones?', answer: 'English borrowed vocabulary from Old English, Norse, French, Latin, and Greek while pronunciation shifted over centuries.' },
    ],
  }),
  buildGuide({
    slug: 'commonly-confused-words',
    title: 'Commonly Confused Words',
    category: 'vocabulary',
    summary: 'Quick-reference guide to accept/except, advice/advise, lose/loose, principal/principle, and more.',
    intro: 'Mixing up look-alike English words is one of the fastest ways to confuse a reader. Keeping a short comparison chart eliminates hesitation.',
    coreHeading: 'High-Frequency Confused Pairs',
    coreParagraphs: [
      'Focus on memorizing the one distinguishing letter or part of speech in each pair.',
    ],
    keyPoints: [
      'Accept (receive) vs Except (exclude).',
      'Advice (noun) vs Advise (verb — pronounced with /z/).',
      'Lose (misplace) vs Loose (not tight).',
      'Principal (head/main) vs Principle (core rule/value).',
      'Compliment (praise) vs Complement (complete/go well together).',
      'Stationary (not moving) vs Stationery (writing supplies — "e" for envelope).',
    ],
    examples: [
      { label: 'Memory Clue', text: '"The principal is your pal." · "Stationery uses envelopes."' },
    ],
    practiceHeading: 'Quick Self-Test Strategy',
    practiceParagraphs: [
      'Write one single sentence that uses both words from a confused pair correctly—your brain remembers contrasts effortlessly.',
    ],
    tips: [
      'Keep a short personal list of any pair you ever pause over.',
    ],
    relatedToolSlugs: ['spelling-checker', 'word-meaning-finder', 'english-vocabulary-quiz'],
    faqs: [
      { question: 'Is "effect" ever a verb?', answer: 'Yes, formally it means "to bring about" (e.g., "effect change"), though "affect" is the standard everyday verb meaning "to influence."' },
    ],
  }),
  buildGuide({
    slug: 'one-word-substitutions',
    title: 'One-Word Substitutions',
    category: 'vocabulary',
    summary: 'Replace wordy definitions with crisp single English words widely tested in academic and competitive exams.',
    intro: 'One-word substitutions compress lengthy descriptions into a single precise term, making both academic prose and exam answers far cleaner.',
    coreHeading: 'Useful One-Word Substitutions',
    coreParagraphs: [
      'Knowing Greek and Latin roots (such as -phobia, -logy, -graph, poly-) lets you decode unfamiliar substitutions on the spot.',
    ],
    keyPoints: [
      'One who speaks many languages → Polyglot.',
      'A person who loves books → Bibliophile.',
      'A speech delivered without preparation → Extempore / Impromptu.',
      'Something that cannot be read → Illegible.',
      'One who looks at the bright side → Optimist.',
      'Lasting for a very short time → Ephemeral.',
    ],
    examples: [
      { label: 'Root Breakdown', text: 'Poly (many) + glot (tongue/language) = Polyglot.' },
    ],
    practiceHeading: 'Using Substitutions Naturally',
    practiceParagraphs: [
      'Do not cram substitutions awkwardly into casual texts. Reserve formal terms for essays, exams, and precise explanations.',
    ],
    tips: [
      'Group substitutions by root prefix or suffix for rapid recall.',
    ],
    relatedToolSlugs: ['vocabulary-builder', 'english-vocabulary-quiz', 'word-meaning-finder'],
    faqs: [
      { question: 'Are one-word substitutions common in competitive exams?', answer: 'Yes. They frequently appear in verbal ability sections to test concise vocabulary precision.' },
    ],
  }),
  buildGuide({
    slug: 'idioms-and-phrases',
    title: 'Idioms and Phrases',
    category: 'vocabulary',
    summary: 'Learn figurative English expressions whose meaning differs from their individual literal words.',
    intro: 'Idioms add color, warmth, and cultural flavor to speech—yet translating them word-for-word almost always produces nonsense.',
    coreHeading: 'Popular Everyday Idioms',
    coreParagraphs: [
      'Always record idioms as complete expressions alongside the situation where they fit naturally.',
    ],
    keyPoints: [
      'Break the ice — ease tension in a new group.',
      'Once in a blue moon — very rarely.',
      'Piece of cake — very easy task.',
      'On the same page — sharing the same understanding.',
      'Call it a day — stop working for the day.',
    ],
    examples: [
      { label: 'Literal vs Figurative', text: '"Under the weather" means feeling slightly unwell—not standing in the rain.' },
    ],
    practiceHeading: 'Formal vs Casual Idiom Use',
    practiceParagraphs: [
      'Save playful idioms for conversations and informal posts; prefer plain, literal wording in formal contracts, technical docs, and global translations.',
    ],
    tips: [
      'Learn 3 idioms per week and check their real usage examples.',
    ],
    relatedToolSlugs: ['vocabulary-builder', 'conversation-practice-prompts', 'text-translator'],
    faqs: [
      { question: 'Why are idioms hard to translate?', answer: 'Because their meaning is cultural and figurative rather than the sum of their individual words.' },
    ],
  }),
  buildGuide({
    slug: 'phrasal-verbs',
    title: 'Phrasal Verbs',
    category: 'vocabulary',
    summary: 'Decode verb + preposition/adverb combinations like look up, give up, run out of, and figure out.',
    intro: 'Native English speakers rely heavily on phrasal verbs in everyday conversation. Adding a small particle ("up," "out," "off") can completely transform a verb’s meaning.',
    coreHeading: 'Separable vs Inseparable Phrasal Verbs',
    coreParagraphs: [
      'Knowing whether an object can sit between the verb and particle prevents awkward word order.',
    ],
    keyPoints: [
      'Look up — search for information ("look up a word" / "look it up").',
      'Give up — stop trying or quit a habit.',
      'Find out — discover a fact.',
      'Put off — postpone until later.',
      'Run out of — have none left.',
    ],
    examples: [
      { label: 'Pronoun Placement Rule', text: 'For separable verbs: "Turn it off" is correct; "Turn off it" is incorrect.' },
    ],
    practiceHeading: 'Learning by Base Verb',
    practiceParagraphs: [
      'Study small clusters around one base verb at a time (get up, get over, get along, get across) so distinctions stay sharp.',
    ],
    tips: [
      'Pair casual phrasal verbs with formal equivalents (find out = discover; put off = postpone).',
    ],
    relatedToolSlugs: ['vocabulary-builder', 'synonym-finder', 'daily-speaking-topics'],
    faqs: [
      { question: 'Are phrasal verbs appropriate in formal essays?', answer: 'Use single-word Latinate equivalents (investigate, postpone, resolve) in formal academic writing.' },
    ],
  }),
  buildGuide({
    slug: 'prefixes-and-suffixes',
    title: 'Prefixes and Suffixes',
    category: 'vocabulary',
    summary: 'Decode hundreds of English words instantly by mastering common prefixes (un-, re-, pre-) and suffixes (-tion, -able, -ness).',
    intro: 'Prefixes attach to the front of a word to shift meaning; suffixes attach to the end to change its part of speech. Mastering them turns unfamiliar words into readable puzzles.',
    coreHeading: 'Essential Word-Building Affixes',
    coreParagraphs: [
      'Understanding just twenty common prefixes and suffixes unlocks meaning clues across academic, scientific, and everyday English.',
    ],
    keyPoints: [
      'Negative prefixes: un- (unfair), in-/im- (impossible), dis- (disagree), mis- (misunderstand).',
      'Direction/time prefixes: re- (rewrite), pre- (preview), sub- (subway), inter- (international).',
      'Noun suffixes: -tion/-sion, -ment, -ness, -ity.',
      'Adjective suffixes: -ful, -less, -able/-ible, -ous.',
      'Adverb suffix: -ly.',
    ],
    examples: [
      { label: 'Affix Decoding', text: 'un- (not) + comfort + -able (can be) = uncomfortable (not comfortable).' },
    ],
    practiceHeading: 'Guessing Meaning Before Checking the Dictionary',
    practiceParagraphs: [
      'When you meet a long unfamiliar word, split off the prefix and suffix first to guess the core meaning, then verify in the dictionary.',
    ],
    tips: [
      'Notice spelling shifts like drop-e (create → creation) and y-to-i (happy → happiness).',
    ],
    relatedToolSlugs: ['word-meaning-finder', 'word-finder', 'plural-converter'],
    faqs: [
      { question: 'Why are there multiple negative prefixes (un-, in-, im-, ir-)?', answer: 'Different sound patterns and word origins shaped them: im- appears before p/m/b (impolite), ir- before r (irregular), il- before l (illegal).' },
    ],
  }),
  buildGuide({
    slug: 'word-formation',
    title: 'Word Formation',
    category: 'vocabulary',
    summary: 'Explore how English creates new words through affixation, compounding, conversion, blending, and clipping.',
    intro: 'Languages stay alive by inventing and adapting words. Knowing English word-formation processes explains how terms like "brunch," "website," and "email" enter everyday dictionaries.',
    coreHeading: 'Main Word-Formation Processes',
    coreParagraphs: [
      'Recognizing how words are built helps you convert verbs into nouns or adjectives confidently during essays and summaries.',
    ],
    keyPoints: [
      'Derivation (affixation): happy → unhappy → happiness.',
      'Compounding: note + book = notebook; key + board = keyboard.',
      'Conversion: noun used as verb ("email me," "bookmark this page").',
      'Blending: breakfast + lunch = brunch; smoke + fog = smog.',
      'Clipping: examination → exam; advertisement → ad.',
      'Acronyms: NASA, UNESCO, PDF.',
    ],
    examples: [
      { label: 'Functional Shift', text: '"Please send a text." (noun) vs "Please text me later." (verb).' },
    ],
    practiceHeading: 'Expanding Notes Into Sentences',
    practiceParagraphs: [
      'Practice transforming a noun phrase into a crisp verb phrase ("make an assessment of" → "assess") to write more dynamically.',
    ],
    tips: [
      'Verify compound hyphenation in a dictionary when writing formally.',
    ],
    relatedToolSlugs: ['word-finder', 'sentence-rewriter', 'text-case-converter'],
    faqs: [
      { question: 'Are clipped words acceptable in formal writing?', answer: 'Use full forms (examination, advertisement, photograph) in formal academic or legal documents.' },
    ],
  }),
  buildGuide({
    slug: 'formal-vs-informal-words',
    title: 'Formal vs Informal Words',
    category: 'vocabulary',
    summary: 'Match your register accurately for workplace emails, academic papers, interviews, and casual chats.',
    intro: 'Register means choosing words that suit your audience and situation. Using overly casual slang in a job application sounds careless, while stiff legal words feel awkward in a friendly chat.',
    coreHeading: 'Direct Register Pairs',
    coreParagraphs: [
      'Formal English tends to avoid contractions, slang, and casual phrasal verbs, favoring full structures and precise vocabulary.',
    ],
    keyPoints: [
      'Ask → Inquire / Request',
      'Check → Verify / Review',
      'Get → Obtain / Receive',
      'Help → Assist / Support',
      'Fix → Resolve / Rectify',
      'Sorry about → I apologize for',
    ],
    examples: [
      { label: 'Tone Shift', text: 'Casual: "Hey, got your mail, will check soon." · Formal: "Thank you for your email. I will review it shortly."' },
    ],
    practiceHeading: 'Reading Your Audience First',
    practiceParagraphs: [
      'Before sending any message, ask: Is this for a friend, a colleague, a professor, or an unfamiliar client? Adjust contractions and vocabulary accordingly.',
    ],
    tips: [
      'Avoid sounding robotic—clear, polite, plain English is almost always best.',
    ],
    relatedToolSlugs: ['email-writing-helper', 'sentence-rewriter', 'text-paraphraser'],
    faqs: [
      { question: 'Are contractions wrong in professional emails?', answer: 'Light contractions ("I’m," "we’ll") are normal in friendly workplace emails, though avoided in formal essays or official notices.' },
    ],
  }),
  buildGuide({
    slug: 'academic-vocabulary',
    title: 'Academic Vocabulary',
    category: 'vocabulary',
    summary: 'Master objective transition words, analytical verbs, and formal terms used in essays and research papers.',
    intro: 'Academic writing prioritizes precision, evidence, and neutral logic. Strong analytical verbs and clear linking words elevate arguments immediately.',
    coreHeading: 'Core Academic Verbs & Transitions',
    coreParagraphs: [
      'Replace vague verbs like "say," "show," or "do" with exact analytical verbs that explain how evidence supports a claim.',
    ],
    keyPoints: [
      'Analysis verbs: evaluate, demonstrate, contrast, interpret, synthesize, justify.',
      'Evidence verbs: indicate, suggest, confirm, reveal, cite.',
      'Transitions: however, consequently, furthermore, nevertheless, whereas, in contrast.',
    ],
    examples: [
      { label: 'Academic Upgrade', text: '"The chart shows a big jump." → "The data indicate a substantial increase."' },
    ],
    practiceHeading: 'Maintaining Objective Tone',
    practiceParagraphs: [
      'Avoid emotional hype ("amazing," "terrible") and unsupported generalizations ("everyone knows"). Stick to verifiable observations and cautious hedging ("suggests," "tends to").',
    ],
    tips: [
      'Review readability scores to ensure formal writing stays clear rather than overly dense.',
    ],
    relatedToolSlugs: ['essay-writing-helper', 'reading-level-checker', 'synonym-finder'],
    faqs: [
      { question: 'Does academic vocabulary mean using the longest words?', answer: 'No. Clarity and precision always outrank complexity—use the exact term the idea requires.' },
    ],
  }),
  buildGuide({
    slug: 'business-english-vocabulary',
    title: 'Business English Vocabulary',
    category: 'vocabulary',
    summary: 'Learn concise workplace terms for meetings, project updates, deadlines, budgets, and client communication.',
    intro: 'Effective business English gets straight to the point politely, cutting jargon and unnecessary filler so teams stay aligned.',
    coreHeading: 'Essential Workplace Word Groups',
    coreParagraphs: [
      'Global teams often include speakers of many native languages, so clear, direct phrasing prevents costly misunderstandings.',
    ],
    keyPoints: [
      'Planning: milestone, deadline, priority, deliverable, agenda, follow-up.',
      'Collaboration: align, confirm, clarify, escalate, coordinate, delegate.',
      'Finance & metrics: budget, invoice, estimate, revenue, forecast, scope.',
    ],
    examples: [
      { label: 'Clear Action Item', text: '"Please confirm the updated timeline by Wednesday at 3 PM so we can finalize the scope."' },
    ],
    practiceHeading: 'Avoiding Confusing Buzzwords',
    practiceParagraphs: [
      'Prefer concrete verbs ("review the draft by Friday") over vague corporate clichés that mean different things to different readers.',
    ],
    tips: [
      'Use Email Writing Helper to draft clean requests, follow-ups, and apologies quickly.',
    ],
    relatedToolSlugs: ['email-writing-helper', 'sentence-rewriter', 'word-counter'],
    faqs: [
      { question: 'How do I sound polite without sounding uncertain?', answer: 'Pair courteous openers ("Could you please") with crisp dates and clear requests.' },
    ],
  }),
  buildGuide({
    slug: 'vocabulary-learning-techniques',
    title: 'Vocabulary Learning Techniques',
    category: 'vocabulary',
    summary: 'Compare spaced repetition, mnemonics, context reading, flashcards, and mind maps to retain words faster.',
    intro: 'No single memorization trick fits every learner or every word. Blending two or three evidence-backed techniques makes recall faster and far more enjoyable.',
    coreHeading: 'Five Proven Retention Methods',
    coreParagraphs: [
      'Words stick when connected to emotion, sound, imagery, or personal experience—never when stared at silently in a flat table.',
    ],
    keyPoints: [
      'Spaced Repetition: review words at widening intervals (1, 3, 7, 14 days).',
      'Mnemonics: playful visual or sound hooks for stubborn spellings.',
      'Mind Mapping: cluster synonyms, antonyms, and examples around a central theme.',
      'Active Flashcards: test recall both ways (word → meaning and meaning → word).',
      'Output Journals: force 3 new words into a short paragraph each evening.',
    ],
    examples: [
      { label: 'Mnemonic Example', text: '"Dessert" has two S’s because you want a second helping; "desert" has one S like sand.' },
    ],
    practiceHeading: 'Building a Weekly Review Ritual',
    practiceParagraphs: [
      'Spend ten minutes every Sunday clearing tricky cards, exporting backups, and testing yourself with a quick vocabulary quiz.',
    ],
    tips: [
      'Say flashcards aloud instead of just nodding silently.',
    ],
    relatedToolSlugs: ['vocabulary-builder', 'english-vocabulary-quiz', 'word-of-the-day'],
    faqs: [
      { question: 'Are paper notebooks or digital flashcards better?', answer: 'Both work well—handwriting boosts initial encoding, while digital flashcards excel at fast search, filtering, and mobile review.' },
    ],
  }),

  // D. Translation Guides (15)
  buildGuide({
    slug: 'what-is-translation',
    title: 'What Is Translation?',
    category: 'translation',
    summary: 'Understand how translation transfers meaning, tone, and intent accurately from a source language to a target language.',
    intro: 'Translation is the craft of rendering meaning from a source language into a target language while preserving context, tone, accuracy, and natural readability. It is far more than swapping dictionary entries.',
    coreHeading: 'Source Language, Target Language, and Meaning',
    coreParagraphs: [
      'Every language structures ideas differently—word order, politeness levels, gender agreement, and cultural metaphors all vary. A strong translation expresses the exact intended idea smoothly as a native reader expects.',
    ],
    keyPoints: [
      'Source text: the original passage being translated.',
      'Target text: the natural equivalent written in the destination language.',
      'Fidelity vs Readability: preserving facts while keeping phrasing natural.',
      'Translation is distinct from transliteration (which converts scripts phonetically).',
    ],
    examples: [
      { label: 'Natural vs Stiff Translation', text: 'English: "How are you?" → Hindi natural: "आप कैसे हैं?" (polite) or "तुम कैसे हो?" (friendly).' },
    ],
    practiceHeading: 'Honest Expectations Around Accuracy',
    practiceParagraphs: [
      'Automated tools are fantastic for speed, study, and everyday comprehension, yet no translation system can guarantee 100% perfection across legal, medical, literary, or culturally nuanced text.',
    ],
    tips: [
      'Always mention formality level (polite/casual) when reviewing translations.',
    ],
    relatedToolSlugs: ['text-translator', 'english-to-hindi-translator', 'hindi-to-english-translator'],
    faqs: [
      { question: 'Is translation the same as interpretation?', answer: 'Translation deals with written text; interpretation deals with live spoken or signed communication.' },
    ],
  }),
  buildGuide({
    slug: 'how-machine-translation-works',
    title: 'How Machine Translation Works',
    category: 'translation',
    summary: 'Explore the evolution from rule-based and statistical translation to modern neural machine translation (NMT).',
    intro: 'Machine translation lets computers convert text between languages automatically in seconds. Modern systems read entire sentences together instead of mapping lone words one by one.',
    coreHeading: 'Three Generations of Machine Translation',
    coreParagraphs: [
      'Early systems relied on hand-written grammar dictionaries. Later statistical systems compared millions of translated sentence pairs. Today, neural networks encode full context relationships across the entire passage.',
    ],
    keyPoints: [
      'Rule-Based (RBMT): hand-coded grammar rules and dictionaries; rigid on idioms.',
      'Statistical (SMT): phrase probabilities learned from parallel texts.',
      'Neural (NMT): transformer models weighing context across whole sentences.',
      'Unicode & UTF-8 ensure every script renders cleanly without corruption.',
    ],
    examples: [
      { label: 'Context Disambiguation', text: '"Bank" near "river" maps differently from "bank" near "account" in neural translation.' },
    ],
    practiceHeading: 'Where Machines Still Struggle',
    practiceParagraphs: [
      'Ambiguous pronouns, sarcasm, rare regional idioms, culturally loaded terms, and unpunctuated run-on sentences still trip up automated engines—making human review essential for important work.',
    ],
    tips: [
      'Feed clean, punctuated sentences to get noticeably sharper machine output.',
    ],
    relatedToolSlugs: ['text-translator', 'sentence-translator', 'language-detector'],
    faqs: [
      { question: 'Are machine translations 100% accurate?', answer: 'No. Always verify dates, numbers, names, negations, and formal wording—especially for legal, medical, or official documents.' },
    ],
  }),
  buildGuide({
    slug: 'human-translation-vs-machine-translation',
    title: 'Human Translation vs Machine Translation',
    category: 'translation',
    summary: 'Compare speed, cost, nuance, cultural judgment, and when to combine machine drafts with human review.',
    intro: 'Neither human translators nor machine tools replace the other in every scenario. Choosing the right approach depends on stakes, tone, domain complexity, and budget.',
    coreHeading: 'Side-by-Side Strengths',
    coreParagraphs: [
      'Machine translation excels at instant gist comprehension and high-volume routine drafts. Qualified human translators excel at brand voice, legal liability, poetry, humor, and cultural sensitivity.',
    ],
    keyPoints: [
      'Use Machine Translation for: quick reading, study aids, internal drafts, rough summaries.',
      'Use Human Translation for: contracts, medical advice, published books, marketing slogans, official certificates.',
      'Best Hybrid Workflow: Machine Translation Post-Editing (MTPE) — fast draft followed by careful human editing.',
    ],
    examples: [
      { label: 'Stakes Check', text: 'A missed negation ("do not take") in a medical leaflet is unacceptable—always require qualified human review.' },
    ],
    practiceHeading: 'Reviewing Drafts Smartly',
    practiceParagraphs: [
      'Never publish automated output blindly under your brand or official seal. Check facts, tone, names, and formatting line by line.',
    ],
    tips: [
      'Break long inputs into clear paragraphs for easier comparison.',
    ],
    relatedToolSlugs: ['paragraph-translator', 'text-translator', 'script-language-comparator'],
    faqs: [
      { question: 'Does RajLanguageBox provide certified legal translations?', answer: 'No. RajLanguageBox tools are educational and general-utility resources; certified legal translations require a qualified human professional.' },
    ],
  }),
  buildGuide({
    slug: 'literal-vs-contextual-translation',
    title: 'Literal vs Contextual Translation',
    category: 'translation',
    summary: 'See why translating words strictly literally distorts meaning and how contextual translation sounds natural.',
    intro: 'Literal translation mirrors the source wording piece by piece; contextual translation captures what the speaker truly means in that specific situation.',
    coreHeading: 'Why Context Changes Everything',
    coreParagraphs: [
      'A single word often carries multiple meanings depending on subject, formality, and surrounding words.',
    ],
    keyPoints: [
      'Literal works for simple technical labels ("Exit", "Open").',
      'Contextual is essential for greetings, idioms, politeness levels, and metaphors.',
      'Check gender, honorifics (आप vs तुम), and sentence flow in the target language.',
    ],
    examples: [
      { label: 'Hindi Example', text: '"How old are you?" literally asks about age; Hindi naturally says "आपकी उम्र क्या है?"' },
      { label: 'Spanish Example', text: '"Tengo hambre" literally translates "I have hunger," yet contextually means "I am hungry."' },
    ],
    practiceHeading: 'Reading Past the Surface Words',
    practiceParagraphs: [
      'Ask yourself: "What would a native speaker actually say in this exact room to this exact person?"',
    ],
    tips: [
      'Include surrounding sentences when translating ambiguous terms.',
    ],
    relatedToolSlugs: ['text-translator', 'sentence-translator', 'hindi-to-english-translator'],
    faqs: [
      { question: 'When is literal translation actually helpful?', answer: 'For learners analyzing how another language constructs sentences grammatically alongside a natural translation.' },
    ],
  }),
  buildGuide({
    slug: 'word-by-word-translation',
    title: 'Word-by-Word Translation',
    category: 'translation',
    summary: 'Learn when word-by-word glosses help study grammar and why they fail for fluent natural sentences.',
    intro: 'Word-by-word translation replaces each term individually while keeping the source word order. It is a useful learning gloss—not a finished translation.',
    coreHeading: 'Benefits and Pitfalls',
    coreParagraphs: [
      'Linguists use interlinear glosses to reveal foreign grammar clearly. However, relying on word-by-word output for emails or essays sounds unnatural and often flips meaning.',
    ],
    keyPoints: [
      'Helpful for analyzing vocabulary inside short study sentences.',
      'Fails on SVO vs SOV word order differences (English vs Hindi/Japanese).',
      'Fails completely on phrasal verbs ("give up") and idioms.',
    ],
    examples: [
      { label: 'Word-by-Word vs Natural', text: 'Hindi "मैं स्कूल जा रहा हूँ" → Word-by-word: "I school going am" → Natural: "I am going to school."' },
    ],
    practiceHeading: 'Moving Beyond Single-Word Lookups',
    practiceParagraphs: [
      'Once you know individual word meanings, reorder the sentence naturally to match the target language’s rhythm.',
    ],
    tips: [
      'Use dictionaries for individual meanings and sentence translators for natural order.',
    ],
    relatedToolSlugs: ['word-meaning-finder', 'sentence-translator', 'english-to-hindi-translator'],
    faqs: [
      { question: 'Should beginners avoid word-by-word glosses?', answer: 'Use them briefly to understand grammar structure, then immediately read and repeat the natural phrasing.' },
    ],
  }),
  buildGuide({
    slug: 'sentence-translation',
    title: 'Sentence Translation',
    category: 'translation',
    summary: 'Translate complete sentences cleanly by preserving subject-verb relationships, tense, tone, and punctuation.',
    intro: 'The sentence is the smallest complete unit of everyday meaning. Translating full sentences gives translation tools the grammar cues needed to pick accurate words.',
    coreHeading: 'A Four-Step Sentence Translation Process',
    coreParagraphs: [
      'Check punctuation before translating—a missing question mark or comma can turn a question into a statement or link the wrong noun to a verb.',
    ],
    keyPoints: [
      'Identify the core subject, main verb, and tense.',
      'Notice politeness markers and pronouns.',
      'Translate the full idea, then reorder naturally.',
      'Verify numbers, names, dates, and negation words ("not", "never").',
    ],
    examples: [
      { label: 'Punctuation Effect', text: '"Let’s eat, Grandma." vs "Let’s eat Grandma." — commas save meaning in every language.' },
    ],
    practiceHeading: 'Self-Checking With Back-Translation',
    practiceParagraphs: [
      'Swap the output back into your source language as a quick sanity check to catch major omissions or inverted meanings.',
    ],
    tips: [
      'Keep sentences concise (under 25 words) for cleaner accuracy.',
    ],
    relatedToolSlugs: ['sentence-translator', 'text-translator', 'punctuation-checker'],
    faqs: [
      { question: 'Why should I translate full sentences instead of fragments?', answer: 'Full sentences reveal tense, subject, and context, avoiding ambiguous word choices.' },
    ],
  }),
  buildGuide({
    slug: 'paragraph-translation',
    title: 'Paragraph Translation',
    category: 'translation',
    summary: 'Maintain consistent terminology, pronouns, flow, and tone across multi-sentence paragraphs.',
    intro: 'Paragraph translation adds an extra layer beyond single sentences: pronouns ("it," "they," "this") and repeated terms must refer to the exact same concepts smoothly from start to finish.',
    coreHeading: 'Keeping Whole Passages Cohesive',
    coreParagraphs: [
      'Translating one sentence at a time in isolation often creates inconsistent terminology. Always review the entire paragraph together as one connected unit.',
    ],
    keyPoints: [
      'Keep key terms translated consistently throughout the paragraph.',
      'Check cross-sentence pronouns ("it", "they") carefully.',
      'Preserve paragraph breaks, bullet lists, and transitions.',
    ],
    examples: [
      { label: 'Terminology Consistency', text: 'If "account" is translated one way in sentence 1, keep the exact same target term in sentence 4.' },
    ],
    practiceHeading: 'Polishing Flow After Translation',
    practiceParagraphs: [
      'Read the target paragraph straight through out loud. Anywhere you stumble is a clue to smooth out phrasing or sentence length.',
    ],
    tips: [
      'Split giant walls of text into logical paragraphs before translating.',
    ],
    relatedToolSlugs: ['paragraph-translator', 'sentence-counter', 'text-paraphraser'],
    faqs: [
      { question: 'Does paragraph translation change text length?', answer: 'Yes. Languages expand or shrink by 10–30% when translated—for example, formal French or German often runs longer than English.' },
    ],
  }),
  buildGuide({
    slug: 'document-translation',
    title: 'Document Translation',
    category: 'translation',
    summary: 'Best practices for translating structured documents, reports, PDFs, and spreadsheets while keeping formatting intact.',
    intro: 'Document translation combines linguistic accuracy with structural integrity: headings, tables, footnotes, numbers, dates, and legal disclaimers must all survive intact.',
    coreHeading: 'Preparing Documents Before Translation',
    coreParagraphs: [
      'Clean source formatting cuts translation errors dramatically. Extract real selectable text rather than blurry screenshots whenever possible.',
    ],
    keyPoints: [
      'Build a tiny glossary of brand names, acronyms, and technical terms.',
      'Double-check locale date formats (DD/MM/YYYY vs MM/DD/YYYY) and currencies.',
      'Review text expansion inside fixed table cells or slide boxes.',
      'Never rely purely on automated output for signed contracts or medical records.',
    ],
    examples: [
      { label: 'Date Ambiguity Warning', text: '04/07/2026 means 4 July in India/UK, but April 7 in the USA—always spell out the month name.' },
    ],
    practiceHeading: 'Post-Translation Quality Pass',
    practiceParagraphs: [
      'Verify page numbering, units of measure, hyperlinks, decimal separators, and RTL layout direction before distributing translated documents.',
    ],
    tips: [
      'Preserve brand names and trademarked terms in their approved spelling.',
    ],
    relatedToolSlugs: ['paragraph-translator', 'word-counter', 'script-language-comparator'],
    faqs: [
      { question: 'Why does Hindi or Arabic change font height in layouts?', answer: 'Devanagari vowel marks and Arabic script ligatures need extra line-height so characters never clip vertically.' },
    ],
  }),
  buildGuide({
    slug: 'website-translation',
    title: 'Website Translation',
    category: 'translation',
    summary: 'Plan multilingual websites with UTF-8 encoding, RTL CSS mirroring, localized dates, SEO hreflang, and concise UI copy.',
    intro: 'Translating a website (localization) means adapting interface labels, navigation, metadata, date formats, and text direction—not just replacing body paragraphs.',
    coreHeading: 'Key Pillars of Multilingual Web UX',
    coreParagraphs: [
      'Buttons and menus that look spacious in English frequently wrap awkwardly in German or Tamil unless designed with flexible spacing.',
    ],
    keyPoints: [
      'Always use UTF-8 (`<meta charset="UTF-8">`) for crisp global scripts.',
      'Set `lang` attribute accurately on HTML elements and `dir="rtl"` for Arabic/Urdu.',
      'Avoid hardcoding sentences concatenated from scattered fragments.',
      'Translate page titles, meta descriptions, alt text, and form error messages.',
    ],
    examples: [
      { label: 'HTML Language & Direction', text: '<div lang="ar" dir="rtl">مرحباً بكم</div>' },
    ],
    practiceHeading: 'Testing Real Layouts',
    practiceParagraphs: [
      'Test key pages on narrow 360px mobile screens with the longest translated labels to guarantee zero clipping or overflow.',
    ],
    tips: [
      'Use logical CSS properties (`margin-inline-start`) so RTL mirrors effortlessly.',
    ],
    relatedToolSlugs: ['multi-language-text-converter', 'language-detector', 'character-counter'],
    faqs: [
      { question: 'What is the difference between translation and localization?', answer: 'Translation converts words; localization adapts culture, currency, dates, tone, layout direction, and local conventions.' },
    ],
  }),
  buildGuide({
    slug: 'common-translation-mistakes',
    title: 'Common Translation Mistakes',
    category: 'translation',
    summary: 'Spot frequent pitfalls: false friends, dropped negations, literal idioms, wrong gender, and corrupted scripts.',
    intro: 'Even small translation slips can flip a sentence completely opposite to what the writer intended. Knowing the classic failure modes makes proofreading fast.',
    coreHeading: 'Frequent Errors to Watch For',
    coreParagraphs: [
      'Always inspect numbers, negations, and proper nouns first—machines and tired humans both occasionally slip on them.',
    ],
    keyPoints: [
      'False friends: Spanish "actual" means "current," not "actual."',
      'Dropped or doubled negations flipping meaning completely.',
      'Confusing formal and informal pronouns.',
      'Translating brand names or street names that should stay unchanged.',
      'Leaving garbled Unicode or broken font encodings.',
    ],
    examples: [
      { label: 'False Friend Alert', text: 'French "librairie" means bookshop—not library ("bibliothèque").' },
    ],
    practiceHeading: 'Two-Pass Review Habit',
    practiceParagraphs: [
      'Pass 1: Compare meaning sentence by sentence against the source. Pass 2: Read only the translated text to verify it sounds natural on its own.',
    ],
    tips: [
      'Never blindly copy unreviewed automated output into official submissions.',
    ],
    relatedToolSlugs: ['script-language-comparator', 'text-translator', 'english-grammar-checker'],
    faqs: [
      { question: 'What are "false friends" in translation?', answer: 'Words in two languages that look or sound alike yet carry different meanings.' },
    ],
  }),
  buildGuide({
    slug: 'how-to-improve-translation-accuracy',
    title: 'How to Improve Translation Accuracy',
    category: 'translation',
    summary: 'Improve output quality by clarifying source text, fixing punctuation, splitting long sentences, and defining context.',
    intro: 'The biggest upgrade to translation accuracy happens BEFORE you click Translate. Cleaner source input consistently produces sharper, more faithful output.',
    coreHeading: 'Pre-Editing Source Text',
    coreParagraphs: [
      'Fix spelling errors, remove ambiguous slang, and write complete sentences with proper punctuation so translation systems do not have to guess.',
    ],
    keyPoints: [
      'Fix typos and missing punctuation in the source text first.',
      'Replace vague idioms with clear plain wording.',
      'Repeat nouns instead of stacking ambiguous "it/that" pronouns.',
      'Use active voice and standard spelling.',
    ],
    examples: [
      { label: 'Pre-Edit Upgrade', text: 'Before: "pls check the thing u sent yday b4 noon." → After: "Please check the document you sent yesterday before noon."' },
    ],
    practiceHeading: 'Post-Editing With Care',
    practiceParagraphs: [
      'Read the target text aloud, cross-check figures and names, and refine formality to match your real audience.',
    ],
    tips: [
      'Keep a short personal glossary for recurring technical or domain terms.',
    ],
    relatedToolSlugs: ['spelling-checker', 'punctuation-checker', 'text-translator'],
    faqs: [
      { question: 'Does fixing spelling in English really improve Hindi translation?', answer: 'Yes. Misspelled English words often get copied untranslated or mapped to the wrong meaning.' },
    ],
  }),
  buildGuide({
    slug: 'understanding-translation-context',
    title: 'Understanding Translation Context',
    category: 'translation',
    summary: 'Why register, culture, speaker relationship, domain, and surrounding sentences govern accurate translation.',
    intro: 'Words rarely live alone. Context supplies the missing information that lets a translator decide between polite vs casual, literal vs figurative, and technical vs everyday terms.',
    coreHeading: 'Five Layers of Translation Context',
    coreParagraphs: [
      'Whenever a single phrase looks odd in translation, check which context layer was missing.',
    ],
    keyPoints: [
      'Linguistic context: surrounding words and sentences.',
      'Audience/Register: friend, boss, teacher, customer, legal court.',
      'Domain: medicine, law, software, cooking, finance.',
      'Cultural context: idioms, festivals, units, humor.',
      'Medium: tiny mobile button vs full essay paragraph.',
    ],
    examples: [
      { label: 'Same English Word, Three Contexts', text: '"Right" → correct answer / right-hand direction / human right.' },
    ],
    practiceHeading: 'Supplying Context Clearly',
    practiceParagraphs: [
      'Always translate full sentences or short paragraphs rather than isolated one-word queries whenever exact tone matters.',
    ],
    tips: [
      'Verify domain-specific vocabulary with specialist references.',
    ],
    relatedToolSlugs: ['paragraph-translator', 'word-meaning-finder', 'language-detector'],
    faqs: [
      { question: 'Why is "you" tricky when translating from English to Hindi or French?', answer: 'English uses one word ("you") for everyone, while Hindi (तू/तुम/आप) and French (tu/vous) encode relationship and politeness.' },
    ],
  }),
  buildGuide({
    slug: 'translating-idioms-and-expressions',
    title: 'Translating Idioms and Expressions',
    category: 'translation',
    summary: 'Handle proverbs, metaphors, and cultural expressions without producing awkward word-for-word nonsense.',
    intro: 'Idioms capture cultural wisdom inside tight metaphors. Translating them literally confuses readers who do not share that exact metaphor.',
    coreHeading: 'Three Smart Strategies for Idioms',
    coreParagraphs: [
      'When you meet an idiom, choose the strategy that best preserves both clarity and flavor.',
    ],
    keyPoints: [
      'Equivalent Idiom: substitute a natural idiom in the target language with the same meaning.',
      'Paraphrase: explain the plain intended meaning clearly when no matching idiom exists.',
      'Cultural Note (educational texts): give the literal metaphor plus an explanation.',
    ],
    examples: [
      { label: 'Meaning Transfer', text: 'English: "Bite the bullet" → Plain meaning: "face a difficult task bravely."' },
    ],
    practiceHeading: 'Spotting Hidden Idioms in Machine Drafts',
    practiceParagraphs: [
      'Whenever a translated sentence suddenly mentions unexpected weather, animals, or food, suspect an idiom translated too literally!',
    ],
    tips: [
      'Check if a plain rewrite in the source language solves the translation cleanly.',
    ],
    relatedToolSlugs: ['sentence-rewriter', 'text-translator', 'vocabulary-builder'],
    faqs: [
      { question: 'Can machine translation always recognize regional idioms?', answer: 'Common idioms are often handled well, while rare or newly coined expressions frequently get translated too literally.' },
    ],
  }),
  buildGuide({
    slug: 'translation-limitations',
    title: 'Translation Limitations',
    category: 'translation',
    summary: 'An honest look at what automated and even human translation cannot perfectly capture across languages.',
    intro: 'Every honest language platform clearly states its limitations. Understanding where translation hits natural boundaries helps you use tools responsibly.',
    coreHeading: 'Real Boundaries to Keep in Mind',
    coreParagraphs: [
      'Some nuances exist uniquely inside a language’s history, sound play, or cultural rituals. Even skilled translators occasionally make thoughtful trade-offs.',
    ],
    keyPoints: [
      'Wordplay, puns, and rhymes rarely survive intact without creative rewriting.',
      'Low-resource languages and dialects have fewer digital training examples.',
      'Legal, medical, and certified documents must NOT rely purely on automated tools.',
      'Offline/unconfigured tools cannot perform live machine translation without a connected backend.',
    ],
    examples: [
      { label: 'Transparent Mode Notice', text: 'Honest tools clearly indicate whether output comes from an active server engine or is unavailable—never fake output.' },
    ],
    practiceHeading: 'Using Tools Responsibly',
    practiceParagraphs: [
      'Use automated tools as fast study companions and drafting aids while keeping human judgment in charge of critical decisions.',
    ],
    tips: [
      'Always double-check critical names, amounts, and negations manually.',
    ],
    relatedToolSlugs: ['text-translator', 'script-language-comparator', 'language-detector'],
    faqs: [
      { question: 'Is any translation tool guaranteed 100% error-free?', answer: 'No. No automated tool or universal service can guarantee perfection across all domains and contexts.' },
    ],
  }),
  buildGuide({
    slug: 'how-to-verify-translated-text',
    title: 'How to Verify Translated Text',
    category: 'translation',
    summary: 'A practical checklist to verify numbers, tone, formatting, back-translation accuracy, and script integrity.',
    intro: 'Even when you do not speak the target language fluently, a structured verification routine catches many major errors before you share a translation.',
    coreHeading: 'Six-Point Verification Checklist',
    coreParagraphs: [
      'For high-stakes publications, always have a fluent native reviewer confirm the final draft.',
    ],
    keyPoints: [
      'Check all numbers, currencies, units, phone numbers, and dates.',
      'Confirm proper nouns (people, places, brands) are spelled accurately.',
      'Check script integrity—zero question marks (`???`) or broken boxes (`□□`).',
      'Spot-check negations and obligations ("must", "must not", "optional").',
      'Perform a quick back-translation sanity check on key sentences.',
      'Check RTL direction and line height for Arabic, Urdu, or Devanagari scripts.',
    ],
    examples: [
      { label: 'Back-Translation Check', text: 'Source → Target → Back to Source. Major meaning shifts jump out immediately.' },
    ],
    practiceHeading: 'Comparing Source and Output Side by Side',
    practiceParagraphs: [
      'Compare word counts, paragraph counts, and bullet counts between original and translated versions to confirm nothing was accidentally skipped.',
    ],
    tips: [
      'Use the Script & Language Comparator to spot length shifts and character sets side-by-side.',
    ],
    relatedToolSlugs: ['script-language-comparator', 'word-counter', 'language-detector'],
    faqs: [
      { question: 'Is back-translation proof of a perfect translation?', answer: 'No. It is a helpful sanity check for major omissions, though a human fluent in both languages provides the true quality check.' },
    ],
  }),
];
