import { Theme, ContactInfo } from '../types';

export const mockThemes: Theme[] = [
  {
    id: '1',
    name: 'Nature & Landscapes',
    coverPhoto: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=800',
    photos: [
      {
        id: '1-1',
        url: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Mountain landscape',
        themeId: '1',
        createdAt: new Date('2024-01-15')
      },
      {
        id: '1-2',
        url: 'https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Forest path',
        themeId: '1',
        createdAt: new Date('2024-01-16')
      },
      {
        id: '1-3',
        url: 'https://images.pexels.com/photos/268533/pexels-photo-268533.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Ocean waves',
        themeId: '1',
        createdAt: new Date('2024-01-17')
      },
      {
        id: '1-4',
        url: 'https://images.pexels.com/photos/1287145/pexels-photo-1287145.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Desert sunset',
        themeId: '1',
        createdAt: new Date('2024-01-18')
      }
    ],
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Urban Architecture',
    coverPhoto: 'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=800',
    photos: [
      {
        id: '2-1',
        url: 'https://images.pexels.com/photos/325185/pexels-photo-325185.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Modern skyscrapers',
        themeId: '2',
        createdAt: new Date('2024-01-20')
      },
      {
        id: '2-2',
        url: 'https://images.pexels.com/photos/374870/pexels-photo-374870.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'City street at night',
        themeId: '2',
        createdAt: new Date('2024-01-21')
      },
      {
        id: '2-3',
        url: 'https://images.pexels.com/photos/1707820/pexels-photo-1707820.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Architectural details',
        themeId: '2',
        createdAt: new Date('2024-01-22')
      }
    ],
    createdAt: new Date('2024-01-20')
  },
  {
    id: '3',
    name: 'Street Photography',
    coverPhoto: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=800',
    photos: [
      {
        id: '3-1',
        url: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Street scene',
        themeId: '3',
        createdAt: new Date('2024-01-25')
      },
      {
        id: '3-2',
        url: 'https://images.pexels.com/photos/1484544/pexels-photo-1484544.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Urban life',
        themeId: '3',
        createdAt: new Date('2024-01-26')
      },
      {
        id: '3-3',
        url: 'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'City lights',
        themeId: '3',
        createdAt: new Date('2024-01-27')
      },
      {
        id: '3-4',
        url: 'https://images.pexels.com/photos/2246476/pexels-photo-2246476.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Street art',
        themeId: '3',
        createdAt: new Date('2024-01-28')
      },
      {
        id: '3-5',
        url: 'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Market scene',
        themeId: '3',
        createdAt: new Date('2024-01-29')
      }
    ],
    createdAt: new Date('2024-01-25')
  }
];

export const contactInfo: ContactInfo = {
  email: 'justinphotography46@gmail.com',
  phone: '+91 9909970446',
  instagram: '@justin_kidzography',
  instagramUrl: 'https://www.instagram.com/justin_kidzography?igsh=MWwyemdkbjlyczlyMg=='
};