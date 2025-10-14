import { I18n } from 'i18n-js';
import { useSettingsStore } from '../store/settingsStore';
import en from '../assets/i18n/en.json';
import sl from '../assets/i18n/sl.json';

const i18n = new I18n({
  en,
  sl,
});

i18n.enableFallback = true;

// Get the initial language from the settings store
const initialLanguage = useSettingsStore.getState().language;
i18n.locale = initialLanguage;

// Subscribe to language changes in the settings store
useSettingsStore.subscribe((state) => {
  i18n.locale = state.language;
});

export const t = (key: string, options?: any) => i18n.t(key, options);

export default i18n;
