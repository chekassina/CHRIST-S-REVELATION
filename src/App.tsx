import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeSection from './components/HomeSection';
import AboutSection from './components/AboutSection';
import SermonSection from './components/SermonSection';
import MediaGallerySection from './components/MediaGallerySection';
import StoreSection from './components/StoreSection';
import EventsSection from './components/EventsSection';
import GivingSection from './components/GivingSection';
import PrayerTestimonySection from './components/PrayerTestimonySection';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';
import AdminDashboard from './components/AdminDashboard';

// Types
import { 
  Sermon, ChurchEvent, StoreItem, NewsArticle, 
  MediaItem, Testimony, PrayerRequest, CounsellingRequest, 
  GivingRecord 
} from './types';

// Initial Data
import { 
  INITIAL_SERMONS, INITIAL_EVENTS, INITIAL_STORE, 
  INITIAL_NEWS, INITIAL_MEDIA, INITIAL_TESTIMONIES, 
  INITIAL_PRAYERS 
} from './data/initialData';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>(() => {
    const path = window.location.pathname.toLowerCase().replace(/^\/|\/$/g, '');
    const hash = window.location.hash.toLowerCase().replace(/^#\/|^#/g, '');
    
    const validTabs = [
      'home', 'about', 'sermons', 'media', 'events', 
      'store', 'giving', 'prayer', 'blog', 'contact', 'admin'
    ];
    
    if (path === 'admin' || hash === 'admin' || path.includes('admin') || hash.includes('admin')) {
      return 'admin';
    }
    if (validTabs.includes(path)) {
      return path;
    }
    if (validTabs.includes(hash)) {
      return hash;
    }
    return 'home';
  });
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('cric_is_admin') === 'true';
  });

  // Listen for secret keyboard shortcut (typing "\admin" or "/admin" or "admin")
  useEffect(() => {
    let keyBuffer = '';
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      if (
        activeEl && 
        (activeEl.tagName === 'INPUT' || 
         activeEl.tagName === 'TEXTAREA' || 
         activeEl.getAttribute('contenteditable') === 'true')
      ) {
        return;
      }

      if (e.key && e.key.length === 1) {
        keyBuffer += e.key.toLowerCase();
        if (keyBuffer.length > 20) {
          keyBuffer = keyBuffer.slice(-20);
        }

        if (
          keyBuffer.endsWith('\\admin') || 
          keyBuffer.endsWith('/admin') || 
          keyBuffer.endsWith('admin')
        ) {
          setCurrentTab('admin');
          keyBuffer = '';
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // URL Path and Hash SPA Router
  useEffect(() => {
    const handleUrlRouting = () => {
      const path = window.location.pathname.toLowerCase().replace(/^\/|\/$/g, '');
      const hash = window.location.hash.toLowerCase().replace(/^#\/|^#/g, '');
      
      let targetTab = 'home';
      const validTabs = [
        'home', 'about', 'sermons', 'media', 'events', 
        'store', 'giving', 'prayer', 'blog', 'contact', 'admin'
      ];
      
      if (path === 'admin' || hash === 'admin' || path.includes('admin') || hash.includes('admin')) {
        targetTab = 'admin';
      } else if (validTabs.includes(path)) {
        targetTab = path;
      } else if (validTabs.includes(hash)) {
        targetTab = hash;
      }
      
      setCurrentTab(targetTab);
    };

    window.addEventListener('popstate', handleUrlRouting);
    window.addEventListener('hashchange', handleUrlRouting);

    return () => {
      window.removeEventListener('popstate', handleUrlRouting);
      window.removeEventListener('hashchange', handleUrlRouting);
    };
  }, []);

  // Sync URL when currentTab changes
  useEffect(() => {
    const currentPath = window.location.pathname.toLowerCase().replace(/^\/|\/$/g, '');
    const currentHash = window.location.hash.toLowerCase().replace(/^#\/|^#/g, '');
    
    if (currentTab === 'admin') {
      if (currentPath !== 'admin' && currentHash !== 'admin') {
        window.history.pushState({ tab: 'admin' }, '', '/admin');
      }
    } else {
      if (currentPath === 'admin' || currentHash === 'admin') {
        window.history.pushState({ tab: currentTab }, '', currentTab === 'home' ? '/' : `/${currentTab}`);
      } else if (currentPath !== currentTab && currentTab !== 'home') {
        const validTabs = [
          'home', 'about', 'sermons', 'media', 'events', 
          'store', 'giving', 'prayer', 'blog', 'contact'
        ];
        if (validTabs.includes(currentTab)) {
          window.history.pushState({ tab: currentTab }, '', `/${currentTab}`);
        }
      } else if (currentTab === 'home' && currentPath !== '') {
        window.history.pushState({ tab: 'home' }, '', '/');
      }
    }
  }, [currentTab]);

  useEffect(() => {
    localStorage.setItem('cric_is_admin', isAdmin ? 'true' : 'false');
  }, [isAdmin]);

  // 1. Persistent States loaded from localStorage or fallback to INITIALS
  const [sermons, setSermons] = useState<Sermon[]>(() => {
    const saved = localStorage.getItem('cric_sermons');
    return saved ? JSON.parse(saved) : INITIAL_SERMONS;
  });

  const [events, setEvents] = useState<ChurchEvent[]>(() => {
    const saved = localStorage.getItem('cric_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [storeItems, setStoreItems] = useState<StoreItem[]>(() => {
    const saved = localStorage.getItem('cric_store');
    return saved ? JSON.parse(saved) : INITIAL_STORE;
  });

  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>(() => {
    const saved = localStorage.getItem('cric_news');
    return saved ? JSON.parse(saved) : INITIAL_NEWS;
  });

  const [mediaItems, setMediaItems] = useState<MediaItem[]>(() => {
    const saved = localStorage.getItem('cric_media');
    return saved ? JSON.parse(saved) : INITIAL_MEDIA;
  });

  const [prayers, setPrayers] = useState<PrayerRequest[]>(() => {
    const saved = localStorage.getItem('cric_prayers');
    return saved ? JSON.parse(saved) : INITIAL_PRAYERS;
  });

  const [testimonies, setTestimonies] = useState<Testimony[]>(() => {
    const saved = localStorage.getItem('cric_testimonies');
    return saved ? JSON.parse(saved) : INITIAL_TESTIMONIES;
  });

  const [counsellingRequests, setCounsellingRequests] = useState<CounsellingRequest[]>(() => {
    const saved = localStorage.getItem('cric_counselling');
    return saved ? JSON.parse(saved) : [];
  });

  const [givingRecords, setGivingRecords] = useState<GivingRecord[]>(() => {
    const saved = localStorage.getItem('cric_giving');
    return saved ? JSON.parse(saved) : [];
  });

  // Highlight/Player Transfer State
  const [selectedSermon, setSelectedSermon] = useState<Sermon | null>(null);

  // 2. Synchronize States with localStorage
  useEffect(() => {
    localStorage.setItem('cric_sermons', JSON.stringify(sermons));
  }, [sermons]);

  useEffect(() => {
    localStorage.setItem('cric_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('cric_store', JSON.stringify(storeItems));
  }, [storeItems]);

  useEffect(() => {
    localStorage.setItem('cric_news', JSON.stringify(newsArticles));
  }, [newsArticles]);

  useEffect(() => {
    localStorage.setItem('cric_media', JSON.stringify(mediaItems));
  }, [mediaItems]);

  useEffect(() => {
    localStorage.setItem('cric_prayers', JSON.stringify(prayers));
  }, [prayers]);

  useEffect(() => {
    localStorage.setItem('cric_testimonies', JSON.stringify(testimonies));
  }, [testimonies]);

  useEffect(() => {
    localStorage.setItem('cric_counselling', JSON.stringify(counsellingRequests));
  }, [counsellingRequests]);

  useEffect(() => {
    localStorage.setItem('cric_giving', JSON.stringify(givingRecords));
  }, [givingRecords]);

  // Scroll to top on Tab Transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentTab]);

  // 3. Admin / Giver Actions Integration
  const handleAddSermon = (newSermon: Sermon) => {
    setSermons(prev => [newSermon, ...prev]);
  };

  const handleAddEvent = (newEvent: ChurchEvent) => {
    setEvents(prev => [newEvent, ...prev]);
  };

  const handleAddStoreItem = (newItem: StoreItem) => {
    setStoreItems(prev => [newItem, ...prev]);
  };

  const handleAddNewsArticle = (newArticle: NewsArticle) => {
    setNewsArticles(prev => [newArticle, ...prev]);
  };

  const handleAddMediaItem = (newItem: MediaItem) => {
    setMediaItems(prev => [newItem, ...prev]);
  };

  const handleMarkPrayerAsPrayed = (id: string) => {
    setPrayers(prev => prev.map(p => p.id === id ? { ...p, status: 'prayed' } : p));
  };

  const handleApproveTestimony = (id: string) => {
    setTestimonies(prev => prev.map(t => t.id === id ? { ...t, approved: true } : t));
  };

  const handleMarkCounsellingScheduled = (id: string) => {
    setCounsellingRequests(prev => prev.map(c => c.id === id ? { ...c, status: 'scheduled' } : c));
  };

  const handleRegisterEvent = (eventId: string, email: string) => {
    setEvents(prev => prev.map(evt => {
      if (evt.id === eventId) {
        const list = evt.registeredEmails || [];
        if (!list.includes(email)) {
          return { ...evt, registeredEmails: [...list, email] };
        }
      }
      return evt;
    }));
  };

  const handleAddGivingRecord = (record: Omit<GivingRecord, 'id' | 'date'>) => {
    const newRecord: GivingRecord = {
      ...record,
      id: 'give-' + Date.now(),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    };
    setGivingRecords(prev => [newRecord, ...prev]);
  };

  const handleAddPrayer = (record: Omit<PrayerRequest, 'id' | 'date' | 'status'>) => {
    const newPrayer: PrayerRequest = {
      ...record,
      id: 'pray-' + Date.now(),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      status: 'pending'
    };
    setPrayers(prev => [newPrayer, ...prev]);
  };

  const handleAddTestimony = (record: Omit<Testimony, 'id' | 'date' | 'approved'>) => {
    const newTestimony: Testimony = {
      ...record,
      id: 'test-' + Date.now(),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      approved: false // awaits admin review
    };
    setTestimonies(prev => [newTestimony, ...prev]);
  };

  const handleAddCounselling = (record: Omit<CounsellingRequest, 'id' | 'date' | 'status'>) => {
    const newRequest: CounsellingRequest = {
      ...record,
      id: 'counsel-' + Date.now(),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      status: 'pending'
    };
    setCounsellingRequests(prev => [newRequest, ...prev]);
  };

  // 4. Section router switcher
  const renderSection = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomeSection 
            setCurrentTab={setCurrentTab} 
            sermons={sermons}
            events={events}
            news={newsArticles}
            onSelectSermon={setSelectedSermon}
          />
        );
      case 'about':
        return <AboutSection />;
      case 'sermons':
        return (
          <SermonSection 
            sermons={sermons} 
            selectedSermon={selectedSermon}
            setSelectedSermon={setSelectedSermon}
          />
        );
      case 'media':
        return <MediaGallerySection mediaItems={mediaItems} />;
      case 'events':
        return (
          <EventsSection 
            events={events} 
            onRegisterEvent={handleRegisterEvent} 
          />
        );
      case 'store':
        return <StoreSection storeItems={storeItems} />;
      case 'giving':
        return <GivingSection onAddGivingRecord={handleAddGivingRecord} />;
      case 'prayer':
        return (
          <PrayerTestimonySection 
            prayers={prayers}
            testimonies={testimonies}
            onAddPrayer={handleAddPrayer}
            onAddTestimony={handleAddTestimony}
            onAddCounselling={handleAddCounselling}
          />
        );
      case 'blog':
        return <BlogSection newsArticles={newsArticles} />;
      case 'contact':
        return <ContactSection />;
      case 'admin':
        return (
          <AdminDashboard 
            isAdmin={isAdmin}
            setIsAdmin={setIsAdmin}
            sermons={sermons}
            onAddSermon={handleAddSermon}
            events={events}
            onAddEvent={handleAddEvent}
            storeItems={storeItems}
            onAddStoreItem={handleAddStoreItem}
            newsArticles={newsArticles}
            onAddNewsArticle={handleAddNewsArticle}
            mediaItems={mediaItems}
            onAddMediaItem={handleAddMediaItem}
            prayers={prayers}
            onMarkPrayerAsPrayed={handleMarkPrayerAsPrayed}
            testimonies={testimonies}
            onApproveTestimony={handleApproveTestimony}
            counsellingRequests={counsellingRequests}
            onMarkCounsellingScheduled={handleMarkCounsellingScheduled}
            givingRecords={givingRecords}
          />
        );
      default:
        return (
          <HomeSection 
            setCurrentTab={setCurrentTab} 
            sermons={sermons}
            events={events}
            news={newsArticles}
            onSelectSermon={setSelectedSermon}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between" id="app-container">
      <div>
        {/* Navigation bar component */}
        <Navbar 
          currentTab={currentTab} 
          setCurrentTab={setCurrentTab}
          isAdmin={isAdmin}
          setIsAdmin={setIsAdmin}
        />

        {/* Dynamic section wrapper with layout animation */}
        <main className="w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Footer component */}
      <Footer setCurrentTab={setCurrentTab} />
    </div>
  );
}
