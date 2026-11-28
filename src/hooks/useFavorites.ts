import { useState, useEffect } from 'react';
import { trackCloseConvertLead } from '@/lib/ga-events';

const FAVORITES_KEY = 'toolsml-favorites';
const FAVORITES_CHANGED_EVENT = 'toolsml:favorites-changed';

const readFavorites = (): string[] => {
  const stored = window.localStorage.getItem(FAVORITES_KEY);
  if (!stored) return [];

  try {
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) && parsed.every((id) => typeof id === 'string')
      ? parsed
      : [];
  } catch (error) {
    console.error('Error parsing favorites:', error);
    return [];
  }
};

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    const syncFavorites = () => setFavorites(readFavorites());
    syncFavorites();
    window.addEventListener(FAVORITES_CHANGED_EVENT, syncFavorites);
    window.addEventListener('storage', syncFavorites);
    return () => {
      window.removeEventListener(FAVORITES_CHANGED_EVENT, syncFavorites);
      window.removeEventListener('storage', syncFavorites);
    };
  }, []);

  const toggleFavorite = (toolId: string) => {
    const currentFavorites = readFavorites();
    const isAdding = !currentFavorites.includes(toolId);
    const newFavorites = isAdding
      ? [...currentFavorites, toolId]
      : currentFavorites.filter((id) => id !== toolId);

    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    setFavorites(newFavorites);
    window.dispatchEvent(new Event(FAVORITES_CHANGED_EVENT));

    if (isAdding) {
      trackCloseConvertLead({ tool_id: toolId, action: 'favorite' });
    }
  };

  const isFavorite = (toolId: string) => favorites.includes(toolId);

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    favoriteCount: favorites.length
  };
};