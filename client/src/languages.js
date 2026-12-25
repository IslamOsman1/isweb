export const SUPPORTED_LANGUAGES = [
  { code: 'ar', label: 'AR', name: 'العربية', englishName: 'Arabic', dir: 'rtl' },
  { code: 'en', label: 'EN', name: 'English', englishName: 'English', dir: 'ltr' },
  { code: 'es', label: 'ES', name: 'Español', englishName: 'Spanish', dir: 'ltr' },
  { code: 'fr', label: 'FR', name: 'Français', englishName: 'French', dir: 'ltr' },
  { code: 'de', label: 'DE', name: 'Deutsch', englishName: 'German', dir: 'ltr' },
  { code: 'zh-CN', label: 'ZH', name: '中文 (简体)', englishName: 'Chinese', dir: 'ltr' },
  { code: 'ja', label: 'JA', name: '日本語', englishName: 'Japanese', dir: 'ltr' },
  { code: 'ko', label: 'KO', name: '한국어', englishName: 'Korean', dir: 'ltr' },
  { code: 'pt', label: 'PT', name: 'Português', englishName: 'Portuguese', dir: 'ltr' },
  { code: 'ru', label: 'RU', name: 'Русский', englishName: 'Russian', dir: 'ltr' },
  { code: 'it', label: 'IT', name: 'Italiano', englishName: 'Italian', dir: 'ltr' },
  { code: 'tr', label: 'TR', name: 'Türkçe', englishName: 'Turkish', dir: 'ltr' },
  { code: 'hi', label: 'HI', name: 'हिन्दी', englishName: 'Hindi', dir: 'ltr' },
  { code: 'ur', label: 'UR', name: 'اردو', englishName: 'Urdu', dir: 'rtl' },
  { code: 'fa', label: 'FA', name: 'فارسی', englishName: 'Persian', dir: 'rtl' },
  { code: 'id', label: 'ID', name: 'Indonesia', englishName: 'Indonesian', dir: 'ltr' },
  { code: 'nl', label: 'NL', name: 'Nederlands', englishName: 'Dutch', dir: 'ltr' },
  { code: 'pl', label: 'PL', name: 'Polski', englishName: 'Polish', dir: 'ltr' },
  { code: 'vi', label: 'VI', name: 'Tiếng Việt', englishName: 'Vietnamese', dir: 'ltr' },
  { code: 'th', label: 'TH', name: 'ไทย', englishName: 'Thai', dir: 'ltr' },
];

export function getLanguageMeta(code) {
  return SUPPORTED_LANGUAGES.find((item) => item.code === code) || SUPPORTED_LANGUAGES[0];
}
