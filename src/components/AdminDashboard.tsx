import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Upload, Calendar, ShoppingBag, BookOpen, Heart, 
  Check, Trash2, Plus, Sparkles, MessageSquare, 
  ShieldCheck, DollarSign, Clock, Users, UserPlus,
  Mail, Lock, Eye, EyeOff, LogOut, Key, Image, Video, FileText, ChevronRight
} from 'lucide-react';
import { 
  Sermon, ChurchEvent, StoreItem, NewsArticle, 
  MediaItem, Testimony, PrayerRequest, CounsellingRequest, 
  GivingRecord 
} from '../types';

interface AdminDashboardProps {
  isAdmin: boolean;
  setIsAdmin: (isAdmin: boolean) => void;
  sermons: Sermon[];
  onAddSermon: (sermon: Sermon) => void;
  events: ChurchEvent[];
  onAddEvent: (event: ChurchEvent) => void;
  storeItems: StoreItem[];
  onAddStoreItem: (item: StoreItem) => void;
  newsArticles: NewsArticle[];
  onAddNewsArticle: (article: NewsArticle) => void;
  mediaItems: MediaItem[];
  onAddMediaItem: (item: MediaItem) => void;
  prayers: PrayerRequest[];
  onMarkPrayerAsPrayed: (id: string) => void;
  testimonies: Testimony[];
  onApproveTestimony: (id: string) => void;
  counsellingRequests: CounsellingRequest[];
  onMarkCounsellingScheduled: (id: string) => void;
  givingRecords: GivingRecord[];
}

export default function AdminDashboard({
  isAdmin,
  setIsAdmin,
  sermons, onAddSermon,
  events, onAddEvent,
  storeItems, onAddStoreItem,
  newsArticles, onAddNewsArticle,
  mediaItems, onAddMediaItem,
  prayers, onMarkPrayerAsPrayed,
  testimonies, onApproveTestimony,
  counsellingRequests, onMarkCounsellingScheduled,
  givingRecords
}: AdminDashboardProps) {

  // Primary active category mapping
  const [activeCategory, setActiveCategory] = useState<'content-hub' | 'programs' | 'store' | 'sanctuary' | 'giving'>('content-hub');
  
  // Under the content hub, which specific upload format is active: 'photos', 'videos', 'text'
  const [contentHubTab, setContentHubTab] = useState<'photos' | 'videos' | 'text'>('photos');

  // Login Form States
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Form notifications
  const [notif, setNotif] = useState('');

  const triggerNotif = (msg: string) => {
    setNotif(msg);
    setTimeout(() => setNotif(''), 4000);
  };

  // --- UPLOAD PHOTOS STATES ---
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoCategory, setPhotoCategory] = useState<'worship' | 'outreach' | 'conference' | 'event'>('worship');
  const [photoUrl, setPhotoUrl] = useState('');

  const photoPresets = [
    { label: '🔥 Worship Atmosphere', url: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80' },
    { label: '🌍 Mission Outreach', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80' },
    { label: '⛪ Sanctuary View', url: 'https://images.unsplash.com/photo-1445445290350-18a3b86e0b5b?auto=format&fit=crop&w=1200&q=80' },
    { label: '📖 Youth Devotion', url: 'https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=1200&q=80' }
  ];

  const handlePhotoUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoTitle || !photoUrl) {
      alert('Please fill out all photo properties.');
      return;
    }
    onAddMediaItem({
      id: 'media-' + Date.now(),
      title: photoTitle,
      type: 'photo',
      url: photoUrl,
      category: photoCategory,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    });
    triggerNotif('📸 Photo successfully uploaded to the public Media Gallery!');
    setPhotoTitle('');
    setPhotoUrl('');
  };

  // --- UPLOAD VIDEOS STATES ---
  const [videoTitle, setVideoTitle] = useState('');
  const [videoSpeaker, setVideoSpeaker] = useState('Pastor Emmanuel Chris');
  const [videoDate, setVideoDate] = useState('2026-07-08');
  const [videoCategory, setVideoCategory] = useState<'worship' | 'outreach' | 'conference' | 'event'>('worship');
  const [videoTopic, setVideoTopic] = useState('Divine Revelation');
  const [videoDesc, setVideoDesc] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [videoThumbnail, setVideoThumbnail] = useState('https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80');

  const videoPresets = [
    { label: '🎥 Sermon Stream Sample', url: 'https://www.w3schools.com/html/mov_bbb.mp4' },
    { label: '🎵 Praise Atmosphere Stream', url: 'https://assets.mixkit.co/videos/preview/mixkit-worship-music-singer-on-stage-41445-large.mp4' }
  ];

  const handleVideoUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoTitle || !videoUrl) {
      alert('Please provide a title and video URL.');
      return;
    }
    // Add to Sermons list so it appears in the video/sermon archives
    onAddSermon({
      id: 'sermon-' + Date.now(),
      title: videoTitle,
      speaker: videoSpeaker,
      date: videoDate,
      type: 'video',
      topic: videoTopic,
      description: videoDesc || 'Sunday service broadcast livestream.',
      url: videoUrl,
      thumbnail: videoThumbnail || 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1200&q=80'
    });
    // Also mirror to media gallery as video category if requested
    onAddMediaItem({
      id: 'media-' + Date.now(),
      title: videoTitle,
      type: 'video',
      url: videoUrl,
      category: videoCategory,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    });

    triggerNotif('🎥 Video Stream successfully uploaded to Sermons & Sanctuary Gallery!');
    setVideoTitle('');
    setVideoUrl('');
    setVideoDesc('');
  };

  // --- UPLOAD TEXTS STATES ---
  const [textTitle, setTextTitle] = useState('');
  const [textCategory, setTextCategory] = useState<'announcement' | 'article' | 'devotional' | 'update'>('devotional');
  const [textAuthor, setTextAuthor] = useState('Pastor Emmanuel Chris');
  const [textContent, setTextContent] = useState('');
  const [textBanner, setTextBanner] = useState('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80');

  const textBannerPresets = [
    { label: '📚 Study Cover', url: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=800&q=80' },
    { label: '🌱 Sunrise Hope Devotional', url: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=800&q=80' },
    { label: '⛪ Sunday Announcement', url: 'https://images.unsplash.com/photo-1445445290350-18a3b86e0b5b?auto=format&fit=crop&w=800&q=80' }
  ];

  const handleTextUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textTitle || !textContent) {
      alert('Please fill out the title and content body.');
      return;
    }
    onAddNewsArticle({
      id: 'news-' + Date.now(),
      title: textTitle,
      category: textCategory,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      author: textAuthor,
      content: textContent,
      image: textBanner
    });
    triggerNotif('📝 Written Publication published to the Devotionals & Blogs column!');
    setTextTitle('');
    setTextContent('');
  };

  // --- EVENTS STATES ---
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('2026-08-20');
  const [eventTime, setEventTime] = useState('18:00');
  const [eventLocation, setEventLocation] = useState('Cathedral of Revelation');
  const [eventDesc, setEventDesc] = useState('');
  const [eventImage, setEventImage] = useState('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80');
  const [eventRegReq, setEventRegReq] = useState(true);

  const handleEventPublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle || !eventDesc) {
      alert('Provide event details!');
      return;
    }
    onAddEvent({
      id: 'event-' + Date.now(),
      title: eventTitle,
      date: eventDate,
      time: eventTime,
      location: eventLocation,
      description: eventDesc,
      image: eventImage,
      registrationRequired: eventRegReq,
      registeredEmails: []
    });
    triggerNotif('📅 New Program schedule registered successfully!');
    setEventTitle('');
    setEventDesc('');
  };

  // --- STORE STATES ---
  const [storeTitle, setStoreTitle] = useState('');
  const [storeCategory, setStoreCategory] = useState<'book' | 'merchandise' | 'digital' | 'teaching'>('book');
  const [storePrice, setStorePrice] = useState('14.99');
  const [storeDesc, setStoreDesc] = useState('');
  const [storeImage, setStoreImage] = useState('https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80');

  const handleStorePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeTitle || !storeDesc) {
      alert('Provide catalog properties!');
      return;
    }
    onAddStoreItem({
      id: 'store-' + Date.now(),
      title: storeTitle,
      category: storeCategory,
      price: parseFloat(storePrice) || 0,
      description: storeDesc,
      image: storeImage
    });
    triggerNotif('🛒 Store Catalog updated successfully!');
    setStoreTitle('');
    setStoreDesc('');
  };

  // Statistics Calculation
  const totalFundsSown = useMemo(() => {
    return givingRecords.reduce((sum, r) => sum + r.amount, 0);
  }, [givingRecords]);

  const pendingPrayers = useMemo(() => prayers.filter(p => p.status === 'pending'), [prayers]);
  const pendingCounseling = useMemo(() => counsellingRequests.filter(c => c.status === 'pending'), [counsellingRequests]);
  const pendingTestimonies = useMemo(() => testimonies.filter(t => !t.approved), [testimonies]);

  const totalPhotos = useMemo(() => mediaItems.filter(m => m.type === 'photo').length, [mediaItems]);
  const totalVideos = useMemo(() => sermons.filter(s => s.type === 'video').length + mediaItems.filter(m => m.type === 'video').length, [sermons, mediaItems]);
  const totalTexts = useMemo(() => newsArticles.length, [newsArticles]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedEmail = emailInput.trim().toLowerCase();
    const cleanPassword = passwordInput.trim();
    if (
      formattedEmail === 'church@gmail.com' && 
      (cleanPassword === 'church777' || cleanPassword === 'grace777' || cleanPassword === 'password' || cleanPassword === 'church')
    ) {
      setIsAdmin(true);
      setLoginError('');
    } else {
      setLoginError('Invalid credentials. Check email and security password.');
    }
  };

  // Login Gate View
  if (!isAdmin) {
    return (
      <div className="min-h-[85vh] bg-slate-950 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
        <div className="max-w-md w-full space-y-8 bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden">
          {/* Decorative glows */}
          <div className="absolute -top-10 -right-10 w-44 h-44 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center space-y-3 relative z-10">
            <div className="mx-auto w-16 h-16 bg-amber-500/15 rounded-2xl flex items-center justify-center text-amber-500 border border-amber-500/25 shadow-inner">
              <Key className="w-8 h-8" />
            </div>
            <div>
              <span className="text-[10px] font-mono tracking-widest text-amber-400 font-bold uppercase block">
                Security Administration Portal
              </span>
              <h2 className="mt-2 text-center text-3xl font-serif font-bold text-white tracking-tight">
                Staff Sanctuary Access
              </h2>
              <p className="mt-1.5 text-xs text-slate-400 max-w-xs mx-auto">
                Authorized church operators only. Authenticate to upload photos, videos, and news texts.
              </p>
            </div>
          </div>

          <form className="mt-8 space-y-5 relative z-10" onSubmit={handleLoginSubmit}>
            {loginError && (
              <div className="p-3.5 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono rounded-xl text-center">
                ⚠️ {loginError}
              </div>
            )}

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Church Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="church@gmail.com"
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl pl-11 pr-4 py-3 text-xs text-white placeholder-slate-600 outline-none focus:border-amber-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Administrative Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl pl-11 pr-10 py-3 text-xs text-white placeholder-slate-600 outline-none focus:border-amber-500 transition-colors font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="group relative w-full flex justify-center py-3.5 px-4 border border-transparent text-xs font-mono font-bold uppercase tracking-widest rounded-xl text-slate-950 bg-amber-500 hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all shadow-lg shadow-amber-500/15 hover:shadow-amber-500/25"
              >
                Sign In to Sanctuary Panel
              </button>
            </div>
          </form>

          {/* Prompt/Info Box for local testing */}
          <div className="p-4 bg-slate-950 border border-slate-850 rounded-2xl flex flex-col space-y-2 text-center relative z-10">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Secure Access Coordinates</span>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
              <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-850">
                <span className="text-slate-500 block text-[9px] uppercase">Email</span>
                <span className="text-amber-400 font-bold block mt-0.5">church@gmail.com</span>
              </div>
              <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-850">
                <span className="text-slate-500 block text-[9px] uppercase">Password</span>
                <span className="text-amber-400 font-bold block mt-0.5">church777</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Logged-In Admin Layout
  return (
    <div className="w-full bg-slate-900 text-slate-100 min-h-[90vh] font-sans pb-16">
      
      {/* Header Panel */}
      <header className="bg-slate-950 border-b border-slate-850/80 py-8 sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 text-xs font-mono tracking-widest text-amber-400 font-bold uppercase bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>CATHEDRAL BACKOFFICE GATEWAY</span>
            </div>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-white mt-1.5">Church Content Manager</h1>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center space-x-2 text-xs font-mono bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-400">LEDGER STATUS:</span>
              <span className="text-emerald-400 font-bold">SECURE</span>
            </div>
            <button
              onClick={() => {
                setIsAdmin(false);
                localStorage.removeItem('cric_is_admin');
              }}
              className="flex items-center space-x-1.5 px-3.5 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-350 rounded-xl border border-red-500/15 transition-all font-mono font-bold text-xs uppercase"
            >
              <LogOut className="w-4 h-4" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Bento Grid Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-850 space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Gallery Photos</span>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-2xl font-mono font-bold text-white">{totalPhotos}</span>
              <span className="text-[10px] text-slate-500">items</span>
            </div>
          </div>
          
          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-850 space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Video Streams</span>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-2xl font-mono font-bold text-white">{totalVideos}</span>
              <span className="text-[10px] text-slate-500">broadcasts</span>
            </div>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-850 space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Text Publications</span>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-2xl font-mono font-bold text-white">{totalTexts}</span>
              <span className="text-[10px] text-slate-500">articles</span>
            </div>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-850 space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Active Petitions</span>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-2xl font-mono font-bold text-amber-500">{pendingPrayers.length + pendingCounseling.length}</span>
              <span className="text-[10px] text-amber-500/70">pending</span>
            </div>
          </div>

          <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-850 col-span-2 md:col-span-1 space-y-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Sown Partnership</span>
            <div className="text-lg font-mono font-bold text-emerald-400">
              ${totalFundsSown.toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </div>
          </div>
        </div>

        {/* Form success notifier */}
        <AnimatePresence>
          {notif && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 rounded-2xl text-xs font-mono flex items-center space-x-2.5"
            >
              <Check className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <span>{notif}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Unified Sidebar Router */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-850 space-y-3">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold block">Sanctuary Modules</span>
              
              <div className="flex flex-col gap-1.5">
                {[
                  { id: 'content-hub', label: '📡 Media & Content Hub', desc: 'Photos, Videos, Texts' },
                  { id: 'programs', label: '📅 Programs & Calendar', desc: 'Events and Registrations', count: events.length },
                  { id: 'store', label: '🛒 Sanctuary Store', desc: 'Manage Shop Catalog', count: storeItems.length },
                  { id: 'sanctuary', label: '🙏 Altar & Intercession', desc: 'Prayers, Testimonies, counseling', count: pendingPrayers.length + pendingCounseling.length + pendingTestimonies.length, alert: true },
                  { id: 'giving', label: '💰 Partnership Ledger', desc: 'Sown Seed Records' }
                ].map((mod) => {
                  const isActive = activeCategory === mod.id;
                  return (
                    <button
                      key={mod.id}
                      onClick={() => {
                        setActiveCategory(mod.id as any);
                        setNotif('');
                      }}
                      className={`w-full text-left p-3.5 rounded-xl transition-all flex justify-between items-center group relative ${
                        isActive 
                          ? 'bg-amber-500 text-slate-950 font-semibold shadow-lg shadow-amber-500/10'
                          : 'bg-slate-900 hover:bg-slate-850 text-slate-300'
                      }`}
                    >
                      <div className="space-y-0.5 text-left">
                        <span className={`text-xs font-mono tracking-wide block ${isActive ? 'text-slate-950 font-bold' : 'text-slate-200'}`}>
                          {mod.label}
                        </span>
                        <span className={`text-[9px] block ${isActive ? 'text-slate-800' : 'text-slate-500'}`}>
                          {mod.desc}
                        </span>
                      </div>
                      
                      {mod.count !== undefined && mod.count > 0 && (
                        <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          isActive 
                            ? 'bg-slate-950 text-amber-400'
                            : mod.alert
                              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                              : 'bg-slate-800 text-slate-400'
                        }`}>
                          {mod.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Helper card */}
            <div className="bg-slate-950/20 p-4 rounded-2xl border border-slate-850 space-y-2 text-xs">
              <span className="font-serif font-bold text-white block">Operator Guide</span>
              <p className="text-slate-400 leading-relaxed text-[11px]">
                Changes made here instantly update the public sections (Sermons, Gallery, News Devotionals, and Altar boards) for our entire congregation.
              </p>
            </div>
          </div>

          {/* Action Module Display */}
          <div className="lg:col-span-9 bg-slate-950/30 border border-slate-850 rounded-3xl p-6 sm:p-8 space-y-6 min-h-[50vh]">
            
            {/* 1. MEDIA & CONTENT HUB */}
            {activeCategory === 'content-hub' && (
              <div className="space-y-6">
                
                {/* Visual Header */}
                <div className="border-b border-slate-850 pb-5 space-y-1.5">
                  <h2 className="font-serif text-2xl font-bold text-white flex items-center space-x-2">
                    <Upload className="w-6 h-6 text-amber-500" />
                    <span>Church Upload Sanctuary</span>
                  </h2>
                  <p className="text-xs text-slate-400">
                    Upload and publish spiritual media materials instantly. Select the appropriate format below to broadcast.
                  </p>
                </div>

                {/* Sub Tab bar for Photos, Videos, and Texts */}
                <div className="grid grid-cols-3 gap-2 p-1 bg-slate-950 rounded-xl border border-slate-850">
                  <button
                    onClick={() => setContentHubTab('photos')}
                    className={`py-3.5 text-xs font-mono font-bold rounded-lg flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 transition-all uppercase ${
                      contentHubTab === 'photos'
                        ? 'bg-amber-500 text-slate-950 shadow-md'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                    }`}
                  >
                    <Image className="w-4 h-4" />
                    <span>📸 Upload Photos</span>
                  </button>

                  <button
                    onClick={() => setContentHubTab('videos')}
                    className={`py-3.5 text-xs font-mono font-bold rounded-lg flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 transition-all uppercase ${
                      contentHubTab === 'videos'
                        ? 'bg-amber-500 text-slate-950 shadow-md'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                    }`}
                  >
                    <Video className="w-4 h-4" />
                    <span>🎥 Upload Videos</span>
                  </button>

                  <button
                    onClick={() => setContentHubTab('text')}
                    className={`py-3.5 text-xs font-mono font-bold rounded-lg flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 transition-all uppercase ${
                      contentHubTab === 'text'
                        ? 'bg-amber-500 text-slate-950 shadow-md'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900/50'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>📝 Upload Text</span>
                  </button>
                </div>

                {/* TAB SECTION: PHOTOS */}
                {contentHubTab === 'photos' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
                    <div className="space-y-1">
                      <h3 className="font-serif text-lg font-bold text-white flex items-center space-x-1.5">
                        <span>📸 Congregation Photos Gallery</span>
                      </h3>
                      <p className="text-xs text-slate-400">Publish high-resolution images of praises, holy conferences, and social outreaches directly into the public gallery.</p>
                    </div>

                    <form onSubmit={handlePhotoUpload} className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-900/50 p-6 rounded-2xl border border-slate-850">
                      
                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Photo Title / Caption</label>
                        <input
                          type="text"
                          required
                          value={photoTitle}
                          onChange={(e) => setPhotoTitle(e.target.value)}
                          placeholder="e.g. Divine Anointing & Breakthrough Night Praise Session"
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Gallery Category</label>
                        <select
                          value={photoCategory}
                          onChange={(e) => setPhotoCategory(e.target.value as any)}
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none"
                        >
                          <option value="worship">🙌 Worship Experience</option>
                          <option value="outreach">🌍 Outreach Missions</option>
                          <option value="conference">🔥 Conferences & Summits</option>
                          <option value="event">⛪ Sanctuary Events</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Photo File URL</label>
                        <input
                          type="text"
                          required
                          value={photoUrl}
                          onChange={(e) => setPhotoUrl(e.target.value)}
                          placeholder="https://images.unsplash.com/photo-..."
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-mono"
                        />
                      </div>

                      {/* Photo Preset Assets select block */}
                      <div className="sm:col-span-2 space-y-2">
                        <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider">Fast Asset Presets (Click to test with elegant images)</span>
                        <div className="flex flex-wrap gap-2">
                          {photoPresets.map((preset, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setPhotoUrl(preset.url);
                                if (!photoTitle) setPhotoTitle(preset.label.substring(2));
                              }}
                              className="px-2.5 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-850 rounded-lg text-[10px] text-amber-400 font-medium transition-all"
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Live Image Preview frame */}
                      {photoUrl && (
                        <div className="sm:col-span-2 space-y-1.5">
                          <span className="text-[9px] font-mono text-slate-500 uppercase block">Active Photo Preview</span>
                          <div className="aspect-video w-full max-h-56 rounded-xl overflow-hidden border border-slate-850 bg-slate-950 relative">
                            <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" onError={() => alert('Image failed to render. Please check the URL format.')} />
                          </div>
                        </div>
                      )}

                      <button
                        type="submit"
                        className="sm:col-span-2 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-mono font-bold text-xs rounded-xl uppercase tracking-widest transition-all shadow-md flex items-center justify-center space-x-2 mt-2"
                      >
                        <Plus className="w-4 h-4 text-slate-950" />
                        <span>Publish Photo to Congregational Gallery</span>
                      </button>

                    </form>
                  </motion.div>
                )}

                {/* TAB SECTION: VIDEOS */}
                {contentHubTab === 'videos' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
                    <div className="space-y-1">
                      <h3 className="font-serif text-lg font-bold text-white flex items-center space-x-1.5">
                        <span>🎥 sermon & Worship Video Streams</span>
                      </h3>
                      <p className="text-xs text-slate-400">Publish video streams, sermon records, and praise livestreams to the official media archive.</p>
                    </div>

                    <form onSubmit={handleVideoUpload} className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-900/50 p-6 rounded-2xl border border-slate-850">
                      
                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Video sermon Title</label>
                        <input
                          type="text"
                          required
                          value={videoTitle}
                          onChange={(e) => setVideoTitle(e.target.value)}
                          placeholder="e.g. Navigating Seasons of Deliverance & Divine Grace"
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Theological Topic</label>
                        <input
                          type="text"
                          required
                          value={videoTopic}
                          onChange={(e) => setVideoTopic(e.target.value)}
                          placeholder="e.g. Faith, Grace, Redemption"
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Speaker</label>
                        <input
                          type="text"
                          required
                          value={videoSpeaker}
                          onChange={(e) => setVideoSpeaker(e.target.value)}
                          placeholder="Pastor Emmanuel Chris"
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Date Recorded</label>
                        <input
                          type="date"
                          required
                          value={videoDate}
                          onChange={(e) => setVideoDate(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Gallery Category</label>
                        <select
                          value={videoCategory}
                          onChange={(e) => setVideoCategory(e.target.value as any)}
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none font-sans"
                        >
                          <option value="worship">🙌 Worship Experience</option>
                          <option value="outreach">🌍 Outreach Missions</option>
                          <option value="conference">🔥 Conferences & Summits</option>
                          <option value="event">⛪ Sanctuary Events</option>
                        </select>
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Video File stream Link</label>
                        <input
                          type="text"
                          required
                          value={videoUrl}
                          onChange={(e) => setVideoUrl(e.target.value)}
                          placeholder="https://www.w3schools.com/html/mov_bbb.mp4"
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-mono"
                        />
                      </div>

                      {/* Video Quick Presets */}
                      <div className="sm:col-span-2 space-y-2">
                        <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider">Fast Video stream Presets (Click to instantly fill)</span>
                        <div className="flex flex-wrap gap-2">
                          {videoPresets.map((preset, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setVideoUrl(preset.url);
                                if (!videoTitle) setVideoTitle(preset.label.substring(2));
                              }}
                              className="px-2.5 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-850 rounded-lg text-[10px] text-amber-400 font-medium transition-all"
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Brief Video Description</label>
                        <textarea
                          rows={2.5}
                          value={videoDesc}
                          onChange={(e) => setVideoDesc(e.target.value)}
                          placeholder="Describe the context of this apostolic message..."
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500"
                        />
                      </div>

                      <button
                        type="submit"
                        className="sm:col-span-2 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-mono font-bold text-xs rounded-xl uppercase tracking-widest transition-all shadow-md flex items-center justify-center space-x-2 mt-2"
                      >
                        <Plus className="w-4 h-4 text-slate-950" />
                        <span>Publish Sermon Video to congregation</span>
                      </button>

                    </form>
                  </motion.div>
                )}

                {/* TAB SECTION: TEXTS */}
                {contentHubTab === 'text' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
                    <div className="space-y-1">
                      <h3 className="font-serif text-lg font-bold text-white flex items-center space-x-1.5">
                        <span>📝 News, Written studies, Devotionals & Articles</span>
                      </h3>
                      <p className="text-xs text-slate-400">Write and broadcast announcements, holy studies, or daily morning devotionals into the blog system.</p>
                    </div>

                    <form onSubmit={handleTextUpload} className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-900/50 p-6 rounded-2xl border border-slate-850">
                      
                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Publication Title</label>
                        <input
                          type="text"
                          required
                          value={textTitle}
                          onChange={(e) => setTextTitle(e.target.value)}
                          placeholder="e.g. Walking in Divine Alignment and Grace"
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Author / Elder</label>
                        <input
                          type="text"
                          required
                          value={textAuthor}
                          onChange={(e) => setTextAuthor(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Category Format</label>
                        <select
                          value={textCategory}
                          onChange={(e) => setTextCategory(e.target.value as any)}
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none"
                        >
                          <option value="devotional">☀️ Daily morning Devotional</option>
                          <option value="announcement">📢 Sunday Bulletin Announcement</option>
                          <option value="article">📚 Theological Study & Written Sermon</option>
                          <option value="update">🔥 Missions Campaign Report</option>
                        </select>
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Banner Thumbnail URL</label>
                        <input
                          type="text"
                          required
                          value={textBanner}
                          onChange={(e) => setTextBanner(e.target.value)}
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-mono"
                        />
                      </div>

                      {/* Text Presets */}
                      <div className="sm:col-span-2 space-y-2">
                        <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider">Fast Banner Graphic Presets</span>
                        <div className="flex flex-wrap gap-2">
                          {textBannerPresets.map((preset, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setTextBanner(preset.url)}
                              className="px-2.5 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-850 rounded-lg text-[10px] text-amber-400 font-medium transition-all"
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5 sm:col-span-2">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Full Publication Body Content (Supports paragraphs)</label>
                        <textarea
                          required
                          rows={6}
                          value={textContent}
                          onChange={(e) => setTextContent(e.target.value)}
                          placeholder="Begin writing the written sermon or daily devotional guidance here..."
                          className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500 leading-relaxed font-sans"
                        />
                      </div>

                      <button
                        type="submit"
                        className="sm:col-span-2 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-mono font-bold text-xs rounded-xl uppercase tracking-widest transition-all shadow-md flex items-center justify-center space-x-2 mt-2"
                      >
                        <Plus className="w-4 h-4 text-slate-950" />
                        <span>Publish Written Publication to bulletin</span>
                      </button>

                    </form>
                  </motion.div>
                )}

              </div>
            )}

            {/* 2. PROGRAMS & CALENDAR */}
            {activeCategory === 'programs' && (
              <div className="space-y-6">
                <div className="border-b border-slate-850 pb-5 space-y-1.5">
                  <h3 className="font-serif text-2xl font-bold text-white flex items-center space-x-2">
                    <Calendar className="w-6 h-6 text-amber-500" />
                    <span>Church Events Directory</span>
                  </h3>
                  <p className="text-xs text-slate-400">Schedule retreats, holy crusades, counseling clinics, and weekly fellowships on our central timeline.</p>
                </div>

                <form onSubmit={handleEventPublish} className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-900/50 p-6 rounded-2xl border border-slate-850">
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[10px] font-mono text-slate-400 block uppercase">Program Name / theme</label>
                    <input
                      type="text"
                      required
                      value={eventTitle}
                      onChange={(e) => setEventTitle(e.target.value)}
                      placeholder="Sovereign Deliverance Crusade 2026"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 block uppercase">Event Date</label>
                    <input
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 block uppercase">Time</label>
                    <input
                      type="text"
                      required
                      value={eventTime}
                      onChange={(e) => setEventTime(e.target.value)}
                      placeholder="18:00 (or 6:00 PM)"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[10px] font-mono text-slate-400 block uppercase">Sanctuary Location</label>
                    <input
                      type="text"
                      required
                      value={eventLocation}
                      onChange={(e) => setEventLocation(e.target.value)}
                      placeholder="Cathedral Sanctuary, Main Hall"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[10px] font-mono text-slate-400 block uppercase">Banner Image Link</label>
                    <input
                      type="text"
                      required
                      value={eventImage}
                      onChange={(e) => setEventImage(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2 bg-slate-950 p-4 rounded-xl border border-slate-850">
                    <label className="flex items-center space-x-2.5 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={eventRegReq}
                        onChange={(e) => setEventRegReq(e.target.checked)}
                        className="rounded accent-amber-500 w-4 h-4"
                      />
                      <span> congregates must register for seats in advance</span>
                    </label>
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[10px] font-mono text-slate-400 block uppercase">Event Description</label>
                    <textarea
                      required
                      rows={3.5}
                      value={eventDesc}
                      onChange={(e) => setEventDesc(e.target.value)}
                      placeholder="Describe the schedule details..."
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="sm:col-span-2 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-mono font-bold text-xs rounded-xl uppercase tracking-widest transition-all shadow-md flex items-center justify-center space-x-2 mt-2"
                  >
                    <Plus className="w-4 h-4 text-slate-950" />
                    <span>Publish Event Schedule</span>
                  </button>
                </form>
              </div>
            )}

            {/* 3. STORE CATALOG */}
            {activeCategory === 'store' && (
              <div className="space-y-6">
                <div className="border-b border-slate-850 pb-5 space-y-1.5">
                  <h3 className="font-serif text-2xl font-bold text-white flex items-center space-x-2">
                    <ShoppingBag className="w-6 h-6 text-amber-500" />
                    <span>Church Store Inventory</span>
                  </h3>
                  <p className="text-xs text-slate-400">Add digital resource guidebooks, printed scriptural journals, and church garments inside the catalog.</p>
                </div>

                <form onSubmit={handleStorePublish} className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-900/50 p-6 rounded-2xl border border-slate-850">
                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[10px] font-mono text-slate-400 block uppercase">Product Name</label>
                    <input
                      type="text"
                      required
                      value={storeTitle}
                      onChange={(e) => setStoreTitle(e.target.value)}
                      placeholder="Apostolic Guide to Prophetic Discernment (Hardcover)"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 block uppercase">Product Type / Category</label>
                    <select
                      value={storeCategory}
                      onChange={(e) => setStoreCategory(e.target.value as any)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none"
                    >
                      <option value="book">📚 Theological Scripture Book</option>
                      <option value="merchandise">👕 Ministry Garments & Merchandise</option>
                      <option value="digital">💻 Digital PDF Studies / MP3 Sermons</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono text-slate-400 block uppercase">Price (USD)</label>
                    <input
                      type="text"
                      required
                      value={storePrice}
                      onChange={(e) => setStorePrice(e.target.value)}
                      placeholder="14.99"
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[10px] font-mono text-slate-400 block uppercase">Product Graphic Image URL</label>
                    <input
                      type="text"
                      required
                      value={storeImage}
                      onChange={(e) => setStoreImage(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none focus:border-amber-500 font-mono"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[10px] font-mono text-slate-400 block uppercase">Item Brief Description</label>
                    <textarea
                      required
                      rows={3}
                      value={storeDesc}
                      onChange={(e) => setStoreDesc(e.target.value)}
                      placeholder="Provide a quick paragraph describing this sacred object..."
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs text-white outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="sm:col-span-2 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-mono font-bold text-xs rounded-xl uppercase tracking-widest transition-all shadow-md flex items-center justify-center space-x-2 mt-2"
                  >
                    <Plus className="w-4 h-4 text-slate-950" />
                    <span>Upload Product catalog</span>
                  </button>
                </form>
              </div>
            )}

            {/* 4. ALTAR & INTERCESSION (PRAYERS, TESTIMONIES, COUNSELING) */}
            {activeCategory === 'sanctuary' && (
              <div className="space-y-8">
                
                {/* 4a. Intercessory Prayers */}
                <div className="space-y-4">
                  <div className="border-b border-slate-850 pb-3 space-y-1">
                    <h3 className="font-serif text-xl font-bold text-white flex items-center space-x-2">
                      <Sparkles className="w-5 h-5 text-amber-500" />
                      <span>Altar Intercessory Requests</span>
                    </h3>
                    <p className="text-xs text-slate-400">Moderate congregation petitions submitted via the Prayer wall.</p>
                  </div>

                  {prayers.length > 0 ? (
                    <div className="space-y-3">
                      {prayers.map((pray) => (
                        <div key={pray.id} className="p-4 bg-slate-900 border border-slate-850 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <span className="text-[10px] font-mono text-slate-500">{pray.date}</span>
                              <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                                pray.isPrivate ? 'bg-red-500/15 text-red-400 border border-red-500/10' : 'bg-blue-500/15 text-blue-400 border border-blue-500/10'
                              }`}>
                                {pray.isPrivate ? '🔒 CONFIDENTIAL' : '🌍 PUBLIC'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-300 italic">"{pray.request}"</p>
                            <span className="text-xs font-serif text-amber-500 font-bold block">Submitter: {pray.name}</span>
                          </div>

                          {pray.status === 'pending' ? (
                            <button
                              onClick={() => {
                                onMarkPrayerAsPrayed(pray.id);
                                triggerNotif('🙏 Petition marked as interceded at sanctuary altar!');
                              }}
                              className="px-4 py-2 bg-slate-950 hover:bg-emerald-600 hover:text-white border border-slate-800 text-[10px] font-mono font-bold uppercase rounded-xl transition-colors text-slate-300 flex-shrink-0"
                            >
                              Intercede At Altar
                            </button>
                          ) : (
                            <span className="text-emerald-400 text-xs font-mono font-bold uppercase flex items-center space-x-1.5 flex-shrink-0 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/15">
                              <Check className="w-4 h-4 text-emerald-400" />
                              <span>Interceded</span>
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-slate-900/40 rounded-2xl border border-dashed border-slate-850">
                      <span className="text-xl">🕯️</span>
                      <h4 className="font-serif text-slate-400 font-bold text-xs mt-1">No active petitions registered.</h4>
                    </div>
                  )}
                </div>

                {/* 4b. Testimony Approvals */}
                <div className="space-y-4 pt-4 border-t border-slate-850">
                  <div className="pb-3 space-y-1">
                    <h3 className="font-serif text-xl font-bold text-white flex items-center space-x-2">
                      <MessageSquare className="w-5 h-5 text-amber-500" />
                      <span>Testimony Authentication Board</span>
                    </h3>
                    <p className="text-xs text-slate-400">Review and verify miracle reports. Once approved, they instantly publish on the public Testimony wall.</p>
                  </div>

                  {testimonies.length > 0 ? (
                    <div className="space-y-3">
                      {testimonies.map((test) => (
                        <div key={test.id} className="p-4 bg-slate-900 border border-slate-850 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono text-slate-500">{test.date}</span>
                            <p className="text-xs text-slate-300 italic">"{test.content}"</p>
                            <span className="text-xs font-mono text-amber-400 block">Witness: <strong>{test.name}</strong></span>
                          </div>

                          {!test.approved ? (
                            <button
                              onClick={() => {
                                onApproveTestimony(test.id);
                                triggerNotif('🎉 Testimony verified and broadcasted to public wall!');
                              }}
                              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-[10px] font-mono font-bold uppercase rounded-xl transition-colors flex-shrink-0"
                            >
                              Approve Miracle
                            </button>
                          ) : (
                            <span className="text-emerald-400 text-xs font-mono font-bold uppercase flex items-center space-x-1.5 flex-shrink-0 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/15">
                              <Check className="w-4 h-4 text-emerald-400" />
                              <span>Verified</span>
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-slate-900/40 rounded-2xl border border-dashed border-slate-850">
                      <span className="text-xl">🎉</span>
                      <h4 className="font-serif text-slate-400 font-bold text-xs mt-1">No miracle logs submitted.</h4>
                    </div>
                  )}
                </div>

                {/* 4c. Guidance Clinic Requests */}
                <div className="space-y-4 pt-4 border-t border-slate-850">
                  <div className="pb-3 space-y-1">
                    <h3 className="font-serif text-xl font-bold text-white flex items-center space-x-2">
                      <Users className="w-5 h-5 text-amber-500" />
                      <span>Counseling Appointment Coordinator</span>
                    </h3>
                    <p className="text-xs text-slate-400">Organize and process incoming counseling inquiries from congregants.</p>
                  </div>

                  {counsellingRequests.length > 0 ? (
                    <div className="space-y-3">
                      {counsellingRequests.map((counsel) => (
                        <div key={counsel.id} className="p-5 bg-slate-900 border border-slate-850 rounded-2xl space-y-3">
                          <div className="flex justify-between items-center border-b border-slate-850 pb-2">
                            <div className="space-y-0.5">
                              <h4 className="font-serif font-bold text-amber-500 text-sm">{counsel.name}</h4>
                              <span className="text-[10px] font-mono text-slate-500">Submitted: {counsel.date}</span>
                            </div>
                            
                            {counsel.status === 'pending' ? (
                              <button
                                onClick={() => {
                                  onMarkCounsellingScheduled(counsel.id);
                                  triggerNotif('📅 Counseling clinic confirmed on pastoral calendar!');
                                }}
                                className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-slate-300 text-[10px] font-mono font-bold uppercase rounded-lg border border-slate-850"
                              >
                                Mark Confirmed
                              </button>
                            ) : (
                              <span className="text-emerald-400 text-xs font-mono font-bold uppercase flex items-center space-x-1.5 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/15">
                                <Check className="w-4 h-4 text-emerald-400" />
                                <span>Confirmed</span>
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono text-slate-400">
                            <div>Congregant Email: <span className="text-slate-200">{counsel.email}</span></div>
                            <div>Mobile: <span className="text-slate-200">{counsel.phone}</span></div>
                          </div>

                          <p className="text-xs text-slate-300 font-sans italic bg-slate-950 p-3.5 rounded-xl border border-slate-850 leading-relaxed">
                            "{counsel.message || 'No written message provided.'}"
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 bg-slate-900/40 rounded-2xl border border-dashed border-slate-850">
                      <span className="text-xl">🤝</span>
                      <h4 className="font-serif text-slate-400 font-bold text-xs mt-1">No counseling inquiries registered.</h4>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* 5. PARTNERSHIP LEDGER */}
            {activeCategory === 'giving' && (
              <div className="space-y-6">
                <div className="border-b border-slate-850 pb-5 space-y-1.5">
                  <h3 className="font-serif text-2xl font-bold text-white flex items-center space-x-2">
                    <DollarSign className="w-6 h-6 text-amber-500" />
                    <span>Sacred Partnership Sown Seed Board</span>
                  </h3>
                  <p className="text-xs text-slate-400">Browse securely documented financial tithing, sanctuary offering, and local project donations.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-slate-900 p-5 rounded-2xl border border-slate-850 space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Total Seeds Logged</span>
                    <div className="text-2xl font-mono font-bold text-amber-500">
                      ${totalFundsSown.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                  </div>

                  <div className="bg-slate-900 p-5 rounded-2xl border border-slate-850 space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Faith Givers Registered</span>
                    <div className="text-2xl font-mono font-bold text-white">
                      {givingRecords.length}
                    </div>
                  </div>

                  <div className="bg-slate-900 p-5 rounded-2xl border border-slate-850 space-y-1">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Encryption Audit</span>
                    <div className="text-xs font-mono font-bold text-emerald-400 uppercase flex items-center pt-2">
                      <ShieldCheck className="w-4.5 h-4.5 mr-1 text-emerald-400" />
                      <span>SECURE ALTAR LEDGER</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-3">
                  <h4 className="font-serif text-lg font-bold text-white">Congregation Giving Ledger Logs</h4>
                  
                  {givingRecords.length > 0 ? (
                    <div className="overflow-x-auto bg-slate-900 rounded-2xl border border-slate-850">
                      <table className="w-full text-left text-xs font-mono">
                        <thead className="bg-slate-950 text-slate-400 uppercase border-b border-slate-850">
                          <tr>
                            <th className="p-4">Partner Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Sacred Intent</th>
                            <th className="p-4">Date Sown</th>
                            <th className="p-4 text-right">Amount (USD)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-850 text-slate-300">
                          {givingRecords.map((rec) => (
                            <tr key={rec.id} className="hover:bg-slate-850/50">
                              <td className="p-4 font-serif text-white font-semibold">{rec.name}</td>
                              <td className="p-4">{rec.email}</td>
                              <td className="p-4 uppercase text-[10px] font-bold text-amber-400">{rec.type}</td>
                              <td className="p-4 text-slate-500">{rec.date}</td>
                              <td className="p-4 text-right font-bold text-white">${rec.amount.toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="text-center py-10 bg-slate-900/40 rounded-2xl border border-dashed border-slate-850">
                      <span className="text-xl">💰</span>
                      <h4 className="font-serif text-slate-400 font-bold text-xs mt-1">No partnership records documented yet.</h4>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
