import { useEffect, useRef } from 'react';
import { ADSTERRA_NATIVE, enqueueAdInit } from '../../config/adsterraConfig';

interface AdsterraNativeBannerProps {
  className?: string;
}

/**
 * Renders the unique Adsterra Native Banner container and injects its async script
 * once per mounted placement, cleaning up prior script nodes on route transitions
 * so React re-renders and SPA navigation never create duplicate scripts or IDs.
 */
export function AdsterraNativeBanner({ className = '' }: AdsterraNativeBannerProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ADSTERRA_NATIVE.enabled || typeof document === 'undefined') return;

    const host = hostRef.current;
    if (!host) return;

    const scriptAttr = `adsterra-native-${ADSTERRA_NATIVE.key}`;

    // Remove any stale script tags from prior route visits before injecting once.
    document
      .querySelectorAll(`script[data-ad-script="${scriptAttr}"]`)
      .forEach((node) => node.remove());

    const cancel = enqueueAdInit(() => {
      if (!host.isConnected) return;
      // Guard against duplicate injection if another mount already appended it.
      if (document.querySelector(`script[data-ad-script="${scriptAttr}"]`)) return;

      const script = document.createElement('script');
      script.async = true;
      script.src = ADSTERRA_NATIVE.scriptSrc;
      script.setAttribute('fetchpriority', 'high');
      script.setAttribute('data-cfasync', 'false');
      script.setAttribute('data-ad-script', scriptAttr);
      host.prepend(script);
    }, 80);

    return () => {
      cancel();
      document
        .querySelectorAll(`script[data-ad-script="${scriptAttr}"]`)
        .forEach((node) => node.remove());
      const container = host.querySelector(`#${ADSTERRA_NATIVE.containerId}`);
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  if (!ADSTERRA_NATIVE.enabled) {
    return null;
  }

  return (
    <aside
      aria-label="Sponsored content"
      data-adsterra-unit="native-banner"
      className={`w-full max-w-full overflow-hidden ${className}`}
    >
      <div className="rounded-2xl bg-white/75 dark:bg-[#102A38]/65 border border-[#102A43]/8 dark:border-white/10 p-4 sm:p-5">
        <p className="text-[11px] font-medium tracking-wide text-[#64748B] dark:text-slate-400 mb-3 text-center select-none">
          Advertisement
        </p>
        <div
          ref={hostRef}
          className="w-full min-h-[120px] flex flex-col items-center justify-center overflow-hidden"
        >
          <div id={ADSTERRA_NATIVE.containerId} className="w-full" />
        </div>
      </div>
    </aside>
  );
}
