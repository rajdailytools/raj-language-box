import { GuideEntry, buildGuide } from './types';

export const PRO_AND_TECH_GUIDES: GuideEntry[] = [
  // I. Professional and Academic Language (13)
  buildGuide({
    slug: 'business-english',
    title: 'Business English',
    category: 'professional-academic',
    summary: 'Communicate clearly and diplomatically across emails, reports, negotiations, and global workplace teams.',
    intro: 'Business English prioritizes clarity, courtesy, action, and cultural sensitivity so ideas travel accurately across departments and borders.',
    coreHeading: 'Core Pillars of Business English',
    coreParagraphs: [
      'Replace wordy jargon with crisp verbs, transparent timelines, and respectful diplomacy.',
    ],
    keyPoints: [
      'Lead with your main takeaway or requested action.',
      'Use softening modals ("Could we explore...", "I would recommend...").',
      'Keep slides and status updates concise with bullets.',
      'Avoid slang and idioms unfamiliar to global teams.',
    ],
    examples: [
      { label: 'Diplomatic Disagreement', text: '"That sounds interesting. Have we also considered how it affects the Friday deadline?"' },
    ],
    practiceHeading: 'Daily Workplace Habit',
    practiceParagraphs: [
      'Draft one concise email or weekly update cleanly, trimming every unnecessary filler word before sending.',
    ],
    tips: [
      'Confirm verbal agreements in a short two-bullet summary email.',
    ],
    relatedToolSlugs: ['email-writing-helper', 'sentence-rewriter', 'word-counter'],
    faqs: [
      { question: 'Is Business English completely different from general English?', answer: 'No—it uses the same core grammar paired with focused workplace vocabulary and a polite, structured tone.' },
    ],
  }),
  buildGuide({
    slug: 'academic-english',
    title: 'Academic English',
    category: 'professional-academic',
    summary: 'Master objective tone, hedging language, citation flow, nominalization balance, and structured arguments.',
    intro: 'Academic English communicates research and reasoned analysis carefully—distinguishing proven facts from cautious interpretation.',
    coreHeading: 'Key Academic Conventions',
    coreParagraphs: [
      'Cautious hedging ("suggests," "appears to," "is associated with") signals intellectual honesty rather than weak writing.',
    ],
    keyPoints: [
      'Neutral objective tone without casual slang or emotional exaggeration.',
      'Clear signposting: "This section compares...", "In contrast...", "Consequently..."',
      'Support every claim with evidence, logic, or clear examples.',
      'Avoid copying passages directly—paraphrase carefully and cite sources.',
    ],
    examples: [
      { label: 'Hedging Upgrade', text: 'Overstated: "This proves all students hate tests." → Academic: "These results suggest many students experience test anxiety."' },
    ],
    practiceHeading: 'Checking Clarity Alongside Formality',
    practiceParagraphs: [
      'Balance advanced terminology with readable sentence length so complex arguments stay easy to follow.',
    ],
    tips: [
      'Use Text Paraphraser responsibly for phrasing ideas clearly in your own words.',
    ],
    relatedToolSlugs: ['essay-writing-helper', 'text-paraphraser', 'reading-level-checker'],
    faqs: [
      { question: 'Can I use "I" in academic essays?', answer: 'Follow your institution’s style guide—many modern disciplines allow restrained first-person ("I argue") while traditional lab reports stay impersonal.' },
    ],
  }),
  buildGuide({
    slug: 'english-for-interviews',
    title: 'English for Interviews',
    category: 'professional-academic',
    summary: 'Structure crisp interview answers with the STAR method, polite clarifying phrases, and calm speaking pace.',
    intro: 'Clear structured English lets your real skills shine under interview pressure without rambling or searching wildly for words.',
    coreHeading: 'The STAR Storytelling Framework',
    coreParagraphs: [
      'Behavioral interview questions become effortless when mapped onto four quick beats.',
    ],
    keyPoints: [
      'Situation: brief 1-sentence context.',
      'Task: what goal or problem you faced.',
      'Action: specific steps YOU took (use active verbs!).',
      'Result: honest concrete outcome or lesson learned.',
    ],
    examples: [
      { label: 'Buying a Calm Pause', text: '"That is a thoughtful question. Let me take a moment to structure a clear example."' },
    ],
    practiceHeading: 'Rehearsing Aloud Before Interview Day',
    practiceParagraphs: [
      'Practice speaking 60-to-90-second answers aloud using a timer—hearing your own rhythm trims rambling fillers immediately.',
    ],
    tips: [
      'Keep answers honest and specific; never memorize stiff scripts word-for-word.',
    ],
    relatedToolSlugs: ['english-speaking-practice-planner', 'daily-speaking-topics', 'conversation-practice-prompts'],
    faqs: [
      { question: 'What if I don’t understand an interviewer’s question?', answer: 'Ask calmly: "Could you please rephrase that question slightly?"—it signals professionalism and active listening.' },
    ],
  }),
  buildGuide({
    slug: 'english-for-competitive-exams',
    title: 'English for Competitive Exams',
    category: 'professional-academic',
    summary: 'Sharpen reading comprehension, error spotting, vocabulary precision, cloze tests, and time management.',
    intro: 'Competitive verbal sections reward systematic accuracy: spotting grammar traps quickly, reading for structure, and managing time wisely.',
    coreHeading: 'High-Return Exam Focus Areas',
    coreParagraphs: [
      'Consistent micro-practice beats cramming obscure word lists the night before an exam.',
    ],
    keyPoints: [
      'Error spotting: check subject-verb agreement, prepositions, tense, and articles first.',
      'Reading comprehension: scan topic sentences and question keywords before rereading details.',
      'Vocabulary: prioritize roots, prefixes, synonyms, antonyms, and idioms.',
      'Elimination strategy: cross out obviously extreme or off-topic choices first.',
    ],
    examples: [
      { label: 'Fast Elimination Cue', text: 'Options using absolute words ("always," "never," "only") are often traps unless the passage explicitly states them.' },
    ],
    practiceHeading: 'Error-Log Habit',
    practiceParagraphs: [
      'After every quiz, note WHY the wrong option tempted you—recognizing your own error patterns lifts scores rapidly.',
    ],
    tips: [
      'Combine Grammar Quiz, Vocabulary Quiz, and Reading Comprehension Practice weekly.',
    ],
    relatedToolSlugs: ['grammar-quiz', 'english-vocabulary-quiz', 'reading-comprehension-practice'],
    faqs: [
      { question: 'How fast should I read exam passages?', answer: 'Aim for steady comprehension rather than panicked skimming—reading slightly calmly saves rereading time.' },
    ],
  }),
  buildGuide({
    slug: 'english-for-presentations',
    title: 'English for Presentations',
    category: 'professional-academic',
    summary: 'Guide audiences smoothly with clear signposting, calm pacing, concise slide language, and Q&A phrasing.',
    intro: 'Strong presenters use short sentences, deliberate pauses, and clear transitions so audiences never get lost.',
    coreHeading: 'Essential Signposting Phrases',
    coreParagraphs: [
      'Signposts tell listeners exactly where you are inside the talk—just like section headings on a page.',
    ],
    keyPoints: [
      'Opening: "Today I will walk through three key points."',
      'Transition: "Moving on to our second takeaway..."',
      'Visual cue: "As shown in the chart on the left..."',
      'Closing: "To summarize, our main next step is..."',
    ],
    examples: [
      { label: 'Q&A Bridge', text: '"Thank you for asking. Let me address that directly—and follow up by email if you need the full figures."' },
    ],
    practiceHeading: 'Time Your Opening & Closing',
    practiceParagraphs: [
      'Calculate reading/speaking time accurately so you finish calmly with room for questions instead of rushing your conclusion.',
    ],
    tips: [
      'Pause silently for 2 seconds between major slides—it projects poise and gives listeners time to absorb.',
    ],
    relatedToolSlugs: ['reading-time-calculator', 'daily-speaking-topics', 'pronunciation-practice-tool'],
    faqs: [
      { question: 'Should I write full paragraphs on slides?', answer: 'No—keep slides visual with brief scannable phrases and speak the fuller explanation naturally.' },
    ],
  }),
  buildGuide({
    slug: 'english-for-meetings',
    title: 'English for Meetings',
    category: 'professional-academic',
    summary: 'Speak up politely in meetings: sharing opinions, interrupting respectfully, clarifying points, and confirming actions.',
    intro: 'Even fluent readers sometimes stay quiet in fast group meetings. Having five smooth phrases ready makes jumping in effortless.',
    coreHeading: 'High-Utility Meeting Phrases',
    coreParagraphs: [
      'Keep meeting contributions concise: state your point, give one reason, and invite discussion.',
    ],
    keyPoints: [
      'Entering politely: "May I add a quick point here?"',
      'Clarifying: "Just to make sure we are aligned, do you mean...?"',
      'Agreeing & building: "I agree with that, and we could also..."',
      'Wrapping up: "So Aman handles the draft by Thursday, correct?"',
    ],
    examples: [
      { label: 'Redirecting Gently', text: '"That’s useful context—let’s note it down and return to today’s main decision."' },
    ],
    practiceHeading: 'Post-Meeting Summary Habit',
    practiceParagraphs: [
      'Jot 3 clear action items right after the call using exact owner names and due dates.',
    ],
    tips: [
      'Practice speaking your main update aloud once before joining the meeting.',
    ],
    relatedToolSlugs: ['conversation-practice-prompts', 'email-writing-helper', 'dialogue-practice-generator'],
    faqs: [
      { question: 'How do I politely interrupt a fast speaker?', answer: 'Wait for a brief breath and say calmly, "Excuse me, could I jump in quickly on that point?"' },
    ],
  }),
  buildGuide({
    slug: 'english-for-customer-support',
    title: 'English for Customer Support',
    category: 'professional-academic',
    summary: 'De-escalate issues empathetically, explain steps clearly, and close support messages positively.',
    intro: 'Great support language balances genuine empathy with crisp, easy-to-follow instructions that solve the customer’s issue fast.',
    coreHeading: 'The Empathize–Explain–Resolve Flow',
    coreParagraphs: [
      'Acknowledge frustration sincerely before jumping straight to troubleshooting steps.',
    ],
    keyPoints: [
      'Empathy: "I understand how frustrating that delay must be."',
      'Positive framing: say what you CAN do rather than flatly refusing.',
      'Numbered simple steps instead of dense tech jargon.',
      'Clear closing: "Please let me know if this resolves the issue."',
    ],
    examples: [
      { label: 'Positive Reframing', text: 'Avoid: "You forgot to attach the file." · Better: "Could you please attach the file so we can review it right away?"' },
    ],
    practiceHeading: 'Tone Check Before Sending',
    practiceParagraphs: [
      'Check punctuation and wording so messages sound warm, calm, and patient—never defensive or robotic.',
    ],
    tips: [
      'Keep paragraphs short for customers reading on small phone screens.',
    ],
    relatedToolSlugs: ['email-writing-helper', 'sentence-rewriter', 'spelling-checker'],
    faqs: [
      { question: 'Should support emails use slang or overly formal legal phrasing?', answer: 'Neither—warm, respectful plain English builds the highest customer trust.' },
    ],
  }),
  buildGuide({
    slug: 'english-for-travel',
    title: 'English for Travel',
    category: 'professional-academic',
    summary: 'Practical polite phrases for airports, hotels, dining, directions, shopping, and unexpected travel changes.',
    intro: 'A compact bank of polite everyday travel phrases handles almost every international airport, hotel desk, and café smoothly.',
    coreHeading: 'Essential Travel Scenarios',
    coreParagraphs: [
      'Pairing "Excuse me," "Could you," and "Thank you" makes interactions warmer anywhere you travel.',
    ],
    keyPoints: [
      'Airport/Transit: "Where is Gate 12?", "Does this train stop at Central Station?"',
      'Hotel: "I have a reservation under...", "Could we check out an hour later?"',
      'Dining: "Could I see the menu?", "Does this contain nuts?"',
      'Help: "Could you write that address down for me, please?"',
    ],
    examples: [
      { label: 'Polite Question Frame', text: '"Excuse me, could you tell me how to get to the nearest metro station?"' },
    ],
    practiceHeading: 'Listening for Numbers & Directions',
    practiceParagraphs: [
      'Practice repeating platform numbers, times, and prices aloud to verify accuracy immediately.',
    ],
    tips: [
      'Keep saved polite travel phrases offline inside Vocabulary Builder.',
    ],
    relatedToolSlugs: ['dialogue-practice-generator', 'conversation-practice-prompts', 'text-to-speech-reader'],
    faqs: [
      { question: 'What is the single most useful phrase when traveling?', answer: '"Excuse me, could you speak a little more slowly, please?"' },
    ],
  }),
  buildGuide({
    slug: 'professional-email-communication',
    title: 'Professional Email Communication',
    category: 'professional-academic',
    summary: 'Handle cold outreach, follow-ups, deadline requests, apologies, and thank-you notes with polish.',
    intro: 'Clear, courteous email communication shapes how colleagues and clients perceive your reliability every day.',
    coreHeading: 'Handling Tricky Email Situations',
    coreParagraphs: [
      'Focus on clarity, ownership, and respectful next steps—especially when delivering delays or following up quietly.',
    ],
    keyPoints: [
      'Follow-up: "Following up gently on my previous note regarding..."',
      'Delay apology: apologize briefly, give the updated realistic date, thank them for patience.',
      'Declining politely: appreciate the offer, state unavailability clearly, suggest an alternative if helpful.',
      'Always use clear subject lines reflecting the current thread topic.',
    ],
    examples: [
      { label: 'Polite Follow-Up', text: '"I hope your week is going well. Just checking in on the proposal shared Monday—let me know if any details need clarification."' },
    ],
    practiceHeading: 'Proofreading Attachments & Tone',
    practiceParagraphs: [
      'Run every important message through Email Writing Helper and a quick spelling/punctuation check before sending.',
    ],
    tips: [
      'Reply calmly after a short pause if an email feels tense.',
    ],
    relatedToolSlugs: ['email-writing-helper', 'english-grammar-checker', 'punctuation-checker'],
    faqs: [
      { question: 'Is "Please find attached" outdated?', answer: 'It is still understood, though plain wording like "I have attached the report" reads cleaner and more natural.' },
    ],
  }),
  buildGuide({
    slug: 'resume-and-cover-letter-language',
    title: 'Resume and Cover Letter Language',
    category: 'professional-academic',
    summary: 'Use strong action verbs, honest measurable wording, concise bullet points, and tailored cover letter intros.',
    intro: 'Recruiters scan resumes rapidly. Active verbs and crisp parallel formatting instantly spotlight your real strengths without fluff.',
    coreHeading: 'Action Verbs & Bullet Craft',
    coreParagraphs: [
      'Start every bullet with a clear action verb (present tense for current roles, past tense for previous roles) and drop unnecessary "I" pronouns on resumes.',
    ],
    keyPoints: [
      'Strong verbs: designed, organized, improved, analyzed, built, coordinated, resolved.',
      'Replace vague claims ("hardworking team player") with specific actions.',
      'Keep cover letters to 3–4 crisp paragraphs explaining genuine fit.',
      'Check spelling, spacing, and tense consistency rigorously.',
    ],
    examples: [
      { label: 'Resume Bullet Upgrade', text: 'Weak: "Responsible for emails." · Better: "Drafted and reviewed weekly client status emails accurately."' },
    ],
    practiceHeading: 'Zero-Typo Final Pass',
    practiceParagraphs: [
      'Read both resume and cover letter aloud word-by-word and verify your email address, dates, and company spelling twice.',
    ],
    tips: [
      'Keep tense consistent across each role section.',
    ],
    relatedToolSlugs: ['spelling-checker', 'english-grammar-checker', 'word-counter'],
    faqs: [
      { question: 'Should I use buzzwords on my resume?', answer: 'No—clear concrete skills and honest actions impress hiring managers far more than generic adjectives.' },
    ],
  }),
  buildGuide({
    slug: 'ielts-english-preparation-basics',
    title: 'IELTS English Preparation Basics',
    category: 'professional-academic',
    summary: 'Understand IELTS Listening, Reading, Writing, and Speaking fundamentals and balanced daily preparation.',
    intro: 'IELTS evaluates practical English ability across four balanced sections: Listening, Reading, Writing, and Speaking. Steady skill building outperforms last-minute memorizing.',
    coreHeading: 'Overview of the Four IELTS Sections',
    coreParagraphs: [
      'Always practice under realistic time limits once you understand each task type.',
    ],
    keyPoints: [
      'Listening: practice predicting word types and watching spelling/plurals.',
      'Reading: learn skimming (gist), scanning (specific facts), and paraphrasing recognition.',
      'Writing: Task 1 (clear summary/letter) + Task 2 (structured 250+ word essay with clear thesis).',
      'Speaking: aim for natural coherent answers with examples—not memorized robotic scripts.',
    ],
    examples: [
      { label: 'Speaking Extension', text: 'Short: "Yes, I like reading." · Extended: "Yes, I read daily before sleep because it helps me unwind and pick up natural phrasing."' },
    ],
    practiceHeading: 'Honest Preparation Mindset',
    practiceParagraphs: [
      'RajLanguageBox tools are general practice utilities—pair them with official IELTS sample tests for authentic scoring standards.',
    ],
    tips: [
      'Check word counts regularly so essays comfortably meet minimum length requirements.',
    ],
    relatedToolSlugs: ['essay-writing-helper', 'word-counter', 'daily-speaking-topics'],
    faqs: [
      { question: 'Is British or American English required on IELTS?', answer: 'Either is accepted—just remain consistent in your spelling within each task.' },
    ],
  }),
  buildGuide({
    slug: 'toefl-preparation-basics',
    title: 'TOEFL Preparation Basics',
    category: 'professional-academic',
    summary: 'Core overview of TOEFL iBT academic English skills: note-taking, integrated tasks, vocabulary, and structured responses.',
    intro: 'TOEFL focuses heavily on academic university English—combining reading, listening, speaking, and writing smoothly through integrated tasks.',
    coreHeading: 'High-Leverage TOEFL Habits',
    coreParagraphs: [
      'Clean note-taking bridges listening and reading into confident spoken and written responses.',
    ],
    keyPoints: [
      'Develop fast shorthand symbols for notes (→ leads to, ↑ increase, ≠ different).',
      'Practice summarizing reading + lecture contrasts concisely.',
      'Build academic vocabulary and smooth transition words.',
      'Speak clearly into a microphone at steady volume and pace.',
    ],
    examples: [
      { label: 'Integrated Summary Frame', text: '"The reading argues that..., whereas the lecture challenges this point by explaining..."' },
    ],
    practiceHeading: 'Building Stamina',
    practiceParagraphs: [
      'Read academic paragraphs weekly and summarize each in two original spoken sentences without glancing back at the text.',
    ],
    tips: [
      'Use official ETS practice materials alongside daily vocabulary and writing tools.',
    ],
    relatedToolSlugs: ['reading-comprehension-practice', 'text-paraphraser', 'essay-writing-helper'],
    faqs: [
      { question: 'Does TOEFL penalize spelling typos?', answer: 'Occasional minor typos rarely hurt severely, while frequent errors that obscure clarity reduce writing scores.' },
    ],
  }),
  buildGuide({
    slug: 'pte-english-preparation-basics',
    title: 'PTE English Preparation Basics',
    category: 'professional-academic',
    summary: 'Understand PTE Academic basics: crisp pronunciation clarity, steady speaking fluency, typing accuracy, and time pacing.',
    intro: 'PTE Academic assesses integrated English skills via computer-scored speaking, writing, reading, and listening tasks—rewarding clear pacing, crisp enunciation, and clean grammar.',
    coreHeading: 'Practical PTE Focus Areas',
    coreParagraphs: [
      'Maintain a natural steady rhythm during speaking tasks—long unnatural hesitations hurt fluency much more than keeping calm momentum.',
    ],
    keyPoints: [
      'Read Aloud: pronounce key words cleanly with natural grouping and punctuation pauses.',
      'Repeat Sentence: focus on capturing short phrase chunks rather than panicking over every letter.',
      'Essay & Summarize: clear structure, zero spelling typos, strict word-count compliance.',
      'Check exact capitalization and punctuation on typed answers.',
    ],
    examples: [
      { label: 'Single-Sentence Summary Check', text: 'Keep summaries concise, grammatically complete, and strictly within the required word range.' },
    ],
    practiceHeading: 'Mic & Typing Comfort',
    practiceParagraphs: [
      'Practice typing clean drafts quickly and reading paragraphs into Speech-to-Text tools to check clarity of enunciation.',
    ],
    tips: [
      'Always verify your response meets official word limits using Word Counter.',
    ],
    relatedToolSlugs: ['speech-to-text-converter', 'word-counter', 'english-grammar-checker'],
    faqs: [
      { question: 'Do I need to speak very fast on PTE?', answer: 'No—speak at a natural, clear, steady pace with proper phrasing pauses.' },
    ],
  }),

  // J. Digital Language Technology (15)
  buildGuide({
    slug: 'natural-language-processing-explained',
    title: 'Natural Language Processing Explained',
    category: 'language-tech',
    summary: 'How computers break down, understand, classify, and generate human language across search, spellcheck, and translation.',
    intro: 'Natural Language Processing (NLP) sits at the intersection of linguistics and computer science—enabling software to read text, detect languages, check grammar, transcribe speech, and translate meaning.',
    coreHeading: 'Core Building Blocks of NLP',
    coreParagraphs: [
      'Human language is full of ambiguity, slang, and context. NLP turns raw strings of characters into structured representations computers can reason over.',
    ],
    keyPoints: [
      'Tokenization: splitting sentences into words or subword units.',
      'Part-of-speech tagging & parsing: mapping grammar relationships.',
      'Embeddings: representing word meanings as mathematical vectors.',
      'Real-world apps: search engines, translation, TTS/STT, spam filters, summaries.',
    ],
    examples: [
      { label: 'Ambiguity Challenge', text: '"I saw the student with binoculars." — Who holds the binoculars? Context decides.' },
    ],
    practiceHeading: 'NLP in Everyday Tools',
    practiceParagraphs: [
      'Even lightweight local utilities—like syllable estimators, script detectors, and word frequency counters—apply classic NLP fundamentals right inside your browser.',
    ],
    tips: [
      'Inspect Character Counter and Word Frequency Counter to see tokenization in action.',
    ],
    relatedToolSlugs: ['language-detector', 'word-frequency-counter', 'reading-level-checker'],
    faqs: [
      { question: 'Is NLP the same as AI?', answer: 'NLP is a specialized branch of AI and linguistics focused specifically on human language data.' },
    ],
  }),
  buildGuide({
    slug: 'machine-learning-in-language-technology',
    title: 'Machine Learning in Language Technology',
    category: 'language-tech',
    summary: 'Learn how statistical patterns and neural networks learn grammar, spelling, translation, and speech from data.',
    intro: 'Instead of hand-coding millions of fragile if-else grammar rules, machine learning lets language models learn real usage patterns directly from vast text and audio examples.',
    coreHeading: 'Rules vs Learned Models',
    coreParagraphs: [
      'Modern tools often blend both worlds: deterministic rules handle exact counts, formatting, and Unicode encoding, while learned models handle fuzzy context and natural phrasing.',
    ],
    keyPoints: [
      'Supervised learning: training on labeled pairs (e.g., sentence → translation).',
      'Self-supervised learning: predicting missing/next words to absorb grammar patterns.',
      'Limitations: data bias, hallucinations on obscure facts, and lower accuracy on low-resource languages.',
    ],
    examples: [
      { label: 'Hybrid Strength', text: 'A rule engine counts exact characters flawlessly; a neural model translates nuanced sentences flexibly.' },
    ],
    practiceHeading: 'Critical Thinking With Outputs',
    practiceParagraphs: [
      'Always remember statistical probability is not guaranteed truth—human verification matters for facts, citations, and official translations.',
    ],
    tips: [
      'Notice when a tool clearly labels Rule-Based Mode vs Server Mode.',
    ],
    relatedToolSlugs: ['english-grammar-checker', 'text-translator', 'language-detector'],
    faqs: [
      { question: 'Why do language models sometimes struggle with rare dialects?', answer: 'Because far fewer digital written training examples exist for low-resource languages and spoken dialects.' },
    ],
  }),
  buildGuide({
    slug: 'ai-translation-explained',
    title: 'AI Translation Explained',
    category: 'language-tech',
    summary: 'How modern transformer-based AI translators handle context—and why human review remains essential.',
    intro: 'AI translation uses deep neural networks (transformers) with attention mechanisms to weigh every word in a sentence relative to every other word before generating target text.',
    coreHeading: 'How Attention Improves Translation',
    coreParagraphs: [
      'Attention lets the model link a pronoun at the end of a long sentence straight back to the exact noun at the beginning, handling gender and word-order reordering much more naturally.',
    ],
    keyPoints: [
      'Processes full sentences and paragraphs instead of tiny isolated n-grams.',
      'Captures natural target-language order (SVO ↔ SOV).',
      'Still needs human post-editing for legal, medical, literary, or brand-sensitive copy.',
    ],
    examples: [
      { label: 'Long-Range Agreement', text: 'Properly keeps adjective endings aligned with nouns even across descriptive clauses.' },
    ],
    practiceHeading: 'Privacy & API Best Practices',
    practiceParagraphs: [
      'Never paste confidential passwords or sensitive private records into public translation endpoints. Responsible apps keep API keys strictly on the backend server.',
    ],
    tips: [
      'Verify tone, names, numbers, and negations on every important AI-assisted translation.',
    ],
    relatedToolSlugs: ['text-translator', 'paragraph-translator', 'sentence-translator'],
    faqs: [
      { question: 'Can AI translation replace certified human translators completely?', answer: 'No—especially not for legal, medical, literary, or culturally sensitive high-stakes work.' },
    ],
  }),
  buildGuide({
    slug: 'text-to-speech-technology',
    title: 'Text-to-Speech Technology',
    category: 'language-tech',
    summary: 'How Text-to-Speech (TTS) converts written text into spoken audio for accessibility, proofreading, and language practice.',
    intro: 'Text-to-Speech (TTS) synthesizes natural spoken audio directly from digital text, supporting language learners, accessibility readers, and writers proofreading drafts aloud.',
    coreHeading: 'Inside the TTS Pipeline',
    coreParagraphs: [
      'First the engine normalizes text (turning "Dr." into "Doctor" and "2026" into spoken words), then maps words to phonetic sounds and pitch contours before generating the audio waveform.',
    ],
    keyPoints: [
      'Uses built-in browser Web Speech Synthesis (`window.speechSynthesis`) when offline/local.',
      'Voice quality and available languages depend on your OS and browser.',
      'Rate & pitch controls let learners slow speech for clear syllable study.',
    ],
    examples: [
      { label: 'Text Normalization', text: '"$12.50" → spoken naturally as "twelve dollars and fifty cents."' },
    ],
    practiceHeading: 'Proofreading With Your Ears',
    practiceParagraphs: [
      'Paste any draft into the Text-to-Speech Reader and listen—missing words and awkward punctuation stand out immediately.',
    ],
    tips: [
      'Use clean punctuation so TTS inserts natural breathing pauses.',
    ],
    relatedToolSlugs: ['text-to-speech-reader', 'pronunciation-practice-tool'],
    faqs: [
      { question: 'Why do available TTS voices vary between devices?', answer: 'Browsers pull speech voices provided by your operating system (Windows, macOS, Android, iOS, Chrome).' },
    ],
  }),
  buildGuide({
    slug: 'speech-to-text-technology',
    title: 'Speech-to-Text Technology',
    category: 'language-tech',
    summary: 'How Automatic Speech Recognition (ASR) turns spoken audio into readable text and supports speaking practice.',
    intro: 'Speech-to-Text (Automatic Speech Recognition) analyzes microphone sound waves to transcribe spoken words into live editable text.',
    coreHeading: 'How ASR Decodes Speech',
    coreParagraphs: [
      'Acoustic models map audio frequencies into phonemes; language models pick the most likely spelled phrase using context ("recognize speech" vs "wreck a nice beach").',
    ],
    keyPoints: [
      'Sensitive to microphone clarity, background noise, and speaking pace.',
      'Select the exact language/locale (e.g., `en-IN`, `en-US`, `hi-IN`) for best accuracy.',
      'Always proofread transcripts—especially proper nouns, acronyms, and homophones.',
    ],
    examples: [
      { label: 'Browser Support Note', text: 'Uses the Web Speech Recognition API where supported (primarily Chrome/Edge desktop and mobile).' },
    ],
    practiceHeading: 'Using STT for Pronunciation Checks',
    practiceParagraphs: [
      'Read a short target sentence aloud. If a word transcribes oddly repeatedly, replay it via TTS and adjust vowel length or word stress.',
    ],
    tips: [
      'Speak clearly in a quiet room at a natural steady volume.',
    ],
    relatedToolSlugs: ['speech-to-text-converter', 'pronunciation-practice-tool'],
    faqs: [
      { question: 'Does Speech-to-Text record and store my voice on RajLanguageBox?', answer: 'No. RajLanguageBox does not store audio recordings in any database; recognition depends on your browser’s speech engine.' },
    ],
  }),
  buildGuide({
    slug: 'optical-character-recognition',
    title: 'Optical Character Recognition',
    category: 'language-tech',
    summary: 'Understand how OCR extracts selectable digital text from scanned PDFs, books, signs, and photos.',
    intro: 'Optical Character Recognition (OCR) bridges paper and digital text by detecting printed or handwritten character shapes inside images and converting them to editable Unicode.',
    coreHeading: 'Why Script Complexity Impacts OCR',
    coreParagraphs: [
      'Clean high-contrast printed English scans nearly effortlessly, while decorative calligraphy, curved Nastaliq Urdu, or blurry photos pose harder challenges.',
    ],
    keyPoints: [
      'Preprocessing straightens skewed images and boosts contrast.',
      'Layout detection separates columns, tables, and headers.',
      'Always proofread OCR output for look-alike swaps (`rn` vs `m`, `0` vs `O`, `1` vs `l`).',
    ],
    examples: [
      { label: 'Classic OCR Swap', text: '"clear" occasionally scans as "dear" on smudged photocopies.' },
    ],
    practiceHeading: 'Cleaning OCR Text Before Translating',
    practiceParagraphs: [
      'Fix broken line wraps and stray punctuation in OCR text before passing it to a translator or readability checker.',
    ],
    tips: [
      'Capture photos straight-on with even lighting for far sharper extraction.',
    ],
    relatedToolSlugs: ['spelling-checker', 'punctuation-checker', 'text-case-converter'],
    faqs: [
      { question: 'Does OCR preserve original text meaning automatically?', answer: 'OCR only recognizes visual characters—you still need a separate step to spellcheck, verify, or translate.' },
    ],
  }),
  buildGuide({
    slug: 'language-detection',
    title: 'Language Detection',
    category: 'language-tech',
    summary: 'Learn how software identifies a passage’s language and writing script using Unicode ranges and n-gram statistics.',
    intro: 'Language detection lets platforms route text automatically to the right font, spellchecker, direction (`ltr`/`rtl`), or translation pair.',
    coreHeading: 'Script Detection vs Language Identification',
    coreParagraphs: [
      'Unicode blocks instantly separate Devanagari, Arabic, Tamil, Cyrillic, and Hanzi—yet distinguishing French from Spanish or Hindi from Marathi requires vocabulary and character n-gram analysis.',
    ],
    keyPoints: [
      'Unicode block ranges accurately detect non-Latin scripts even on a single word.',
      'Latin-script languages need roughly 5–10 words of stopword/n-gram evidence.',
      'Short ambiguous words ("no," "in," "plan") exist in multiple languages simultaneously.',
    ],
    examples: [
      { label: 'Same Script Example', text: '"Bonjour, comment ça va ?" → Latin script, French stopwords.' },
    ],
    practiceHeading: 'Honest Confidence Reporting',
    practiceParagraphs: [
      'Responsible detectors avoid displaying invented percentage scores when relying purely on lightweight local rules.',
    ],
    tips: [
      'Provide a complete sentence when testing closely related languages.',
    ],
    relatedToolSlugs: ['language-detector', 'script-language-comparator'],
    faqs: [
      { question: 'Why did a 2-word input return an uncertain language?', answer: 'Short snippets often lack enough distinctive vocabulary or grammar markers to differentiate closely related languages.' },
    ],
  }),
  buildGuide({
    slug: 'unicode-and-character-encoding',
    title: 'Unicode and Character Encoding',
    category: 'language-tech',
    summary: 'How Unicode assigns unique code points to world scripts, symbols, and emojis so text never breaks across devices.',
    intro: 'Before Unicode, conflicting regional encodings caused infamous garbled "mojibake" text whenever documents crossed borders. Unicode solved that by assigning every character one universal number.',
    coreHeading: 'Code Points, Glyphs, and Grapheme Clusters',
    coreParagraphs: [
      'One visible letter on screen—such as a Hindi consonant + matra or a family emoji—can combine multiple underlying Unicode code points!',
    ],
    keyPoints: [
      'ASCII covers only basic English letters, digits, and punctuation (128 chars).',
      'Unicode covers 150,000+ characters spanning global living and historic scripts.',
      'Devanagari `हि` = `ह` (U+0939) + `ि` (U+093F).',
    ],
    examples: [
      { label: 'Character Counting Surprise', text: 'Bytes, UTF-16 code units, and human-perceived characters can differ sharply for Hindi, Arabic, and emojis.' },
    ],
    practiceHeading: 'Why Developers Must Care',
    practiceParagraphs: [
      'Always use Unicode-safe string slicing and proper fonts so combined vowel marks or emojis never split awkwardly.',
    ],
    tips: [
      'Inspect Unicode code points & UTF-8 byte counts directly in Multi-Language Text Converter.',
    ],
    relatedToolSlugs: ['multi-language-text-converter', 'character-counter', 'script-language-comparator'],
    faqs: [
      { question: 'What causes garbled characters like "à¤¨à¤®à¤¸à¥à¤¤à¥‡"?', answer: 'That is mojibake—valid UTF-8 bytes mistakenly decoded as an older single-byte encoding like Latin-1.' },
    ],
  }),
  buildGuide({
    slug: 'utf-8-explained',
    title: 'UTF-8 Explained',
    category: 'language-tech',
    summary: 'Understand why UTF-8 powers nearly the entire web with backward-compatible variable-length byte encoding.',
    intro: 'UTF-8 is the dominant encoding for websites, APIs, JSON, and databases—storing basic ASCII in 1 byte while encoding every other Unicode script cleanly in 2 to 4 bytes.',
    coreHeading: 'Variable-Byte Efficiency',
    coreParagraphs: [
      'UTF-8 stays 100% compatible with classic ASCII while supporting every living writing system on Earth without shifting modes.',
    ],
    keyPoints: [
      'ASCII (A–Z, 0–9): 1 byte per character.',
      'Latin accents, Cyrillic, Greek, Arabic: typically 2 bytes.',
      'Devanagari, Tamil, CJK characters: typically 3 bytes.',
      'Emojis and rare historic scripts: 4 bytes.',
    ],
    examples: [
      { label: 'Byte Size Comparison', text: '"Hello" = 5 chars / 5 UTF-8 bytes · "नमस्ते" = 6 code points / 18 UTF-8 bytes.' },
    ],
    practiceHeading: 'Practical Web Checklist',
    practiceParagraphs: [
      'Include `<meta charset="UTF-8" />` right at the top of `<head>`, serve `charset=utf-8` HTTP headers, and save source files cleanly as UTF-8.',
    ],
    tips: [
      'Check exact UTF-8 byte length whenever sending text to APIs or SMS gateways with strict byte limits.',
    ],
    relatedToolSlugs: ['multi-language-text-converter', 'character-counter'],
    faqs: [
      { question: 'Is UTF-8 better than legacy non-Unicode fonts for Hindi?', answer: 'Yes—legacy fonts break copy/paste, search engines, and accessibility; UTF-8 works everywhere natively.' },
    ],
  }),
  buildGuide({
    slug: 'transliteration-technology',
    title: 'Transliteration Technology',
    category: 'language-tech',
    summary: 'How phonetic mapping tables and sequence models convert typed Latin keys into native Indic, Arabic, or Japanese scripts.',
    intro: 'Transliteration engines let millions of users type familiar A–Z letters ("namaste") and convert them seamlessly into native script ("नमस्ते") or vice versa.',
    coreHeading: 'Rule Tables vs Predictive Transliteration',
    coreParagraphs: [
      'Strict rule tables (like IAST ↔ Devanagari) are lossless and reversible; predictive IMEs guess ambiguous casual spellings ("m" vs "n") from vocabulary context.',
    ],
    keyPoints: [
      'Rule-based: deterministic and accurate for standard romanization inputs.',
      'Statistical/Neural IME: handles informal mobile typing smoothly.',
      'Remember: transliteration maps sound/script—NOT meaning.',
    ],
    examples: [
      { label: 'Reversible Precision', text: 'Standardized romanization marks vowel length (`ā` vs `a`) so back-conversion stays exact.' },
    ],
    practiceHeading: 'Testing Input Edge Cases',
    practiceParagraphs: [
      'Always test conjuncts, vowel-less stops, and nasal marks (`ं` / `ँ`) when validating transliteration outputs.',
    ],
    tips: [
      'Label transliteration features clearly so users never mistake them for full translation.',
    ],
    relatedToolSlugs: ['multi-language-text-converter', 'script-language-comparator'],
    faqs: [
      { question: 'Can transliteration work without an internet connection?', answer: 'Deterministic rule-based transliteration runs instantly 100% locally in the browser.' },
    ],
  }),
  buildGuide({
    slug: 'spell-checking-technology',
    title: 'Spell Checking Technology',
    category: 'language-tech',
    summary: 'Learn how dictionary lookups, edit distance (Levenshtein), phonetic similarity, and context checks catch typos.',
    intro: 'Spellcheckers compare every word token against trusted lexicons and suggest the closest valid corrections mathematically.',
    coreHeading: 'Under the Hood of Spell Checkers',
    coreParagraphs: [
      'Edit distance counts the minimum insertions, deletions, or swaps needed to turn a typo into a real dictionary word.',
    ],
    keyPoints: [
      'Edit distance = 1 catches "recieve" → "receive" or "teh" → "the."',
      'Phonetic hashing matches sound-alike typos ("fone" → "phone").',
      'Limitation: valid wrong words ("there" instead of "their") slip past pure dictionary checkers.',
    ],
    examples: [
      { label: 'Substitution Cost', text: '"speling" → insert "l" (edit distance 1) → "spelling."' },
    ],
    practiceHeading: 'Combining Automated & Human Checks',
    practiceParagraphs: [
      'Always scan names, acronyms, and homophones yourself even after a clean spellcheck pass.',
    ],
    tips: [
      'Try Spelling Checker to review flagged typos with instant suggested fixes.',
    ],
    relatedToolSlugs: ['spelling-checker', 'english-grammar-checker'],
    faqs: [
      { question: 'Why do spellcheckers miss "from" when I meant "form"?', answer: 'Both are genuine English words; catching real-word swaps requires contextual grammar checking.' },
    ],
  }),
  buildGuide({
    slug: 'grammar-checking-technology',
    title: 'Grammar Checking Technology',
    category: 'language-tech',
    summary: 'Compare rule-based grammar patterns with modern contextual neural grammar checkers honestly.',
    intro: 'Grammar checking moves beyond lone words to examine agreement, articles, tense consistency, punctuation spacing, and sentence flow.',
    coreHeading: 'Two Core Approaches',
    coreParagraphs: [
      'Rule-based engines run instantaneously offline and explain exact textbook rules transparently; contextual neural engines catch nuanced multi-clause phrasing.',
    ],
    keyPoints: [
      'Rule-based: deterministic patterns for repeated words, "a/an," spacing, and common agreement slips.',
      'Contextual ML: considers entire paragraphs to spot tense shifts or awkward idioms.',
      'No checker replaces writer judgment on intended tone or style.',
    ],
    examples: [
      { label: 'Transparent Mode Label', text: 'Check whether a tool is in Local Rule-Based Mode or Server Engine Mode before relying on subtle style edits.' },
    ],
    practiceHeading: 'Learning From Every Flag',
    practiceParagraphs: [
      'Read each brief rule explanation instead of blindly clicking Fix All—that turns every proofread into real grammar growth.',
    ],
    tips: [
      'Keep Punctuation Checker and Grammar Checker paired on important drafts.',
    ],
    relatedToolSlugs: ['english-grammar-checker', 'punctuation-checker', 'sentence-correction-tool'],
    faqs: [
      { question: 'Should I accept every grammar suggestion automatically?', answer: 'No—sometimes an intentional stylistic choice or domain term gets flagged. Read every suggestion critically.' },
    ],
  }),
  buildGuide({
    slug: 'text-summarization',
    title: 'Text Summarization',
    category: 'language-tech',
    summary: 'Understand extractive vs abstractive summarization and how to evaluate summary faithfulness.',
    intro: 'Text summarization condenses long passages into key ideas—either by selecting key original sentences (extractive) or generating fresh condensed phrasing (abstractive).',
    coreHeading: 'Extractive vs Abstractive Summaries',
    coreParagraphs: [
      'Choosing the right method depends on whether exact verbatim phrasing or smooth readable condensation matters more.',
    ],
    keyPoints: [
      'Extractive: selects and keeps the highest-value existing sentences—high factual fidelity.',
      'Abstractive: rewrites core ideas in fresh concise sentences—smoother flow, higher risk of minor distortion.',
      'Always verify numbers, exceptions, and negations were not dropped.',
    ],
    examples: [
      { label: 'Compression Check', text: 'A clear summary of a 500-word report typically retains the conclusion, 2–3 reasons, and key caveat in ~75 words.' },
    ],
    practiceHeading: 'Summarizing Manually to Learn Faster',
    practiceParagraphs: [
      'Summarizing each reading passage into one sentence yourself cements comprehension far better than copying automated output.',
    ],
    tips: [
      'Track original vs condensed length using Word Counter and Reading Time Calculator.',
    ],
    relatedToolSlugs: ['word-counter', 'reading-time-calculator', 'text-paraphraser'],
    faqs: [
      { question: 'Can automated summaries accidentally distort meaning?', answer: 'Yes—dropping a conditional word like "only" or "unless" can silently flip a conclusion.' },
    ],
  }),
  buildGuide({
    slug: 'multilingual-website-development',
    title: 'Multilingual Website Development',
    category: 'language-tech',
    summary: 'Engineering essentials for global sites: UTF-8, `lang`/`dir`, logical CSS, hreflang, typography, and localized UX.',
    intro: 'Building truly multilingual web platforms takes thoughtful engineering beyond swapping translated text strings.',
    coreHeading: 'Technical Essentials for Global Readiness',
    coreParagraphs: [
      'A few smart architectural choices early prevent painful layout breakage across scripts and screen sizes.',
    ],
    keyPoints: [
      'UTF-8 everywhere + explicit `lang` attributes (`lang="en"`, `lang="hi"`, `lang="ar"`).',
      'Support `dir="rtl"` seamlessly via logical CSS (`ps-`, `pe-`, `text-start`).',
      'Give extra vertical line-height for Devanagari, Tamil, and Arabic diacritics.',
      'Allow flexible button widths for 20–35% text expansion in European languages.',
      'Localize dates, numbers, and SEO meta tags cleanly.',
    ],
    examples: [
      { label: 'RTL Input Attribute', text: '<textarea dir="auto">...</textarea> automatically adapts direction based on the first strong character typed.' },
    ],
    practiceHeading: 'Testing Real Scripts Early',
    practiceParagraphs: [
      'Always preview layouts using genuine English, Hindi, Arabic, and German strings—not just Latin placeholder text.',
    ],
    tips: [
      'Load lightweight system fallbacks or Noto webfonts cleanly to avoid blank boxes.',
    ],
    relatedToolSlugs: ['multi-language-text-converter', 'language-detector', 'script-language-comparator'],
    faqs: [
      { question: 'What does `dir="auto"` do on HTML inputs?', answer: 'It inspects the first strong directional letter so English renders left-to-right while Arabic or Urdu automatically aligns right-to-left.' },
    ],
  }),
  buildGuide({
    slug: 'language-technology-and-ai',
    title: 'Language Technology and AI',
    category: 'language-tech',
    summary: 'A grounded overview of how AI assists language learning today—and where human curiosity and judgment remain irreplaceable.',
    intro: 'Modern AI expands access to practice prompts, feedback, speech synthesis, and cross-language reading—yet real language mastery still relies on human thought, empathy, and practice.',
    coreHeading: 'Healthy Ways to Use Language Tech',
    coreParagraphs: [
      'Treat technology as an always-available practice partner and clarity checker rather than a shortcut around thinking.',
    ],
    keyPoints: [
      'Use dictionaries, quizzes, and speech tools to build genuine personal recall.',
      'Verify factual claims, legal terms, and cultural nuances independently.',
      'Protect personal privacy—never upload sensitive credentials.',
      'Choose transparent platforms that explain modes, sources, and limitations honestly.',
    ],
    examples: [
      { label: 'Active Learning Loop', text: 'Draft yourself → review suggestions → understand the rule → rewrite cleanly.' },
    ],
    practiceHeading: 'Keeping Human Voice First',
    practiceParagraphs: [
      'Authentic communication connects people across cultures—clarity, kindness, and thoughtful editing will always matter most.',
    ],
    tips: [
      'Combine daily self-practice with transparent tools tailored to your real goals.',
    ],
    relatedToolSlugs: ['english-learning-planner', 'vocabulary-builder', 'text-translator'],
    faqs: [
      { question: 'Is learning a new language still worthwhile with AI translators?', answer: 'Yes! Speaking another language builds direct human trust, deeper cultural understanding, sharper thinking, and effortless real-time connection.' },
    ],
  }),
];
