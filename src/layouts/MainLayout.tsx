import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { MonetagAds } from '../components/ads/MonetagAds';
import { HilltopAds } from '../components/ads/HilltopAds';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F0FDFA] dark:bg-[#081B25] text-[#172B3A] dark:text-slate-100">
      <MonetagAds />
      <HilltopAds />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
