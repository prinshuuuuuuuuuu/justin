export interface Theme {
  id: string;
  name: string;
  coverPhoto: string;
  photos: Photo[];
  createdAt: Date;
}

export interface Photo {
  id: string;
  url: string;
  alt: string;
  themeId: string;
  createdAt: Date;
}

export interface ContactInfo {
  email: string;
  phone: string;
  instagram: string;
  instagramUrl?: string;
}

export interface User {
  id: string;
  username: string;
  role: 'admin' | 'user';
  isAuthenticated: boolean;
}