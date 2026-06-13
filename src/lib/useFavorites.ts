'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'favoritesPokemon';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as number[];
        setFavorites(new Set(parsed));
      }
    } catch {
      // Ignore invalid localStorage state.
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(favorites)));
    } catch {
      // Ignore write failures (e.g. private mode restrictions).
    }
  }, [favorites]);

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((previous) => {
      const next = new Set(previous);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const favoriteCount = useMemo(() => favorites.size, [favorites]);

  return {
    favorites,
    toggleFavorite,
    showOnlyFavorites,
    setShowOnlyFavorites,
    favoriteCount,
  };
}
