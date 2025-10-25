export interface Translation {
  id: string;
  sourceText: string;
  targetText: string;
  sourceLang: string;
  targetLang: string;
  timestamp: number;
  isFavorite: boolean;
}

export interface Phrase {
  id: string;
  text: string;
  translation: string;
  category: string;
  sourceLang: string;
  targetLang: string;
  isCustom: boolean;
  isPro: boolean;
}

export interface Pack {
  id: string;
  name: string;
  sourceLang: string;
  targetLang: string;
  size: number;
  isDownloaded: boolean;
  isInstalled: boolean;
  isPro: boolean;
  version: string;
}

export interface Settings {
  theme: 'light' | 'dark' | 'auto';
  defaultSourceLang: string;
  defaultTargetLang: string;
  ttsEnabled: boolean;
  ttsRate: number;
  ttsPitch: number;
  notificationsEnabled: boolean;
  hapticsEnabled: boolean;
  isPro: boolean;
}

export interface DictionaryEntry {
  word: string;
  definition: string;
  pronunciation?: string;
  partOfSpeech?: string;
  examples?: string[];
}

export type GestureType =
  | 'tap'
  | 'doubleTap'
  | 'longPress'
  | 'pressAndHold'
  | 'pan'
  | 'swipe'
  | 'edgeSwipe'
  | 'pinch'
  | 'drag'
  | 'fling'
  | 'scroll'
  | 'hover';

export type AnimationPreset =
  | 'spring'
  | 'timing'
  | 'decay'
  | 'sequence'
  | 'parallel'
  | 'stagger';

export interface MotionConfig {
  duration: number;
  easing: 'linear' | 'ease' | 'easeIn' | 'easeOut' | 'easeInOut';
  delay?: number;
  stiffness?: number;
  damping?: number;
  mass?: number;
}
