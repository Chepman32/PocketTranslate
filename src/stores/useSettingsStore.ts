import { create } from 'zustand';
import { Settings } from '@types/index';
import { Appearance } from 'react-native';

interface SettingsState extends Settings {
  updateSettings: (settings: Partial<Settings>) => void;
  resetSettings: () => void;
  getEffectiveTheme: () => 'light' | 'dark';
}

const defaultSettings: Settings = {
  theme: 'auto',
  defaultSourceLang: 'en',
  defaultTargetLang: 'es',
  ttsEnabled: true,
  ttsRate: 1.0,
  ttsPitch: 1.0,
  notificationsEnabled: true,
  hapticsEnabled: true,
  isPro: false,
};

export const useSettingsStore = create<SettingsState>((set, get) => ({
  ...defaultSettings,

  updateSettings: settings => {
    set(state => ({ ...state, ...settings }));
  },

  resetSettings: () => {
    set(defaultSettings);
  },

  getEffectiveTheme: () => {
    const theme = get().theme;
    if (theme === 'auto') {
      return Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';
    }
    return theme;
  },
}));
