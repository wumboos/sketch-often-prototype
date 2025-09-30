import type { ReferenceImage } from '../types';

// Sample reference images - in a real app, these would come from an API or database
export const sampleReferenceImages: ReferenceImage[] = [
  {
    id: '1',
    url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop',
    category: 'figure',
    title: 'Portrait - Woman',
    width: 400,
    height: 600,
  },
  {
    id: '2',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    category: 'figure',
    title: 'Portrait - Man',
    width: 400,
    height: 600,
  },
  {
    id: '3',
    url: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=600&fit=crop',
    category: 'animals',
    title: 'Cat Portrait',
    width: 400,
    height: 600,
  },
  {
    id: '4',
    url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=600&fit=crop',
    category: 'animals',
    title: 'Dog Portrait',
    width: 400,
    height: 600,
  },
  {
    id: '5',
    url: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=400&h=600&fit=crop',
    category: 'hands',
    title: 'Hand Gesture',
    width: 400,
    height: 600,
  },
  {
    id: '6',
    url: 'https://images.unsplash.com/photo-1609205424095-7a6b7a5c8b21?w=400&h=600&fit=crop',
    category: 'objects',
    title: 'Still Life - Fruits',
    width: 400,
    height: 600,
  }
];

export const getImagesByCategory = (category: string): ReferenceImage[] => {
  if (category === 'all') return sampleReferenceImages;
  return sampleReferenceImages.filter(img => img.category === category);
};

export const getRandomImage = (category: string = 'all'): ReferenceImage => {
  const images = getImagesByCategory(category);
  return images[Math.floor(Math.random() * images.length)];
};