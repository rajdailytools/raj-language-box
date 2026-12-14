import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { TOOLS_CATALOG } from '../../data/toolsCatalog';

const HILLTOP_SCRIPT_SRC =
  '//puzzled-society.com/bJXCV/s.dZGMl_0rY/WlcR/Kezm/9/udZIULlykKPBTccm3RMpzRAG2lMITpcvtTNTz/ckzbMUDfY/ygMYQS';

const VALID_TOOL_PATHS = new Set(TOOLS_CATALOG.map((tool) => tool.path));
const EXCLUDED_PATHS = new Set(['/privacy-policy', '/disclaimer', '/terms']);

/** Module-level singleton guard preventing duplicate injection across remounts or navigation. */
let hilltopInitialized = false;

interface HilltopScriptElement extends HTMLScriptElement {
  settings?: Record<string, unknown>;
}

function isEligiblePublicRoute(pathname: string): boolean {
  const normalized =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;

  if (EXCLUDED_PATHS.has(normalized)) return false;

  return (
    normalized === '/' ||
    normalized === '/tools' ||
    normalized === '/all-tools' ||
    normalized === '/about' ||
    normalized === '/contact' ||
    normalized.startsWith('/tools/category/') ||
    VALID_TOOL_PATHS.has(normalized)
  );
}

function injectHilltopScriptOnce(sgvbqb: Record<string, unknown> = {}): void {
  if (typeof document === 'undefined') return;
  if (hilltopInitialized) return;

  // DOM-level guard in case the script already exists in the document.
  if (
    document.querySelector('script[data-hilltop-ad="primary"]') ||
    document.querySelector(`script[src="${HILLTOP_SCRIPT_SRC}"]`) ||
    document.querySelector('script[src*="puzzled-society.com/bJXCV/"]')
  ) {
    hilltopInitialized = true;
    return;
  }

  try {
    const d = document;
    const s = d.createElement('script') as HilltopScriptElement;
    const l = d.currentScript || d.scripts[d.scripts.length - 1];

    s.settings = sgvbqb || {};
    s.src = HILLTOP_SCRIPT_SRC;
    s.async = true;
    s.referrerPolicy = 'no-referrer-when-downgrade';
    s.setAttribute('data-hilltop-ad', 'primary');
    s.onerror = () => {
      // Allow the learning platform to continue normally if the ad script fails or is blocked.
    };

    hilltopInitialized = true;

    if (l && l.parentNode) {
      l.parentNode.insertBefore(s, l);
    } else {
      const fallbackParent = d.body || d.documentElement;
      fallbackParent?.appendChild(s);
    }
  } catch {
    // Never let third-party ad errors disrupt language tools or quizzes.
  }
}

function scheduleAfterPaint(callback: () => void, delayMs: number): () => void {
  let cancelled = false;
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  let idleId: number | undefined;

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
          }
        ).requestIdleCallback
      : undefined;

  if (typeof ric === 'function') {
    idleId = ric(run, { timeout: 1800 });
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
 * Loads the HilltopAds script once per session on eligible public pages
 * without blocking initial render or duplicating scripts across React re-renders
 * and client-side navigation.
 */
export function HilltopAds() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (hilltopInitialized || !isEligiblePublicRoute(pathname)) return;

    const cancel = scheduleAfterPaint(() => {
      injectHilltopScriptOnce({});
    }, 2200);

    return cancel;
  }, [pathname]);

  return null;
}
