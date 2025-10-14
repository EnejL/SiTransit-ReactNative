import { create } from 'zustand';
import * as Localization from 'expo-localization';

type SettingsState = {
  language: 'en' | 'sl';
  setLanguage: (language: 'en' | 'sl') => void;
};

const initializeLanguage = () => {
  const locales = Localization.getLocales();
  const deviceLanguage = locales[0]?.languageCode || 'en';
  return deviceLanguage === 'sl' ? 'sl' : 'en';
};

export const useSettingsStore = create<SettingsState>((set) => ({
  language: initializeLanguage(),
  setLanguage: (language) => set({ language }),
}));
