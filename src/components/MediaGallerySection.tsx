import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Video, Eye, X, Calendar, ArrowUpRight } from 'lucide-react';
import { MediaItem } from '../types';

interface MediaGallerySectionProps {
  mediaItems: MediaItem[];
}

export default function MediaGallerySection({ mediaItems }: MediaGallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'worship' | 'outreach' | 'conference' | 'event'>('all');
  const [activeItem, setActiveItem] = useState<MediaItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'worship', label: 'Worship Atmosphere' },
    { id: 'outreach', label: 'Outreach & Missions' },
    { id: 'conference', label: 'Conferences' },
    { id: 'event', label: 'Weekly Fellowships' },
  ];

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return mediaItems;
    return mediaItems.filter(item => item.category === selectedCategory);
  }, [mediaItems, selectedCategory]);

  return (
    <div className="w-full bg-neutral-50/50">
      
      {/* Header */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 to-slate-900 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono tracking-widest text-amber-400 font-semibold uppercase">SANCTUARY GALLERY</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Visions of Worship & Love</h1>
          <p className="max-w-xl mx-auto text-slate-300 text-sm">
            Glimpse into our praise atmospheres, local food distributions, international conferences, and the radiant faces that form Christ's Revelation International Church.
          </p>
        </div>
      </section>

      {/* Media Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-wrap justify-center gap-2 border-b border-slate-200 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-full transition-all ${
                selectedCategory === cat.id
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-600/10'
                  : 'bg-white text-slate-600 hover:text-amber-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div 
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm group cursor-pointer hover:shadow-lg transition-all"
              >
                <div className="aspect-4/3 relative overflow-hidden bg-slate-100">
                  <img 
                    src={item.url} 
                    alt={item.title} 
                    className="w-full h-full object-cover transform group-hover:scale-104 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="w-12 h-12 bg-white text-amber-600 rounded-full flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all">
                      <Eye className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="absolute bottom-3 left-3 bg-slate-900/85 text-white text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded flex items-center space-x-1">
                    {item.type === 'video' ? <Video className="w-3 h-3 text-amber-400" /> : <Camera className="w-3 h-3 text-amber-400" />}
                    <span>{item.category}</span>
                  </span>
                </div>
                <div className="p-4 flex justify-between items-center bg-white">
                  <div className="space-y-0.5">
                    <h3 className="font-serif font-bold text-sm text-slate-900 group-hover:text-amber-600 transition-colors">
                      {item.title}
                    </h3>
                    <div className="text-[10px] font-mono text-slate-400 flex items-center space-x-1.5">
                      <Calendar className="w-3 h-3" />
                      <span>{item.date}</span>
                    </div>
                  </div>
                  <div className="text-slate-400 p-1 bg-slate-50 group-hover:bg-amber-50 group-hover:text-amber-600 rounded transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
            <span className="text-3xl">🖼️</span>
            <h3 className="font-serif font-bold text-lg text-slate-800 mt-2">No Media Available</h3>
            <p className="text-slate-500 text-xs mt-1">Check back later as we upload pictures of current church activities.</p>
          </div>
        )}
      </section>

      {/* Lightbox / Video Player Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/95 z-50 flex flex-col justify-center items-center p-4 sm:p-8"
          >
            {/* Close Button */}
            <button 
              onClick={() => setActiveItem(null)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-white bg-slate-900/50 hover:bg-slate-900 rounded-full transition-colors focus:outline-none z-50"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Content Container */}
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative max-w-4xl w-full flex flex-col items-center"
            >
              <div className="rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 max-h-[75vh] w-full flex justify-center items-center">
                {activeItem.type === 'video' ? (
                  <video 
                    src={activeItem.url} 
                    controls 
                    autoPlay
                    className="max-w-full max-h-[75vh]"
                  />
                ) : (
                  <img 
                    src={activeItem.url} 
                    alt={activeItem.title} 
                    className="max-w-full max-h-[75vh] object-contain"
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>

              {/* Caption */}
              <div className="w-full text-center mt-4 text-white space-y-1">
                <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase font-bold block">
                  {activeItem.category} • {activeItem.date}
                </span>
                <h3 className="font-serif text-lg font-bold">{activeItem.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
