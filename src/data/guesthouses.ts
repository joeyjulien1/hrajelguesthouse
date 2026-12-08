export interface Guesthouse {
  id: string;
  number: string;
  name: string;
  images: string[];
}

export const GUESTHOUSES: Guesthouse[] = [
  {
    id: 'guest-house-1',
    number: '01',
    name: 'Guest House 1',
    images: [
      '/media/gh1/photo-3.jpeg',
      '/media/gh1/photo-2.jpeg',
      '/media/gh1/photo-8.jpeg',
      '/media/gh1/photo-5.jpeg',
      '/media/gh1/photo-4.jpeg',
      '/media/gh1/photo-7.jpeg',
      '/media/gh1/photo-6.jpeg',
      '/media/gh1/photo-1.jpeg',
    ],
  },
  {
    id: 'guest-house-2',
    number: '02',
    name: 'Guest House 2',
    images: [
      '/media/gh2/photo-3.jpeg',
      '/media/gh2/photo-6.jpeg',
      '/media/gh2/photo-4.jpeg',
      '/media/gh2/photo-2.jpeg',
      '/media/gh2/photo-7.jpeg',
      '/media/gh2/photo-5.jpeg',
      '/media/gh2/photo-1.jpeg',
    ],
  },
  {
    id: 'special-guest-house-1',
    number: '03',
    name: 'Special Guest House 1',
    images: [
      '/media/sgh1/photo-8.jpeg',
      '/media/sgh1/photo-7.jpeg',
      '/media/sgh1/photo-4.jpeg',
      '/media/sgh1/photo-6.jpeg',
      '/media/sgh1/photo-3.jpeg',
      '/media/sgh1/photo-5.jpeg',
      '/media/sgh1/photo-2.jpeg',
      '/media/sgh1/photo-1.jpeg',
    ],
  },
  {
    id: 'special-guest-house-2',
    number: '04',
    name: 'Special Guest House 2',
    images: [
      '/media/sgh2/photo-5.jpeg',
      '/media/sgh2/photo-1.jpeg',
      '/media/sgh2/photo-6.jpeg',
      '/media/sgh2/photo-2.jpeg',
      '/media/sgh2/photo-8.jpeg',
      '/media/sgh2/photo-9.jpeg',
      '/media/sgh2/photo-4.jpeg',
      '/media/sgh2/photo-3.jpeg',
      '/media/sgh2/photo-10.jpeg',
    ],
  },
];

export const HERO_IMAGE_URL = '/media/hero.png';
export const MOOD_VIDEO_URL = '/media/mood.mp4';
export const BRAND_LOGO_URL = '/media/logo.png';

export const INSTAGRAM_URL = 'https://www.instagram.com/hrajel.guesthouse/';
export const INSTAGRAM_HANDLE = '@hrajel.guesthouse';
export const WHATSAPP_NUMBER_DISPLAY = '+961 71 027 667';
export const WHATSAPP_BASE_URL = 'https://wa.me/96171027667';
