import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="Page Not Found – RajLanguageBox"
        description="The requested page could not be found on RajLanguageBox. Explore all language learning and translation tools."
        path="/404"
      />
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="w-20 h-20 rounded-full orb-burgundy mx-auto flex items-center justify-center">
          <Compass className="w-9 h-9 text-white" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#252832] dark:text-[#FFF7E8]">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#69717D] dark:text-[#C8BBC0]">
          We couldn’t find that page on RajLanguageBox. Try browsing all tools or returning to the homepage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link to="/" className="h-11 px-6 rounded-full btn-burgundy-3d text-sm font-extrabold inline-flex items-center">
            Go Home
          </Link>
          <Link to="/tools" className="h-11 px-6 rounded-full btn-mustard-3d text-sm font-extrabold inline-flex items-center gap-1.5">
            <span>Browse All Tools</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
