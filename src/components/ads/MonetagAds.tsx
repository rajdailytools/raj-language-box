import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { TOOLS_CATALOG } from '../../data/toolsCatalog';

interface MonetagZone {
  id: 'in-page-push' | 'vignette-banner';
  zoneId: string;
  src: string;
  delayMs: number;
}

const MONETAG_ZONES: readonly MonetagZone[] = [
  {
    id: 'in-page-push',
    zoneId: '12492988',
    src: 'https://nap5k.com/tag.min.js',
    delayMs: 800,
  },
  {
    id: 'vignette-banner',
    zoneId: '12492989',
    src: 'https://n6wxm.com/vignette.min.js',
    delayMs: 1600,
  },
];

const VALID_TOOL_PATHS = new Set(TOOLS_CATALOG.map((tool) => tool.path));
const EXCLUDED_PATHS = new Set(['/privacy-policy', '/disclaimer', '/terms']);

/** Module-level singleton guard preventing duplicate injection across remounts or navigation. */
const initializedZones = new Set<string>();

function isEligiblePublicRoute(pathname: string): boolean {
  const normalized = pathname.length > 1 && pathname.endsWith('/')
    ? pathname.slice(0, -1)
    : pathname;

  if (EXCLUDED_PATHS.has(normalized)) return false;

  if (
    normalized === '/' ||
    normalized === '/tools' ||
    normalized === '/all-tools' ||
    normalized === '/about' ||
    normalized === '/contact' ||
    normalized.startsWith('/tools/category/') ||
    VALID_TOOL_PATHS.has(normalized)
  ) {
    return true;
  }

  return false;
}

function injectMonetagZoneOnce(zone: MonetagZone): void {
  if (typeof document === 'undefined') return;
  if (initializedZones.has(zone.zoneId)) return;

  // DOM-level guard in case scripts were already inserted before module evaluation.
  if (
    document.querySelector(`script[data-zone="${zone.zoneId}"]`) ||
    document.querySelector(`script[src="${zone.src}"]`)
  ) {
    initializedZones.add(zone.zoneId);
    return;
  }

  try {
    const target = [document.documentElement, document.body]
      .filter(Boolean)
      .pop();

    if (!target) return;

    initializedZones.add(zone.zoneId);

    const script = target.appendChild(document.createElement('script'));
    script.async = true;
    script.onerror = () => {
      // Allow the learning platform to continue normally if an ad script is blocked or unreachable.
    };
    script.dataset.zone = zone.zoneId;
    script.src = zone.src;
  } catch {
    // Never let third-party ad script initialization disrupt site functionality.
  }
}

function scheduleAfterPaint(callback: () => void, delayMs: number): () => void {
  let cancelled = false;
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  const run = () => {
    if (cancelled) return;
    timeoutId = globalThis.setTimeout(() => {
      if (!cancelled) {
        callback();
      }
    }, delayMs);
  };

  const ric =
    typeof window !== 'undefined'
      ? (
          window as Window & {
            requestIdleCallback?: (
              cb: () => void,
              opts?: { timeout: number }
            ) => number;
            cancelIdleCallback?: (id: number) => void;
          }
        ).requestIdleCallback
      : undefined;

  let idleId: number | undefined;
  if (typeof ric === 'function') {
    idleId = ric(run, { timeout: 1500 });
  } else {
    run();
  }

  return () => {
    cancelled = true;
    if (timeoutId !== undefined) {
      globalThis.clearTimeout(timeoutId);
    }
    if (idleId !== undefined && typeof window !== 'undefined') {
      const cancelRic = (
        window as Window & { cancelIdleCallback?: (id: number) => void }
      ).cancelIdleCallback;
      if (typeof cancelRic === 'function') {
        cancelRic(idleId);
      }
    }
  };
}

/**
 * Loads Monetag In-Page Push (zone 12492988) and Vignette Banner (zone 12492989)
 * once per session on eligible public pages without blocking initial render or
 * duplicating scripts across React re-renders and client-side route transitions.
 */
export function MonetagAds() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (!isEligiblePublicRoute(pathname)) return;

    const pendingZones = MONETAG_ZONES.filter(
      (zone) => !initializedZones.has(zone.zoneId)
    );
    if (pendingZones.length === 0) return;

    const cancellations = pendingZones.map((zone) =>
      scheduleAfterPaint(() => {
        injectMonetagZoneOnce(zone);
      }, zone.delayMs)
    );

    return () => {
      cancellations.forEach((cancel) => cancel());
    };
  }, [pathname]);

  return null;
}
