export interface SEOSettings {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  imageUrl: string;
  seo: SEOSettings;
  status: 'published' | 'draft';
}

export interface Speaker {
  name: string;
  role: string;
  bio?: string;
  imageUrl?: string;
}

export interface AgendaItem {
  time: string;
  title: string;
  description?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  imageUrl: string;
  registrationLink?: string;
  isPromoted: boolean; // For the hero slider
  speakers?: Speaker[];
  agenda?: AgendaItem[];
  seo?: SEOSettings;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface SiteConfig {
  logoType: 'css' | 'image';
  logoText: string[];
  logoImageUrl?: string;
  colors: {
    primary: string; // ndica-green
    secondary: string; // ndica-red
    accent: string; // ndica-lightGreen
  };
  contact: {
    email: string;
    phone: string[];
    website: string;
    address?: string;
  };
  social: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    instagram?: string;
  };
}

export interface AppContextType {
  posts: BlogPost[];
  events: Event[];
  siteConfig: SiteConfig;
  addPost: (post: BlogPost) => void;
  updatePost: (post: BlogPost) => void;
  deletePost: (id: string) => void;
  addEvent: (event: Event) => void;
  updateEvent: (event: Event) => void;
  deleteEvent: (id: string) => void;
  updateSiteConfig: (config: SiteConfig) => void;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}
