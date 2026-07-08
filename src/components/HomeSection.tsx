import React from 'react';
import { motion } from 'motion/react';
import { Play, Calendar, Heart, MessageCircle, ArrowRight, ArrowRightCircle, Sparkles, BookOpen } from 'lucide-react';
import { Sermon, ChurchEvent, NewsArticle } from '../types';

interface HomeSectionProps {
  setCurrentTab: (tab: string) => void;
  sermons: Sermon[];
  events: ChurchEvent[];
  news: NewsArticle[];
  onSelectSermon: (sermon: Sermon) => void;
}

export default function HomeSection({ setCurrentTab, sermons, events, news, onSelectSermon }: HomeSectionProps) {
  // Get latest sermon
  const latestSermon = sermons[0] || null;
  // Get upcoming events
  const upcomingEvents = events.slice(0, 2);
  // Get latest announcements
  const latestNews = news.slice(0, 2);

  return (
    <div className="w-full bg-neutral-50/50">
      
      {/* 1. Hero Section */}
      <section className="relative bg-slate-950 text-white min-h-[85vh] flex items-center overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=1920&q=80" 
            alt="Worship Congregation" 
            className="w-full h-full object-cover object-center opacity-35"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 flex flex-col items-start space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-amber-500/20 text-amber-400 rounded-full border border-amber-500/30 text-xs font-mono uppercase tracking-widest font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Welcome to Christ's Revelation International</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight max-w-4xl text-white leading-tight"
          >
            Experience the <span className="text-amber-400 italic">Power</span> of God's Word & Unconditional Grace
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-xl text-slate-300 max-w-2xl leading-relaxed font-sans"
          >
            A vibrant, multicultural church family devoted to raising an empowered generation to manifest the glorious reality of Jesus Christ in all spheres of life.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto"
          >
            <button 
              onClick={() => setCurrentTab('sermons')}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold rounded-full shadow-lg shadow-amber-500/20 hover:shadow-amber-500/35 transition-all text-center flex items-center justify-center space-x-2"
            >
              <Play className="w-5 h-5 fill-slate-950" />
              <span>Watch Sermons</span>
            </button>
            
            <button 
              onClick={() => setCurrentTab('giving')}
              className="px-8 py-4 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-full border border-white/20 transition-all text-center flex items-center justify-center space-x-2 backdrop-blur-sm"
            >
              <Heart className="w-5 h-5 text-amber-400" />
              <span>Partner With Us</span>
            </button>

            <button 
              onClick={() => setCurrentTab('prayer')}
              className="px-8 py-4 bg-slate-800/80 hover:bg-slate-800 text-amber-300 font-semibold rounded-full border border-amber-500/20 transition-all text-center flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Submit Prayer</span>
            </button>
          </motion.div>
        </div>

        {/* Diagonal Visual Accent */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-neutral-50/50 clip-path-diagonal"></div>
      </section>

      {/* 2. Welcome Pastor Message */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative">
          <div className="absolute -top-4 -left-4 w-20 h-20 bg-amber-500/10 rounded-full -z-10"></div>
          <div className="rounded-2xl overflow-hidden shadow-2xl shadow-slate-200 border-4 border-white">
            <img 
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80" 
              alt="Pastor Emmanuel Chris preaching" 
              className="w-full h-[450px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-slate-900 text-white p-5 rounded-xl shadow-lg border border-slate-800 max-w-xs">
            <span className="font-serif italic text-amber-400 text-lg block font-semibold">"Come as you are, leave empowered."</span>
            <span className="text-xs font-mono text-slate-400 block mt-2">— Pastor Emmanuel Chris</span>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono tracking-widest text-amber-600 font-semibold uppercase block">Meet our Senior Pastor</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              A Warm Apostolic Greeting From The Sanctuary
            </h2>
          </div>
          <p className="text-slate-600 leading-relaxed text-base">
            "I welcome you with exceeding joy to the official online sanctuary of Christ's Revelation International Church (CRIC). Our house is built upon the solid rock of revelation knowledge and the absolute grace of God. We believe that when you encounter the true person of Jesus Christ, every form of bondage breaks, and you are launched into your glorious destiny."
          </p>
          <p className="text-slate-600 leading-relaxed text-base">
            Whether you are browsing online, seeking spiritual counsel, looking for powerful teachings to feed your faith, or searching for a loving family of believers to worship with — you have found a home here. We invite you to join us for our live-streamed fellowships or step right into our physical cathedral this Sunday.
          </p>
          <div className="pt-4 flex flex-wrap gap-4">
            <button 
              onClick={() => setCurrentTab('about')}
              className="inline-flex items-center space-x-2 text-amber-600 hover:text-amber-700 font-semibold text-sm group"
            >
              <span>Our Vision, Mission & Leadership</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Service Times & Location */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          <div className="space-y-4">
            <span className="text-xs font-mono tracking-widest text-amber-400 font-semibold uppercase">Join Fellowships</span>
            <h3 className="font-serif text-3xl font-bold">Worship Schedule</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              We look forward to welcoming you to any of our dynamic services. In every fellowship, there is a dedicated youth church and toddlers' creche operating.
            </p>
            <button 
              onClick={() => setCurrentTab('contact')}
              className="mt-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-mono font-semibold rounded-lg transition-colors"
            >
              GET DIRECTIONS
            </button>
          </div>

          <div className="bg-slate-850 p-8 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
            <div className="w-10 h-10 bg-amber-500/20 rounded-full flex items-center justify-center text-amber-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-xl font-bold text-white">Sundays (The Glory Services)</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <div className="flex justify-between border-b border-slate-800 pb-1.5">
                <span>First Service (Grace Study)</span>
                <span className="text-amber-400 font-medium">8:30 AM — 10:15 AM</span>
              </div>
              <div className="flex justify-between">
                <span>Second Service (Prophetic Explosion)</span>
                <span className="text-amber-400 font-medium">10:30 AM — 12:30 PM</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-850 p-8 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
            <div className="w-10 h-10 bg-amber-500/20 rounded-full flex items-center justify-center text-amber-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-xl font-bold text-white">Midweek & Vigil Fellowships</h4>
            <div className="space-y-2 text-sm text-slate-300">
              <div className="flex justify-between border-b border-slate-800 pb-1.5">
                <span>Wednesday Bible Study</span>
                <span className="text-amber-400 font-medium">6:00 PM — 7:30 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Friday Half-Night Vigil</span>
                <span className="text-amber-400 font-medium">11:00 PM — 12:30 AM</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Upcoming Conferences / Events Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end space-y-4 md:space-y-0">
          <div className="space-y-2">
            <span className="text-xs font-mono tracking-widest text-amber-600 font-semibold uppercase block">Mark Your Calendar</span>
            <h2 className="font-serif text-3xl font-bold text-slate-900">Upcoming Events & Conferences</h2>
          </div>
          <button 
            onClick={() => setCurrentTab('events')}
            className="inline-flex items-center space-x-1 text-sm font-semibold text-amber-600 hover:text-amber-700"
          >
            <span>View Full Church Calendar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 flex flex-col sm:flex-row h-full group hover:shadow-xl transition-shadow">
              <div className="sm:w-2/5 h-48 sm:h-auto relative overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                {event.registrationRequired && (
                  <span className="absolute top-3 left-3 bg-amber-600 text-white text-[10px] font-mono tracking-widest uppercase font-semibold px-2 py-1 rounded">
                    Reg. Required
                  </span>
                )}
              </div>
              <div className="p-6 sm:w-3/5 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-mono text-amber-600 font-semibold uppercase flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{event.date} at {event.time}</span>
                  </div>
                  <h3 className="font-serif text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-slate-500 text-xs line-clamp-2">
                    {event.description}
                  </p>
                </div>
                <button 
                  onClick={() => setCurrentTab('events')}
                  className="w-full sm:w-auto px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-bold rounded transition-colors text-center uppercase"
                >
                  Details & Register
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Latest Written / Video Sermon Teaser */}
      {latestSermon && (
        <section className="bg-amber-50/50 border-y border-amber-100 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 relative">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-lg border-2 border-amber-200/50 relative group">
                <img 
                  src={latestSermon.thumbnail} 
                  alt={latestSermon.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-slate-950/45 flex items-center justify-center">
                  <button 
                    onClick={() => {
                      onSelectSermon(latestSermon);
                      setCurrentTab('sermons');
                    }}
                    className="w-16 h-16 bg-amber-500 hover:bg-amber-600 hover:scale-105 text-white rounded-full flex items-center justify-center shadow-lg transition-all"
                  >
                    <Play className="w-7 h-7 fill-white ml-1" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-mono tracking-widest text-amber-600 font-semibold uppercase block">LATEST SERMON RELEASE</span>
              <h2 className="font-serif text-3xl font-bold text-slate-900 leading-tight">
                {latestSermon.title}
              </h2>
              <div className="text-xs font-mono text-slate-500">
                Spoken by <span className="font-bold text-slate-700">{latestSermon.speaker}</span> • {latestSermon.date}
              </div>
              <p className="text-slate-600 leading-relaxed text-sm">
                {latestSermon.description}
              </p>
              <div className="pt-2">
                <button 
                  onClick={() => {
                    onSelectSermon(latestSermon);
                    setCurrentTab('sermons');
                  }}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-semibold rounded-lg transition-colors flex items-center space-x-1.5"
                >
                  <span>LISTEN / READ FULL STUDY</span>
                  <ArrowRightCircle className="w-4 h-4 text-amber-400" />
                </button>
              </div>
            </div>

          </div>
        </section>
      )}

      {/* 6. Ministry News Announcement Tickers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono tracking-widest text-amber-600 font-semibold uppercase">Stay Informed</span>
          <h2 className="font-serif text-3xl font-bold text-slate-900">Latest News & Devotionals</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {latestNews.map((article) => (
            <div key={article.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 flex flex-col md:flex-row h-full">
              <div className="md:w-1/3 h-48 md:h-auto">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 md:w-2/3 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-wider font-semibold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600 inline-block mb-1.5">
                    {article.category}
                  </span>
                  <h3 className="font-serif text-base font-bold text-slate-900 line-clamp-1">
                    {article.title}
                  </h3>
                  <div className="text-[10px] font-mono text-slate-400">
                    {article.date} • By {article.author}
                  </div>
                  <p className="text-slate-500 text-xs line-clamp-3 pt-1.5">
                    {article.content}
                  </p>
                </div>
                <button 
                  onClick={() => setCurrentTab('blog')}
                  className="text-amber-600 hover:text-amber-700 font-semibold text-xs inline-flex items-center space-x-1 group text-left"
                >
                  <span>Read full article</span>
                  <ArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
