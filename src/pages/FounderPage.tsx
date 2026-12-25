import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Globe,
  GraduationCap,
  Mail,
  User,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { RajToolBoxNetworkSection } from '../components/RajToolBoxNetworkSection';

const FOUNDER_PHOTO_SRC = '/assets/aistudio/1798105788942_f4e31304.jpg';
const FOUNDER_OG_IMAGE = `https://www.rajlanguagebox.online${FOUNDER_PHOTO_SRC}`;

export function FounderPage() {
  return (
    <>
      <SeoHead
        title="Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics"
        description="Learn about Raj Singh Sengar, B.Sc. Physics graduate and founder of RajToolBox Network, building useful digital platforms, technology tools and online resources."
        path="/about-founder"
        ogType="profile"
        ogImage={FOUNDER_OG_IMAGE}
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
          { name: 'About Founder', path: '/about-founder' },
        ]}
        founderProfile={{
          name: 'Raj Singh Sengar',
          education: 'B.Sc. Physics',
          jobTitle: 'Founder of RajToolBox Network',
          email: 'rajdailytools@gmail.com',
          image: FOUNDER_OG_IMAGE,
          orgName: 'RajToolBox Network',
          orgUrl: 'https://www.rajtoolbox.com/',
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-14 space-y-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-[#69717D] dark:text-[#B5A5AC]"
        >
          <Link to="/" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to="/about" className="hover:text-[#800F35] dark:hover:text-[#F2C14E]">
            About
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-[#252832] dark:text-[#FFF7E8]">About Founder</span>
        </nav>

        {/* Founder Profile Hero */}
        <section className="card-cream-3d rounded-3xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
          <div className="md:col-span-5">
            <div className="relative mx-auto max-w-[300px] aspect-[4/5] rounded-3xl overflow-hidden border-2 border-[#E5A900]/60 shadow-[0_18px_36px_-14px_rgba(87,13,40,0.3)] bg-[#FFF7E8] dark:bg-[#24131C]">
              <img
                src={FOUNDER_PHOTO_SRC}
                alt="Portrait of Raj Singh Sengar, B.Sc. Physics graduate and Founder of RajToolBox Network"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#800F35] dark:text-[#F2C14E]">
              Founder Profile · RajToolBox Network
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#252832] dark:text-[#FFF7E8] leading-tight">
              Raj Singh Sengar
            </h1>
            <p className="text-base sm:text-lg font-bold text-[#570D28] dark:text-[#F2C14E]">
              Founder of RajToolBox Network · B.Sc. Physics
            </p>
            <p className="text-sm sm:text-[15.5px] text-[#464B56] dark:text-[#D5C9CD] leading-relaxed">
              Raj Singh Sengar is a B.Sc. Physics graduate and the founder of the RajToolBox Network, an independent family of practical online utility platforms including RajLanguageBox. His focus is building accessible, straightforward digital platforms, everyday tools, and structured online resources that help learners, students, and users around the world.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="mailto:rajdailytools@gmail.com"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full btn-burgundy-3d text-sm font-extrabold"
              >
                <Mail className="w-4 h-4" />
                <span>rajdailytools@gmail.com</span>
              </a>
              <a
                href="https://www.rajtoolbox.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-11 px-5 rounded-full bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm font-bold text-[#800F35] dark:text-[#F2C14E] hover:border-[#E5A900]"
              >
                <span>RajToolBox.com</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Verified Profile Facts */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="card-cream-3d rounded-3xl p-6 space-y-2">
            <User className="w-6 h-6 text-[#800F35] dark:text-[#F2C14E]" />
            <h2 className="text-base font-extrabold text-[#252832] dark:text-[#FFF7E8]">
              Role
            </h2>
            <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
              Founder of RajToolBox Network, overseeing RajLanguageBox and its sister utility websites.
            </p>
          </div>

          <div className="card-cream-3d rounded-3xl p-6 space-y-2">
            <GraduationCap className="w-6 h-6 text-[#E5A900]" />
            <h2 className="text-base font-extrabold text-[#252832] dark:text-[#FFF7E8]">
              Qualification
            </h2>
            <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
              Bachelor of Science in Physics (B.Sc. Physics).
            </p>
          </div>

          <div className="card-cream-3d rounded-3xl p-6 space-y-2">
            <Globe className="w-6 h-6 text-[#800F35] dark:text-[#F2C14E]" />
            <h2 className="text-base font-extrabold text-[#252832] dark:text-[#FFF7E8]">
              Direct Contact
            </h2>
            <p className="text-sm text-[#69717D] dark:text-[#C8BBC0] leading-relaxed">
              Email:{' '}
              <a
                href="mailto:rajdailytools@gmail.com"
                className="font-bold text-[#800F35] dark:text-[#F2C14E] hover:underline break-all"
              >
                rajdailytools@gmail.com
              </a>
            </p>
          </div>
        </section>

        {/* About the Vision */}
        <section className="card-cream-3d rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#252832] dark:text-[#FFF7E8]">
            Building Practical Platforms Under RajToolBox Network
          </h2>
          <p className="text-sm sm:text-[15.5px] text-[#464B56] dark:text-[#D5C9CD] leading-relaxed">
            The RajToolBox Network brings focused, single-purpose websites together under one vision: making everyday digital utilities easy to reach in the browser without unnecessary complexity. Each site in the network concentrates on a distinct domain—such as language learning and translation on RajLanguageBox, mathematics on RajMathBox, developer tools on RajDevBox, or study helpers on RajStudyBox.
          </p>
          <p className="text-sm sm:text-[15.5px] text-[#464B56] dark:text-[#D5C9CD] leading-relaxed">
            On RajLanguageBox, that approach combines free interactive language tools with organized, original learning guides so visitors can both practice directly and understand the core rules behind grammar, scripts, vocabulary, pronunciation, and translation.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full btn-mustard-3d text-sm font-extrabold"
            >
              <span>Explore Language Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/guides"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm font-bold text-[#800F35] dark:text-[#F2C14E] hover:border-[#E5A900]"
            >
              <span>Read Language Guides</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white dark:bg-[#160D12] border border-[#E7DDE0] dark:border-white/15 text-sm font-bold text-[#252832] dark:text-[#FFF7E8] hover:border-[#800F35]"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </section>

        {/* Explore the RajToolBox Network */}
        <RajToolBoxNetworkSection compact />
      </div>
    </>
  );
}
