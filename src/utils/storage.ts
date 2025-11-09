import { Theme, Photo } from '../types';

const STORAGE_KEY = 'photostudio_themes';

// Legacy localStorage functions - now used as fallback when Firebase is unavailable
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
      return themes.map((theme: unknown) => ({
        ...theme as Theme,
        createdAt: new Date((theme as Theme).createdAt),
        photos: (theme as Theme).photos.map((photo: Photo) => ({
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