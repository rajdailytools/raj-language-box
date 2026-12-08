import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found (404) – RajLanguageBox"
        description="The page you requested could not be found on RajLanguageBox. Explore all 18 free online language, grammar, and translation tools."
        path="/404"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="rounded-3xl bg-white dark:bg-[#102A38] border border-[#102A43]/10 dark:border-white/10 p-8 sm:p-12 space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#0D9488]/25 text-[#0D9488] dark:text-[#14B8A6] flex items-center justify-center mx-auto">
            <Compass className="w-7 h-7" />
          </div>

          <p className="font-mono text-sm font-bold text-[#FF7A70]">Error 404</p>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#102A43] dark:text-white">
            Page Not Found
          </h1>

          <p className="text-sm sm:text-base text-[#64748B] dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
            The URL you opened does not match any tool or page on RajLanguageBox. Return home or
            browse all 18 free online language utilities below.
          </p>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#F0FDFA] dark:bg-[#081B25] border border-[#102A43]/15 dark:border-white/15 text-[#102A43] dark:text-white text-sm font-semibold hover:border-[#0D9488] transition-colors"
            >
              <span>Browse All 18 Tools</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
