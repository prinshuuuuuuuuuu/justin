import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  updateDoc,
  query,
  where,
} from "firebase/firestore";
import { Theme, Photo } from "../types";

// Your Firebase configuration - Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyB5B4RLdw5jB_1Ni39oedGyrkQUGP11IEo",
  authDomain: "justinkidsprincerankja.firebaseapp.com",
  projectId: "justinkidsprincerankja",
  storageBucket: "justinkidsprincerankja.firebasestorage.app",
  messagingSenderId: "421994181995",
  appId: "1:421994181995:web:5cb521af74966bbb65c82e",
  measurementId: "G-89C0JN1TSE",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Collection references
const themesCollection = collection(db, "themes");
const photosCollection = collection(db, "photos");

// Firebase service functions
export const firebaseService = {
  // Theme operations
  async getAllThemes(): Promise<Theme[]> {
    try {
      // Optimize by fetching all themes and all photos once, then grouping in-memory
      const [themesSnapshot, photosSnapshot] = await Promise.all([
        getDocs(themesCollection),
        getDocs(photosCollection),
      ]);

      const photosByTheme: Record<string, Photo[]> = {};
      for (const photoDoc of photosSnapshot.docs) {
        const photoData = photoDoc.data();
        const themeId = photoData.themeId as string;
        if (!photosByTheme[themeId]) photosByTheme[themeId] = [];
        photosByTheme[themeId].push({
          id: photoDoc.id,
          url: photoData.url,
          alt: photoData.alt,
          themeId: photoData.themeId,
          createdAt: photoData.createdAt?.toDate() || new Date(),
        });
      }

      const themes: Theme[] = themesSnapshot.docs.map((themeDoc) => {
        const themeData = themeDoc.data();
        return {
          id: themeDoc.id,
          name: themeData.name,
          coverPhoto: themeData.coverPhoto,
          photos: photosByTheme[themeDoc.id] || [],
          createdAt: themeData.createdAt?.toDate() || new Date(),
        } as Theme;
      });

      return themes;
    } catch (error) {
      console.error("Error getting themes:", error);
      throw error;
    }
  },

  async addTheme(theme: Omit<Theme, "id">): Promise<Theme> {
    try {
      const newThemeRef = doc(themesCollection);
      const themeData = {
        name: theme.name,
        coverPhoto: theme.coverPhoto,
        createdAt: new Date(),
      };

      await setDoc(newThemeRef, themeData);

      return {
        id: newThemeRef.id,
        ...theme,
        createdAt: themeData.createdAt,
      };
    } catch (error) {
      console.error("Error adding theme:", error);
      throw error;
    }
  },

  async updateTheme(themeId: string, updates: Partial<Theme>): Promise<void> {
    try {
      const themeRef = doc(themesCollection, themeId);
      const updateData: Record<string, string> = {};

      if (updates.name !== undefined) updateData.name = updates.name;
      if (updates.coverPhoto !== undefined)
        updateData.coverPhoto = updates.coverPhoto;

      await updateDoc(themeRef, updateData);
    } catch (error) {
      console.error("Error updating theme:", error);
      throw error;
    }
  },

  async deleteTheme(themeId: string): Promise<void> {
    try {
      // First delete all photos associated with this theme in parallel
      const photosQuery = query(
        photosCollection,
        where("themeId", "==", themeId)
      );
      const photosSnapshot = await getDocs(photosQuery);

      const deletePromises: Promise<void>[] = photosSnapshot.docs.map(
        (photoDoc) => deleteDoc(doc(photosCollection, photoDoc.id))
      );

      // Also delete the theme
      deletePromises.push(deleteDoc(doc(themesCollection, themeId)));

      await Promise.all(deletePromises);
    } catch (error) {
      console.error("Error deleting theme:", error);
      throw error;
    }
  },

  // Photo operations
  async addPhoto(photo: Omit<Photo, "id">): Promise<Photo> {
    try {
      const newPhotoRef = doc(photosCollection);
      const photoData = {
        url: photo.url,
        alt: photo.alt,
        themeId: photo.themeId,
        createdAt: new Date(),
      };

      await setDoc(newPhotoRef, photoData);

      return {
        id: newPhotoRef.id,
        ...photo,
        createdAt: photoData.createdAt,
      };
    } catch (error) {
      console.error("Error adding photo:", error);
      throw error;
    }
  },

  async deletePhoto(photoId: string): Promise<void> {
    try {
      await deleteDoc(doc(photosCollection, photoId));
    } catch (error) {
      console.error("Error deleting photo:", error);
      throw error;
    }
  },

  async updatePhoto(photoId: string, updates: Partial<Photo>): Promise<void> {
    try {
      const photoRef = doc(photosCollection, photoId);
      const updateData: Record<string, string> = {};

      if (updates.url !== undefined) updateData.url = updates.url;
      if (updates.alt !== undefined) updateData.alt = updates.alt;

      await updateDoc(photoRef, updateData);
    } catch (error) {
      console.error("Error updating photo:", error);
      throw error;
    }
  },
};

export default firebaseService;
