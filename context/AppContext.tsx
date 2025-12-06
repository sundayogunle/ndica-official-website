import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { BlogPost, Event, AppContextType, SiteConfig } from '../types';

const AppContext = createContext<AppContextType | undefined>(undefined);

// Mock Data
const INITIAL_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Empowering the Diaspora: A New Era',
    excerpt: 'NDICA facilitates investments and cultural exchange to drive sustainable development.',
    content: 'Full content about empowering the diaspora...',
    author: 'Admin',
    date: '2023-10-15',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    seo: { metaTitle: 'Empowering Diaspora', metaDescription: 'Learn how NDICA is changing the game.', keywords: 'Nigeria, Diaspora, Investment' },
    status: 'published'
  },
  {
    id: '2',
    title: 'Success Stories: Agriculture Investments',
    excerpt: 'How our Value Chain Workshop helped local farmers connect with international markets.',
    content: 'Detailed success story...',
    author: 'Editor',
    date: '2023-11-02',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    seo: { metaTitle: 'Agri-Invest Success', metaDescription: 'Case studies of agricultural success.', keywords: 'Agriculture, Farming, Export' },
    status: 'published'
  }
];

const INITIAL_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Nigerian Diaspora Investment Summit 2024',
    date: '2024-11-15',
    time: '09:00 AM',
    location: 'Abuja International Conference Center / Virtual',
    description: 'Our flagship annual event bringing together investors and cultural enthusiasts. This summit serves as a premier platform for connecting Nigerian diaspora investors with sustainable investment opportunities in Nigeria.',
    imageUrl: 'https://picsum.photos/1200/500?random=3',
    registrationLink: '#register',
    isPromoted: true,
    speakers: [
      { name: 'Dr. Ngozi Okonjo-Iweala', role: 'Keynote Speaker', imageUrl: 'https://picsum.photos/200/200?random=10' },
      { name: 'Akinwumi Adesina', role: 'Guest Speaker', imageUrl: 'https://picsum.photos/200/200?random=11' }
    ],
    agenda: [
      { time: '09:00 AM', title: 'Opening Ceremony', description: 'Welcome address and national anthem.' },
      { time: '10:00 AM', title: 'Keynote Address', description: 'Strategies for sustainable investment.' },
      { time: '12:00 PM', title: 'Networking Lunch', description: 'Meet and greet with stakeholders.' }
    ],
    seo: { metaTitle: 'NDICA Investment Summit 2024', metaDescription: 'Join the premier investment summit in Abuja.', keywords: 'investment, nigeria, summit, diaspora' },
    coordinates: { lat: 9.0765, lng: 7.3986 }
  },
  {
    id: '2',
    title: 'Cultural Heritage Exhibition: Lagos',
    date: '2024-12-10',
    time: '10:00 AM',
    location: 'Muson Center, Lagos',
    description: 'Celebrating Nigeria’s rich and diverse cultural heritage through art, music, and dance.',
    imageUrl: 'https://picsum.photos/1200/500?random=4',
    registrationLink: '#register',
    isPromoted: true,
    speakers: [
      { name: 'Chimamanda Ngozi Adichie', role: 'Guest of Honor', imageUrl: 'https://picsum.photos/200/200?random=12' }
    ],
    seo: { metaTitle: 'Lagos Cultural Exhibition', metaDescription: 'Experience Nigerian art and culture.', keywords: 'culture, art, lagos, exhibition' },
    coordinates: { lat: 6.4541, lng: 3.3947 }
  },
  {
    id: '3',
    title: 'Value Chain Optimization Workshop',
    date: '2024-09-20',
    time: '02:00 PM',
    location: 'London, UK (Hybrid)',
    description: 'Tools and knowledge to optimize products for international markets.',
    imageUrl: 'https://picsum.photos/800/600?random=5',
    isPromoted: false,
    agenda: [
      { time: '02:00 PM', title: 'Introduction to Value Chains', description: '' },
      { time: '03:30 PM', title: 'Case Studies', description: 'Analysis of successful export models.' }
    ],
    seo: { metaTitle: 'Value Chain Workshop', metaDescription: 'Optimize your products for export.', keywords: 'business, export, workshop' },
    coordinates: { lat: 51.5074, lng: -0.1278 }
  }
];

const INITIAL_SITE_CONFIG: SiteConfig = {
  logoType: 'css',
  logoText: ['Nigerian', 'Diaspora', 'Investment', '& Cultural', 'Alliance'],
  colors: {
    primary: '#004d26',
    secondary: '#d92525',
    accent: '#c9e265'
  },
  contact: {
    email: 'info@ndica.uk',
    phone: ['+44 7746 831985', '+234 802 955 9552'],
    website: 'www.ndica.uk'
  },
  social: {
    facebook: '#',
    twitter: '#',
    linkedin: '#',
    instagram: '#'
  }
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_POSTS);
  const [events, setEvents] = useState<Event[]>(INITIAL_EVENTS);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(INITIAL_SITE_CONFIG);
  
  // Initialize state lazily from localStorage.
  // Changed key to 'ndica_session_v1' to force reset existing sessions for this update.
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('ndica_session_v1') === 'true';
  });
  
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Apply CSS variables for theme colors
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', siteConfig.colors.primary);
    root.style.setProperty('--color-secondary', siteConfig.colors.secondary);
    root.style.setProperty('--color-accent', siteConfig.colors.accent);
  }, [siteConfig.colors]);

  // Load dark mode preference
  useEffect(() => {
    const savedMode = localStorage.getItem('ndica_dark_mode');
    if (savedMode === 'true') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else if (savedMode === 'false') {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        setIsDarkMode(true);
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => {
      const newMode = !prev;
      localStorage.setItem('ndica_dark_mode', String(newMode));
      if (newMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return newMode;
    });
  };

  const login = () => {
    setIsAuthenticated(true);
    localStorage.setItem('ndica_session_v1', 'true');
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('ndica_session_v1');
  };

  const addPost = (post: BlogPost) => setPosts([...posts, post]);
  const updatePost = (updatedPost: BlogPost) => {
    setPosts(posts.map(p => p.id === updatedPost.id ? updatedPost : p));
  };
  const deletePost = (id: string) => setPosts(posts.filter(p => p.id !== id));

  const addEvent = (event: Event) => setEvents([...events, event]);
  const updateEvent = (updatedEvent: Event) => {
    setEvents(events.map(e => e.id === updatedEvent.id ? updatedEvent : e));
  };
  const deleteEvent = (id: string) => setEvents(events.filter(e => e.id !== id));

  const updateSiteConfig = (newConfig: SiteConfig) => {
    setSiteConfig(newConfig);
  };

  return (
    <AppContext.Provider value={{
      posts, events, siteConfig,
      addPost, updatePost, deletePost,
      addEvent, updateEvent, deleteEvent,
      updateSiteConfig,
      isAuthenticated, login, logout,
      isDarkMode, toggleDarkMode
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
