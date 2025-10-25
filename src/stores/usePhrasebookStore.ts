import { create } from 'zustand';
import { Phrase } from '@types/index';
import { nanoid } from 'nanoid/non-secure';

interface PhrasebookState {
  phrases: Phrase[];
  categories: string[];
  selectedCategory: string | null;

  addPhrase: (phrase: Omit<Phrase, 'id'>) => void;
  removePhrase: (id: string) => void;
  updatePhrase: (id: string, updates: Partial<Phrase>) => void;
  setSelectedCategory: (category: string | null) => void;
  getPhrasesBy Category: (category: string) => Phrase[];
}

const defaultPhrases: Phrase[] = [
  {
    id: '1',
    text: 'Hello',
    translation: 'Hola',
    category: 'Greetings',
    sourceLang: 'en',
    targetLang: 'es',
    isCustom: false,
    isPro: false,
  },
  {
    id: '2',
    text: 'Thank you',
    translation: 'Gracias',
    category: 'Greetings',
    sourceLang: 'en',
    targetLang: 'es',
    isCustom: false,
    isPro: false,
  },
  {
    id: '3',
    text: 'Where is the bathroom?',
    translation: '¿Dónde está el baño?',
    category: 'Common',
    sourceLang: 'en',
    targetLang: 'es',
    isCustom: false,
    isPro: false,
  },
];

export const usePhrasebookStore = create<PhrasebookState>((set, get) => ({
  phrases: defaultPhrases,
  categories: ['Greetings', 'Common', 'Travel', 'Food', 'Emergency'],
  selectedCategory: null,

  addPhrase: phrase => {
    const newPhrase: Phrase = {
      ...phrase,
      id: nanoid(),
    };
    set(state => ({ phrases: [...state.phrases, newPhrase] }));
  },

  removePhrase: id => {
    set(state => ({ phrases: state.phrases.filter(p => p.id !== id) }));
  },

  updatePhrase: (id, updates) => {
    set(state => ({
      phrases: state.phrases.map(p => (p.id === id ? { ...p, ...updates } : p)),
    }));
  },

  setSelectedCategory: category => set({ selectedCategory: category }),

  getPhrasesByCategory: category => {
    return get().phrases.filter(p => p.category === category);
  },
}));
