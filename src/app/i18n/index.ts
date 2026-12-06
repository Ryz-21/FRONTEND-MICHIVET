import es from './locales/es.json';
import en from './locales/en.json';
import ru from './locales/ru.json';

export type Language = 'es' | 'en' | 'ru';
export type TranslationKey = keyof typeof es;
export type Copy = Record<TranslationKey, string>;

export const COPY: Record<Language, Copy> = { es, en, ru };
export const LANGUAGES: Language[] = ['es', 'en', 'ru'];
