export interface DictionaryMeaning {
  partOfSpeech: string;
  definitions: Array<{
    definition: string;
    example?: string;
  }>;
  synonyms: string[];
  antonyms: string[];
}

export interface DictionaryEntry {
  word: string;
  phonetic?: string;
  meanings: DictionaryMeaning[];
  synonyms: string[];
  antonyms: string[];
}

export const CURATED_DICTIONARY: Record<string, DictionaryEntry> = {
  eloquent: {
    word: 'eloquent',
    phonetic: '/ˈɛl.ə.kwənt/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Fluent or persuasive in speaking or writing.',
            example: 'She delivered an eloquent speech on multilingual education.',
          },
          {
            definition: 'Clearly expressing or indicating something without words.',
            example: 'His expression was eloquent of his quiet relief.',
          },
        ],
        synonyms: ['articulate', 'expressive', 'fluent', 'persuasive', 'well-spoken', 'silver-tongued'],
        antonyms: ['inarticulate', 'hesitant', 'halting', 'tongue-tied', 'awkward'],
      },
    ],
    synonyms: ['articulate', 'expressive', 'fluent', 'persuasive', 'well-spoken', 'silver-tongued', 'lucid'],
    antonyms: ['inarticulate', 'hesitant', 'halting', 'tongue-tied', 'incoherent'],
  },
  resilient: {
    word: 'resilient',
    phonetic: '/rɪˈzɪl.jənt/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Able to withstand or recover quickly from difficult conditions.',
            example: 'Resilient learners treat every grammar mistake as useful feedback.',
          },
          {
            definition: 'Of a substance or object, able to recoil or spring back into shape after bending.',
            example: 'The bridge was built with resilient composite materials.',
          },
        ],
        synonyms: ['strong', 'tough', 'adaptable', 'hardy', 'buoyant', 'flexible', 'durable'],
        antonyms: ['fragile', 'vulnerable', 'brittle', 'weak', 'delicate'],
      },
    ],
    synonyms: ['strong', 'tough', 'adaptable', 'hardy', 'buoyant', 'flexible', 'durable'],
    antonyms: ['fragile', 'vulnerable', 'brittle', 'weak', 'delicate'],
  },
  abundant: {
    word: 'abundant',
    phonetic: '/əˈbʌn.dənt/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Existing or available in large quantities; plentiful.',
            example: 'There are abundant opportunities to practice spoken English daily.',
          },
        ],
        synonyms: ['plentiful', 'ample', 'copious', 'rich', 'bountiful', 'lavish', 'profuse'],
        antonyms: ['scarce', 'sparse', 'insufficient', 'rare', 'meager', 'limited'],
      },
    ],
    synonyms: ['plentiful', 'ample', 'copious', 'rich', 'bountiful', 'lavish', 'profuse'],
    antonyms: ['scarce', 'sparse', 'insufficient', 'rare', 'meager', 'limited'],
  },
  concise: {
    word: 'concise',
    phonetic: '/kənˈsaɪs/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Giving a lot of information clearly and in a few words; brief but comprehensive.',
            example: 'A concise summary helps readers grasp the main point right away.',
          },
        ],
        synonyms: ['brief', 'succinct', 'compact', 'terse', 'crisp', 'pithy', 'short'],
        antonyms: ['wordy', 'verbose', 'lengthy', 'rambling', 'long-winded', 'prolix'],
      },
    ],
    synonyms: ['brief', 'succinct', 'compact', 'terse', 'crisp', 'pithy', 'short'],
    antonyms: ['wordy', 'verbose', 'lengthy', 'rambling', 'long-winded'],
  },
  diligent: {
    word: 'diligent',
    phonetic: '/ˈdɪl.ɪ.dʒənt/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Having or showing care and conscientiousness in one’s work or duties.',
            example: 'Diligent study over six months transformed her writing clarity.',
          },
        ],
        synonyms: ['hardworking', 'industrious', 'conscientious', 'thorough', 'attentive', 'dedicated', 'persevering'],
        antonyms: ['lazy', 'careless', 'negligent', 'idle', 'sloppy', 'indifferent'],
      },
    ],
    synonyms: ['hardworking', 'industrious', 'conscientious', 'thorough', 'attentive', 'dedicated'],
    antonyms: ['lazy', 'careless', 'negligent', 'idle', 'sloppy', 'indifferent'],
  },
  happy: {
    word: 'happy',
    phonetic: '/ˈhæp.i/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Feeling or showing pleasure, contentment, or joy.',
            example: 'They were happy to receive a clear explanation of the rules.',
          },
          {
            definition: 'Fortunate and convenient.',
            example: 'By a happy coincidence, we arrived at the exact same time.',
          },
        ],
        synonyms: ['joyful', 'cheerful', 'glad', 'content', 'delighted', 'pleased', 'elated', 'jubilant'],
        antonyms: ['sad', 'unhappy', 'miserable', 'gloomy', 'sorrowful', 'dejected', 'melancholy'],
      },
    ],
    synonyms: ['joyful', 'cheerful', 'glad', 'content', 'delighted', 'pleased', 'elated', 'jubilant'],
    antonyms: ['sad', 'unhappy', 'miserable', 'gloomy', 'sorrowful', 'dejected'],
  },
  fast: {
    word: 'fast',
    phonetic: '/fɑːst/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Moving or capable of moving at high speed.',
            example: 'A fast reference tool saves valuable time while editing.',
          },
        ],
        synonyms: ['quick', 'rapid', 'swift', 'speedy', 'brisk', 'prompt', 'agile'],
        antonyms: ['slow', 'sluggish', 'gradual', 'leisurely', 'unhurried', 'tardy'],
      },
      {
        partOfSpeech: 'adverb',
        definitions: [
          {
            definition: 'At high speed; quickly.',
            example: 'She learned new idioms remarkably fast.',
          },
        ],
        synonyms: ['quickly', 'rapidly', 'swiftly', 'promptly'],
        antonyms: ['slowly', 'gradually', 'sluggishly'],
      },
    ],
    synonyms: ['quick', 'rapid', 'swift', 'speedy', 'brisk', 'prompt', 'agile'],
    antonyms: ['slow', 'sluggish', 'gradual', 'leisurely', 'unhurried'],
  },
  strong: {
    word: 'strong',
    phonetic: '/strɒŋ/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Having the power to move heavy weights or perform demanding physical tasks.',
            example: 'A strong foundation in grammar improves every sentence you write.',
          },
          {
            definition: 'Able to withstand great force or pressure; convincing and well-founded.',
            example: 'She presented a strong argument backed by clear examples.',
          },
        ],
        synonyms: ['powerful', 'sturdy', 'robust', 'mighty', 'solid', 'resilient', 'potent', 'compelling'],
        antonyms: ['weak', 'frail', 'feeble', 'fragile', 'flimsy', 'delicate', 'powerless'],
      },
    ],
    synonyms: ['powerful', 'sturdy', 'robust', 'mighty', 'solid', 'resilient', 'potent', 'compelling'],
    antonyms: ['weak', 'frail', 'feeble', 'fragile', 'flimsy', 'delicate'],
  },
  bright: {
    word: 'bright',
    phonetic: '/braɪt/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Giving out or reflecting a lot of light; shining.',
            example: 'Morning sunlight made the study room bright and inviting.',
          },
          {
            definition: 'Intelligent and quick-witted.',
            example: 'She is a bright student who asks thoughtful questions.',
          },
        ],
        synonyms: ['luminous', 'radiant', 'vivid', 'brilliant', 'shining', 'clever', 'intelligent', 'cheerful'],
        antonyms: ['dim', 'dark', 'dull', 'gloomy', 'faded', 'cloudy', 'murky'],
      },
    ],
    synonyms: ['luminous', 'radiant', 'vivid', 'brilliant', 'shining', 'clever', 'intelligent'],
    antonyms: ['dim', 'dark', 'dull', 'gloomy', 'faded', 'cloudy'],
  },
  brave: {
    word: 'brave',
    phonetic: '/breɪv/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Ready to face and endure danger or pain; showing courage.',
            example: 'It takes a brave speaker to practice a new language in front of an audience.',
          },
        ],
        synonyms: ['courageous', 'bold', 'fearless', 'valiant', 'heroic', 'daring', 'gallant'],
        antonyms: ['cowardly', 'timid', 'fearful', 'afraid', 'faint-hearted', 'shy'],
      },
    ],
    synonyms: ['courageous', 'bold', 'fearless', 'valiant', 'heroic', 'daring', 'gallant'],
    antonyms: ['cowardly', 'timid', 'fearful', 'afraid', 'faint-hearted'],
  },
  calm: {
    word: 'calm',
    phonetic: '/kɑːm/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Not showing or feeling nervousness, anger, or other strong emotions.',
            example: 'Keep a calm tone when explaining complex concepts.',
          },
        ],
        synonyms: ['peaceful', 'serene', 'tranquil', 'composed', 'quiet', 'relaxed', 'placid'],
        antonyms: ['anxious', 'agitated', 'stormy', 'turbulent', 'nervous', 'chaotic', 'frantic'],
      },
    ],
    synonyms: ['peaceful', 'serene', 'tranquil', 'composed', 'quiet', 'relaxed', 'placid'],
    antonyms: ['anxious', 'agitated', 'stormy', 'turbulent', 'nervous', 'chaotic'],
  },
  clear: {
    word: 'clear',
    phonetic: '/klɪər/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Easy to perceive, understand, or interpret.',
            example: 'Use clear headings so readers can scan your essay effortlessly.',
          },
          {
            definition: 'Transparent; unclouded.',
            example: 'The mountain stream was crystal clear.',
          },
        ],
        synonyms: ['lucid', 'plain', 'distinct', 'transparent', 'obvious', 'coherent', 'unambiguous'],
        antonyms: ['unclear', 'vague', 'ambiguous', 'obscure', 'murky', 'confusing', 'blurry'],
      },
    ],
    synonyms: ['lucid', 'plain', 'distinct', 'transparent', 'obvious', 'coherent', 'unambiguous'],
    antonyms: ['unclear', 'vague', 'ambiguous', 'obscure', 'murky', 'confusing'],
  },
  important: {
    word: 'important',
    phonetic: '/ɪmˈpɔː.tənt/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Of great significance or value; likely to have a profound effect on success or survival.',
            example: 'Consistent daily reading is an important habit for vocabulary growth.',
          },
        ],
        synonyms: ['significant', 'essential', 'vital', 'crucial', 'major', 'key', 'notable', 'pivotal'],
        antonyms: ['trivial', 'unimportant', 'minor', 'insignificant', 'negligible', 'petty'],
      },
    ],
    synonyms: ['significant', 'essential', 'vital', 'crucial', 'major', 'key', 'notable', 'pivotal'],
    antonyms: ['trivial', 'unimportant', 'minor', 'insignificant', 'negligible'],
  },
  simple: {
    word: 'simple',
    phonetic: '/ˈsɪm.pəl/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Easily understood or done; presenting no difficulty.',
            example: 'Simple sentences are often stronger than overly tangled ones.',
          },
          {
            definition: 'Plain, basic, or uncomplicated in form, nature, or design.',
            example: 'They preferred a simple layout with clear typography.',
          },
        ],
        synonyms: ['easy', 'straightforward', 'plain', 'basic', 'uncomplicated', 'effortless', 'clear'],
        antonyms: ['complex', 'complicated', 'difficult', 'intricate', 'elaborate', 'hard'],
      },
    ],
    synonyms: ['easy', 'straightforward', 'plain', 'basic', 'uncomplicated', 'effortless'],
    antonyms: ['complex', 'complicated', 'difficult', 'intricate', 'elaborate', 'hard'],
  },
  ancient: {
    word: 'ancient',
    phonetic: '/ˈeɪn.ʃənt/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Belonging to the very distant past and no longer in existence.',
            example: 'Sanskrit is one of the oldest ancient languages still studied worldwide.',
          },
        ],
        synonyms: ['old', 'archaic', 'antique', 'historic', 'aged', 'primordial', 'venerable'],
        antonyms: ['modern', 'new', 'contemporary', 'recent', 'current', 'fresh'],
      },
    ],
    synonyms: ['old', 'archaic', 'antique', 'historic', 'aged', 'primordial'],
    antonyms: ['modern', 'new', 'contemporary', 'recent', 'current'],
  },
  generous: {
    word: 'generous',
    phonetic: '/ˈdʒen.ər.əs/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Showing a readiness to give more of something, such as time or kindness, than is strictly necessary.',
            example: 'She was generous with her time when mentoring new writers.',
          },
        ],
        synonyms: ['charitable', 'kind', 'giving', 'benevolent', 'liberal', 'magnanimous', 'unselfish'],
        antonyms: ['selfish', 'stingy', 'greedy', 'miserly', 'mean', 'tightfisted'],
      },
    ],
    synonyms: ['charitable', 'kind', 'giving', 'benevolent', 'liberal', 'magnanimous'],
    antonyms: ['selfish', 'stingy', 'greedy', 'miserly', 'mean'],
  },
  expand: {
    word: 'expand',
    phonetic: '/ɪkˈspænd/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'Become or make larger or more extensive.',
            example: 'Reading widely helps you expand your active vocabulary.',
          },
        ],
        synonyms: ['grow', 'enlarge', 'extend', 'broaden', 'widen', 'increase', 'develop'],
        antonyms: ['shrink', 'contract', 'reduce', 'narrow', 'diminish', 'compress'],
      },
    ],
    synonyms: ['grow', 'enlarge', 'extend', 'broaden', 'widen', 'increase', 'develop'],
    antonyms: ['shrink', 'contract', 'reduce', 'narrow', 'diminish'],
  },
  create: {
    word: 'create',
    phonetic: '/kriˈeɪt/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'Bring something into existence; produce through imaginative skill.',
            example: 'You can create custom vocabulary lists for exam preparation.',
          },
        ],
        synonyms: ['build', 'make', 'produce', 'design', 'craft', 'generate', 'invent', 'compose'],
        antonyms: ['destroy', 'demolish', 'ruin', 'erase', 'dismantle', 'abolish'],
      },
    ],
    synonyms: ['build', 'make', 'produce', 'design', 'craft', 'generate', 'invent', 'compose'],
    antonyms: ['destroy', 'demolish', 'ruin', 'erase', 'dismantle'],
  },
  improve: {
    word: 'improve',
    phonetic: '/ɪmˈpruːv/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'Make or become better in quality, performance, or condition.',
            example: 'Daily speaking practice will steadily improve your fluency.',
          },
        ],
        synonyms: ['enhance', 'refine', 'upgrade', 'strengthen', 'advance', 'polish', 'better'],
        antonyms: ['worsen', 'deteriorate', 'decline', 'degrade', 'weaken', 'impair'],
      },
    ],
    synonyms: ['enhance', 'refine', 'upgrade', 'strengthen', 'advance', 'polish', 'better'],
    antonyms: ['worsen', 'deteriorate', 'decline', 'degrade', 'weaken'],
  },
  honest: {
    word: 'honest',
    phonetic: '/ˈɒn.ɪst/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Free of deceit and untruthfulness; sincere and trustworthy.',
            example: 'The tool gives an honest notice whenever a word is not found.',
          },
        ],
        synonyms: ['truthful', 'sincere', 'candid', 'frank', 'genuine', 'trustworthy', 'upright'],
        antonyms: ['dishonest', 'deceitful', 'false', 'insincere', 'fraudulent', 'untruthful'],
      },
    ],
    synonyms: ['truthful', 'sincere', 'candid', 'frank', 'genuine', 'trustworthy'],
    antonyms: ['dishonest', 'deceitful', 'false', 'insincere', 'fraudulent'],
  },
  accurate: {
    word: 'accurate',
    phonetic: '/ˈæk.jə.rət/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Correct in all details; exact and free from error.',
            example: 'An accurate translation respects both grammar and cultural context.',
          },
        ],
        synonyms: ['precise', 'exact', 'correct', 'faithful', 'true', 'reliable', 'flawless'],
        antonyms: ['inaccurate', 'wrong', 'incorrect', 'imprecise', 'erroneous', 'flawed'],
      },
    ],
    synonyms: ['precise', 'exact', 'correct', 'faithful', 'true', 'reliable'],
    antonyms: ['inaccurate', 'wrong', 'incorrect', 'imprecise', 'erroneous'],
  },
  language: {
    word: 'language',
    phonetic: '/ˈlæŋ.ɡwɪdʒ/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'The principal method of human communication, consisting of words used in a structured and conventional way.',
            example: 'Learning a second language broadens cultural understanding.',
          },
          {
            definition: 'The style of a piece of writing or speech.',
            example: 'The author uses vivid yet accessible language throughout the essay.',
          },
        ],
        synonyms: ['tongue', 'speech', 'dialect', 'idiom', 'vernacular', 'diction', 'expression'],
        antonyms: ['silence', 'muteness'],
      },
    ],
    synonyms: ['tongue', 'speech', 'dialect', 'idiom', 'vernacular', 'diction'],
    antonyms: ['silence'],
  },
  vocabulary: {
    word: 'vocabulary',
    phonetic: '/vəˈkæb.jə.lər.i/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'The body of words used in a particular language or known by an individual person.',
            example: 'Keeping a personal notebook is a reliable way to build vocabulary.',
          },
        ],
        synonyms: ['lexicon', 'wordbook', 'glossary', 'terminology', 'diction', 'words'],
        antonyms: [],
      },
    ],
    synonyms: ['lexicon', 'wordbook', 'glossary', 'terminology', 'diction'],
    antonyms: [],
  },
  translate: {
    word: 'translate',
    phonetic: '/trænzˈleɪt/',
    meanings: [
      {
        partOfSpeech: 'verb',
        definitions: [
          {
            definition: 'Express the sense of words or text in another language.',
            example: 'She can translate technical articles from Hindi to English effortlessly.',
          },
        ],
        synonyms: ['interpret', 'render', 'convert', 'transcribe', 'paraphrase', 'decode'],
        antonyms: ['mistranslate', 'garble', 'obscure'],
      },
    ],
    synonyms: ['interpret', 'render', 'convert', 'transcribe', 'paraphrase'],
    antonyms: ['mistranslate', 'obscure'],
  },
  optimistic: {
    word: 'optimistic',
    phonetic: '/ˌɒp.tɪˈmɪs.tɪk/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Hopeful and confident about the future.',
            example: 'She remained optimistic about achieving fluency before graduation.',
          },
        ],
        synonyms: ['hopeful', 'positive', 'confident', 'upbeat', 'encouraging', 'sanguine'],
        antonyms: ['pessimistic', 'gloomy', 'cynical', 'hopeless', 'negative', 'doubtful'],
      },
    ],
    synonyms: ['hopeful', 'positive', 'confident', 'upbeat', 'encouraging', 'sanguine'],
    antonyms: ['pessimistic', 'gloomy', 'cynical', 'hopeless', 'negative'],
  },
  curious: {
    word: 'curious',
    phonetic: '/ˈkjʊə.ri.əs/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Eager to know or learn something.',
            example: 'Curious readers look up unfamiliar expressions as soon as they encounter them.',
          },
        ],
        synonyms: ['inquisitive', 'interested', 'eager', 'questioning', 'attentive', 'investigative'],
        antonyms: ['indifferent', 'apathetic', 'uninterested', 'unconcerned', 'bored'],
      },
    ],
    synonyms: ['inquisitive', 'interested', 'eager', 'questioning', 'attentive'],
    antonyms: ['indifferent', 'apathetic', 'uninterested', 'unconcerned'],
  },
  success: {
    word: 'success',
    phonetic: '/səkˈses/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'The accomplishment of an aim or purpose.',
            example: 'Consistent habits are the quiet foundation of long-term success.',
          },
        ],
        synonyms: ['achievement', 'triumph', 'victory', 'accomplishment', 'prosperity', 'attainment'],
        antonyms: ['failure', 'defeat', 'loss', 'collapse', 'setback'],
      },
    ],
    synonyms: ['achievement', 'triumph', 'victory', 'accomplishment', 'prosperity'],
    antonyms: ['failure', 'defeat', 'loss', 'setback'],
  },
  knowledge: {
    word: 'knowledge',
    phonetic: '/ˈnɒl.ɪdʒ/',
    meanings: [
      {
        partOfSpeech: 'noun',
        definitions: [
          {
            definition: 'Facts, information, and skills acquired through experience or education.',
            example: 'Practical knowledge grows fastest when paired with daily application.',
          },
        ],
        synonyms: ['wisdom', 'understanding', 'learning', 'insight', 'awareness', 'comprehension', 'expertise'],
        antonyms: ['ignorance', 'unawareness', 'inexperience', 'naivety'],
      },
    ],
    synonyms: ['wisdom', 'understanding', 'learning', 'insight', 'awareness', 'comprehension'],
    antonyms: ['ignorance', 'unawareness', 'inexperience'],
  },
  friendly: {
    word: 'friendly',
    phonetic: '/ˈfrend.li/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Kind and pleasant; acting like a friend.',
            example: 'A friendly greeting immediately puts conversation partners at ease.',
          },
        ],
        synonyms: ['warm', 'welcoming', 'cordial', 'amiable', 'kind', 'approachable', 'affable'],
        antonyms: ['hostile', 'unfriendly', 'cold', 'aloof', 'rude', 'antagonistic'],
      },
    ],
    synonyms: ['warm', 'welcoming', 'cordial', 'amiable', 'kind', 'approachable'],
    antonyms: ['hostile', 'unfriendly', 'cold', 'aloof', 'rude'],
  },
  difficult: {
    word: 'difficult',
    phonetic: '/ˈdɪf.ɪ.kəlt/',
    meanings: [
      {
        partOfSpeech: 'adjective',
        definitions: [
          {
            definition: 'Needing much effort or skill to accomplish, deal with, or understand.',
            example: 'Irregular verbs can feel difficult until you group them by pattern.',
          },
        ],
        synonyms: ['hard', 'challenging', 'tough', 'demanding', 'complex', 'arduous', 'tricky'],
        antonyms: ['easy', 'simple', 'effortless', 'straightforward', 'manageable'],
      },
    ],
    synonyms: ['hard', 'challenging', 'tough', 'demanding', 'complex', 'arduous'],
    antonyms: ['easy', 'simple', 'effortless', 'straightforward'],
  },
};
