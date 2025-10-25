import { create } from 'zustand';
import { Translation } from '@types/index';
import { nanoid } from 'nanoid/non-secure';

interface HistoryState {
  translations: Translation[];
  maxHistory: number;

  addTranslation: (translation: Omit<Translation, 'id' | 'timestamp'>) => void;
  removeTranslation: (id: string) => void;
  toggleFavorite: (id: string) => void;
  clearHistory: () => void;
  getFavorites: () => Translation[];
  searchHistory: (query: string) => Translation[];
}

export const useHistoryStore = create<HistoryState>((set, get) => ({
  translations: [],
  maxHistory: 500,

  addTranslation: translation => {
    const newTranslation: Translation = {
      ...translation,
      id: nanoid(),
      timestamp: Date.now(),
    };

    set(state => {
      const updated = [newTranslation, ...state.translations];
      return {
        translations: updated.slice(0, state.maxHistory),
      };
    });
  },

  removeTranslation: id => {
    set(state => ({
      translations: state.translations.filter(t => t.id !== id),
    }));
  },

  toggleFavorite: id => {
    set(state => ({
      translations: state.translations.map(t =>
        t.id === id ? { ...t, isFavorite: !t.isFavorite } : t
      ),
    }));
  },

  clearHistory: () => {
    set({ translations: [] });
  },

  getFavorites: () => {
    return get().translations.filter(t => t.isFavorite);
  },

  searchHistory: query => {
    const lowerQuery = query.toLowerCase();
    return get().translations.filter(
      t =>
        t.sourceText.toLowerCase().includes(lowerQuery) ||
        t.targetText.toLowerCase().includes(lowerQuery)
    );
  },
}));
