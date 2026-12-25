import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronRight, Info, Mail, Send } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

const CONTACT_EMAIL = 'rajdailytools@gmail.com';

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

  const mailtoSubject = encodeURIComponent(
    subject.trim() || `Message from ${name.trim() || 'RajLanguageBox visitor'}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
  );
  const mailtoDraftHref = `mailto:${CONTACT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <>
      <SeoHead
        title="Contact Us – RajLanguageBox | RajToolBox Network"
        description="Get in touch with RajLanguageBox and founder Raj Singh Sengar at rajdailytools@gmail.com for tool suggestions, bug reports, or RajToolBox Network inquiries."
        path="/contact"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact Us', path: '/contact' },
        ]}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-14 space-y-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-[#69717D] dark:text-[#B5A5AC]"
        >
          <Link to="/" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-[#252832] dark:text-[#FFF7E8]">Contact Us</span>
        </nav>

        <header className="space-y-2.5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
            RajLanguageBox · RajToolBox Network
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8]">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-[#69717D] dark:text-[#C8BBC0] max-w-2xl leading-relaxed">
            Have a suggestion for a new language tool or guide, spotted a correction, or want to reach the RajToolBox Network? Email us directly or prepare your message below.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
          <form onSubmit={handleSubmit} className="lg:col-span-7 card-cream-3d rounded-3xl p-6 sm:p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-bold text-[#69717D] dark:text-[#B5A5AC] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setValidatedPreview(false);
                  }}
                  placeholder="Your name"
                  className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white focus:outline-none focus:border-[#E5A900]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-bold text-[#69717D] dark:text-[#B5A5AC] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setValidatedPreview(false);
                  }}
                  placeholder="you@example.com"
                  className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white focus:outline-none focus:border-[#E5A900]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-bold text-[#69717D] dark:text-[#B5A5AC] mb-1.5">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setValidatedPreview(false);
                }}
                placeholder="Tool feedback, guide suggestion, or general inquiry"
                className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white focus:outline-none focus:border-[#E5A900]"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-bold text-[#69717D] dark:text-[#B5A5AC] mb-1.5">
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  setValidatedPreview(false);
                }}
                placeholder="Share your feedback or question..."
                className="w-full p-3.5 rounded-xl bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm text-[#252832] dark:text-white focus:outline-none focus:border-[#E5A900]"
              />
            </div>

            {error && <p className="text-xs font-bold text-[#B91C1C] dark:text-[#FCA5A5]">{error}</p>}

            {validatedPreview && (
              <div
                role="status"
                className="rounded-2xl bg-[#FFF7E8] dark:bg-[#160D12] border border-[#E5A900]/45 p-4 text-xs sm:text-sm space-y-3"
              >
                <div className="space-y-1">
                  <p className="font-extrabold text-[#800F35] dark:text-[#F2C14E]">
                    Message Validated — Ready to Send via Email
                  </p>
                  <p className="text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
                    This form validates locally and does not automatically submit to a mail server. Click below to open your validated message in your default email app addressed to{' '}
                    <strong>{CONTACT_EMAIL}</strong>.
                  </p>
                </div>
                <a
                  href={mailtoDraftHref}
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-full btn-mustard-3d text-xs sm:text-sm font-extrabold"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open Email Draft to {CONTACT_EMAIL}</span>
                </a>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 h-11 px-6 rounded-full btn-burgundy-3d text-sm font-extrabold cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Validate &amp; Prepare Message</span>
            </button>
          </form>

          <aside className="lg:col-span-5 space-y-5">
            <div className="card-cream-3d rounded-3xl p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#800F35] dark:text-[#F2C14E]">
                <Mail className="w-5 h-5" />
                <h2 className="text-base font-extrabold text-[#252832] dark:text-[#FFF7E8]">
                  Contact Details
                </h2>
              </div>
              <dl className="space-y-2.5 text-sm">
                <div>
                  <dt className="text-xs text-[#69717D] dark:text-[#B5A5AC]">Email</dt>
                  <dd className="font-bold">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-[#800F35] dark:text-[#F2C14E] hover:underline break-all"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#69717D] dark:text-[#B5A5AC]">Website</dt>
                  <dd className="font-bold text-[#252832] dark:text-white break-all">
                    https://www.rajlanguagebox.online/
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#69717D] dark:text-[#B5A5AC]">Founder</dt>
                  <dd className="font-bold">
                    <Link
                      to="/about-founder"
                      className="text-[#252832] dark:text-white hover:text-[#800F35] dark:hover:text-[#F2C14E] hover:underline"
                    >
                      Raj Singh Sengar (B.Sc. Physics)
                    </Link>
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#69717D] dark:text-[#B5A5AC]">Parent Network</dt>
                  <dd className="font-bold">
                    <a
                      href="https://www.rajtoolbox.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#252832] dark:text-white hover:text-[#800F35] dark:hover:text-[#F2C14E] hover:underline"
                    >
                      <span>RajToolBox Network</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-3xl bg-[#FFF7E8] dark:bg-[#24131C] border border-[#E7DDE0] dark:border-white/10 p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-[#800F35] dark:text-[#F2C14E]">
                <Info className="w-5 h-5 shrink-0" />
                <h2 className="text-base font-extrabold text-[#252832] dark:text-[#FFF7E8]">
                  Direct Email Recommended
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
                For the fastest delivery, click{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-bold text-[#800F35] dark:text-[#F2C14E] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>{' '}
                or use the validated form to launch a prefilled draft in your email client.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
