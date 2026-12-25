import { GuideEntry, buildGuide } from './types';

export const REGIONAL_AND_INTERNATIONAL_GUIDES: GuideEntry[] = [
  // G. Multilingual and Regional Languages (17)
  // Carefully accurate, script-specific, and family-specific for each Indian language!
  buildGuide({
    slug: 'introduction-to-multilingualism',
    title: 'Introduction to Multilingualism',
    category: 'multilingual-regional',
    summary: 'Discover how speaking two or more languages works mentally, socially, and practically across multilingual communities.',
    intro: 'Multilingualism—using two or more languages regularly—is actually the global norm rather than the exception. Across India, Europe, Africa, and Asia, millions switch languages effortlessly by context.',
    coreHeading: 'How Multilingual Speakers Organize Languages',
    coreParagraphs: [
      'Multilingual speakers rarely translate every sentence back and forth; instead, each language activates naturally based on setting—home, school, marketplace, or workplace.',
    ],
    keyPoints: [
      'Code-switching: smoothly blending phrases between shared languages in conversation.',
      'Domain specialization: formal vocabulary in one language, family idioms in another.',
      'Cognitive flexibility: strong attention shifting and cross-cultural perspective.',
    ],
    examples: [
      { label: 'Domain Example', text: 'A learner may speak Tamil at home, read Hindi signs on travel, and write technical documentation in English.' },
    ],
    practiceHeading: 'Respecting Each Language’s Unique System',
    practiceParagraphs: [
      'Avoid judging one language by another’s grammar or script—each tongue has evolved elegant structures suited to its speakers.',
    ],
    tips: [
      'Keep separate notes per language to reduce accidental spelling mixing.',
    ],
    relatedToolSlugs: ['language-detector', 'script-language-comparator', 'text-translator'],
    faqs: [
      { question: 'Does learning a second language weaken my native language?', answer: 'No—continuing to read and speak your native language keeps both strong and mutually supportive.' },
    ],
  }),
  buildGuide({
    slug: 'understanding-indian-languages',
    title: 'Understanding Indian Languages',
    category: 'multilingual-regional',
    summary: 'An accurate overview of India’s distinct language families (Indo-Aryan, Dravidian, Austroasiatic, Sino-Tibetan) and diverse scripts.',
    intro: 'India is home to remarkable linguistic diversity spanning multiple distinct language families and writing systems. It is inaccurate to assume all Indian languages share one script or identical grammar.',
    coreHeading: 'Distinct Families and Scripts',
    coreParagraphs: [
      'While most major Indic scripts descended historically from ancient Brāhmī as abugida systems, their visual shapes, orthographies, and vowel conventions differ substantially—and Urdu uses a completely separate Perso-Arabic script written right to left.',
    ],
    keyPoints: [
      'Indo-Aryan (Indo-European): Hindi, Sanskrit, Marathi (Devanagari); Bengali, Assamese (Bengali–Assamese); Gujarati (Gujarati); Punjabi (Gurmukhi/Shahmukhi); Odia (Odia); Urdu (Perso-Arabic Nastaliq, RTL).',
      'Dravidian (distinct family from Indo-Aryan): Tamil (Tamil script), Telugu (Telugu script), Kannada (Kannada script), Malayalam (Malayalam script).',
      'Other major families: Sino-Tibetan (Manipuri/Meitei, Bodo, etc.) and Austroasiatic (Santali, Khasi, etc.).',
    ],
    examples: [
      { label: 'Multiple Unique Scripts for "Welcome"', text: 'Hindi: स्वागत · Tamil: வரவேற்கிறோம் · Telugu: స్వాగతం · Bengali: স্বাগতম · Malayalam: സ്വാഗതം.' },
    ],
    practiceHeading: 'Respecting Linguistic Accuracy',
    practiceParagraphs: [
      'When building multilingual apps or translations for India, ensure proper Unicode fonts, accurate script detection, and RTL CSS support for Urdu.',
    ],
    tips: [
      'Never use Devanagari as a stand-in for Tamil, Telugu, Bengali, Gujarati, or Urdu.',
    ],
    relatedToolSlugs: ['language-detector', 'script-language-comparator', 'multi-language-text-converter'],
    faqs: [
      { question: 'Do all Indian languages use the Devanagari script?', answer: 'No. Devanagari is used for Hindi, Sanskrit, Marathi, Nepali, and several others, while Bengali, Gujarati, Gurmukhi (Punjabi), Tamil, Telugu, Kannada, Malayalam, Odia, and Urdu each use their own distinct scripts.' },
    ],
  }),
  buildGuide({
    slug: 'hindi-language-basics',
    title: 'Hindi Language Basics',
    category: 'multilingual-regional',
    summary: 'Learn Hindi essentials: Indo-Aryan family, Devanagari script, SOV word order, grammatical gender, and honorific pronouns.',
    intro: 'Hindi is an Indo-Aryan language written left-to-right in the Devanagari script. It uses Subject–Object–Verb (SOV) sentence order, postpositions instead of English prepositions, and two grammatical genders (masculine and feminine).',
    coreHeading: 'Core Structural Features of Hindi',
    coreParagraphs: [
      'Understanding postpositions and three levels of "you" politeness instantly unlocks natural Hindi sentences.',
    ],
    keyPoints: [
      'Script: Devanagari (देवनागरी), left-to-right abugida with top headline bar (shirorekha).',
      'Word order: Subject + Object + Verb (SOV).',
      'Postpositions follow nouns: "घर में" (ghar meṁ — house in = in the house).',
      'Pronouns for "you": आप (formal/respectful), तुम (familiar), तू (very intimate).',
    ],
    examples: [
      { label: 'Basic Hindi Sentence', text: 'मैं किताब पढ़ता हूँ। — Main kitāb paṛhtā hū̃. ("I read a book." — masculine speaker.)' },
      { label: 'Polite Greeting', text: 'नमस्ते, आप कैसे हैं? — Namaste, āp kaise haĩ? ("Hello, how are you?")' },
    ],
    practiceHeading: 'Gender and Verb Agreement',
    practiceParagraphs: [
      'In Hindi, verbs frequently agree with both the gender and number of the subject (or object in certain past-tense ergative "ने" constructions).',
    ],
    tips: [
      'Use standard Unicode Devanagari rather than legacy non-Unicode fonts for web compatibility.',
    ],
    relatedToolSlugs: ['english-to-hindi-translator', 'hindi-to-english-translator', 'text-translator'],
    faqs: [
      { question: 'Does Hindi use articles like "a" or "the"?', answer: 'No. Context or words like "एक" (one) and "यह/वह" (this/that) indicate specificity.' },
    ],
  }),
  buildGuide({
    slug: 'sanskrit-language-basics',
    title: 'Sanskrit Language Basics',
    category: 'multilingual-regional',
    summary: 'Explore classical Sanskrit: Indo-European roots, Devanagari writing, eight grammatical cases, three numbers, and flexible word order.',
    intro: 'Sanskrit is a classical Indo-Aryan language with a richly inflected grammar that historically influenced vocabulary across both Indo-Aryan and Dravidian languages of South Asia. Today it is commonly printed in Devanagari.',
    coreHeading: 'Key Grammatical Highlights',
    coreParagraphs: [
      'Because noun endings (vibhakti) explicitly mark grammatical roles, Sanskrit word order is far more flexible than English.',
    ],
    keyPoints: [
      'Three grammatical genders: masculine, feminine, and neuter.',
      'Three grammatical numbers: singular, dual (two), and plural (three or more).',
      'Eight noun cases (vibhakti) marking subject, object, instrument, possession, location, etc.',
      'Sandhi rules smoothly combine sounds across word boundaries.',
    ],
    examples: [
      { label: 'Classic Maxim', text: 'विद्या ददाति विनयम्। — Vidyā dadāti vinayam. ("Knowledge bestows humility.")' },
    ],
    practiceHeading: 'Learning Sanskrit Step by Step',
    practiceParagraphs: [
      'Start with present-tense verb stems, basic pronoun cases, and familiar shared vocabulary before diving deeply into compound words (samāsa).',
    ],
    tips: [
      'Split combined sandhi words calmly when reading classical verses.',
    ],
    relatedToolSlugs: ['language-detector', 'script-language-comparator'],
    faqs: [
      { question: 'Has Sanskrit always been written in Devanagari?', answer: 'Historically Sanskrit was written in many regional scripts (Brāhmī, Grantha, Śāradā, Bengali, etc.); Devanagari became the dominant standard in modern print.' },
    ],
  }),
  buildGuide({
    slug: 'urdu-language-basics',
    title: 'Urdu Language Basics',
    category: 'multilingual-regional',
    summary: 'Learn Urdu essentials: Indo-Aryan grammar, Perso-Arabic Nastaliq right-to-left script, shared roots with Hindi, and poetic vocabulary.',
    intro: 'Urdu is an Indo-Aryan language sharing its core everyday grammar with Hindi, yet written right-to-left in a Perso-Arabic script (commonly the flowing Nastaliq style) and enriched with Persian and Arabic literary vocabulary.',
    coreHeading: 'Script Direction and Distinctive Features',
    coreParagraphs: [
      'Unlike Devanagari (left-to-right), Urdu letters connect cursively from right to left and change shape depending on position (initial, medial, final, or isolated).',
    ],
    keyPoints: [
      'Script: Perso-Arabic alphabet (commonly Nastaliq calligraphy), written right-to-left (RTL).',
      'Grammar: SOV word order, postpositions, masculine/feminine genders, polite pronouns (آپ / تم / تو).',
      'Formal register draws heavily from Persian and Arabic vocabulary.',
    ],
    examples: [
      { label: 'Polite Greeting (RTL)', text: 'آداب، آپ کیسے ہیں؟', note: 'Ādāb, āp kaise haĩ? ("Hello, how are you?")', dir: 'rtl' },
    ],
    practiceHeading: 'Rendering Urdu Properly Online',
    practiceParagraphs: [
      'Always apply `dir="rtl"` and generous line-height on Urdu containers so stacked Nastaliq diacritics and letter joins never clip.',
    ],
    tips: [
      'Practice recognizing short letter shapes in isolated vs connected positions early.',
    ],
    relatedToolSlugs: ['language-detector', 'multi-language-text-converter', 'text-translator'],
    faqs: [
      { question: 'Is Urdu a Dravidian or Arabic language?', answer: 'No. Urdu is an Indo-Aryan (Indo-European) language—its grammar matches Hindi closely, even though its script derives from Perso-Arabic.' },
    ],
  }),
  buildGuide({
    slug: 'bengali-language-basics',
    title: 'Bengali Language Basics',
    category: 'multilingual-regional',
    summary: 'Understand Bengali (Bangla): Eastern Indo-Aryan roots, Bengali script, gender-neutral verbs, and vowel harmony.',
    intro: 'Bengali (বাংলা) is an Eastern Indo-Aryan language spoken widely in India (West Bengal, Tripura, Assam) and Bangladesh, written left-to-right in its own distinctive Bengali–Assamese abugida script.',
    coreHeading: 'Distinctive Features of Bengali',
    coreParagraphs: [
      'Unlike Hindi, Bengali verbs do NOT change for grammatical gender—making everyday conjugation pleasantly streamlined for beginners.',
    ],
    keyPoints: [
      'Script: Bengali–Assamese script (বাংলা লিপি) — distinct letter forms from Devanagari.',
      'No grammatical gender distinction on verbs or pronouns (সে means both "he" and "she").',
      'Word order: Subject + Object + Verb (SOV) with postpositions.',
      'Rich literary tradition distinguishing formal (Sadhubhasha) and colloquial (Cholitobhasha) styles.',
    ],
    examples: [
      { label: 'Greeting in Bengali', text: 'নমস্কার / আসসালামু আলাইকুম — আপনি কেমন আছেন? ("How are you?" — formal.)' },
    ],
    practiceHeading: 'Reading Bengali Vowels',
    practiceParagraphs: [
      'Notice the rounded "o" coloring of inherent vowels (like Kolkata rather than Kalkata), which gives Bengali its warm musical cadence.',
    ],
    tips: [
      'Use Unicode Bengali fonts so conjunct letters (যুক্তাক্ষর) shape accurately.',
    ],
    relatedToolSlugs: ['text-translator', 'language-detector', 'script-language-comparator'],
    faqs: [
      { question: 'Do Bengali verbs change for masculine vs feminine?', answer: 'No. Bengali verbs conjugate by person and politeness level rather than gender.' },
    ],
  }),
  buildGuide({
    slug: 'marathi-language-basics',
    title: 'Marathi Language Basics',
    category: 'multilingual-regional',
    summary: 'Explore Marathi: Indo-Aryan roots, Devanagari (with unique ळ letter), three genders, and inclusive/exclusive "we".',
    intro: 'Marathi (मराठी) is a Southern Indo-Aryan language spoken primarily in Maharashtra, written in Devanagari (Balbodh style). While it shares a script with Hindi, its grammar differs notably.',
    coreHeading: 'What Sets Marathi Apart From Hindi',
    coreParagraphs: [
      'Learners familiar with Hindi quickly spot three clear grammatical upgrades in Marathi.',
    ],
    keyPoints: [
      'Three grammatical genders: masculine, feminine, AND neuter (Hindi has only two).',
      'Distinct retroflex lateral letter ळ (/ɭ/), also shared with Dravidian languages.',
      'Inclusive "आपण" (we including listener) vs exclusive "आम्ही" (we excluding listener).',
      'Word order: SOV with case suffixes and postpositions.',
    ],
    examples: [
      { label: 'Everyday Marathi', text: 'नमस्कार, तुम्ही कसे आहात? — Namaskār, tumhī kase āhāt? ("Hello, how are you?")' },
    ],
    practiceHeading: 'Avoiding Direct Hindi-to-Marathi Guessing',
    practiceParagraphs: [
      'Watch out for false friends between Hindi and Marathi—for instance, "शिक्षा" means education in Hindi, whereas "शिक्षा" means punishment in Marathi ("शिक्षण" means education).',
    ],
    tips: [
      'Learn the neuter gender marker (-ए / -े) right alongside masculine and feminine.',
    ],
    relatedToolSlugs: ['text-translator', 'language-detector', 'script-language-comparator'],
    faqs: [
      { question: 'Are Hindi and Marathi mutually identical because both use Devanagari?', answer: 'No. Sharing Devanagari helps reading letters, yet Marathi has three genders, distinct vocabulary, unique sounds like ळ, and its own verb endings.' },
    ],
  }),
  buildGuide({
    slug: 'gujarati-language-basics',
    title: 'Gujarati Language Basics',
    category: 'multilingual-regional',
    summary: 'Learn Gujarati essentials: Indo-Aryan family, headline-free Gujarati script, three genders, and SOV grammar.',
    intro: 'Gujarati (ગુજરાતી) is a Western Indo-Aryan language spoken across Gujarat and global diaspora communities, written in the distinctive Gujarati abugida script—visually notable for lacking the top horizontal bar (shirorekha) found in Devanagari.',
    coreHeading: 'Core Features of Gujarati',
    coreParagraphs: [
      'Like Marathi, Gujarati retains three grammatical genders and uses Subject–Object–Verb sentence structure.',
    ],
    keyPoints: [
      'Script: Gujarati script (ગુજરાતી લિપિ) — no continuous top headline bar.',
      'Three genders: masculine, feminine, and neuter.',
      'Inclusive "આપણે" vs exclusive "અમે" for "we."',
      'Polite suffix "જી" (-jī) added respectfully to names and responses.',
    ],
    examples: [
      { label: 'Warm Greeting', text: 'નમસ્તે, તમે કેમ છો? — Namaste, tame kem cho? ("Hello, how are you?")' },
    ],
    practiceHeading: 'Reading Gujarati Quickly',
    practiceParagraphs: [
      'Because there is no top bar, letters appear airy and curved—practice distinguishing similar shapes like વ (va) and બ (ba) early.',
    ],
    tips: [
      'Pair simple Gujarati greeting phrases with phonetic notes until vowel signs feel instant.',
    ],
    relatedToolSlugs: ['text-translator', 'language-detector', 'script-language-comparator'],
    faqs: [
      { question: 'Does Gujarati have a top line over words like Hindi?', answer: 'No. Standard Gujarati dropped the continuous top shirorekha line.' },
    ],
  }),
  buildGuide({
    slug: 'punjabi-language-basics',
    title: 'Punjabi Language Basics',
    category: 'multilingual-regional',
    summary: 'Explore Punjabi: tonal Indo-Aryan language written in Gurmukhi (India) and Shahmukhi (Pakistan).',
    intro: 'Punjabi (ਪੰਜਾਬੀ / پنجابی) is an Indo-Aryan language unique among major modern Indo-Aryan languages for being tonal—pitch contours can distinguish word meanings.',
    coreHeading: 'Two Official Scripts & Tone',
    coreParagraphs: [
      'Knowing both script contexts and the tonal nature of Punjabi highlights why respecting regional scripts matters.',
    ],
    keyPoints: [
      'Gurmukhi script (ਗੁਰਮੁਖੀ): left-to-right abugida widely used in Indian Punjab.',
      'Shahmukhi script (شاہ مکھی): right-to-left Perso-Arabic script widely used in Pakistan.',
      'Tone: high, mid, and low pitch contours distinguish otherwise identical words.',
      'Grammar: SOV order, masculine/feminine genders, postpositions.',
    ],
    examples: [
      { label: 'Friendly Greeting (Gurmukhi)', text: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ? — Sat Srī Akāl, tusī̃ kivẽ ho?' },
    ],
    practiceHeading: 'Listening for Pitch Contours',
    practiceParagraphs: [
      'Audio exposure matters extra in Punjabi so you absorb natural tonal melody alongside clean vowel length.',
    ],
    tips: [
      'Specify Gurmukhi or Shahmukhi clearly when requesting written Punjabi text.',
    ],
    relatedToolSlugs: ['language-detector', 'script-language-comparator', 'text-translator'],
    faqs: [
      { question: 'Is Punjabi written in only one script?', answer: 'No. It uses Gurmukhi (left-to-right) in India and Shahmukhi (right-to-left Perso-Arabic) in Pakistan.' },
    ],
  }),
  buildGuide({
    slug: 'tamil-language-basics',
    title: 'Tamil Language Basics',
    category: 'multilingual-regional',
    summary: 'Learn classical Tamil: Dravidian family (NOT Indo-Aryan), unique Tamil script, agglutinative suffixes, and diglossia.',
    intro: 'Tamil (தமிழ்) is a classical Dravidian language with over two millennia of continuous literary history. It belongs to a completely different language family from Hindi or Sanskrit and uses its own distinct rounded Tamil script.',
    coreHeading: 'Distinctive Grammar & Script',
    coreParagraphs: [
      'Tamil is agglutinative—meaning suffixes stack cleanly onto root words to show tense, person, negation, and location.',
    ],
    keyPoints: [
      'Family: Dravidian (distinct from Indo-European/Indo-Aryan).',
      'Script: Tamil script (தமிழ் எழுத்து) with a compact set of 12 vowels and 18 core consonants.',
      'Word order: SOV with postpositional suffixes.',
      'Diglossia: formal written Tamil (Centamiḻ) differs notably from everyday spoken Tamil (Koṭuntamiḻ).',
    ],
    examples: [
      { label: 'Classic Greeting', text: 'வணக்கம், நீங்கள் எப்படி இருக்கிறீர்கள்? — Vaṇakkam, nīṅkaḷ eppaṭi irukkiṟīrkaḷ? ("Hello, how are you?")' },
    ],
    practiceHeading: 'Context-Dependent Consonant Sounds',
    practiceParagraphs: [
      'A single Tamil consonant letter (like க or த) shifts gently between voiceless, voiced, or soft sounds depending on whether it starts a word, doubles, or sits between vowels.',
    ],
    tips: [
      'Listen to everyday spoken Tamil alongside formal text so you master both registers smoothly.',
    ],
    relatedToolSlugs: ['text-translator', 'language-detector', 'script-language-comparator'],
    faqs: [
      { question: 'Is Tamil derived from Sanskrit?', answer: 'No. Tamil is a classical Dravidian language with its own independent ancestry, roots, and grammar.' },
    ],
  }),
  buildGuide({
    slug: 'telugu-language-basics',
    title: 'Telugu Language Basics',
    category: 'multilingual-regional',
    summary: 'Explore Telugu: South-Central Dravidian language, curved Telugu abugida script, vowel-ending words, and agglutinative grammar.',
    intro: 'Telugu (తెలుగు) is a major Dravidian language spoken mainly in Andhra Pradesh and Telangana. Its rounded curved script and vowel-ending words give it a famously melodic sound.',
    coreHeading: 'Core Features of Telugu',
    coreParagraphs: [
      'Like its sister Dravidian languages, Telugu builds complex meaning by attaching clear case and tense suffixes to word stems.',
    ],
    keyPoints: [
      'Family: Dravidian (distinct from Indo-Aryan).',
      'Script: Telugu script (తెలుగు లిపి) — left-to-right rounded abugida.',
      'Almost all native Telugu words end in a vowel sound ("ajanta bhāṣa").',
      'Word order: SOV with polite honorific verb endings (-andi / -గారు).',
    ],
    examples: [
      { label: 'Polite Greeting', text: 'నమస్కారం, మీరు ఎలా ఉన్నారు? — Namaskāraṁ, mīru elā unnāru? ("Hello, how are you?")' },
    ],
    practiceHeading: 'Learning Inclusive vs Exclusive Pronouns',
    practiceParagraphs: [
      'Telugu distinguishes "మనము" (we including you) from "మేము" (we excluding you), keeping conversation wonderfully precise.',
    ],
    tips: [
      'Check subtle curving ticks (talakaṭṭu) that distinguish visually close Telugu letters.',
    ],
    relatedToolSlugs: ['text-translator', 'language-detector', 'script-language-comparator'],
    faqs: [
      { question: 'Is Telugu script the same as Tamil or Kannada script?', answer: 'No. Telugu and Kannada scripts are close visual cousins, yet each is a distinct Unicode script, and both differ substantially from Tamil.' },
    ],
  }),
  buildGuide({
    slug: 'kannada-language-basics',
    title: 'Kannada Language Basics',
    category: 'multilingual-regional',
    summary: 'Understand Kannada: Dravidian family, curved Kannada script, SOV agglutinative structure, and formal vs spoken styles.',
    intro: 'Kannada (ಕನ್ನಡ) is a classical Dravidian language spoken predominantly in Karnataka, written left-to-right in the elegant rounded Kannada script.',
    coreHeading: 'Key Grammatical Features',
    coreParagraphs: [
      'Kannada joins suffixes smoothly onto nouns and verbs, expressing direction, possession, politeness, and time without long chains of helper words.',
    ],
    keyPoints: [
      'Family: Dravidian.',
      'Script: Kannada script (ಕನ್ನಡ ಲಿಪಿ) — distinct Unicode script closely related historically to Telugu.',
      'Word order: Subject + Object + Verb (SOV).',
      'Distinct formal literary register vs casual Bengaluru/regional spoken speech.',
    ],
    examples: [
      { label: 'Polite Greeting', text: 'ನಮಸ್ಕಾರ, ನೀವು ಹೇಗಿದ್ದೀರಿ? — Namaskāra, nīvu hēgiddīri? ("Hello, how are you?")' },
    ],
    practiceHeading: 'Practicing Essential Question Suffixes',
    practiceParagraphs: [
      'Adding "-ಆ" (-ā) smoothly at the end of a statement often turns it into a yes/no question naturally.',
    ],
    tips: [
      'Use proper Unicode Kannada fonts so subscript conjuncts (ಒತ್ತಕ್ಷರ) align crisply.',
    ],
    relatedToolSlugs: ['language-detector', 'script-language-comparator', 'text-translator'],
    faqs: [
      { question: 'Can someone who reads Devanagari automatically read Kannada?', answer: 'No. Kannada uses a completely different visual script from Devanagari.' },
    ],
  }),
  buildGuide({
    slug: 'malayalam-language-basics',
    title: 'Malayalam Language Basics',
    category: 'multilingual-regional',
    summary: 'Learn Malayalam essentials: Dravidian family, distinct rounded Malayalam script, non-personal verb endings, and chillu letters.',
    intro: 'Malayalam (മലയാളം) is a classical Dravidian language spoken primarily in Kerala and Lakshadweep, written left-to-right in the looping Malayalam script.',
    coreHeading: 'Unique Grammatical Simplification',
    coreParagraphs: [
      'One friendly feature of Malayalam for learners: finite verbs do NOT inflect for gender, person, or number—the exact same past tense form works for "I," "she," and "they"!',
    ],
    keyPoints: [
      'Family: Dravidian (closely related historically to Tamil).',
      'Script: Malayalam script with unique vowelless consonant letters called "chillu" (ൽ, ൻ, ർ, ൾ, ൾ).',
      'Verbs mark tense and mood cleanly without changing for gender or person.',
      'Word order: SOV with rich agglutinative noun cases.',
    ],
    examples: [
      { label: 'Friendly Greeting', text: 'നമസ്കാരം, സുഖമാണോ? — Namaskāraṁ, sukhamāṇō? ("Hello, are you well?")' },
    ],
    practiceHeading: 'Mastering Dental vs Retroflex Sounds',
    practiceParagraphs: [
      'Malayalam carefully distinguishes several L, N, and R sounds (including the classic approximant ഴ /ɻ/), so slow audio repetition pays off quickly.',
    ],
    tips: [
      'Always use modern Unicode UTF-8 Malayalam so conjuncts and chillu letters render accurately.',
    ],
    relatedToolSlugs: ['language-detector', 'script-language-comparator', 'text-translator'],
    faqs: [
      { question: 'Do Malayalam verbs change for masculine vs feminine?', answer: 'No. Standard Malayalam verbs stay the same regardless of subject gender or number.' },
    ],
  }),
  buildGuide({
    slug: 'odia-language-basics',
    title: 'Odia Language Basics',
    category: 'multilingual-regional',
    summary: 'Explore Odia (Oriya): classical Eastern Indo-Aryan language with its distinctive circular umbrella-topped Odia script.',
    intro: 'Odia (ଓଡ଼ିଆ) is a classical Eastern Indo-Aryan language spoken primarily in Odisha, written left-to-right in its unmistakable rounded Odia script—shaped historically for writing on delicate palm leaves without tearing them.',
    coreHeading: 'Script History and Structure',
    coreParagraphs: [
      'Straight horizontal cuts split palm leaves cleanly, which is why Odia curves smoothly into circular tops rather than straight Devanagari headline bars.',
    ],
    keyPoints: [
      'Family: Eastern Indo-Aryan (related closely to Bengali and Assamese).',
      'Script: Odia script (ଓଡ଼ିଆ ଲିପି) — circular rounded abugida.',
      'No grammatical gender inflection on verbs.',
      'Word order: SOV with postpositions and clear politeness levels.',
    ],
    examples: [
      { label: 'Polite Greeting', text: 'ନମସ୍କାର, ଆପଣ କେମିତି ଅଛନ୍ତି? — Namaskāra, āpaṇa kemiti achanti? ("Hello, how are you?")' },
    ],
    practiceHeading: 'Building Vocabulary With Shared Eastern Roots',
    practiceParagraphs: [
      'Learners familiar with Bengali or Hindi will recognize many core roots, though pronunciation rounds short inherent "a" toward "o."',
    ],
    tips: [
      'Ensure modern Noto Sans Oriya / system Unicode fonts are active when viewing Odia text.',
    ],
    relatedToolSlugs: ['language-detector', 'script-language-comparator', 'text-translator'],
    faqs: [
      { question: 'Why are Odia letters so circular?', answer: 'Writing on dried palm leaves with a sharp stylus favored curved strokes to avoid splitting the leaf fibers.' },
    ],
  }),
  buildGuide({
    slug: 'understanding-devanagari-script',
    title: 'Understanding Devanagari Script',
    category: 'multilingual-regional',
    summary: 'Learn how the Devanagari abugida works: inherent vowel "a", matras (vowel signs), conjunct consonants, and shirorekha.',
    intro: 'Devanagari (देवनागरी) is a logical, largely phonetic left-to-right abugida script used for Hindi, Sanskrit, Marathi, Nepali, and several other languages—it is NOT exclusive to one language.',
    coreHeading: 'How an Abugida Differs From an Alphabet',
    coreParagraphs: [
      'In the Latin alphabet, vowels and consonants sit as equal letters side by side. In Devanagari, every consonant carries an inherent short "a" vowel unless modified by a matra (vowel sign) or cancelled by a virama/halant (्).',
    ],
    keyPoints: [
      'Vowels (स्वर): stand alone at word start (अ, आ, इ, ई, उ, ऊ...) and turn into attached matras (ा, ि, ी, ु, ू...) after consonants.',
      'Consonants (व्यंजन): logically grouped by mouth position (velar क-ख-ग-घ-ङ, dental त-थ-द-ध-न, labial प-फ-ब-भ-म).',
      'Conjuncts (संयुक्ताक्षर): join consonants when no vowel separates them (e.g., क् + ष = क्ष).',
      'Shirorekha: the top horizontal line tying letters cleanly into words.',
    ],
    examples: [
      { label: 'Consonant + Matra Mechanics', text: 'क (ka) · का (kā) · कि (ki) · की (kī) · कु (ku) · कू (kū) · के (ke) · कै (kai).' },
    ],
    practiceHeading: 'Learning by Articulation Rows',
    practiceParagraphs: [
      'Read each 5-consonant row aloud and feel your mouth move from the throat (क) forward to the lips (प)—the chart is literally an ancient phonetics map!',
    ],
    tips: [
      'Use generous line-height in web layouts so upper/lower matras never clip.',
    ],
    relatedToolSlugs: ['english-to-hindi-translator', 'hindi-to-english-translator', 'multi-language-text-converter'],
    faqs: [
      { question: 'Is Devanagari an alphabet or an abugida?', answer: 'It is an abugida (alphasyllabary), where consonant glyphs carry an inherent vowel altered by attached vowel signs.' },
    ],
  }),
  buildGuide({
    slug: 'understanding-roman-transliteration',
    title: 'Understanding Roman Transliteration',
    category: 'multilingual-regional',
    summary: 'How non-Latin scripts like Devanagari, Arabic, Japanese, or Tamil are written phonetically using Latin (A–Z) letters.',
    intro: 'Roman transliteration (romanization) represents the SOUNDS or LETTERS of a non-Latin script using familiar A–Z Latin characters so beginners can read and type easily on standard keyboards.',
    coreHeading: 'Informal Typing vs Standard Schemes',
    coreParagraphs: [
      'Casual chat romanization ("kaise ho") skips long-vowel markings, whereas scholarly schemes (like IAST for Sanskrit/Hindi or Pinyin for Mandarin) preserve exact phonetic distinctions.',
    ],
    keyPoints: [
      'Helpful for pronunciation hints, quick typing, and signs.',
      'Macrons or diacritics (ā, ī, ū, ṭ, ḍ) mark long vowels and retroflex sounds accurately.',
      'Standard systems include IAST/ISO-15919 (Indic), Hepburn (Japanese), Pinyin (Mandarin).',
    ],
    examples: [
      { label: 'Casual vs IAST Transliteration', text: 'नमस्ते → casual: "namaste" · किताब → casual: "kitaab" / IAST: "kitāb."' },
    ],
    practiceHeading: 'Graduating to Native Script',
    practiceParagraphs: [
      'Transliteration is a wonderful starter bridge—yet learning the native script soon unlocks authentic reading, accurate spelling, and richer dictionaries.',
    ],
    tips: [
      'Never rely on informal Hinglish spelling for official names or legal documents.',
    ],
    relatedToolSlugs: ['multi-language-text-converter', 'english-to-hindi-translator', 'script-language-comparator'],
    faqs: [
      { question: 'Why is the same Hindi word spelled two ways in English?', answer: 'Without a single forced chat convention, writers spell sounds loosely ("namaste" vs "namastey", "chai" vs "chay").' },
    ],
  }),
  buildGuide({
    slug: 'differences-between-translation-and-transliteration',
    title: 'Differences Between Translation and Transliteration',
    category: 'multilingual-regional',
    summary: 'Clear side-by-side comparison proving why translation converts MEANING while transliteration converts SCRIPT/SOUNDS.',
    intro: 'Mixing up translation and transliteration is one of the most frequent confusions in multilingual tech. They perform completely different jobs.',
    coreHeading: 'Meaning vs Sound',
    coreParagraphs: [
      'Use translation when a reader needs to understand what a word MEANS. Use transliteration when a reader needs to know how a word SOUNDS or is spelled in another script.',
    ],
    keyPoints: [
      'Translation: changes language to convey MEANING ("किताब" → "book").',
      'Transliteration: changes script to preserve SOUND/LETTERS ("किताब" → "kitāb" / "kitaab").',
      'Personal names, city names, and brand names are usually transliterated—NOT translated.',
    ],
    examples: [
      { label: 'Crystal-Clear Contrast', text: 'Hindi "पानी": Transliteration = "pānī" (how it sounds) · Translation = "water" (what it means).' },
    ],
    practiceHeading: 'Choosing the Right Tool',
    practiceParagraphs: [
      'If you want Hindi meaning of an English paragraph, open a Translator. If you want phonetic letter conversion or Unicode stats, open a Script Converter.',
    ],
    tips: [
      'Always label phonetic pronunciation guides clearly so readers never confuse them with actual translations.',
    ],
    relatedToolSlugs: ['text-translator', 'multi-language-text-converter', 'script-language-comparator'],
    faqs: [
      { question: 'Should my name be translated or transliterated?', answer: 'Almost always transliterated so your name keeps its true spoken sound across scripts.' },
    ],
  }),

  // H. International Languages (13)
  buildGuide({
    slug: 'spanish-language-basics',
    title: 'Spanish Language Basics',
    category: 'international',
    summary: 'Learn Spanish essentials: Romance language family, phonetic spelling, gendered nouns, ser vs estar, and key greetings.',
    intro: 'Spanish (Español) is a Romance language spoken by hundreds of millions across Spain, Latin America, and the US. Its remarkably consistent spelling makes pronunciation welcoming for beginners.',
    coreHeading: 'Key Spanish Foundations',
    coreParagraphs: [
      'Words are pronounced almost exactly as spelled once you learn five crisp vowel sounds (a, e, i, o, u) and a handful of consonant rules (like silent h and "ñ").',
    ],
    keyPoints: [
      'Grammatical gender: nouns are masculine (el) or feminine (la).',
      'Two "to be" verbs: "ser" (identity/traits) vs "estar" (location/temporary state).',
      'Inverted marks start questions and exclamations: ¿...? and ¡...!',
      'Formal "usted" vs familiar "tú."',
    ],
    examples: [
      { label: 'Everyday Greeting', text: '¡Hola! ¿Cómo estás? — "Hello! How are you?" (informal).' },
    ],
    practiceHeading: 'Spot Helpful Cognates',
    practiceParagraphs: [
      'Many English "-tion" words mirror Spanish "-ción" words (education → educación, information → información).',
    ],
    tips: [
      'Check accent marks (á, é, í, ó, ú)—they alter both stress and meaning ("si" = if vs "sí" = yes).',
    ],
    relatedToolSlugs: ['text-translator', 'sentence-translator', 'language-detector'],
    faqs: [
      { question: 'Is Spanish hard for English speakers to pronounce?', answer: 'No. Unlike English, Spanish has consistent vowel sounds and very few spelling surprises.' },
    ],
  }),
  buildGuide({
    slug: 'french-language-basics',
    title: 'French Language Basics',
    category: 'international',
    summary: 'Explore French essentials: nasal vowels, silent final letters, tu vs vous, gendered nouns, and liaison.',
    intro: 'French (Français) is a widely spoken Romance language known for smooth flowing speech rhythm, silent final consonants, and rich shared vocabulary with English.',
    coreHeading: 'Core Characteristics of French',
    coreParagraphs: [
      'Mastering vowel nasalization and linking words smoothly (liaison) unlocks authentic comprehension far faster than memorizing long exception lists.',
    ],
    keyPoints: [
      'Two grammatical genders: masculine (le/un) and feminine (la/une).',
      'Formal "vous" vs familiar "tu."',
      'Many final consonants (s, t, d, x) remain silent unless linked before a vowel.',
      'Accent marks (é, è, ê, ç) guide exact pronunciation.',
    ],
    examples: [
      { label: 'Polite Greeting', text: 'Bonjour ! Comment allez-vous ? — "Hello! How are you?" (polite/formal).' },
    ],
    practiceHeading: 'Listening Alongside Reading',
    practiceParagraphs: [
      'Always learn each new noun together with its article ("le livre," "la maison") so gender sticks automatically.',
    ],
    tips: [
      'Listen to short French phrases aloud rather than reading English-style phonics.',
    ],
    relatedToolSlugs: ['text-translator', 'text-to-speech-reader', 'language-detector'],
    faqs: [
      { question: 'Should I memorize nouns with "le/la" attached?', answer: 'Yes—treating "la table" as one unit eliminates endless gender guesswork later.' },
    ],
  }),
  buildGuide({
    slug: 'german-language-basics',
    title: 'German Language Basics',
    category: 'international',
    summary: 'Learn German fundamentals: capitalized nouns, three genders, four cases, compound words, and V2 verb order.',
    intro: 'German (Deutsch) is a West Germanic language closely related to English, famous for crystal-clear spelling rules, expressive compound words, and structured sentence order.',
    coreHeading: 'Distinctive Rules of German',
    coreParagraphs: [
      'Once you embrace capitalized nouns and the V2 (verb-second) rule, German sentence structure becomes remarkably logical.',
    ],
    keyPoints: [
      'ALL nouns begin with a capital letter (das Buch, die Sprache).',
      'Three genders: masculine (der), feminine (die), neuter (das).',
      'Four grammatical cases: Nominative, Accusative, Dative, Genitive.',
      'V2 rule: the conjugated verb sits in position 2 of standard main statements.',
    ],
    examples: [
      { label: 'Compound Word Logic', text: 'Hand (hand) + Schuh (shoe) = Handschuh (glove).' },
      { label: 'Everyday Greeting', text: 'Guten Tag! Wie geht es Ihnen? — "Good day! How are you?" (formal).' },
    ],
    practiceHeading: 'Deconstructing Long Compound Words',
    practiceParagraphs: [
      'Break intimidating German compounds from right to left—the last noun always sets the gender and main meaning.',
    ],
    tips: [
      'Learn "der/die/das" with every new noun from day one.',
    ],
    relatedToolSlugs: ['text-translator', 'language-detector', 'script-language-comparator'],
    faqs: [
      { question: 'What does the letter ß (Eszett) sound like?', answer: 'It represents a sharp voiceless "ss" sound, as in "Straße" (street).' },
    ],
  }),
  buildGuide({
    slug: 'italian-language-basics',
    title: 'Italian Language Basics',
    category: 'international',
    summary: 'Discover Italian: phonetic vowels, double consonants, musical stress, gendered nouns, and everyday phrases.',
    intro: 'Italian (Italiano) is a melodic Romance language where spelling matches pronunciation tightly and words typically end in crisp open vowels.',
    coreHeading: 'Foundational Italian Features',
    coreParagraphs: [
      'Paying attention to double consonants ("pala" vs "palla") immediately sharpens listening and pronunciation.',
    ],
    keyPoints: [
      'Two genders (masculine il/lo, feminine la) with clear plural vowel endings (-i/-e).',
      'Hold double consonants slightly longer for natural rhythm.',
      'Informal "tu" vs formal "Lei."',
    ],
    examples: [
      { label: 'Everyday Greeting', text: 'Ciao! Come stai? (casual) · Buongiorno! Come sta? (polite).' },
    ],
    practiceHeading: 'Pronouncing C and G Accurately',
    practiceParagraphs: [
      'Remember "c" before e/i sounds soft ("ch" as in ciao), while "ch" before e/i stays hard ("k" as in chiave).',
    ],
    tips: [
      'Say Italian phrases with steady vowel clarity—never swallow unstressed ends.',
    ],
    relatedToolSlugs: ['text-translator', 'text-to-speech-reader', 'language-detector'],
    faqs: [
      { question: 'Is Italian pronunciation consistent?', answer: 'Yes—Italian is one of the most phonetically transparent European languages.' },
    ],
  }),
  buildGuide({
    slug: 'portuguese-language-basics',
    title: 'Portuguese Language Basics',
    category: 'international',
    summary: 'Learn Portuguese essentials: Romance roots, nasal vowels, tilde (~), and Brazilian vs European varieties.',
    intro: 'Portuguese (Português) is a major global Romance language spoken across Brazil, Portugal, and Lusophone communities worldwide.',
    coreHeading: 'Key Sounds & Regional Variants',
    coreParagraphs: [
      'Notice the tilde mark (ã, õ) signaling nasal vowels—one of Portuguese’s signature sounds.',
    ],
    keyPoints: [
      'Two genders: masculine (o) and feminine (a).',
      'Nasal diphthongs such as "-ão" (pão, não).',
      'Notice pronunciation and rhythm differences between Brazilian and European Portuguese.',
    ],
    examples: [
      { label: 'Greeting', text: 'Olá! Tudo bem? — "Hello! Everything good?"' },
    ],
    practiceHeading: 'Choosing a Variety Consistently',
    practiceParagraphs: [
      'Pick Brazilian or European Portuguese audio for your primary listening practice while comfortably reading both.',
    ],
    tips: [
      'Do not assume every Spanish cognate matches Portuguese pronunciation or meaning identically.',
    ],
    relatedToolSlugs: ['text-translator', 'language-detector'],
    faqs: [
      { question: 'Are Spanish and Portuguese the same language?', answer: 'No. They share Romance roots and many cognates, yet differ clearly in vowel inventory, nasalization, and everyday grammar.' },
    ],
  }),
  buildGuide({
    slug: 'russian-language-basics',
    title: 'Russian Language Basics',
    category: 'international',
    summary: 'Get started with Russian: Cyrillic alphabet, hard/soft consonants, six grammatical cases, and no articles.',
    intro: 'Russian (Русский) is the most widely spoken Slavic language, written left-to-right in the Cyrillic alphabet—which takes most learners just a few focused hours to decode.',
    coreHeading: 'Decoding Cyrillic & Core Grammar',
    coreParagraphs: [
      'Watch out for Cyrillic "false friend" letters like Р (sounds like /r/), Н (sounds like /n/), and В (sounds like /v/).',
    ],
    keyPoints: [
      'No "a/an/the" articles.',
      'Six noun cases marking role inside the sentence.',
      'Three grammatical genders: masculine, feminine, neuter.',
      'Vowel reduction: unstressed "o" often softens toward "a."',
    ],
    examples: [
      { label: 'Greeting', text: 'Здравствуйте! (formal) · Привет! (casual "Hi!").' },
    ],
    practiceHeading: 'Starting With Familiar Loanwords',
    practiceParagraphs: [
      'Read international Cyrillic words first (метро = metro, такси = taxi, кофе = coffee) to gain instant script confidence.',
    ],
    tips: [
      'Learn word stress early—moving stress changes Russian vowel sounds noticeably.',
    ],
    relatedToolSlugs: ['language-detector', 'script-language-comparator', 'text-translator'],
    faqs: [
      { question: 'How long does it take to read the Cyrillic alphabet?', answer: 'Most beginners comfortably sound out Cyrillic words within 1 to 2 short study days.' },
    ],
  }),
  buildGuide({
    slug: 'japanese-language-basics',
    title: 'Japanese Language Basics',
    category: 'international',
    summary: 'Understand Japanese: Hiragana, Katakana, Kanji, SOV word order, particles (は/を/に), and politeness levels.',
    intro: 'Japanese (日本語) combines three coordinated writing systems—Hiragana, Katakana, and Kanji—with clear particle-based SOV grammar and respectful politeness levels.',
    coreHeading: 'Three Scripts Working Together',
    coreParagraphs: [
      'Instead of fearing Kanji on day one, start smoothly with Hiragana and Katakana (phonetic syllabaries of 46 core characters each).',
    ],
    keyPoints: [
      'Hiragana (ひらがな): native grammar endings and core words.',
      'Katakana (カタカナ): loanwords and emphasis (e.g., コーヒー = coffee).',
      'Kanji (漢字): logographic characters conveying meaning cleanly.',
      'SOV order with particles: は (topic), を (object), に/へ (direction/time).',
    ],
    examples: [
      { label: 'Polite Greeting', text: 'こんにちは、お元気ですか。 — Konnichiwa, ogenki desu ka? ("Hello, how are you?")' },
    ],
    practiceHeading: 'Pronunciation Simplicity',
    practiceParagraphs: [
      'Japanese uses five pure crisp vowels and even rhythmic beats (morae), making early pronunciation very approachable.',
    ],
    tips: [
      'Learn polite "desu/masu" forms first—they fit almost every everyday encounter respectfully.',
    ],
    relatedToolSlugs: ['text-translator', 'language-detector', 'script-language-comparator'],
    faqs: [
      { question: 'Should I learn Hiragana before Romaji?', answer: 'Yes—shifting quickly from Romaji to Hiragana prevents bad pronunciation habits and unlocks real learner material.' },
    ],
  }),
  buildGuide({
    slug: 'korean-language-basics',
    title: 'Korean Language Basics',
    category: 'international',
    summary: 'Learn Korean essentials: scientific Hangul alphabet, syllable blocks, SOV grammar, and speech politeness levels.',
    intro: 'Korean (한국어) uses Hangul (한글), widely admired as one of the world’s most logical, learnable phonetic alphabets—letters group neatly into compact syllable blocks.',
    coreHeading: 'How Hangul Blocks Work',
    coreParagraphs: [
      'Every Korean square block represents one syllable built from Consonant + Vowel (+ optional final consonant).',
    ],
    keyPoints: [
      '24 basic Hangul letters (14 consonants, 10 vowels).',
      'SOV sentence order with topic/subject/object particles.',
      'Multiple politeness levels—start with polite "-요" (-yo) endings.',
    ],
    examples: [
      { label: 'Syllable Construction', text: 'ㅎ (h) + ㅏ (a) + ㄴ (n) = 한 (han) · ㄱ (g) + ㅜ (u) + ㄱ (k) = 국 (guk) → 한국 (Korea).' },
      { label: 'Polite Greeting', text: '안녕하세요! — Annyeonghaseyo! ("Hello!")' },
    ],
    practiceHeading: 'Reading Hangul Before Romanization',
    practiceParagraphs: [
      'Invest just one weekend learning Hangul consonant/vowel sounds—Romanization often blurs Korean sound changes.',
    ],
    tips: [
      'Listen carefully for final consonant liaison flowing into the next vowel block.',
    ],
    relatedToolSlugs: ['text-translator', 'language-detector', 'script-language-comparator'],
    faqs: [
      { question: 'How quickly can I learn to read Hangul?', answer: 'Many learners decode basic Hangul syllable blocks within a single afternoon of focused practice.' },
    ],
  }),
  buildGuide({
    slug: 'chinese-language-basics',
    title: 'Chinese Language Basics',
    category: 'international',
    summary: 'Understand Mandarin Chinese: four tones + neutral tone, Pinyin romanization, SVO word order, and Hanzi characters.',
    intro: 'Mandarin Chinese (中文) pairs straightforward SVO grammar—with no verb conjugation for tense or plural noun endings—with meaningful characters (Hanzi) and lexical tones.',
    coreHeading: 'Tones and Pinyin Foundations',
    coreParagraphs: [
      'In Mandarin, pitch contour changes the word’s actual meaning. Practicing the four tones + neutral tone from week one pays huge dividends.',
    ],
    keyPoints: [
      '1st tone (mā — high flat), 2nd (má — rising), 3rd (mǎ — dipping), 4th (mà — sharp falling).',
      'Pinyin: official Latin phonetic guide with tone marks.',
      'No verb tense conjugations—time words ("yesterday," "tomorrow") set the timeline cleanly.',
      'Measure words (classifiers) pair numbers with nouns (e.g., 一本书 = one [volume] book).',
    ],
    examples: [
      { label: 'Greeting', text: '你好！ — Nǐ hǎo! ("Hello!")' },
    ],
    practiceHeading: 'Building Characters Gradually',
    practiceParagraphs: [
      'Learn common radicals (meaning/sound components) so complex Hanzi look organized rather than random strokes.',
    ],
    tips: [
      'Practice tone pairs aloud ("nǐ hǎo" → 2nd+3rd spoken rhythm) instead of isolated single syllables.',
    ],
    relatedToolSlugs: ['text-translator', 'language-detector', 'script-language-comparator'],
    faqs: [
      { question: 'Does Chinese conjugate verbs for I/he/she/past?', answer: 'No. Context words and tiny aspect particles like 了 (le) express timing without changing verb stems.' },
    ],
  }),
  buildGuide({
    slug: 'arabic-language-basics',
    title: 'Arabic Language Basics',
    category: 'international',
    summary: 'Explore Arabic fundamentals: right-to-left abjad script, cursive letter forms, three-consonant roots, and MSA vs dialects.',
    intro: 'Arabic (العربية) is a Semitic language written right-to-left (RTL) in a graceful cursive abjad script. Its elegant three-consonant root system connects entire word families logically.',
    coreHeading: 'Core Features of Arabic',
    coreParagraphs: [
      'Modern Standard Arabic (MSA) serves formal writing, books, and news across the Arabic-speaking world, while regional dialects shape everyday conversation.',
    ],
    keyPoints: [
      'Script: Right-to-left (RTL) cursive abjad; most short vowels are optional marks (harakat) in everyday print.',
      'Connected letter shapes: isolated, initial, medial, final.',
      'Root-and-pattern system: K–T–B connects kitāb (book), kātib (writer), maktaba (library), kataba (he wrote).',
    ],
    examples: [
      { label: 'Polite Greeting (RTL)', text: 'مرحباً! كيف حالك؟', note: 'Marḥaban! Kayfa ḥāluk? ("Hello! How are you?")', dir: 'rtl' },
    ],
    practiceHeading: 'Handling RTL Properly in Digital Tools',
    practiceParagraphs: [
      'Always verify text fields apply `dir="rtl"` or `dir="auto"` so punctuation and mixed numbers sit in natural reading order.',
    ],
    tips: [
      'Use fully vowelized beginner texts early until root patterns feel familiar.',
    ],
    relatedToolSlugs: ['language-detector', 'multi-language-text-converter', 'text-translator'],
    faqs: [
      { question: 'Why are short vowels often missing in Arabic newspapers?', answer: 'Fluent readers infer short vowels effortlessly from the three-consonant root pattern and sentence context.' },
    ],
  }),
  buildGuide({
    slug: 'understanding-writing-systems',
    title: 'Understanding Writing Systems',
    category: 'international',
    summary: 'Compare alphabets, abugidas, abjads, syllabaries, and logographic scripts accurately across world languages.',
    intro: 'Not every writing system works like the English A–Z alphabet. Understanding the five major script families clears up confusion immediately when studying new languages.',
    coreHeading: 'Five Core Writing System Types',
    coreParagraphs: [
      'Each script type evolved clever ways to balance visual compactness, phonetic clarity, and reading speed.',
    ],
    keyPoints: [
      'Alphabet: equal letters for consonants & vowels (Latin, Cyrillic, Greek, Hangul).',
      'Abugida (Alphasyllabary): consonant + inherent vowel modified by signs (Devanagari, Bengali, Tamil, Telugu, Thai).',
      'Abjad: mainly consonants; short vowels often optional (Arabic, Hebrew).',
      'Syllabary: one symbol per syllable (Japanese Hiragana & Katakana).',
      'Logographic: characters represent morphemes/words (Chinese Hanzi, Japanese Kanji).',
    ],
    examples: [
      { label: 'Quick Direction Check', text: 'LTR: Latin, Devanagari, Cyrillic, Tamil · RTL: Arabic, Urdu, Hebrew.' },
    ],
    practiceHeading: 'Why Script Literacy Helps Vocabulary',
    practiceParagraphs: [
      'Reading a language’s own script trains authentic sound boundaries and eliminates spelling distortion caused by makeshift romanizations.',
    ],
    tips: [
      'Use Language Detector to confirm the exact Unicode script block of pasted text.',
    ],
    relatedToolSlugs: ['language-detector', 'script-language-comparator', 'multi-language-text-converter'],
    faqs: [
      { question: 'Which writing system is easiest to learn first?', answer: 'Compact phonetic scripts like Hangul, Hiragana, or Cyrillic are typically quickest to master.' },
    ],
  }),
  buildGuide({
    slug: 'introduction-to-language-scripts',
    title: 'Introduction to Language Scripts',
    category: 'international',
    summary: 'Learn how spoken languages and written scripts remain independent—and how UTF-8 renders global scripts smoothly.',
    intro: 'A language and its writing script are separate layers. One script can write many different languages (Latin writes English, Spanish, Turkish, Vietnamese), and one language can use multiple scripts (Punjabi uses Gurmukhi and Shahmukhi).',
    coreHeading: 'Key Script Facts for Learners & Developers',
    coreParagraphs: [
      'Recognizing script independence prevents common misconceptions and font bugs when designing multilingual tools.',
    ],
    keyPoints: [
      'Latin script writes hundreds of unrelated languages worldwide.',
      'Devanagari writes Hindi, Sanskrit, Marathi, Nepali, and more.',
      'Arabic/Perso-Arabic writes Arabic, Persian, Urdu, Pashto, and Shahmukhi Punjabi.',
      'Unicode unifies over 150+ historic and modern scripts into one global standard.',
    ],
    examples: [
      { label: 'Same Script, Different Languages', text: '"Actual" in English vs Spanish (different meanings) · Devanagari Hindi vs Marathi (different genders & vocabulary).' },
    ],
    practiceHeading: 'Testing Script Integrity',
    practiceParagraphs: [
      'Copy sample lines across Unicode UTF-8 tools to verify zero garbled glyphs or clipping before publishing.',
    ],
    tips: [
      'Always declare UTF-8 encoding in HTML and database layers.',
    ],
    relatedToolSlugs: ['language-detector', 'multi-language-text-converter', 'script-language-comparator'],
    faqs: [
      { question: 'Does sharing a script mean two languages are mutually intelligible?', answer: 'No—script is just a visual recording system, completely distinct from vocabulary and grammar.' },
    ],
  }),
  buildGuide({
    slug: 'language-learning-resources-for-beginners',
    title: 'Language Learning Resources for Beginners',
    category: 'international',
    summary: 'Choose focused dictionaries, audio tools, planners, and authentic reading materials without drowning in clutter.',
    intro: 'You do not need twenty competing apps to learn a language. Four reliable resource types—audio, dictionary, structured practice, and daily tools—cover everything a beginner needs.',
    coreHeading: 'The Essential Four-Tool Starter Kit',
    coreParagraphs: [
      'Consistency with a tiny reliable toolkit always beats collecting bookmarks you never open.',
    ],
    keyPoints: [
      'A trusted dictionary with real examples & IPA pronunciation.',
      'Spaced flashcard notebook for saving useful words personally.',
      'Audio listening source (text-to-speech playback, slow podcasts, clear dialogues).',
      'A grammar/writing feedback utility to explain mistakes cleanly.',
    ],
    examples: [
      { label: 'Bookmarkable Core Set', text: 'Save Vocabulary Builder + Word Meaning Finder + Pronunciation Practice + Planner in Saved Tools.' },
    ],
    practiceHeading: 'Evaluating New Resources Honestly',
    practiceParagraphs: [
      'Favor resources that explain *why* an answer works, respect accurate native scripts, and honestly state limitations instead of promising overnight fluency.',
    ],
    tips: [
      'Audit your study tools monthly and drop anything you have not opened in 14 days.',
    ],
    relatedToolSlugs: ['vocabulary-builder', 'word-meaning-finder', 'english-learning-planner'],
    faqs: [
      { question: 'Do I need expensive paid courses to reach conversational fluency?', answer: 'No—structured daily effort using free dictionaries, audio tools, practice prompts, and consistent speaking habits takes you very far.' },
    ],
  }),
];
