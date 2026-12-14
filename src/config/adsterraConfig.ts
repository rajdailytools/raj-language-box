export type AdsterraBannerUnitId =
  | 'banner160x300'
  | 'banner160x600'
  | 'banner300x250'
  | 'banner320x50';

export interface AdsterraBannerConfig {
  id: AdsterraBannerUnitId;
  key: string;
  format: 'iframe';
  width: number;
  height: number;
  scriptSrc: string;
  enabled: boolean;
  /** Minimum viewport width (px) required for this unit to mount and load its script. */
  minViewportWidth?: number;
  /** Maximum viewport width (px) allowed for this unit to mount and load its script. */
  maxViewportWidth?: number;
}

export interface AdsterraNativeConfig {
  key: string;
  containerId: string;
  scriptSrc: string;
  enabled: boolean;
}

export const ADSTERRA_BANNERS: Record<AdsterraBannerUnitId, AdsterraBannerConfig> = {
  banner160x300: {
    id: 'banner160x300',
    key: '39d512ec886b53306a95c3da70bd31ea',
    format: 'iframe',
    width: 160,
    height: 300,
    scriptSrc: 'https://bauval.org/22/39d512ec886b53306a95c3da70bd31ea',
    enabled: true,
    minViewportWidth: 1280,
  },
  banner160x600: {
    id: 'banner160x600',
    key: '4f6d94f3bdcffc08ae25b31614524196',
    format: 'iframe',
    width: 160,
    height: 600,
    scriptSrc: 'https://bauval.org/22/4f6d94f3bdcffc08ae25b31614524196',
    // Disabled initially per placement policy; enable only where generous sidebar height exists.
    enabled: false,
    minViewportWidth: 1280,
  },
  banner300x250: {
    id: 'banner300x250',
    key: '347a0cdf3754c7af6107ab033f95e2a1',
    format: 'iframe',
    width: 300,
    height: 250,
    scriptSrc: 'https://bauval.org/22/347a0cdf3754c7af6107ab033f95e2a1',
    enabled: true,
    minViewportWidth: 340,
  },
  banner320x50: {
    id: 'banner320x50',
    key: '8f182b918b91fd627dad8d6938776b6c',
    format: 'iframe',
    width: 320,
    height: 50,
    scriptSrc: 'https://bauval.org/22/8f182b918b91fd627dad8d6938776b6c',
    enabled: true,
    minViewportWidth: 320,
    maxViewportWidth: 767,
  },
};

export const ADSTERRA_NATIVE: AdsterraNativeConfig = {
  key: 'ae88f55daec21b011cfa7f4813be5574',
  containerId: 'container-ae88f55daec21b011cfa7f4813be5574',
  scriptSrc: 'https://bauval.org/21/ae88f55daec21b011cfa7f4813be5574',
  enabled: true,
};

/**
 * Lightweight sequential initialization queue so multiple eligible ad units
 * initialize one at a time after initial render without blocking page paint.
 */
let initQueue: Promise<void> = Promise.resolve();

export function enqueueAdInit(task: () => void, delayMs = 60): () => void {
  let cancelled = false;

  initQueue = initQueue.then(
    () =>
      new Promise<void>((resolve) => {
        const run = () => {
          if (!cancelled) {
            try {
              task();
            } catch {
              // Never allow third-party ad errors to disrupt learning tools.
            }
          }
          globalThis.setTimeout(resolve, delayMs);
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
          ric(run, { timeout: 600 });
        } else {
          globalThis.setTimeout(run, 16);
        }
      })
  );

  return () => {
    cancelled = true;
  };
}
