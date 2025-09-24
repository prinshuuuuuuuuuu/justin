import { Theme } from '../types';

const STORAGE_KEY = 'photostudio_themes';

export const saveThemesToStorage = (themes: Theme[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(themes));
  } catch (error) {
    console.error('Failed to save themes to localStorage:', error);
  }
};

export const loadThemesFromStorage = (): Theme[] | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const themes = JSON.parse(stored);
      // Convert date strings back to Date objects
      return themes.map((theme: any) => ({
        ...theme,
        createdAt: new Date(theme.createdAt),
        photos: theme.photos.map((photo: any) => ({
          ...photo,
          createdAt: new Date(photo.createdAt)
        }))
      }));
    }
    return null;
  } catch (error) {
    console.error('Failed to load themes from localStorage:', error);
    return null;
  }
};

export const clearThemesFromStorage = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear themes from localStorage:', error);
  }
};