import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Info, Mail, Send } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [validatedPreview, setValidatedPreview] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and message.');
      setValidatedPreview(false);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      setValidatedPreview(false);
      return;
    }
    setError('');
    setValidatedPreview(true);
  };

  return (
    <>
      <SeoHead
        title="Contact Us – RajLanguageBox | RajToolBox Network"
        description="Get in touch with RajLanguageBox and founder Raj Singh Sengar for tool suggestions, bug reports, or RajToolBox Network inquiries."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-16 space-y-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-[#64748B] dark:text-slate-400"
        >
          <Link to="/" className="hover:text-[#0D9488]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-semibold text-[#102A43] dark:text-white">Contact Us</span>
        </nav>

        <header className="space-y-3">
          <p className="text-xs font-semibold text-[#0D9488] dark:text-[#14B8A6]">
            RajLanguageBox · RajToolBox Network
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-2xl leading-relaxed">
            Have a suggestion for a new language utility, spotted a dictionary or verb rule to
            refine, or want to connect with the RajToolBox Network? Use the form below.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-6 sm:p-8 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#F0FDFA]/60 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 text-sm text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-11 px-3.5 rounded-xl bg-[#F0FDFA]/60 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 text-sm text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Tool feedback, feature request, or general inquiry"
                className="w-full h-11 px-3.5 rounded-xl bg-[#F0FDFA]/60 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 text-sm text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-[#64748B] dark:text-slate-400 mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your feedback or question..."
                className="w-full p-3.5 rounded-xl bg-[#F0FDFA]/60 dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 text-sm text-[#172B3A] dark:text-white focus:outline-none focus:border-[#0D9488]"
              />
            </div>

            {error && <p className="text-xs font-semibold text-[#EA5E54]">{error}</p>}

            {validatedPreview && (
              <div
                role="status"
                className="rounded-xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/30 p-4 text-xs sm:text-sm text-[#102A43] dark:text-slate-100 space-y-1.5"
              >
                <p className="font-bold text-[#0D9488] dark:text-[#14B8A6]">
                  Form Validated — Email Backend Not Yet Connected
                </p>
                <p className="text-[#64748B] dark:text-slate-300 leading-relaxed">
                  Your message was validated locally, <strong>not transmitted</strong>, because no
                  email delivery backend is currently configured on this deployment. Connect a
                  provider (see the setup guide on the right) to enable real inbox delivery.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Validate &amp; Preview Submission</span>
            </button>
          </form>

          <aside className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#0D9488] dark:text-[#14B8A6]">
                <Mail className="w-5 h-5" />
                <h2 className="text-base font-bold text-[#102A43] dark:text-white">
                  Platform Details
                </h2>
              </div>
              <dl className="space-y-2 text-sm">
                <div>
                  <dt className="text-xs text-[#64748B] dark:text-slate-400">Website</dt>
                  <dd className="font-semibold text-[#102A43] dark:text-white">
                    https://rajlanguagebox.online
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#64748B] dark:text-slate-400">Founder</dt>
                  <dd className="font-semibold text-[#102A43] dark:text-white">
                    Raj Singh Sengar
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#64748B] dark:text-slate-400">Parent Network</dt>
                  <dd className="font-semibold text-[#102A43] dark:text-white">
                    RajToolBox Network
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-2xl bg-[#F0FDFA] dark:bg-[#102A38] border border-[#0D9488]/20 dark:border-white/10 p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#0D9488] dark:text-[#14B8A6]">
                <Info className="w-5 h-5 shrink-0" />
                <h2 className="text-base font-bold text-[#102A43] dark:text-white">
                  Connecting a Real Email Service
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#64748B] dark:text-slate-300 leading-relaxed">
                To deliver form submissions to your inbox in production (Vercel or Node.js):
              </p>
              <ol className="text-xs sm:text-sm text-[#172B3A] dark:text-slate-200 space-y-2 list-decimal pl-4">
                <li>
                  Create a form endpoint with <strong>Formspree</strong>, <strong>Web3Forms</strong>,
                  or a serverless function using <strong>Resend</strong> / <strong>Nodemailer</strong>.
                </li>
                <li>
                  Store any private API keys strictly in server environment variables (never inside
                  client-side Vite variables).
                </li>
                <li>
                  Replace the local validation handler in <code className="font-mono text-xs">ContactPage.tsx</code> with a{' '}
                  <code className="font-mono text-xs">fetch('/api/contact', {'{ method: "POST" }'})</code> request.
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
