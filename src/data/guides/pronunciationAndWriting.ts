import { GuideEntry, buildGuide } from './types';

export const PRONUNCIATION_AND_WRITING_GUIDES: GuideEntry[] = [
  // E. Pronunciation and Speaking (15)
  buildGuide({
    slug: 'introduction-to-pronunciation',
    title: 'Introduction to Pronunciation',
    category: 'pronunciation',
    summary: 'Learn the building blocks of clear speech: individual sounds, syllable stress, rhythm, and intonation.',
    intro: 'Good pronunciation is about being effortlessly understood—not erasing your natural identity. Clear sounds, accurate stress, and steady pacing immediately boost listener confidence.',
    coreHeading: 'The Three Layers of Pronunciation',
    coreParagraphs: [
      'Most learners focus only on single letters, yet listeners rely just as heavily on syllable stress and rising/falling pitch to parse sentences effortlessly.',
    ],
    keyPoints: [
      'Segmental sounds: vowels, consonants, and tricky minimal pairs (ship/sheep).',
      'Word stress: emphasizing the right syllable (PRE-sent vs pre-SENT).',
      'Connected speech & intonation: natural rhythm across complete phrases.',
    ],
    examples: [
      { label: 'Stress Changes Meaning', text: 'RE-cord (noun) vs re-CORD (verb) · OB-ject (noun) vs ob-JECT (verb).' },
    ],
    practiceHeading: 'Listening Before Repeating',
    practiceParagraphs: [
      'Use text-to-speech playback at 0.8× speed first to hear exact syllable boundaries, then repeat aloud at normal speed.',
    ],
    tips: [
      'Practice speaking aloud for 3 minutes daily—silent reading does not train mouth muscles.',
    ],
    relatedToolSlugs: ['pronunciation-practice-tool', 'text-to-speech-reader', 'speech-to-text-converter'],
    faqs: [
      { question: 'Do I need a native accent to speak clearly?', answer: 'No. Intelligibility—clear sounds, proper stress, and comfortable pacing—matters far more than imitating any single regional accent.' },
    ],
  }),
  buildGuide({
    slug: 'english-pronunciation-basics',
    title: 'English Pronunciation Basics',
    category: 'pronunciation',
    summary: 'Why English spelling differs from sound and how to pronounce common tricky letter combinations clearly.',
    intro: 'English has roughly 44 distinct speech sounds written with only 26 alphabet letters. That mismatch explains why "though," "through," and "tough" look alike yet sound completely different.',
    coreHeading: 'Sound-First Learning Habits',
    coreParagraphs: [
      'Whenever you learn a new English word, hear it pronounced before repeating it mentally. Fixing a guessed pronunciation later takes twice the effort.',
    ],
    keyPoints: [
      'Always check pronunciation of "-ough," "-tion," and "-ough" words.',
      'Pay attention to final consonant endings (/t/, /d/, /s/, /z/) so plurals and past tenses stay audible.',
      'Distinguish short vs long vowels ("live" vs "leave", "sit" vs "seat").',
    ],
    examples: [
      { label: 'Minimal Pairs', text: 'ship /ʃɪp/ vs sheep /ʃiːp/ · full /fʊl/ vs fool /fuːl/.' },
    ],
    practiceHeading: 'Checking Yourself With Speech Recognition',
    practiceParagraphs: [
      'Read a short list aloud into a browser Speech-to-Text tool. When the microphone transcribes a different word, you instantly spot which sound needs adjustment.',
    ],
    tips: [
      'Slow down slightly rather than rushing endings.',
    ],
    relatedToolSlugs: ['pronunciation-practice-tool', 'speech-to-text-converter', 'word-meaning-finder'],
    faqs: [
      { question: 'Why is English spelling so irregular?', answer: 'Printing standardized English spellings centuries ago before several major vowel shifts reshaped how words were spoken.' },
    ],
  }),
  buildGuide({
    slug: 'vowels-and-consonants',
    title: 'Vowels and Consonants',
    category: 'pronunciation',
    summary: 'Understand voiced vs unvoiced consonants, short/long vowels, diphthongs, and airflow control.',
    intro: 'Vowels flow freely through an open mouth; consonants shape or pause airflow with the tongue, teeth, or lips. Mastering these physical differences makes tricky sounds reproducible on demand.',
    coreHeading: 'Core Sound Mechanics',
    coreParagraphs: [
      'Touch your throat lightly while saying /s/ vs /z/ or /f/ vs /v/—the vibration you feel marks a voiced consonant.',
    ],
    keyPoints: [
      'Short & long vowels: /ɪ/ (bit) vs /iː/ (beat); /ʊ/ (put) vs /uː/ (boot).',
      'Diphthongs (gliding vowels): /aɪ/ (time), /eɪ/ (day), /oʊ/ (go).',
      'Voiced vs voiceless pairs: b/p, d/t, g/k, v/f, z/s.',
      'The schwa /ə/: the relaxed unstressed vowel in "about" and "sofa."',
    ],
    examples: [
      { label: 'V vs W Contrast', text: '/v/ (vest): upper teeth touch lower lip. /w/ (west): lips round forward without touching teeth.' },
    ],
    practiceHeading: 'Daily Five-Minute Mouth Drill',
    practiceParagraphs: [
      'Practice contrasting one minimal pair aloud each day (such as /v/ vs /w/ or /θ/ vs /t/) while listening to audio feedback.',
    ],
    tips: [
      'Relax your jaw on the unstressed schwa sound—it appears in nearly every multi-syllable word.',
    ],
    relatedToolSlugs: ['pronunciation-practice-tool', 'text-to-speech-reader'],
    faqs: [
      { question: 'How many vowel letters vs vowel sounds does English have?', answer: 'English uses 5 vowel letters (a, e, i, o, u, plus sometimes y) to represent roughly 20 distinct vowel and diphthong sounds depending on dialect.' },
    ],
  }),
  buildGuide({
    slug: 'phonetics-explained',
    title: 'Phonetics Explained',
    category: 'pronunciation',
    summary: 'A beginner-friendly introduction to articulatory phonetics: how lips, tongue, teeth, and vocal cords shape speech.',
    intro: 'Phonetics studies the physical sounds of human speech. Learning three simple concepts—voicing, place, and manner—lets you troubleshoot any unfamiliar sound in any language.',
    coreHeading: 'Three Questions for Every Consonant',
    coreParagraphs: [
      'Every consonant sound is defined by where air is shaped, how it flows, and whether the vocal cords vibrate.',
    ],
    keyPoints: [
      'Place of articulation: lips (/p/, /b/), teeth (/θ/, /ð/), alveolar ridge (/t/, /d/), soft palate (/k/, /g/).',
      'Manner: stops (burst), fricatives (steady friction), nasals (/m/, /n/, /ŋ/), liquids (/l/, /r/).',
      'Voicing: vocal cords vibrating (voiced) or open (voiceless).',
    ],
    examples: [
      { label: 'Plosive Burst', text: 'English initial /p/, /t/, /k/ often release a gentle puff of air (aspiration) in "pen," "top," "cat."' },
    ],
    practiceHeading: 'Applying Phonetics Practically',
    practiceParagraphs: [
      'Compare how your native language places tongue tip sounds against English—small adjustments (like softer /t/ vs alveolar /t/) immediately sharpen clarity.',
    ],
    tips: [
      'Use a mirror briefly when practicing lip-rounding sounds like /w/ and /v/.',
    ],
    relatedToolSlugs: ['word-meaning-finder', 'pronunciation-practice-tool'],
    faqs: [
      { question: 'What is the difference between phonetics and phonology?', answer: 'Phonetics studies physical speech sounds; phonology studies how a specific language organizes and contrasts those sounds.' },
    ],
  }),
  buildGuide({
    slug: 'ipa-symbols-explained',
    title: 'IPA Symbols Explained',
    category: 'pronunciation',
    summary: 'Read dictionary International Phonetic Alphabet (IPA) transcriptions confidently without guessing sounds.',
    intro: 'The International Phonetic Alphabet (IPA) gives every distinct human speech sound one unambiguous symbol—so dictionaries show exact pronunciation regardless of weird English spelling.',
    coreHeading: 'High-Frequency English IPA Symbols',
    coreParagraphs: [
      'Most consonant symbols match familiar letters (/b/, /d/, /f/, /m/, /s/). Only about ten special symbols take a few minutes to recognize.',
    ],
    keyPoints: [
      '/θ/ thin (voiceless th) vs /ð/ this (voiced th).',
      '/ʃ/ ship vs /ʒ/ measure.',
      '/tʃ/ chair vs /dʒ/ judge.',
      '/ŋ/ sing (back nasal).',
      '/ə/ schwa (unstressed "a" in "about"); /ː/ marks a long vowel (/iː/, /uː/).',
      'Stress mark ˈ sits BEFORE the stressed syllable (/rɪˈzɪl.jənt/).',
    ],
    examples: [
      { label: 'Dictionary Entry Decoded', text: 'Schedule → UK /ˈʃed.juːl/ · US /ˈskedʒ.uːl/. Language → /ˈlæŋ.ɡwɪdʒ/.' },
    ],
    practiceHeading: 'Reading One Entry a Day',
    practiceParagraphs: [
      'When you look up a word in Word Meaning Finder, glance at its IPA line while pressing Listen—within two weeks you will read entries effortlessly.',
    ],
    tips: [
      'Pay special attention to the vertical stress tick ˈ right before the loud syllable.',
    ],
    relatedToolSlugs: ['word-meaning-finder', 'pronunciation-practice-tool'],
    faqs: [
      { question: 'Why is IPA better than informal spellings like "sked-yool"?', answer: 'Informal respellings depend on a reader’s native accent, whereas IPA represents the exact physical sound universally.' },
    ],
  }),
  buildGuide({
    slug: 'word-stress',
    title: 'Word Stress',
    category: 'pronunciation',
    summary: 'Place stress on the right syllable in multi-syllable English words to sound natural and instantly understandable.',
    intro: 'English is a stress-timed language: one syllable in every multi-syllable word sounds louder, slightly longer, and higher in pitch while unstressed syllables relax.',
    coreHeading: 'Useful Word Stress Patterns',
    coreParagraphs: [
      'Misplacing stress often confuses listeners even more than mispronouncing a single letter.',
    ],
    keyPoints: [
      'Two-syllable nouns/adjectives often stress the FIRST syllable: TA-ble, DOC-tor, HAP-py.',
      'Two-syllable verbs often stress the SECOND syllable: re-LAX, de-CIDE, ex-PLAIN.',
      'Suffixes -tion, -sion, -ic usually stress the syllable RIGHT BEFORE them: edu-CA-tion, geo-GRA-phic.',
      'Suffixes -ity, -cy, -ical stress the third-from-last syllable: a-BIL-i-ty.',
    ],
    examples: [
      { label: 'Noun vs Verb Shift', text: 'CON-duct (behavior) vs con-DUCT (lead) · PRO-duce (food) vs pro-DUCE (make).' },
    ],
    practiceHeading: 'Tapping Syllables Aloud',
    practiceParagraphs: [
      'Tap a desk lightly on the stressed syllable when practicing tricky words like "de-VEL-op-ment" or "com-MU-ni-ca-tion."',
    ],
    tips: [
      'Look for the ˈ mark in dictionaries before memorizing long academic words.',
    ],
    relatedToolSlugs: ['pronunciation-practice-tool', 'word-meaning-finder'],
    faqs: [
      { question: 'Do unstressed vowels shrink in English?', answer: 'Yes. Unstressed vowels frequently relax toward the short schwa /ə/ sound.' },
    ],
  }),
  buildGuide({
    slug: 'sentence-stress',
    title: 'Sentence Stress',
    category: 'pronunciation',
    summary: 'Highlight content words and reduce function words to achieve natural English speaking rhythm.',
    intro: 'Just as words have stressed syllables, sentences stress the key content words that carry real meaning while gliding softly over tiny grammar words.',
    coreHeading: 'Content Words vs Function Words',
    coreParagraphs: [
      'Stressed content words give listeners your message clearly even if background noise obscures quiet connecting words.',
    ],
    keyPoints: [
      'Usually stressed (content): main verbs, nouns, adjectives, adverbs, negative words (not, never).',
      'Usually unstressed (function): articles (a, the), prepositions (to, of), pronouns, auxiliary verbs.',
      'Contrastive stress shifts focus: "I wanted the RED book" (not the blue one).',
    ],
    examples: [
      { label: 'Natural Sentence Beat', text: '"She BOUGHT a NEW BOOK at the STORE." (Bold words carry the steady rhythm.)' },
    ],
    practiceHeading: 'Shifting Focus Practice',
    practiceParagraphs: [
      'Say "I didn’t say she borrowed my pen" five times, stressing a different word each time, and hear the subtle meaning shift.',
    ],
    tips: [
      'Avoid giving every tiny word equal robotic weight.',
    ],
    relatedToolSlugs: ['text-to-speech-reader', 'daily-speaking-topics', 'pronunciation-practice-tool'],
    faqs: [
      { question: 'Why do English speakers seem to speak fast?', answer: 'They compress unstressed function words between stressed beats, creating a smooth rhythmic bounce.' },
    ],
  }),
  buildGuide({
    slug: 'intonation-in-english',
    title: 'Intonation in English',
    category: 'pronunciation',
    summary: 'Use rising, falling, and fall-rise pitch patterns to signal questions, certainty, politeness, and emotion.',
    intro: 'Intonation is the melody of speech. Identical words can sound warm, bored, uncertain, or urgent purely through pitch movement.',
    coreHeading: 'Core English Pitch Patterns',
    coreParagraphs: [
      'Master three basic tunes to cover most everyday conversation smoothly.',
    ],
    keyPoints: [
      'Falling pitch (↘): statements, commands, and Wh-questions ("Where do you live? ↘").',
      'Rising pitch (↗): yes/no questions and checking understanding ("Ready? ↗").',
      'Fall-rise (↘↗): politeness, gentle hesitation, or incomplete lists ("Apples ↗, bananas ↗, and pears ↘.").',
    ],
    examples: [
      { label: 'Pitch Shifts Meaning', text: '"Really? ↗" (genuine surprise) vs "Really. ↘" (disbelief or flat acknowledgment).' },
    ],
    practiceHeading: 'Matching Pitch With Shadowing',
    practiceParagraphs: [
      'Echo short dialogues immediately after hearing them, humming the rise and fall like a short song before adding words.',
    ],
    tips: [
      'Varying pitch gently keeps presentations engaging rather than monotone.',
    ],
    relatedToolSlugs: ['dialogue-practice-generator', 'text-to-speech-reader', 'pronunciation-practice-tool'],
    faqs: [
      { question: 'Do Wh-questions always go up at the end?', answer: 'Usually they fall gently at the end unless asking someone to repeat something politely.' },
    ],
  }),
  buildGuide({
    slug: 'silent-letters',
    title: 'Silent Letters',
    category: 'pronunciation',
    summary: 'Avoid mispronouncing common English words with silent k, w, b, g, l, t, h, and p.',
    intro: 'Silent letters stay visible in spelling from older stages of English or borrowed words yet produce zero sound when spoken aloud.',
    coreHeading: 'Common Silent Letter Patterns',
    coreParagraphs: [
      'Grouping silent-letter words together makes both spelling and speaking easier to remember.',
    ],
    keyPoints: [
      'Silent K: knee, knife, know, knock.',
      'Silent W: write, wrong, wrist, answer.',
      'Silent B: thumb, climb, debt, doubt, subtle.',
      'Silent H: honest, hour, honor, ghost.',
      'Silent L: walk, talk, calm, half, could, should.',
      'Silent T: listen, castle, often (optional), ballet.',
      'Silent P: psychology, receipt, pneumonia.',
    ],
    examples: [
      { label: 'Quick Contrast', text: '"Receipt" is pronounced /rɪˈsiːt/ (silent p); "Wednesday" is /ˈwenz.deɪ/.' },
    ],
    practiceHeading: 'Spotting Silent Letters Early',
    practiceParagraphs: [
      'Review our Pronunciation Practice Tool word cards regularly to lock silent spellings into ear memory.',
    ],
    tips: [
      'Watch out for "debt" and "doubt"—never pronounce the silent B.',
    ],
    relatedToolSlugs: ['pronunciation-practice-tool', 'spelling-checker', 'word-meaning-finder'],
    faqs: [
      { question: 'Why keep silent letters in spelling?', answer: 'They often preserve word family links (sign → signal) or distinguish homophones (know vs no, write vs right).' },
    ],
  }),
  buildGuide({
    slug: 'common-pronunciation-mistakes',
    title: 'Common Pronunciation Mistakes',
    category: 'pronunciation',
    summary: 'Fix frequently mispronounced words such as pronunciation, comfortable, vegetable, Wednesday, and salmon.',
    intro: 'Certain everyday English words trip up millions of learners because their spoken rhythm drops a whole syllable or hides a silent letter.',
    coreHeading: 'Words Frequently Mispronounced',
    coreParagraphs: [
      'Say each corrected pronunciation aloud three times slowly, then naturally in a full sentence.',
    ],
    keyPoints: [
      'Pronunciation → pro-NUN-see-ay-shun (NOT "pro-noun-ciation").',
      'Comfortable → KUMF-ter-bul (3 syllables, not 4).',
      'Vegetable → VEJ-tuh-bul (3 syllables).',
      'Salmon → SAM-un (silent L).',
      'Etcetera → et-SET-er-uh (NOT "ek-setera").',
      'Women → WIM-in (first vowel sounds like "i").',
    ],
    examples: [
      { label: 'Dropped Vowel Rhythm', text: '"February" /ˈfeb.ru.er.i/ and "chocolate" /ˈtʃɒk.lət/ (often 2 syllables).' },
    ],
    practiceHeading: 'Building a Personal Tricky-Word List',
    practiceParagraphs: [
      'Listen carefully with a slow text-to-speech voice whenever you encounter a long unfamiliar term before a presentation or interview.',
    ],
    tips: [
      'Practice speaking full sentences instead of isolated words.',
    ],
    relatedToolSlugs: ['pronunciation-practice-tool', 'text-to-speech-reader', 'speech-to-text-converter'],
    faqs: [
      { question: 'Are minor pronunciation variations always mistakes?', answer: 'Not always—words like "often" or "either" have multiple accepted dictionary pronunciations.' },
    ],
  }),
  buildGuide({
    slug: 'how-to-improve-speaking-skills',
    title: 'How to Improve Speaking Skills',
    category: 'pronunciation',
    summary: 'Build spontaneous speaking fluency using self-talk, cue-card timers, shadowing, and realistic dialogues.',
    intro: 'Speaking fluently requires retrieving words rapidly under real-time pressure. You do not need a live classroom every day to practice effectively.',
    coreHeading: 'Solo Speaking Drills That Actually Work',
    coreParagraphs: [
      'Short daily speaking bursts reduce hesitation and quiet the urge to translate every word before opening your mouth.',
    ],
    keyPoints: [
      '2-Minute Cue Cards: pick one topic and speak smoothly without restarting.',
      'Shadowing: repeat audio passages matching speed and pitch.',
      '4-3-2 Technique: explain the same story in 4 min, then 3 min, then 2 min to boost speed.',
      'Role-play dialogues aloud playing both roles.',
    ],
    examples: [
      { label: 'Simple Answer Frame', text: 'Opinion → Reason → Brief Example ("I prefer morning study because my mind is fresh. For instance, I recall vocabulary faster before work.").' },
    ],
    practiceHeading: 'Tracking Speaking Consistency',
    practiceParagraphs: [
      'Set a modest 10-minute daily speaking goal in the English Speaking Practice Planner and log completed topics locally.',
    ],
    tips: [
      'Focus on finishing your thought smoothly before worrying about tiny slips.',
    ],
    relatedToolSlugs: ['english-speaking-practice-planner', 'daily-speaking-topics', 'dialogue-practice-generator'],
    faqs: [
      { question: 'Does talking to myself really help fluency?', answer: 'Yes. It actively trains vocabulary retrieval, sentence planning, and vocal confidence with zero performance anxiety.' },
    ],
  }),
  buildGuide({
    slug: 'how-to-speak-english-confidently',
    title: 'How to Speak English Confidently',
    category: 'pronunciation',
    summary: 'Overcome hesitation, fear of mistakes, and awkward pauses with practical pacing and preparation strategies.',
    intro: 'Confidence grows from preparation and repetition—not waiting until you never make a grammar error. Even fluent speakers occasionally pause or rephrase.',
    coreHeading: 'Practical Confidence Habits',
    coreParagraphs: [
      'Slowing down by just 10% immediately makes your speech sound calmer, clearer, and more authoritative.',
    ],
    keyPoints: [
      'Use calm filler transitions: "That’s a great question," "Let me clarify," "In my experience."',
      'Prepare 30-second answers for common introductions and project updates.',
      'Keep sentences shorter when nervous—clarity radiates confidence.',
      'Reframe errors as quick learning signals, never embarrassment.',
    ],
    examples: [
      { label: 'Self-Correction Gracefully', text: '"Yesterday I go—sorry, yesterday I went to the seminar."' },
    ],
    practiceHeading: 'Small Real-World Wins',
    practiceParagraphs: [
      'Start by answering one question clearly in a meeting or recording one short voice summary per week. Confidence compounds quickly from completed reps.',
    ],
    tips: [
      'Breathe steadily at commas and periods instead of rushing through.',
    ],
    relatedToolSlugs: ['conversation-practice-prompts', 'daily-speaking-topics', 'english-speaking-practice-planner'],
    faqs: [
      { question: 'Why does my mind go blank during English conversations?', answer: 'Stress momentarily narrows active recall. Pausing calmly for two seconds and using shorter sentences restores flow immediately.' },
    ],
  }),
  buildGuide({
    slug: 'listening-and-speaking-practice',
    title: 'Listening and Speaking Practice',
    category: 'pronunciation',
    summary: 'Pair active listening with shadowing and retelling to connect comprehension directly with spoken fluency.',
    intro: 'Listening and speaking are two sides of one loop. Active listening feeds natural phrasing into your mind, and immediate retelling locks it into speech.',
    coreHeading: 'The Listen–Note–Retell Loop',
    coreParagraphs: [
      'Passive background audio helps familiarity slightly, whereas active focused listening drives dramatic progress.',
    ],
    keyPoints: [
      'Step 1: Listen to a 1–2 minute passage for the main idea.',
      'Step 2: Listen again and jot 3 useful phrases or stress patterns.',
      'Step 3: Retell the core message aloud in your own words.',
      'Step 4: Read aloud or shadow tricky lines once for rhythm.',
    ],
    examples: [
      { label: 'Useful Retell Openers', text: '"The main point is...", "One example mentioned was...", "Overall, this suggests..."' },
    ],
    practiceHeading: 'Choosing the Right Audio Speed',
    practiceParagraphs: [
      'Start slightly slower (0.85×) only to decode sounds, then step right back up to natural 1.0× speed so your ear adjusts to realistic pace.',
    ],
    tips: [
      'Combine Text-to-Speech Reader with Speech-to-Text Converter for quick solo check-ins.',
    ],
    relatedToolSlugs: ['text-to-speech-reader', 'speech-to-text-converter', 'reading-comprehension-practice'],
    faqs: [
      { question: 'Should I use subtitles while listening?', answer: 'Try first without subtitles for gist, replay once with target-language subtitles to catch missed words, then listen again cleanly.' },
    ],
  }),
  buildGuide({
    slug: 'accent-vs-pronunciation',
    title: 'Accent vs Pronunciation',
    category: 'pronunciation',
    summary: 'Understand why every speaker has an accent and why clear pronunciation beats accent perfection.',
    intro: 'An accent reflects the region, community, and first languages that shaped your speech melody. Pronunciation refers to forming sounds and stress clearly enough for easy understanding.',
    coreHeading: 'Clarity Over Accent Mimicry',
    coreParagraphs: [
      'Native speakers across London, Texas, Sydney, Dublin, and Mumbai all speak with completely distinct accents—and communicate seamlessly.',
    ],
    keyPoints: [
      'Accent: regional melody and flavor (natural and completely normal).',
      'Pronunciation: accurate vowels, consonants, word stress, and clear endings.',
      'Goal: effortless mutual understanding in international settings.',
    ],
    examples: [
      { label: 'Global English Reality', text: 'International teams value steady pacing, crisp word stress, and clear phrasing over imitating a single country’s accent.' },
    ],
    practiceHeading: 'Focusing Effort Where It Pays Off',
    practiceParagraphs: [
      'Invest practice time into sounds that change meaning (like minimal pairs and stress) rather than stressing about minor regional color.',
    ],
    tips: [
      'Keep volume steady and finish the final consonant of each key word.',
    ],
    relatedToolSlugs: ['pronunciation-practice-tool', 'speech-to-text-converter'],
    faqs: [
      { question: 'Is an Indian, Japanese, or French English accent bad?', answer: 'No. Every speaker has an accent; the only time to adjust a sound is when it causes genuine misunderstanding.' },
    ],
  }),
  buildGuide({
    slug: 'british-vs-american-english-pronunciation',
    title: 'British vs American English Pronunciation',
    category: 'pronunciation',
    summary: 'Compare major UK (RP) and US (General American) differences in R-sounds, T-flapping, vowels, and word stress.',
    intro: 'British and American English are mutually intelligible varieties with predictable pronunciation, spelling, and vocabulary differences. Knowing the main patterns prevents confusion when listening globally.',
    coreHeading: 'Four Predictable Sound Differences',
    coreParagraphs: [
      'Pick one variety for consistency in formal writing while comfortably understanding both when listening.',
    ],
    keyPoints: [
      'Rhotic /r/: US pronounces final "r" (car, better); standard Southern UK often drops it unless followed by a vowel.',
      'Flapped T: US often softens middle "t" to a light "d" tap ("water," "better"); UK keeps crisp /t/.',
      'Vowel shifts: "bath / dance / ask" use broad /ɑː/ in Southern UK vs flat /æ/ in US.',
      'Word stress differences: UK "ad-VER-tise-ment" vs US "ad-ver-TISE-ment."',
    ],
    examples: [
      { label: 'Spelling Equivalents', text: 'UK: colour, centre, organise · US: color, center, organize.' },
    ],
    practiceHeading: 'Staying Consistent',
    practiceParagraphs: [
      'In exams like IELTS or essays, either British or American spelling is accepted—just avoid mixing both in the same document.',
    ],
    tips: [
      'Switch voice selection inside Text-to-Speech Reader to hear en-GB vs en-US directly.',
    ],
    relatedToolSlugs: ['text-to-speech-reader', 'spelling-checker', 'pronunciation-practice-tool'],
    faqs: [
      { question: 'Is British or American English better to learn?', answer: 'Neither is "better." Choose the variety most relevant to your studies, workplace, or target region and be comfortable understanding both.' },
    ],
  }),

  // F. Writing and Communication (15)
  buildGuide({
    slug: 'english-writing-basics',
    title: 'English Writing Basics',
    category: 'writing',
    summary: 'Build clear, reader-friendly English writing through plain words, crisp sentences, logical order, and revision.',
    intro: 'Great writing feels effortless to read because the author did the hard work of organizing ideas clearly and trimming clutter.',
    coreHeading: 'Four Principles of Clear Writing',
    coreParagraphs: [
      'Write for your reader, not to impress with complicated words. If someone understands your message on the first pass, your writing succeeded.',
    ],
    keyPoints: [
      'Clarity: state your main point early.',
      'Conciseness: cut redundant filler ("in order to" → "to").',
      'Structure: group one central idea per paragraph.',
      'Accuracy: verify spelling, punctuation, and tense consistency.',
    ],
    examples: [
      { label: 'Clutter Trim', text: 'Wordy: "At this point in time, we are able to confirm." → Clear: "We can now confirm."' },
    ],
    practiceHeading: 'Draft First, Edit Second',
    practiceParagraphs: [
      'Separate drafting from proofreading. Get your honest ideas onto the page first, then refine tone, length, and grammar in a calm second pass.',
    ],
    tips: [
      'Use Sentence Counter and Reading Level Checker to keep rhythm crisp.',
    ],
    relatedToolSlugs: ['english-grammar-checker', 'sentence-rewriter', 'reading-level-checker'],
    faqs: [
      { question: 'How can I stop overcomplicating my sentences?', answer: 'Aim for one clear idea per sentence and vary short sentences with medium ones.' },
    ],
  }),
  buildGuide({
    slug: 'sentence-structure',
    title: 'Sentence Structure',
    category: 'writing',
    summary: 'Write varied, accurate simple, compound, complex, and compound-complex sentences without run-ons or fragments.',
    intro: 'Mixing sentence lengths gives writing a smooth, engaging cadence. Understanding the four sentence structures lets you connect ideas logically and avoid run-on errors.',
    coreHeading: 'The Four Sentence Types',
    coreParagraphs: [
      'Every strong sentence rests on at least one independent clause (complete thought with subject + verb).',
    ],
    keyPoints: [
      'Simple: 1 independent clause ("She practices daily.").',
      'Compound: 2 independent clauses + FANBOYS or semicolon ("She practices daily, and her confidence grows.").',
      'Complex: 1 independent + 1 dependent clause ("When she practices daily, her confidence grows.").',
      'Compound-Complex: 2+ independent + 1+ dependent clauses.',
    ],
    examples: [
      { label: 'Fixing a Fragment', text: 'Fragment: "Because he studied late." → Complete: "Because he studied late, he felt tired the next morning."' },
    ],
    practiceHeading: 'Rhythm Check',
    practiceParagraphs: [
      'Read your paragraph aloud. Five choppy 5-word sentences sound robotic; two 45-word sentences tire readers. Blend lengths gracefully.',
    ],
    tips: [
      'Watch out for comma splices connecting two full sentences with only a comma.',
    ],
    relatedToolSlugs: ['sentence-generator', 'sentence-counter', 'punctuation-checker'],
    faqs: [
      { question: 'What is the ideal average sentence length for web writing?', answer: 'Roughly 14 to 20 words per sentence keeps readability comfortable on both desktop and mobile screens.' },
    ],
  }),
  buildGuide({
    slug: 'paragraph-writing',
    title: 'Paragraph Writing',
    category: 'writing',
    summary: 'Structure cohesive paragraphs using a clear topic sentence, supporting details, examples, and transition links.',
    intro: 'A well-built paragraph guides readers smoothly through one single idea without wandering off topic.',
    coreHeading: 'The Four-Part Paragraph Formula',
    coreParagraphs: [
      'Think of each paragraph as a mini-argument with a clear start, proof, and wrap-up.',
    ],
    keyPoints: [
      'Topic sentence: introduces the paragraph’s single main point.',
      'Explanation: expands the idea clearly.',
      'Evidence/Example: backs it up with a concrete fact or illustration.',
      'Concluding/Bridge sentence: closes the thought or leads smoothly to the next paragraph.',
    ],
    examples: [
      { label: 'Transition Words', text: 'Addition: moreover · Contrast: however · Cause/Effect: therefore · Example: for instance.' },
    ],
    practiceHeading: 'One Idea Rule',
    practiceParagraphs: [
      'If a paragraph grows beyond 5–6 sentences online, check whether a second idea snuck in—split it cleanly for mobile scannability.',
    ],
    tips: [
      'Try Paragraph Generator to practice organizing Topic → Support → Conclusion quickly.',
    ],
    relatedToolSlugs: ['paragraph-generator', 'text-paraphraser', 'word-counter'],
    faqs: [
      { question: 'How long should a standard web paragraph be?', answer: 'Two to four crisp sentences usually reads best on screens while staying substantial.' },
    ],
  }),
  buildGuide({
    slug: 'essay-writing',
    title: 'Essay Writing',
    category: 'writing',
    summary: 'Plan clear introduction, thesis statement, structured body paragraphs, and concise conclusions for any essay.',
    intro: 'Strong essays never start with frantic typing—they start with a simple outline mapping a sharp thesis to logical supporting points.',
    coreHeading: 'Classic Five-Part Essay Blueprint',
    coreParagraphs: [
      'Whether writing an exam essay or an analytical assignment, clear structure earns immediate clarity and marks.',
    ],
    keyPoints: [
      'Introduction: hook, brief context, and a clear specific thesis statement.',
      'Body Paragraphs (2–3): each defends one claim with explanation and example.',
      'Counterpoint (optional): briefly acknowledge an opposing view respectfully.',
      'Conclusion: restate thesis in fresh words and summarize key takeaways without adding brand-new arguments.',
    ],
    examples: [
      { label: 'Weak vs Strong Thesis', text: 'Weak: "Languages are important." · Strong: "Learning a second language strengthens memory, cross-cultural empathy, and career flexibility."' },
    ],
    practiceHeading: 'Timing and Word Count Management',
    practiceParagraphs: [
      'Use an essay outline helper before writing and keep an eye on total word count so every section feels balanced.',
    ],
    tips: [
      'Reserve the final 10% of exam time strictly for proofreading.',
    ],
    relatedToolSlugs: ['essay-writing-helper', 'word-counter', 'reading-level-checker'],
    faqs: [
      { question: 'Should I introduce brand-new facts in my conclusion?', answer: 'No. Keep new evidence inside body paragraphs and use the conclusion to synthesize and close cleanly.' },
    ],
  }),
  buildGuide({
    slug: 'letter-writing',
    title: 'Letter Writing',
    category: 'writing',
    summary: 'Format formal applications, requests, complaint letters, and friendly personal letters cleanly.',
    intro: 'Although email dominates daily communication, formal letters remain essential for official applications, university requests, and formal notices.',
    coreHeading: 'Standard Formal Letter Structure',
    coreParagraphs: [
      'Keep spacing clean, paragraphs concise, and tone respectful and objective throughout.',
    ],
    keyPoints: [
      'Sender address & date (top).',
      'Recipient name/title & organization.',
      'Clear subject line stating the purpose immediately.',
      'Polite salutation ("Dear Hiring Manager," / "Dear Sir/Madam,").',
      'Short body: Opening purpose → Key details → Desired next step.',
      'Sign-off: "Sincerely," or "Yours faithfully," + full name.',
    ],
    examples: [
      { label: 'Sign-Off Convention', text: 'Know recipient’s name → "Yours sincerely," · Don’t know name → "Yours faithfully," (formal British style).' },
    ],
    practiceHeading: 'Checking Tone and Accuracy',
    practiceParagraphs: [
      'Verify spelling of names, dates, reference numbers, and requested deadlines before printing or sending.',
    ],
    tips: [
      'Keep formal request letters cleanly on one page whenever possible.',
    ],
    relatedToolSlugs: ['email-writing-helper', 'english-grammar-checker', 'punctuation-checker'],
    faqs: [
      { question: 'Is "Respected Sir" standard in international formal letters?', answer: 'In international English, "Dear Sir/Madam," or "Dear [Name]," is more widely standard than "Respected Sir."' },
    ],
  }),
  buildGuide({
    slug: 'email-writing',
    title: 'Email Writing',
    category: 'writing',
    summary: 'Write scannable emails with clear subject lines, polite openings, direct action items, and professional closings.',
    intro: 'Busy readers scan emails in seconds. A crisp subject line and a clear opening sentence respect their time and get faster replies.',
    coreHeading: 'The Five-Part Effective Email',
    coreParagraphs: [
      'Keep each email focused on one primary request or update, using short paragraphs or bullet points for multi-part questions.',
    ],
    keyPoints: [
      'Specific Subject Line: "Invoice #204 – Confirmation Requested" (never just "Hello").',
      'Polite Greeting matching formality.',
      'Clear opening line stating why you are writing.',
      'Concrete ask + deadline/next step.',
      'Professional closing: "Best regards," / "Thank you," + name.',
    ],
    examples: [
      { label: 'Clear Ask Example', text: '"Could you please share the updated draft by Thursday at 2 PM?"' },
    ],
    practiceHeading: 'Pre-Send 15-Second Check',
    practiceParagraphs: [
      'Verify attachment mentions actually have files attached, check recipient names, and run a quick spell check.',
    ],
    tips: [
      'Try Email Writing Helper to build polished requests, follow-ups, and thank-you drafts.',
    ],
    relatedToolSlugs: ['email-writing-helper', 'spelling-checker', 'punctuation-checker'],
    faqs: [
      { question: 'How long should a standard workplace email be?', answer: 'Usually 3 to 6 concise sentences—long enough to be polite and complete, short enough to scan quickly.' },
    ],
  }),
  buildGuide({
    slug: 'formal-and-informal-writing',
    title: 'Formal and Informal Writing',
    category: 'writing',
    summary: 'Switch effortlessly between formal reports/applications and warm conversational messages.',
    intro: 'Knowing how to adapt tone, sentence complexity, and vocabulary separates skilled communicators from rigid writers.',
    coreHeading: 'Core Style Differences',
    coreParagraphs: [
      'Compare how the same update reads across informal chat vs formal communication.',
    ],
    keyPoints: [
      'Formal: full words (cannot, do not), objective voice, structured paragraphs, no slang/emojis.',
      'Informal: natural contractions, friendly phrasal verbs, shorter conversational sentences.',
      'Semi-formal (most modern workplaces): polite, clear, warm, plain English.',
    ],
    examples: [
      { label: 'Same Idea, Two Styles', text: 'Informal: "Can’t make it today—let’s catch up tomorrow." · Formal: "I am unable to attend today’s meeting. Could we reschedule for tomorrow?"' },
    ],
    practiceHeading: 'Avoiding Overly Stiff Language',
    practiceParagraphs: [
      'Formal never means archaic—skip outdated phrases like "herewith" or "kindly do the needful" in favor of crisp modern English.',
    ],
    tips: [
      'Use Sentence Rewriter to compare Clear, Formal, and Simple variations side by side.',
    ],
    relatedToolSlugs: ['sentence-rewriter', 'email-writing-helper', 'text-paraphraser'],
    faqs: [
      { question: 'Can semi-formal writing be used with colleagues?', answer: 'Yes. Most modern teams prefer polite, concise semi-formal English over stiff corporate phrasing.' },
    ],
  }),
  buildGuide({
    slug: 'business-communication',
    title: 'Business Communication',
    category: 'writing',
    summary: 'Communicate clearly in updates, proposals, memos, and feedback across diverse global teams.',
    intro: 'Strong business communication saves time, eliminates ambiguity, and builds professional trust across every channel—written or spoken.',
    coreHeading: 'BLUF: Bottom Line Up Front',
    coreParagraphs: [
      'Busy stakeholders appreciate knowing the decision, status, or request in the very first two lines before reading background details.',
    ],
    keyPoints: [
      'Lead with the key takeaway or request.',
      'Use bullet points for multi-step plans or options.',
      'Assign clear owners and realistic dates.',
      'Keep feedback specific, respectful, and focused on solutions.',
    ],
    examples: [
      { label: 'Status Update Format', text: 'Done: Outline approved · Next: Draft ready Thursday · Blocker: Waiting on final logo.' },
    ],
    practiceHeading: 'Writing for International Readers',
    practiceParagraphs: [
      'Skip sports idioms and region-only abbreviations so colleagues from every language background understand effortlessly.',
    ],
    tips: [
      'Read long memos once strictly to delete redundant sentences.',
    ],
    relatedToolSlugs: ['email-writing-helper', 'word-counter', 'text-paraphraser'],
    faqs: [
      { question: 'What makes feedback sound constructive rather than harsh?', answer: 'Focus on observable work ("This chart needs clearer labels") instead of personal criticism.' },
    ],
  }),
  buildGuide({
    slug: 'professional-english-writing',
    title: 'Professional English Writing',
    category: 'writing',
    summary: 'Polish reports, documentation, cover letters, and client replies with precision, neutrality, and restraint.',
    intro: 'Professional English earns respect through accuracy, restraint, and zero fluff. Every sentence should serve a clear purpose.',
    coreHeading: 'Markers of Polished Writing',
    coreParagraphs: [
      'Consistent terminology, clean formatting, accurate punctuation, and respectful phrasing signal reliability before a reader even finishes page one.',
    ],
    keyPoints: [
      'Replace vague words ("good," "nice," "fix") with precise verbs and nouns.',
      'Use consistent spelling (all US or all UK) and date formats.',
      'Keep paragraphs scannable with descriptive headings.',
      'Proofread names, numbers, and links twice.',
    ],
    examples: [
      { label: 'Precision Upgrade', text: '"We did some changes to help users." → "We simplified the checkout form to reduce completion time."' },
    ],
    practiceHeading: 'Building a Personal Style Check',
    practiceParagraphs: [
      'Before releasing important writing, verify readability, check grammar and spelling, and verify formatting on mobile.',
    ],
    tips: [
      'Keep active voice as your default for clear ownership.',
    ],
    relatedToolSlugs: ['english-grammar-checker', 'reading-level-checker', 'sentence-rewriter'],
    faqs: [
      { question: 'Are exclamation marks appropriate in professional writing?', answer: 'Use them very sparingly—mostly for warm greetings or genuine congratulations, rarely inside formal reports.' },
    ],
  }),
  buildGuide({
    slug: 'creative-writing-basics',
    title: 'Creative Writing Basics',
    category: 'writing',
    summary: 'Explore show-don’t-tell description, strong verbs, sensory detail, dialogue rhythm, and pacing.',
    intro: 'Creative writing brings scenes and emotions to life through vivid concrete detail instead of flat abstract summaries.',
    coreHeading: 'Core Storytelling Habits',
    coreParagraphs: [
      'Readers remember images, sounds, and choices far longer than strings of generic adjectives.',
    ],
    keyPoints: [
      'Show, don’t tell: describe body language and setting instead of labeling feelings.',
      'Choose vivid exact verbs ("sprinted," "whispered") over weak verb + adverb pairs.',
      'Ground scenes in sensory details (light, texture, sound, scent).',
      'Give each speaker natural distinct dialogue rhythm.',
    ],
    examples: [
      { label: 'Tell vs Show', text: 'Tell: "He was nervous." · Show: "He folded the train ticket twice and checked the clock every minute."' },
    ],
    practiceHeading: 'Daily 10-Minute Prompt Practice',
    practiceParagraphs: [
      'Generate a random word or conversation prompt and write one vivid 100-word scene focusing purely on action and sensory detail.',
    ],
    tips: [
      'Read your dialogue aloud—if a line sounds stiff, trim it.',
    ],
    relatedToolSlugs: ['random-word-generator', 'synonym-finder', 'dialogue-practice-generator'],
    faqs: [
      { question: 'Should creative writing follow strict essay rules?', answer: 'Understand core grammar first so any stylistic rule you break for character voice feels intentional and effective.' },
    ],
  }),
  buildGuide({
    slug: 'proofreading-techniques',
    title: 'Proofreading Techniques',
    category: 'writing',
    summary: 'Catch typos, missing words, doubled words, and punctuation slips with read-aloud and backward-pass techniques.',
    intro: 'Your brain automatically "auto-corrects" your own typos while skimming silently. Proven proofreading tricks force fresh eyes onto the page.',
    coreHeading: 'Five Techniques Pros Actually Use',
    coreParagraphs: [
      'Always save proofreading for the final pass after structural edits are complete.',
    ],
    keyPoints: [
      'Read aloud slowly—your ear catches missing words and awkward phrasing instantly.',
      'Rest briefly between drafting and proofreading.',
      'Read sentences in reverse order (last to first) to isolate spelling slips.',
      'Search specifically for homophones (its/it’s, their/there, your/you’re).',
      'Change font size or switch to mobile view for a fresh visual look.',
    ],
    examples: [
      { label: 'Classic Skipped Error', text: 'Many readers miss doubled words like "the the" unless reading slowly line by line.' },
    ],
    practiceHeading: 'Pairing Tools With Human Review',
    practiceParagraphs: [
      'Run Spelling, Punctuation, and Grammar Checkers first to clear mechanical noise, then do one calm human read-aloud pass.',
    ],
    tips: [
      'Verify headings, captions, dates, and hyperlinks too—typos love hiding in big bold titles.',
    ],
    relatedToolSlugs: ['spelling-checker', 'punctuation-checker', 'english-grammar-checker'],
    faqs: [
      { question: 'What is the difference between proofreading and editing?', answer: 'Editing improves clarity, structure, argument, and tone; proofreading fixes surface spelling, punctuation, and formatting errors.' },
    ],
  }),
  buildGuide({
    slug: 'editing-and-revising-text',
    title: 'Editing and Revising Text',
    category: 'writing',
    summary: 'Turn rough first drafts into tight, structured writing through big-picture revision before sentence polish.',
    intro: 'Good writing is rewriting. Editing systematically from big structure down to individual words saves hours compared to tweaking commas inside a paragraph you later delete.',
    coreHeading: 'The Three-Layer Editing Order',
    coreParagraphs: [
      'Move cleanly from structure → clarity → surface polish.',
    ],
    keyPoints: [
      'Layer 1 (Macro): Does it answer the reader’s goal? Are sections in logical order?',
      'Layer 2 (Clarity): Cut redundant paragraphs, split long walls of text, tighten transitions.',
      'Layer 3 (Line Edit): Replace weak verbs, trim filler words, verify grammar and punctuation.',
    ],
    examples: [
      { label: 'Tightening Example', text: '"Due to the fact that we had a shortage of time, we made the decision to finish early." → "Because time was short, we finished early."' },
    ],
    practiceHeading: 'The 10% Cut Challenge',
    practiceParagraphs: [
      'Try trimming 10% of the word count from any finished draft without losing a single real fact—watch how crisp the remaining prose becomes.',
    ],
    tips: [
      'Compare word counts before and after editing using Word Counter.',
    ],
    relatedToolSlugs: ['word-counter', 'text-paraphraser', 'sentence-rewriter'],
    faqs: [
      { question: 'How many revision passes should I do?', answer: 'For short emails, one quick check works. For essays or guides, two to three focused passes dramatically raise quality.' },
    ],
  }),
  buildGuide({
    slug: 'writing-clear-and-concise-sentences',
    title: 'Writing Clear and Concise Sentences',
    category: 'writing',
    summary: 'Eliminate filler phrases, bloated openings, and tangled clauses so every sentence hits clearly.',
    intro: 'Concise writing does not mean short shallow content—it means expressing complete rich ideas with zero wasted words.',
    coreHeading: 'Wordy Phrases to Replace Immediately',
    coreParagraphs: [
      'Memorizing a few crisp swaps instantly tightens essays, emails, and articles.',
    ],
    keyPoints: [
      '"In order to" → "To"',
      '"Due to the fact that" → "Because"',
      '"At the present time" → "Now / Currently"',
      '"Has the ability to" → "Can"',
      '"Make a decision" → "Decide"',
      '"Free gift" / "end result" / "past history" → drop the redundant word.',
    ],
    examples: [
      { label: 'Before & After', text: 'Before: "There are many learners who find grammar very difficult." → After: "Many learners find grammar challenging."' },
    ],
    practiceHeading: 'Subject–Verb Proximity',
    practiceParagraphs: [
      'Keep the main subject and main verb close together near the start of each sentence so readers never lose the thread.',
    ],
    tips: [
      'Cut throat-clearing openers like "It is important to note that..." when the statement stands strong alone.',
    ],
    relatedToolSlugs: ['sentence-rewriter', 'text-paraphraser', 'reading-level-checker'],
    faqs: [
      { question: 'Can concise writing ever sound too blunt?', answer: 'Pair conciseness with polite openers ("Thank you," "Please") in emails so clarity still feels warm and respectful.' },
    ],
  }),
  buildGuide({
    slug: 'common-writing-mistakes',
    title: 'Common Writing Mistakes',
    category: 'writing',
    summary: 'Fix run-on sentences, sentence fragments, passive bloat, tense drift, and repetitive phrasing.',
    intro: 'Knowing the most common structural writing errors lets you spot and correct them quickly in essays, assignments, and professional drafts.',
    coreHeading: 'Top Structural Pitfalls',
    coreParagraphs: [
      'Most rough drafts stumble on the same handful of habits rather than exotic grammar rules.',
    ],
    keyPoints: [
      'Run-on sentences & comma splices linking independent ideas carelessly.',
      'Shifting tense mid-paragraph without a timeline reason.',
      'Repeating the exact same starter word ("Also... Also... Also...").',
      'Walls of text with zero subheadings or paragraph breaks.',
      'Unclear pronouns ("this" or "it" pointing to nothing specific).',
    ],
    examples: [
      { label: 'Vague "This" Fix', text: 'Vague: "This caused delays." → Clear: "This late approval caused delays."' },
    ],
    practiceHeading: 'Checking Sentence Variety',
    practiceParagraphs: [
      'Highlight the first word of every sentence in a paragraph to spot repetitive openers immediately.',
    ],
    tips: [
      'Use Word Frequency Counter to spot overused crutch words instantly.',
    ],
    relatedToolSlugs: ['word-frequency-counter', 'english-grammar-checker', 'sentence-counter'],
    faqs: [
      { question: 'How do I fix a run-on sentence?', answer: 'Split it into two clean sentences, add a semicolon, or join with a comma plus a FANBOYS conjunction.' },
    ],
  }),
  buildGuide({
    slug: 'how-to-improve-writing-skills',
    title: 'How to Improve Writing Skills',
    category: 'writing',
    summary: 'Develop strong, confident English writing through daily short drafts, active reading, feedback, and revision.',
    intro: 'Writing improves faster through frequent short feedback loops than waiting months to write one giant assignment.',
    coreHeading: 'A Sustainable Writing Improvement Plan',
    coreParagraphs: [
      'Writers who read attentively notice HOW skilled authors open paragraphs, explain examples, and vary sentence length.',
    ],
    keyPoints: [
      'Write 100 clear words daily (summary, reflection, or practice email).',
      'Read strong journalism or clear non-fiction with an editor’s eye.',
      'Revise your own writing 24 hours later to spot clutter objectively.',
      'Use grammar, spelling, and readability tools as teachers—study every suggestion.',
    ],
    examples: [
      { label: 'Copywork Exercise', text: 'Retype one clear paragraph from a favorite author once a week to absorb natural pacing and punctuation.' },
    ],
    practiceHeading: 'Tracking Growth Over Months',
    practiceParagraphs: [
      'Save one short sample from today and compare it with a sample 60 days later—watching your own clarity sharpen is the best motivator.',
    ],
    tips: [
      'Pick one focus per week (e.g., tighter verbs, fewer commas splices, clearer openings).',
    ],
    relatedToolSlugs: ['essay-writing-helper', 'paragraph-generator', 'reading-level-checker'],
    faqs: [
      { question: 'Does reading more automatically make me a better writer?', answer: 'It builds vocabulary and rhythm, and pairing reading with regular writing and revision converts that taste into real skill.' },
    ],
  }),
];
