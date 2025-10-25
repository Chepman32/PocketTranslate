import { create } from 'zustand';
import { Translation } from '@types/index';

interface TranslateState {
  sourceText: string;
  targetText: string;
  sourceLang: string;
  targetLang: string;
  isTranslating: boolean;
  error: string | null;

  setSourceText: (text: string) => void;
  setTargetText: (text: string) => void;
  setSourceLang: (lang: string) => void;
  setTargetLang: (lang: string) => void;
  swapLanguages: () => void;
  translate: () => Promise<void>;
  clear: () => void;
}

export const useTranslateStore = create<TranslateState>((set, get) => ({
  sourceText: '',
  targetText: '',
  sourceLang: 'en',
  targetLang: 'es',
  isTranslating: false,
  error: null,

  setSourceText: text => set({ sourceText: text }),
  setTargetText: text => set({ targetText: text }),
  setSourceLang: lang => set({ sourceLang: lang }),
  setTargetLang: lang => set({ targetLang: lang }),

  swapLanguages: () => {
    const { sourceLang, targetLang, sourceText, targetText } = get();
    set({
      sourceLang: targetLang,
      targetLang: sourceLang,
      sourceText: targetText,
      targetText: sourceText,
    });
  },

  translate: async () => {
    const { sourceText, sourceLang, targetLang } = get();
    if (!sourceText.trim()) return;

    set({ isTranslating: true, error: null });

    try {
      // Simulated translation - in production, use local NMT model
      await new Promise(resolve => setTimeout(resolve, 500));
      const translated = `[${targetLang.toUpperCase()}] ${sourceText}`;
      set({ targetText: translated, isTranslating: false });
    } catch (error) {
      set({ error: 'Translation failed', isTranslating: false });
    }
  },

  clear: () => set({ sourceText: '', targetText: '', error: null }),
}));
