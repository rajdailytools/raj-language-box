export interface GrammarDrillQuestion {
  id: string;
  topic: 'Tenses' | 'Articles' | 'Prepositions' | 'Agreement';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export const GRAMMAR_QUESTIONS: GrammarDrillQuestion[] = [
  {
    id: 'gq-1',
    topic: 'Articles',
    level: 'Beginner',
    prompt: 'She brought ___ umbrella because dark clouds were gathering.',
    options: ['a', 'an', 'the', 'no article'],
    answerIndex: 1,
    explanation: 'Use "an" before singular countable nouns beginning with a vowel sound ("umbrella").',
  },
  {
    id: 'gq-2',
    topic: 'Articles',
    level: 'Intermediate',
    prompt: 'He studies at ___ university near the central library.',
    options: ['a', 'an', 'many', 'few'],
    answerIndex: 0,
    explanation: '"University" starts with the consonant /y/ sound, so it takes "a" rather than "an".',
  },
  {
    id: 'gq-3',
    topic: 'Tenses',
    level: 'Intermediate',
    prompt: 'She has been studying French ___ three years.',
    options: ['since', 'for', 'from', 'during'],
    answerIndex: 1,
    explanation: 'Use "for" with a duration of time ("three years") and "since" with a starting point.',
  },
  {
    id: 'gq-4',
    topic: 'Agreement',
    level: 'Intermediate',
    prompt: 'Neither the teacher nor the students ___ ready to leave early.',
    options: ['is', 'was', 'were', 'has been'],
    answerIndex: 2,
    explanation: 'With "neither/nor", the verb agrees with the closer subject ("students", plural).',
  },
  {
    id: 'gq-5',
    topic: 'Prepositions',
    level: 'Beginner',
    prompt: 'Our online study group meets ___ Monday mornings.',
    options: ['in', 'on', 'at', 'by'],
    answerIndex: 1,
    explanation: 'Use "on" before specific days and day+part phrases such as "Monday mornings".',
  },
  {
    id: 'gq-6',
    topic: 'Prepositions',
    level: 'Intermediate',
    prompt: 'The speaker is very interested ___ comparative linguistics.',
    options: ['on', 'at', 'in', 'with'],
    answerIndex: 2,
    explanation: 'The adjective "interested" pairs idiomatically with the preposition "in".',
  },
  {
    id: 'gq-7',
    topic: 'Tenses',
    level: 'Beginner',
    prompt: 'Yesterday we ___ a helpful documentary about world alphabets.',
    options: ['watch', 'watched', 'watching', 'watches'],
    answerIndex: 1,
    explanation: 'The time marker "Yesterday" requires the simple past form "watched".',
  },
  {
    id: 'gq-8',
    topic: 'Agreement',
    level: 'Beginner',
    prompt: 'He ___ like coffee before breakfast.',
    options: ["don't", "doesn't", "aren't", "weren't"],
    answerIndex: 1,
    explanation: 'Third-person singular subjects ("he", "she", "it") take "doesn\'t" in the present simple.',
  },
  {
    id: 'gq-9',
    topic: 'Tenses',
    level: 'Advanced',
    prompt: 'By the time the train arrived, we ___ at the station for forty minutes.',
    options: ['waited', 'have waited', 'had been waiting', 'wait'],
    answerIndex: 2,
    explanation: 'Use the past perfect continuous ("had been waiting") for an ongoing action completed before another past event.',
  },
  {
    id: 'gq-10',
    topic: 'Articles',
    level: 'Advanced',
    prompt: 'It was ___ honest mistake that everyone quickly understood.',
    options: ['a', 'an', 'some', 'much'],
    answerIndex: 1,
    explanation: 'The "h" in "honest" is silent, so it starts with a vowel sound and takes "an".',
  },
  {
    id: 'gq-11',
    topic: 'Prepositions',
    level: 'Advanced',
    prompt: 'Her explanation differed significantly ___ the textbook summary.',
    options: ['than', 'from', 'to', 'by'],
    answerIndex: 1,
    explanation: 'In standard international English, "differ" takes "from" when contrasting two things.',
  },
  {
    id: 'gq-12',
    topic: 'Agreement',
    level: 'Advanced',
    prompt: 'Each of the notebooks on the top shelf ___ a different language label.',
    options: ['have', 'has', 'are', 'were'],
    answerIndex: 1,
    explanation: '"Each" is singular, so it requires the singular verb "has".',
  },
];

export interface ReadingPassage {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  text: string;
  questions: Array<{
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  }>;
}

export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: 'rp-1',
    title: 'The Power of Fifteen Daily Minutes',
    level: 'Beginner',
    text: 'Many learners believe they need two hours every day to master a new language. In reality, short daily habits often work better. Studying for just fifteen focused minutes each morning keeps vocabulary fresh in memory. Reading a few sentences aloud, reviewing five flashcards, and writing one short note builds steady confidence without causing burnout.',
    questions: [
      {
        question: 'What is the main idea of this passage?',
        options: [
          'Two hours of study is always required daily',
          'Short, consistent daily habits often outperform rare long sessions',
          'Flashcards should be avoided by beginners',
        ],
        answerIndex: 1,
        explanation: 'The passage emphasizes that fifteen focused minutes every day keeps memory fresh and prevents burnout.',
      },
      {
        question: 'Which benefit of short daily practice is specifically mentioned?',
        options: ['Instant fluency in one week', 'Keeping vocabulary fresh without burnout', 'Memorizing an entire dictionary'],
        answerIndex: 1,
        explanation: 'It directly states that fifteen minutes keeps vocabulary fresh and builds confidence without burnout.',
      },
    ],
  },
  {
    id: 'rp-2',
    title: 'How Libraries Adapt to Digital Readers',
    level: 'Intermediate',
    text: 'Modern public libraries are no longer quiet rooms reserved only for printed books. Alongside traditional shelves, many now offer language-learning spaces, audio booths, and free digital dictionaries. Community members gather for conversation circles where newcomers practice speaking with local volunteers. By combining classic reading resources with interactive tools, libraries continue to bridge literacy gaps across generations.',
    questions: [
      {
        question: 'Why do newcomers visit library conversation circles?',
        options: ['To buy rare printed books', 'To practice speaking with local volunteers', 'To borrow laptops for gaming'],
        answerIndex: 1,
        explanation: 'The text states newcomers practice speaking with local volunteers during conversation circles.',
      },
      {
        question: 'What role do libraries play according to the final sentence?',
        options: ['Replacing all schools', 'Bridging literacy gaps across generations', 'Eliminating printed books entirely'],
        answerIndex: 1,
        explanation: 'The closing sentence explains they bridge literacy gaps across generations.',
      },
    ],
  },
  {
    id: 'rp-3',
    title: 'Why Plain Language Matters in Translation',
    level: 'Advanced',
    text: 'Translating idiomatic or overly ornate prose word for word frequently obscures the author’s intent. Professional communicators favor plain language before localization begins: concise clauses, active verbs, and unambiguous terminology. When a source document avoids nested jargon, translators working into scripts as diverse as Devanagari, Arabic, or Japanese can preserve accuracy and natural rhythm with far fewer misunderstandings.',
    questions: [
      {
        question: 'What happens when ornate prose is translated word for word?',
        options: ['It becomes shorter', 'It often obscures the author’s intent', 'It guarantees perfect accuracy'],
        answerIndex: 1,
        explanation: 'The opening sentence directly states word-for-word translation of ornate prose obscures intent.',
      },
      {
        question: 'Which feature is recommended before localization begins?',
        options: ['Adding technical jargon', 'Using concise clauses and active verbs', 'Removing punctuation'],
        answerIndex: 1,
        explanation: 'The passage recommends concise clauses, active verbs, and unambiguous terminology.',
      },
    ],
  },
];

export interface ConversationPrompt {
  id: string;
  category: 'Daily Life' | 'Work' | 'Travel' | 'Study' | 'Opinions';
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  prompt: string;
  followUps: string[];
  starterPhrases: string[];
}

export const CONVERSATION_PROMPTS: ConversationPrompt[] = [
  {
    id: 'cp-1',
    category: 'Daily Life',
    level: 'Beginner',
    prompt: 'Describe your ideal weekend morning from waking up until lunch.',
    followUps: ['Who do you like to spend weekends with?', 'Do you prefer staying home or going outdoors?', 'What food makes a morning feel special?'],
    starterPhrases: ['On an ideal weekend, I usually...', 'After waking up, I enjoy...', 'What relaxes me most is...'],
  },
  {
    id: 'cp-2',
    category: 'Work',
    level: 'Intermediate',
    prompt: 'Explain politely to a colleague that a project deadline needs a two-day extension.',
    followUps: ['How would you reassure them about quality?', 'What steps will prevent future delays?', 'Would you send an email or call first?'],
    starterPhrases: ['I wanted to share a quick update regarding...', 'To ensure the quality remains high, could we...', 'Thank you for your flexibility.'],
  },
  {
    id: 'cp-3',
    category: 'Travel',
    level: 'Beginner',
    prompt: 'Ask a local resident for directions from a train station to a quiet bookstore or cafe.',
    followUps: ['What landmark would help confirm you are close?', 'How would you thank them warmly?', 'Would you ask about bus or walking options?'],
    starterPhrases: ['Excuse me, could you point me toward...?', 'Is it within walking distance?', 'I really appreciate your help!'],
  },
  {
    id: 'cp-4',
    category: 'Study',
    level: 'Intermediate',
    prompt: 'Compare learning a new language through reading books versus watching films with subtitles.',
    followUps: ['Which builds vocabulary faster for you?', 'Which improves listening rhythm better?', 'How do you combine both effectively?'],
    starterPhrases: ['Reading offers the advantage of...', 'On the other hand, films expose learners to...', 'In my experience, combining both works best because...'],
  },
  {
    id: 'cp-5',
    category: 'Opinions',
    level: 'Advanced',
    prompt: 'Should schools teach practical public speaking and writing skills as early as primary school?',
    followUps: ['How might shy students be encouraged gently?', 'What role should peer feedback play?', 'Does clear speaking help in technical careers too?'],
    starterPhrases: ['From my perspective, early practice helps because...', 'One thoughtful way to support shy learners is...', 'Even in technical fields, clarity matters since...'],
  },
];

export interface DialogueScript {
  id: string;
  title: string;
  setting: string;
  level: 'Beginner' | 'Intermediate';
  lines: Array<{ speaker: 'A' | 'B'; name: string; text: string }>;
  keyExpressions: string[];
}

export const DIALOGUE_SCRIPTS: DialogueScript[] = [
  {
    id: 'dl-cafe',
    title: 'Ordering at a Coffee Shop',
    setting: 'Cafe Counter',
    level: 'Beginner',
    lines: [
      { speaker: 'A', name: 'Barista', text: 'Good morning! What can I get started for you today?' },
      { speaker: 'B', name: 'Customer', text: 'Hi, could I please have a medium cappuccino with oat milk?' },
      { speaker: 'A', name: 'Barista', text: 'Of course. Would you like that hot or iced?' },
      { speaker: 'B', name: 'Customer', text: 'Hot, please. And do you have any fresh cinnamon rolls left?' },
      { speaker: 'A', name: 'Barista', text: 'We just brought a warm tray out! Shall I add one to your order?' },
      { speaker: 'B', name: 'Customer', text: 'Yes, please. That sounds wonderful.' },
    ],
    keyExpressions: ['What can I get started for you?', 'Could I please have...', 'Shall I add one to your order?'],
  },
  {
    id: 'dl-interview',
    title: 'Opening a Job Interview',
    setting: 'Video Call / Office',
    level: 'Intermediate',
    lines: [
      { speaker: 'A', name: 'Interviewer', text: 'Thank you for joining us today. Could you tell me a little about your background?' },
      { speaker: 'B', name: 'Candidate', text: 'Thank you for having me. I have three years of experience in customer communication and content editing.' },
      { speaker: 'A', name: 'Interviewer', text: 'What attracted you most to this role on our team?' },
      { speaker: 'B', name: 'Candidate', text: 'I admire your focus on clear, multilingual products, and I enjoy solving communication challenges for global users.' },
      { speaker: 'A', name: 'Interviewer', text: 'That aligns well with our goals. Could you share an example of a recent project you led?' },
    ],
    keyExpressions: ['Thank you for having me.', 'What attracted you most to...', 'That aligns well with our goals.'],
  },
  {
    id: 'dl-airport',
    title: 'Airport Check-In Desk',
    setting: 'International Terminal',
    level: 'Beginner',
    lines: [
      { speaker: 'A', name: 'Agent', text: 'Hello, may I see your passport and booking confirmation, please?' },
      { speaker: 'B', name: 'Traveler', text: 'Sure, here you go. Is a window seat still available?' },
      { speaker: 'A', name: 'Agent', text: 'Let me check. Yes, I can place you in 14A. Are you checking any luggage today?' },
      { speaker: 'B', name: 'Traveler', text: 'Just this one suitcase. Everything else is carry-on.' },
      { speaker: 'A', name: 'Agent', text: 'Great, please place it on the scale. Your gate is B12, boarding at 3:15.' },
    ],
    keyExpressions: ['May I see your passport?', 'Is a window seat still available?', 'Are you checking any luggage?'],
  },
  {
    id: 'dl-bookstore',
    title: 'Finding a Language Book',
    setting: 'Local Bookstore',
    level: 'Beginner',
    lines: [
      { speaker: 'A', name: 'Reader', text: 'Excuse me, where can I find beginner French grammar books?' },
      { speaker: 'B', name: 'Staff', text: 'They are in Aisle 4, right next to the bilingual dictionaries.' },
      { speaker: 'A', name: 'Reader', text: 'Would you recommend one with audio practice exercises?' },
      { speaker: 'B', name: 'Staff', text: 'Yes, the yellow workbook includes everyday dialogues and short review quizzes.' },
      { speaker: 'A', name: 'Reader', text: 'That sounds exactly like what I need. Thank you so much!' },
    ],
    keyExpressions: ['Where can I find...?', 'Would you recommend...?', 'That sounds exactly like what I need.'],
  },
];

export const DAILY_SPEAKING_TOPICS = [
  { topic: 'Describe a skill you learned outside school and why it matters to you.', words: ['persistent', 'practical', 'milestone', 'confidence'] },
  { topic: 'Talk about a favorite place in your city where you like to read or relax.', words: ['peaceful', 'atmosphere', 'familiar', 'inspiring'] },
  { topic: 'Explain why learning a second language changes how you view other cultures.', words: ['perspective', 'empathy', 'curious', 'connection'] },
  { topic: 'Describe a book, film, or podcast that taught you something memorable.', words: ['memorable', 'insightful', 'recommend', 'theme'] },
  { topic: 'Share three morning habits that help you stay focused through the day.', words: ['routine', 'priority', 'energize', 'consistent'] },
  { topic: 'Describe a challenge you solved with help from a friend or colleague.', words: ['collaborate', 'solution', 'grateful', 'teamwork'] },
  { topic: 'If you could visit any country to practice its language for a month, which would you pick?', words: ['immerse', 'tradition', 'fluency', 'experience'] },
];

export const TRICKY_PRONUNCIATION_WORDS = [
  { word: 'Schedule', ipa: '/ˈʃed.juːl/ or /ˈskedʒ.uːl/', tip: 'Accepted in both UK ("shed-yool") and US ("sked-jool") pronunciation.' },
  { word: 'Thorough', ipa: '/ˈθʌr.ə/', tip: 'Ends with an "uh" sound, not "ow" or "off".' },
  { word: 'Colleague', ipa: '/ˈkɒl.iːɡ/', tip: 'Two clear syllables: COL-leeg (silent final ue).' },
  { word: 'Particularly', ipa: '/pərˈtɪk.jə.lər.li/', tip: 'Practice slowly: par-TIC-u-lar-ly.' },
  { word: 'Environment', ipa: '/ɪnˈvaɪ.rən.mənt/', tip: 'Pronounce the subtle "n" before "m" clearly.' },
  { word: 'Comfortable', ipa: '/ˈkʌm.fər.tə.bəl/', tip: 'Often spoken smoothly as 3 syllables: COMF-ter-bul.' },
  { word: 'Pronunciation', ipa: '/prəˌnʌn.siˈeɪ.ʃən/', tip: 'Notice it is "nun" (no "o"), unlike "pronounce".' },
  { word: 'Phenomenon', ipa: '/fɪˈnɒm.ɪ.nən/', tip: 'Stress lands firmly on the second syllable: phe-NOM-e-non.' },
];
