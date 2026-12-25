import { useState } from 'react';
import { Download, Mail, PenLine } from 'lucide-react';
import { CopyButton } from '../components/CopyButton';

function saveTxt(name: string, text: string) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

export function SentenceGeneratorTool() {
  const [keyword, setKeyword] = useState('confidence');
  const [context, setContext] = useState<'Daily Life' | 'Study' | 'Workplace' | 'Travel'>('Study');
  const [tone, setTone] = useState<'Clear' | 'Formal' | 'Friendly'>('Clear');
  const [sentences, setSentences] = useState<string[]>([]);

  const generate = () => {
    const k = keyword.trim() || 'communication';
    const bank: Record<string, Record<string, string[]>> = {
      'Daily Life': {
        Clear: [
          `Focusing on ${k} every morning makes daily routines smoother.`,
          `Small habits build strong ${k} over time.`,
          `We noticed a real improvement in ${k} after just two weeks.`,
        ],
        Formal: [
          `Consistent attention to ${k} contributes meaningfully to everyday well-being.`,
          `Individuals who prioritize ${k} often experience more organized routines.`,
          `Maintaining steady ${k} remains beneficial across changing circumstances.`,
        ],
        Friendly: [
          `It feels great when a bit of daily practice boosts your ${k}!`,
          `Have you noticed how much easier things feel with stronger ${k}?`,
          `Let’s keep cheering each other on as we grow our ${k}.`,
        ],
      },
      Study: {
        Clear: [
          `Regular reading practice helps students build ${k} steadily.`,
          `Taking organized notes is a practical way to strengthen ${k}.`,
          `Reviewing examples aloud reinforces ${k} before exams.`,
        ],
        Formal: [
          `Structured academic study substantially enhances ${k} among learners.`,
          `Deliberate review schedules provide measurable support for ${k}.`,
          `Educators recommend active recall exercises to cultivate lasting ${k}.`,
        ],
        Friendly: [
          `Studying with a friend is a fun way to level up your ${k}!`,
          `Don’t worry about small mistakes—each one helps grow your ${k}.`,
          `A short 15-minute review today keeps your ${k} moving forward.`,
        ],
      },
      Workplace: {
        Clear: [
          `Clear updates help every team member maintain ${k} during busy weeks.`,
          `Our project schedule supports steady ${k} across departments.`,
          `Sharing concise feedback builds trust and ${k} at work.`,
        ],
        Formal: [
          `Transparent documentation reinforces ${k} across international teams.`,
          `Leadership encourages proactive habits that sustain ${k} throughout each quarter.`,
          `Consistent follow-through remains essential to professional ${k}.`,
        ],
        Friendly: [
          `Thanks for sharing those clear notes—it really helps our team’s ${k}!`,
          `A quick check-in call keeps everyone aligned and boosts ${k}.`,
          `Appreciate how smoothly we’ve been building ${k} on this project.`,
        ],
      },
      Travel: {
        Clear: [
          `Learning five local greetings adds ${k} to any international trip.`,
          `Preparing a simple phrase list supports ${k} at airports and stations.`,
          `Polite questions always make travel ${k} much easier.`,
        ],
        Formal: [
          `Basic familiarity with the host language greatly improves ${k} while traveling abroad.`,
          `Advance preparation ensures greater ${k} when navigating unfamiliar transit hubs.`,
          `Respectful cross-cultural etiquette promotes lasting ${k} during international visits.`,
        ],
        Friendly: [
          `Trying out a new greeting with locals gives instant ${k}!`,
          `Packing a tiny phrasebook is a handy boost for travel ${k}.`,
          `Even one polite sentence goes a long way toward friendly ${k}.`,
        ],
      },
    };
    setSentences(bank[context][tone]);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label htmlFor="sg-kw" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Keyword / Topic</label>
          <input id="sg-kw" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="e.g., fluency" className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white" />
        </div>
        <div>
          <label htmlFor="sg-ctx" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Context</label>
          <select id="sg-ctx" value={context} onChange={(e) => setContext(e.target.value as typeof context)} className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-white">
            {(['Daily Life', 'Study', 'Workplace', 'Travel'] as const).map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="sg-tone" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Tone</label>
          <select id="sg-tone" value={tone} onChange={(e) => setTone(e.target.value as typeof tone)} className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-white">
            {(['Clear', 'Formal', 'Friendly'] as const).map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={generate} className="inline-flex items-center gap-2 h-11 px-6 rounded-xl btn-mustard-3d text-[#252832] text-sm font-bold cursor-pointer">
          <PenLine className="w-4 h-4" />
          Generate Sentences
        </button>
        {sentences.length > 0 && <CopyButton text={sentences.join('\n')} label="Copy All" />}
      </div>

      {sentences.length > 0 && (
        <div className="space-y-2.5">
          {sentences.map((s, idx) => (
            <div key={idx} className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/12 p-4 flex items-center justify-between gap-4">
              <p className="text-sm sm:text-base text-[#252832] dark:text-white">{s}</p>
              <CopyButton text={s} label="Copy" size="sm" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ParagraphGeneratorTool() {
  const [topic, setTopic] = useState('morning reading');
  const [points, setPoints] = useState('improves focus throughout the day\nbuilds vocabulary naturally\nencourages calm thinking');
  const [style, setStyle] = useState<'Informative' | 'Persuasive' | 'Academic' | 'Reflective'>('Informative');
  const [result, setResult] = useState('');

  const build = () => {
    const cleanTopic = topic.trim() || 'daily learning';
    const items = points
      .split(/\n|;/)
      .map((p) => p.trim().replace(/\.+$/, ''))
      .filter(Boolean);
    if (items.length === 0) return;

    const openers = {
      Informative: `${cleanTopic[0].toUpperCase() + cleanTopic.slice(1)} plays an important role in steady personal growth.`,
      Persuasive: `Making time for ${cleanTopic} is one of the smartest habits anyone can adopt.`,
      Academic: `Recent educational practice demonstrates the clear value of ${cleanTopic}.`,
      Reflective: `Over time, I have come to appreciate how deeply ${cleanTopic} shapes daily progress.`,
    };
    const transitions = ['First,', 'Furthermore,', 'Additionally,', 'Most importantly,'];
    const closers = {
      Informative: `In summary, regular attention to ${cleanTopic} brings dependable, lasting benefits.`,
      Persuasive: `For these reasons, embracing ${cleanTopic} today is a practical step worth taking.`,
      Academic: `Consequently, incorporating ${cleanTopic} into structured study yields measurable improvement.`,
      Reflective: `Ultimately, ${cleanTopic} reminds us that small consistent choices matter most.`,
    };

    const body = items.map((pt, i) => `${transitions[i % transitions.length]} it ${pt}.`).join(' ');
    setResult(`${openers[style]} ${body} ${closers[style]}`);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="pg-topic" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Main Topic</label>
          <input id="pg-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white" />
        </div>
        <div>
          <label htmlFor="pg-style" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Paragraph Style</label>
          <select id="pg-style" value={style} onChange={(e) => setStyle(e.target.value as typeof style)} className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-white">
            {(['Informative', 'Persuasive', 'Academic', 'Reflective'] as const).map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="pg-pts" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Supporting Points (one per line)</label>
        <textarea id="pg-pts" rows={4} value={points} onChange={(e) => setPoints(e.target.value)} className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-3.5 text-sm text-[#252832] dark:text-white" />
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={build} className="h-11 px-6 rounded-xl btn-burgundy-3d text-white text-sm font-semibold cursor-pointer">
          Build Paragraph
        </button>
        {result && <CopyButton text={result} label="Copy Paragraph" />}
        {result && (
          <button type="button" onClick={() => saveTxt('paragraph-draft.txt', result)} className="inline-flex items-center gap-1.5 h-11 px-4 rounded-xl border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#570D28] dark:text-[#F2C14E] cursor-pointer">
            <Download className="w-4 h-4" />
            TXT
          </button>
        )}
      </div>

      {result && (
        <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E5A900]/45 p-5">
          <p className="text-sm sm:text-base text-[#252832] dark:text-white leading-relaxed">{result}</p>
        </div>
      )}
    </div>
  );
}

export function EssayWritingHelperTool() {
  const [essayType, setEssayType] = useState<'Argumentative' | 'Expository' | 'Persuasive' | 'Compare & Contrast'>('Argumentative');
  const [topic, setTopic] = useState('Benefits of Bilingual Education');
  const [thesis, setThesis] = useState('Learning two languages strengthens problem-solving, cultural empathy, and long-term career flexibility.');
  const [pointOne, setPointOne] = useState('Cognitive flexibility and memory benefits');
  const [pointTwo, setPointTwo] = useState('Broader communication and global career opportunities');
  const [outline, setOutline] = useState('');

  const buildOutline = () => {
    const text = [
      `${essayType.toUpperCase()} ESSAY OUTLINE: ${topic || 'Untitled Topic'}`,
      '',
      'I. Introduction',
      '   - Hook: Open with a relatable question, fact, or real-life observation.',
      `   - Background: Briefly introduce why "${topic}" matters today.`,
      `   - Thesis Statement: ${thesis || '[State your main claim clearly]'}`,
      '',
      'II. Body Paragraph 1',
      `   - Main Idea: ${pointOne || '[First supporting argument]'}`,
      '   - Evidence / Example: Include one clear example or source.',
      '   - Link: Connect back to your thesis statement.',
      '',
      'III. Body Paragraph 2',
      `   - Main Idea: ${pointTwo || '[Second supporting argument]'}`,
      '   - Evidence / Example: Contrast or illustrate with practical detail.',
      '   - Link: Show how it strengthens your central claim.',
      '',
      essayType === 'Argumentative' || essayType === 'Persuasive'
        ? 'IV. Counterargument & Response\n   - Acknowledge one reasonable opposing view.\n   - Respond respectfully with balanced reasoning.'
        : 'IV. Deeper Analysis & Synthesis\n   - Connect both body ideas together clearly.\n   - Explain practical implications for readers.',
      '',
      'V. Conclusion',
      '   - Restate your thesis in fresh wording.',
      '   - Summarize your strongest points without adding brand-new facts.',
      '   - Closing takeaway for the reader.',
    ].join('\n');
    setOutline(text);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="ew-type" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Essay Type</label>
          <select id="ew-type" value={essayType} onChange={(e) => setEssayType(e.target.value as typeof essayType)} className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-white">
            {(['Argumentative', 'Expository', 'Persuasive', 'Compare & Contrast'] as const).map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="ew-topic" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Essay Topic</label>
          <input id="ew-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white" />
        </div>
      </div>

      <div>
        <label htmlFor="ew-thesis" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Thesis Statement</label>
        <textarea id="ew-thesis" rows={2} value={thesis} onChange={(e) => setThesis(e.target.value)} className="w-full rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 p-3 text-sm text-[#252832] dark:text-white" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input value={pointOne} onChange={(e) => setPointOne(e.target.value)} placeholder="Key Point 1" className="h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white" />
        <input value={pointTwo} onChange={(e) => setPointTwo(e.target.value)} placeholder="Key Point 2" className="h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white" />
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={buildOutline} className="h-11 px-6 rounded-xl btn-mustard-3d text-[#252832] text-sm font-bold cursor-pointer">
          Generate Outline
        </button>
        {outline && <CopyButton text={outline} label="Copy Outline" />}
        {outline && (
          <button type="button" onClick={() => saveTxt('essay-outline.txt', outline)} className="inline-flex items-center gap-1.5 h-11 px-4 rounded-xl border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#570D28] dark:text-[#F2C14E] cursor-pointer">
            <Download className="w-4 h-4" />
            TXT
          </button>
        )}
      </div>

      <div className="rounded-xl bg-[#F1F2F4] dark:bg-[#1A1015] p-4 text-xs text-[#252832] dark:text-stone-300 space-y-1.5">
        <p className="font-bold text-[#570D28] dark:text-[#F2C14E]">Quick Transition Bank</p>
        <p><strong>Addition:</strong> Furthermore, In addition, Moreover · <strong>Contrast:</strong> However, Nevertheless, On the other hand · <strong>Conclusion:</strong> In summary, Ultimately, Therefore</p>
      </div>

      {outline && (
        <pre className="whitespace-pre-wrap font-sans rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E5A900]/45 p-5 text-sm text-[#252832] dark:text-white leading-relaxed">
          {outline}
        </pre>
      )}
    </div>
  );
}

export function EmailWritingHelperTool() {
  const [scenario, setScenario] = useState<'Follow-Up' | 'Leave Request' | 'Request Information' | 'Thank You' | 'Apology' | 'Introduction'>('Leave Request');
  const [tone, setTone] = useState<'Formal' | 'Professional' | 'Friendly'>('Formal');
  const [recipient, setRecipient] = useState('Ms. Patel');
  const [sender, setSender] = useState('Aarav');
  const [detail, setDetail] = useState('May 12–13 for a family commitment');

  const greeting = tone === 'Formal' ? `Dear ${recipient || 'Sir/Madam'},` : tone === 'Professional' ? `Hello ${recipient || 'Team'},` : `Hi ${recipient || 'there'},`;
  const signOff = tone === 'Formal' ? 'Sincerely,' : tone === 'Professional' ? 'Best regards,' : 'Warmly,';

  const templates: Record<typeof scenario, { subject: string; body: string }> = {
    'Leave Request': {
      subject: `Leave Request — ${detail || 'Upcoming Dates'}`,
      body: `${greeting}\n\nI am writing to kindly request leave for ${detail || 'the requested dates'}. I will ensure my pending tasks are updated and handed over smoothly before my absence.\n\nPlease let me know if any additional information is needed.\n\n${signOff}\n${sender || '[Your Name]'}`,
    },
    'Follow-Up': {
      subject: `Following Up — ${detail || 'Our Recent Conversation'}`,
      body: `${greeting}\n\nI hope this message finds you well. I am writing to gently follow up on ${detail || 'our previous message'}. Whenever convenient, please let me know the next steps.\n\nThank you for your time and assistance.\n\n${signOff}\n${sender || '[Your Name]'}`,
    },
    'Request Information': {
      subject: `Information Request — ${detail || 'Program Details'}`,
      body: `${greeting}\n\nCould you please share additional details regarding ${detail || 'the upcoming schedule'}? Having this information will help me prepare accurately.\n\nThank you in advance for your help.\n\n${signOff}\n${sender || '[Your Name]'}`,
    },
    'Thank You': {
      subject: `Thank You — ${detail || 'Your Support'}`,
      body: `${greeting}\n\nThank you sincerely for ${detail || 'your generous help and guidance'}. I genuinely appreciate the time you took to assist me.\n\nLooking forward to staying in touch.\n\n${signOff}\n${sender || '[Your Name]'}`,
    },
    Apology: {
      subject: `Apologies Regarding ${detail || 'Recent Update'}`,
      body: `${greeting}\n\nI sincerely apologize for ${detail || 'the delay in my response'}. Thank you for your patience, and I am taking care to resolve this promptly.\n\nPlease reach out if you have any questions.\n\n${signOff}\n${sender || '[Your Name]'}`,
    },
    Introduction: {
      subject: `Introduction — ${sender || 'New Connection'}`,
      body: `${greeting}\n\nIt is a pleasure to connect with you. I am ${sender || '[Your Name]'}, and I am reaching out regarding ${detail || 'our shared work'}.\n\nI would be glad to speak briefly whenever it suits your schedule.\n\n${signOff}\n${sender || '[Your Name]'}`,
    },
  };

  const current = templates[scenario];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label htmlFor="em-scen" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Scenario</label>
          <select id="em-scen" value={scenario} onChange={(e) => setScenario(e.target.value as typeof scenario)} className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-white">
            {(Object.keys(templates) as Array<keyof typeof templates>).map((k) => <option key={k} value={k}>{k}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="em-tone" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Tone</label>
          <select id="em-tone" value={tone} onChange={(e) => setTone(e.target.value as typeof tone)} className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm font-semibold text-[#252832] dark:text-white">
            {(['Formal', 'Professional', 'Friendly'] as const).map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="em-rec" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Recipient</label>
          <input id="em-rec" value={recipient} onChange={(e) => setRecipient(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white" />
        </div>
        <div>
          <label htmlFor="em-send" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Your Name</label>
          <input id="em-send" value={sender} onChange={(e) => setSender(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white" />
        </div>
      </div>

      <div>
        <label htmlFor="em-det" className="block text-xs font-semibold text-[#69717D] dark:text-stone-300 mb-1">Key Detail / Topic</label>
        <input id="em-det" value={detail} onChange={(e) => setDetail(e.target.value)} className="w-full h-11 px-3 rounded-xl bg-[#FFFDF9] dark:bg-[#1A1015] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white" />
      </div>

      <div className="rounded-xl bg-[#FFF7E8] dark:bg-[#1A1015] border border-[#E5A900]/45 p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E7DDE0] dark:border-white/10">
          <div className="flex items-center gap-2 text-sm font-bold text-[#570D28] dark:text-[#F2C14E]">
            <Mail className="w-4 h-4" />
            <span>Subject: {current.subject}</span>
          </div>
          <CopyButton text={current.subject} label="Copy Subject" size="sm" />
        </div>
        <pre className="whitespace-pre-wrap font-sans text-sm text-[#252832] dark:text-white leading-relaxed">
          {current.body}
        </pre>
        <div className="pt-2 flex flex-wrap gap-2">
          <CopyButton text={`Subject: ${current.subject}\n\n${current.body}`} label="Copy Full Email" />
          <CopyButton text={current.body} label="Copy Body" size="sm" />
        </div>
      </div>
    </div>
  );
}
