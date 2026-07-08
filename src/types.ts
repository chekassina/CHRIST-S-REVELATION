export type SermonType = 'video' | 'audio' | 'written';

export interface Sermon {
  id: string;
  title: string;
  speaker: string;
  date: string;
  type: SermonType;
  topic: string;
  description: string;
  url: string; // Video URL, audio URL, or written body text
  thumbnail: string;
}

export interface ChurchEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  registrationRequired: boolean;
  registeredEmails: string[];
}

export type StoreCategory = 'book' | 'merchandise' | 'digital' | 'teaching';

export interface StoreItem {
  id: string;
  title: string;
  category: StoreCategory;
  price: number;
  description: string;
  image: string;
  fileUrl?: string; // for digital downloads
}

export type NewsCategory = 'announcement' | 'article' | 'devotional' | 'update';

export interface NewsArticle {
  id: string;
  title: string;
  category: NewsCategory;
  date: string;
  author: string;
  content: string;
  image: string;
}

export type MediaCategory = 'worship' | 'outreach' | 'conference' | 'event';

export interface MediaItem {
  id: string;
  title: string;
  type: 'photo' | 'video';
  url: string;
  category: MediaCategory;
  date: string;
}

export interface PrayerRequest {
  id: string;
  name: string;
  request: string;
  date: string;
  isPrivate: boolean;
  status: 'pending' | 'prayed';
}

export interface Testimony {
  id: string;
  name: string;
  content: string;
  date: string;
  approved: boolean;
}

export interface CounsellingRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
  status: 'pending' | 'scheduled';
}

export interface GivingRecord {
  id: string;
  name: string;
  email: string;
  amount: number;
  type: 'tithe' | 'offering' | 'donation' | 'partnership';
  date: string;
}
