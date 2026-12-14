import { useEffect, useMemo, useState } from 'react';
import {
  ADSTERRA_BANNERS,
  AdsterraBannerUnitId,
  enqueueAdInit,
} from '../../config/adsterraConfig';

interface AdsterraBannerProps {
  unit: AdsterraBannerUnitId;
  /** Optional override for minimum viewport width in pixels. */
  minWidth?: number;
  /** Optional override for maximum viewport width in pixels. */
  maxWidth?: number;
  /** Optional extra wrapper spacing classes. */
  className?: string;
  /** Optional slot identifier for debugging/accessibility. */
  slotLabel?: string;
}

function buildIsolatedBannerDocument(
  key: string,
  width: number,
  height: number,
  scriptSrc: string
): string {
  const optionsJson = JSON.stringify({
    key,
    format: 'iframe',
    height,
    width,
    params: {},
  });

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: ${width}px;
    height: ${height}px;
    overflow: hidden;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
</style>
</head>
<body>
<script>
  var atOptions = ${optionsJson};
</script>
<script data-cfasync="false" src="${scriptSrc}"></script>
</body>
</html>`;
}

function isViewportEligible(
  width: number,
  minViewport?: number,
  maxViewport?: number
): boolean {
  if (typeof minViewport === 'number' && width < minViewport) return false;
  if (typeof maxViewport === 'number' && width > maxViewport) return false;
  return true;
}

const BANNER_SIZE_CLASSES: Record<AdsterraBannerUnitId, string> = {
  banner160x300: 'w-[160px] h-[300px] min-h-[300px]',
  banner160x600: 'w-[160px] h-[600px] min-h-[600px]',
  banner300x250: 'w-[300px] h-[250px] min-h-[250px]',
  banner320x50: 'w-[320px] h-[50px] min-h-[50px]',
};

export function AdsterraBanner({
  unit,
  minWidth,
  maxWidth,
  className = '',
  slotLabel = 'Advertisement',
}: AdsterraBannerProps) {
  const config = ADSTERRA_BANNERS[unit];
  const sizeClasses = BANNER_SIZE_CLASSES[unit];
  const effectiveMin = minWidth ?? config.minViewportWidth;
  const effectiveMax = maxWidth ?? config.maxViewportWidth;

  const [eligible, setEligible] = useState<boolean>(() => {
    if (!config.enabled || typeof window === 'undefined') return false;
    return isViewportEligible(window.innerWidth, effectiveMin, effectiveMax);
  });

  const [readyToMount, setReadyToMount] = useState(false);

  useEffect(() => {
    if (!config.enabled || typeof window === 'undefined') {
      setEligible(false);
      return;
    }

    const evaluate = () => {
      setEligible(isViewportEligible(window.innerWidth, effectiveMin, effectiveMax));
    };

    evaluate();
    window.addEventListener('resize', evaluate);
    return () => window.removeEventListener('resize', evaluate);
  }, [config.enabled, effectiveMin, effectiveMax]);

  // Sequentially initialize eligible banners after initial paint to prevent contention & duplicates.
  useEffect(() => {
    if (!eligible) {
      setReadyToMount(false);
      return;
    }

    let active = true;
    const cancel = enqueueAdInit(() => {
      if (active) setReadyToMount(true);
    });

    return () => {
      active = false;
      cancel();
    };
  }, [eligible, unit]);

  const srcDoc = useMemo(
    () =>
      buildIsolatedBannerDocument(
        config.key,
        config.width,
        config.height,
        config.scriptSrc
      ),
    [config.key, config.width, config.height, config.scriptSrc]
  );

  if (!config.enabled || !eligible) {
    return null;
  }

  return (
    <aside
      aria-label={slotLabel}
      data-adsterra-unit={config.id}
      className={`w-full max-w-full overflow-hidden flex flex-col items-center justify-center ${className}`}
    >
      <span className="text-[11px] font-medium tracking-wide text-[#64748B] dark:text-slate-400 mb-2 select-none">
        Advertisement
      </span>
      <div
        className={`rounded-xl overflow-hidden bg-white/60 dark:bg-[#102A38]/50 border border-[#102A43]/8 dark:border-white/8 flex items-center justify-center max-w-full ${sizeClasses}`}
      >
        {readyToMount && (
          <iframe
            title={`${slotLabel} (${config.width}x${config.height})`}
            srcDoc={srcDoc}
            width={config.width}
            height={config.height}
            scrolling="no"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
            className={`block border-0 overflow-hidden ${sizeClasses}`}
          />
        )}
      </div>
    </aside>
  );
}
