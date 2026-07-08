import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, User, ArrowLeft, ArrowUpRight, Clock, Sparkles } from 'lucide-react';
import { NewsArticle, NewsCategory } from '../types';

interface BlogSectionProps {
  newsArticles: NewsArticle[];
}

export default function BlogSection({ newsArticles }: BlogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | NewsCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingArticle, setReadingArticle] = useState<NewsArticle | null>(null);

  const categories = [
    { id: 'all', label: 'All Feeds' },
    { id: 'announcement', label: 'Announcements' },
    { id: 'article', label: 'Theological Articles' },
    { id: 'devotional', label: 'Daily Devotionals' },
    { id: 'update', label: 'Ministry Updates' }
  ];

  const filteredArticles = useMemo(() => {
    return newsArticles.filter(art => {
      const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            art.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            art.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || art.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [newsArticles, searchQuery, selectedCategory]);

  return (
    <div className="w-full bg-neutral-50/50">
      
      <AnimatePresence mode="wait">
        {readingArticle ? (
          // FULL READING VIEW
          <motion.article 
            key="reading-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8"
          >
            {/* Back button */}
            <button
              onClick={() => setReadingArticle(null)}
              className="inline-flex items-center space-x-1.5 text-xs font-mono font-bold uppercase text-amber-600 hover:text-amber-700 pb-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Articles</span>
            </button>

            {/* Banner Photo */}
            <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-lg">
              <img 
                src={readingArticle.image} 
                alt={readingArticle.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Article Meta */}
            <div className="space-y-4">
              <span className="inline-flex items-center px-3 py-1 bg-amber-50 border border-amber-200 text-xs font-mono font-bold text-amber-700 rounded uppercase">
                {readingArticle.category}
              </span>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
                {readingArticle.title}
              </h1>

              <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-400 pt-2 border-y border-slate-100 py-3">
                <span className="flex items-center">
                  <User className="w-3.5 h-3.5 text-amber-600 mr-1" />
                  Written By: <strong className="text-slate-700 ml-1">{readingArticle.author}</strong>
                </span>
                <span className="flex items-center">
                  <Calendar className="w-3.5 h-3.5 text-amber-600 mr-1" />
                  Published: {readingArticle.date}
                </span>
                <span className="flex items-center">
                  <Clock className="w-3.5 h-3.5 text-amber-600 mr-1" />
                  3 min study read
                </span>
              </div>
            </div>

            {/* Written Body content */}
            <div className="font-sans text-slate-700 text-base leading-relaxed whitespace-pre-line space-y-6 max-w-3xl pb-10">
              {readingArticle.content}
            </div>

          </motion.article>
        ) : (
          // CHRONICLES FEED LIST
          <motion.div 
            key="feed-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Title Header */}
            <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 to-slate-900 z-0"></div>
              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
                <span className="text-xs font-mono tracking-widest text-amber-400 font-semibold uppercase">MINISTRY CHRONICLES</span>
                <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">The Christian Devotional & News</h1>
                <p className="max-w-xl mx-auto text-slate-300 text-sm">
                  Refuel your daily path with morning devotionals written by Pastor Emmanuel Chris, and read current reports on our global reach programs.
                </p>
              </div>
            </section>

            {/* Filters Bar */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
              
              <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 pb-6 border-b border-slate-200">
                
                <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl self-start">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id as any)}
                      className={`px-4 py-2.5 text-xs font-mono font-bold uppercase rounded-lg transition-all ${
                        selectedCategory === cat.id
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search news & study..."
                    className="w-full lg:w-64 bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-2.5 text-xs text-slate-700 outline-none focus:border-amber-500"
                  />
                  <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                </div>

              </div>

              {/* Articles Grid */}
              {filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredArticles.map((article) => (
                    <div 
                      key={article.id}
                      onClick={() => {
                        setReadingArticle(article);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col justify-between group cursor-pointer"
                    >
                      <div>
                        <div className="aspect-video relative overflow-hidden bg-slate-50">
                          <img 
                            src={article.image} 
                            alt={article.title} 
                            className="w-full h-full object-cover transform group-hover:scale-102 transition-transform duration-300"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute bottom-3 left-3 bg-slate-900/85 text-white text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                            {article.category}
                          </span>
                        </div>

                        <div className="p-6 space-y-2">
                          <div className="text-[10px] font-mono text-slate-400 flex items-center space-x-1.5">
                            <Calendar className="w-3.5 h-3.5 text-amber-600" />
                            <span>{article.date} • By {article.author}</span>
                          </div>
                          
                          <h3 className="font-serif font-bold text-lg text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-2">
                            {article.title}
                          </h3>
                          
                          <p className="text-slate-500 text-xs line-clamp-3 leading-relaxed">
                            {article.content}
                          </p>
                        </div>
                      </div>

                      <div className="px-6 pb-6 pt-1 flex justify-between items-center text-xs font-mono font-bold text-amber-600 uppercase">
                        <span>Read Study Post</span>
                        <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
                  <span className="text-3xl">📰</span>
                  <h3 className="font-serif font-bold text-lg text-slate-800 mt-2">No Articles Listed</h3>
                  <p className="text-slate-500 text-xs mt-1">Try selecting another filter or searching other key phrases.</p>
                </div>
              )}

            </section>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
