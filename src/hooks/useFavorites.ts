import { useCallback, useEffect, useState } from 'react';

const FAVORITES_KEY = 'rajlanguagebox_favorites_v1';
const FAVORITES_EVENT = 'rlb:favorites-changed';

function readFavorites(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writeFavorites(slugs: string[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(slugs));
    window.dispatchEvent(new CustomEvent(FAVORITES_EVENT, { detail: slugs }));
  } catch {
    // Ignore storage quota or private mode issues
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(() => readFavorites());

  useEffect(() => {
    const handleSync = (e: Event) => {
      const custom = e as CustomEvent<string[]>;
      if (Array.isArray(custom.detail)) {
        setFavorites(custom.detail);
      } else {
        setFavorites(readFavorites());
      }
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === FAVORITES_KEY) {
        setFavorites(readFavorites());
      }
    };
    window.addEventListener(FAVORITES_EVENT, handleSync);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(FAVORITES_EVENT, handleSync);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const isFavorite = useCallback(
    (slug: string) => favorites.includes(slug),
    [favorites]
  );

  const toggleFavorite = useCallback((slug: string) => {
    const current = readFavorites();
    const next = current.includes(slug)
      ? current.filter((item) => item !== slug)
      : [slug, ...current];
    setFavorites(next);
    writeFavorites(next);
  }, []);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    writeFavorites([]);
  }, []);

  return { favorites, isFavorite, toggleFavorite, clearFavorites, count: favorites.length };
}
