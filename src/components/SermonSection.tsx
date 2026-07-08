import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, Play, Volume2, Calendar, User, Tag, Clock, FileText, CheckCircle, Info, Pause, VolumeX } from 'lucide-react';
import { Sermon } from '../types';

interface SermonSectionProps {
  sermons: Sermon[];
  selectedSermon: Sermon | null;
  setSelectedSermon: (sermon: Sermon | null) => void;
}

export default function SermonSection({ sermons, selectedSermon, setSelectedSermon }: SermonSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFormat, setSelectedFormat] = useState<'all' | 'video' | 'audio' | 'written'>('all');
  const [selectedTopic, setSelectedTopic] = useState('all');

  // Audio state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Set default sermon if none is selected
  useEffect(() => {
    if (!selectedSermon && sermons.length > 0) {
      setSelectedSermon(sermons[0]);
    }
  }, [sermons, selectedSermon, setSelectedSermon]);

  // Reset audio states when sermon changes
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
    }
  }, [selectedSermon]);

  // Unique lists for filtering
  const topics = useMemo(() => {
    const list = new Set(sermons.map(s => s.topic));
    return ['all', ...Array.from(list)];
  }, [sermons]);

  // Filter sermons
  const filteredSermons = useMemo(() => {
    return sermons.filter((sermon) => {
      const matchesSearch = 
        sermon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sermon.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sermon.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sermon.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFormat = selectedFormat === 'all' || sermon.type === selectedFormat;
      const matchesTopic = selectedTopic === 'all' || sermon.topic === selectedTopic;

      return matchesSearch && matchesFormat && matchesTopic;
    });
  }, [sermons, searchQuery, selectedFormat, selectedTopic]);

  // Audio Controls
  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => console.log('Audio playback failed', err));
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      const newTime = parseFloat(e.target.value);
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="w-full bg-neutral-50/50">
      
      {/* Title Header */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 to-slate-900 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono tracking-widest text-amber-400 font-semibold uppercase">THE SERMON CENTRE</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Feed Your Faith, Uplift Your Spirit</h1>
          <p className="max-w-xl mx-auto text-slate-300 text-sm">
            Search, stream, and study our multi-format sermon archives to grow in grace, wisdom, and revelation knowledge.
          </p>
        </div>
      </section>

      {/* Active Sermon Theater Player Panel */}
      {selectedSermon && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            
            {/* Player View */}
            <div className="lg:col-span-7 bg-slate-950 flex flex-col justify-center relative min-h-[300px] sm:min-h-[420px]">
              {selectedSermon.type === 'video' && (
                <div className="w-full h-full relative aspect-video">
                  <video 
                    src={selectedSermon.url} 
                    controls 
                    poster={selectedSermon.thumbnail}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}

              {selectedSermon.type === 'audio' && (
                <div className="p-8 flex flex-col items-center justify-center space-y-6 text-center w-full max-w-lg mx-auto">
                  <div className="w-24 h-24 bg-amber-500/10 rounded-full flex items-center justify-center border border-amber-500/20 shadow-inner relative">
                    <img 
                      src={selectedSermon.thumbnail} 
                      alt="album art" 
                      className="w-20 h-20 rounded-full object-cover animate-spin-slow"
                      style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-xs font-mono text-amber-400 tracking-wider uppercase font-semibold">Currently Playing Audio</span>
                    <h3 className="font-serif text-xl font-bold text-white">{selectedSermon.title}</h3>
                    <p className="text-xs text-slate-400">{selectedSermon.speaker}</p>
                  </div>

                  <audio 
                    ref={audioRef}
                    src={selectedSermon.url}
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                    onEnded={() => setIsPlaying(false)}
                  />

                  {/* Audio Controls UI */}
                  <div className="w-full space-y-2">
                    <input 
                      type="range" 
                      min="0"
                      max={duration || 100}
                      value={currentTime}
                      onChange={handleSeek}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />
                    <div className="flex justify-between text-[11px] font-mono text-slate-400">
                      <span>{formatTime(currentTime)}</span>
                      <span>{formatTime(duration)}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-6">
                    <button 
                      onClick={toggleMute}
                      className="p-2 text-slate-400 hover:text-white transition-colors"
                    >
                      {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </button>

                    <button 
                      onClick={togglePlay}
                      className="w-14 h-14 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-full flex items-center justify-center shadow-md transition-transform transform active:scale-95"
                    >
                      {isPlaying ? <Pause className="w-6 h-6 fill-slate-950" /> : <Play className="w-6 h-6 fill-slate-950 ml-1" />}
                    </button>

                    <div className="p-2 text-slate-600">
                      <Clock className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              )}

              {selectedSermon.type === 'written' && (
                <div className="p-8 overflow-y-auto max-h-[450px] bg-slate-900 text-slate-100 flex flex-col justify-start">
                  <div className="border-b border-slate-800 pb-4 mb-4">
                    <span className="text-xs font-mono text-amber-400 tracking-wider uppercase font-semibold">WRITTEN STUDY OUTLINE</span>
                    <h3 className="font-serif text-2xl font-bold text-white">{selectedSermon.title}</h3>
                    <p className="text-xs text-slate-400">By {selectedSermon.speaker}</p>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line font-mono">
                    {selectedSermon.url}
                  </p>
                </div>
              )}
            </div>

            {/* Description Details Info */}
            <div className="lg:col-span-5 p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded bg-amber-50 border border-amber-200 text-xs text-amber-700 font-mono uppercase font-bold">
                  {selectedSermon.type === 'video' ? '📺 Video Stream' : selectedSermon.type === 'audio' ? '🎙️ Audio Message' : '✍️ Written Archive'}
                </span>
                <h2 className="font-serif text-2xl font-bold text-slate-900 leading-tight">
                  {selectedSermon.title}
                </h2>
                
                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-100 text-xs font-sans text-slate-500">
                  <div className="flex items-center space-x-1.5">
                    <User className="w-3.5 h-3.5 text-amber-600" />
                    <span>Speaker: <strong>{selectedSermon.speaker}</strong></span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-600" />
                    <span>Date: {selectedSermon.date}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 col-span-2">
                    <Tag className="w-3.5 h-3.5 text-amber-600" />
                    <span>Topic: <span className="font-semibold text-slate-700 px-2 py-0.5 rounded-full bg-slate-100">{selectedSermon.topic}</span></span>
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <h4 className="text-xs font-mono font-semibold tracking-wider text-slate-400 uppercase">Sermon Description</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {selectedSermon.description}
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-xs text-slate-500 flex items-start space-x-2">
                <Info className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <span>You can download audio tapes and obtain full literature PDFs of this message series inside the <strong>Church Store</strong> tab.</span>
              </div>
            </div>

          </div>
        </section>
      )}

      {/* Grid of Sermon Archives */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        
        {/* Filters Header Row */}
        <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center space-y-4 md:space-y-0 pb-6 border-b border-slate-200">
          
          {/* Format Tabs */}
          <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg self-start">
            {(['all', 'video', 'audio', 'written'] as const).map((format) => (
              <button
                key={format}
                onClick={() => setSelectedFormat(format)}
                className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-md transition-all ${
                  selectedFormat === format
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {format === 'all' ? 'All Formats' : format}
              </button>
            ))}
          </div>

          {/* Search & Topic Selector */}
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            {/* Topic Dropdown */}
            <select
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value)}
              className="bg-white border border-slate-200 text-xs rounded-lg px-3 py-2 text-slate-700 outline-none"
            >
              <option value="all">All Topics</option>
              {topics.filter(t => t !== 'all').map((topic) => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
            </select>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search speaker, topic..."
                className="w-full sm:w-64 bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-700 placeholder-slate-400 focus:border-amber-500 outline-none"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            </div>
          </div>

        </div>

        {/* Archives Grid */}
        {filteredSermons.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredSermons.map((sermon) => {
              const isCurrent = selectedSermon?.id === sermon.id;
              return (
                <div 
                  key={sermon.id}
                  onClick={() => {
                    setSelectedSermon(sermon);
                    window.scrollTo({ top: 300, behavior: 'smooth' });
                  }}
                  className={`bg-white rounded-2xl overflow-hidden shadow-sm border transition-all cursor-pointer group flex flex-col justify-between ${
                    isCurrent 
                      ? 'border-amber-500 ring-2 ring-amber-500/25 bg-amber-50/10'
                      : 'border-slate-100 hover:border-slate-300 hover:shadow-md'
                  }`}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img 
                      src={sermon.thumbnail} 
                      alt={sermon.title} 
                      className="w-full h-full object-cover transform group-hover:scale-103 transition-transform"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2 right-2 bg-slate-900/85 text-white text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded flex items-center space-x-1">
                      {sermon.type === 'video' ? '🎬' : sermon.type === 'audio' ? '🎙️' : '✍️'}
                      <span>{sermon.type}</span>
                    </div>
                  </div>

                  <div className="p-4 flex-grow space-y-1.5">
                    <span className="text-[10px] font-mono text-amber-600 font-semibold uppercase tracking-wider block">
                      {sermon.topic}
                    </span>
                    <h3 className="font-serif font-bold text-sm text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-2">
                      {sermon.title}
                    </h3>
                    <div className="text-[10px] font-mono text-slate-400 flex justify-between items-center pt-2">
                      <span>{sermon.speaker}</span>
                      <span>{sermon.date}</span>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-1">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSermon(sermon);
                        window.scrollTo({ top: 300, behavior: 'smooth' });
                      }}
                      className="w-full py-1.5 border border-slate-200 hover:border-amber-500 hover:bg-amber-50 text-slate-700 hover:text-amber-700 text-[10px] font-mono font-bold rounded uppercase transition-colors"
                    >
                      {isCurrent ? 'Viewing Now' : 'Load Message'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200 space-y-2">
            <div className="text-3xl">🔍</div>
            <h3 className="font-serif font-bold text-lg text-slate-800">No Sermons Found</h3>
            <p className="text-slate-500 text-xs">Try adjusting your filters or searching different keywords</p>
          </div>
        )}

      </section>

    </div>
  );
}
