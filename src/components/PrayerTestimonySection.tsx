import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Heart, FileText, Check, Send, Sparkles, BookOpen, Clock, Calendar, CheckCircle } from 'lucide-react';
import { PrayerRequest, Testimony, CounsellingRequest } from '../types';

interface PrayerTestimonySectionProps {
  prayers: PrayerRequest[];
  testimonies: Testimony[];
  onAddPrayer: (request: Omit<PrayerRequest, 'id' | 'date' | 'status'>) => void;
  onAddTestimony: (testimony: Omit<Testimony, 'id' | 'date' | 'approved'>) => void;
  onAddCounselling: (request: Omit<CounsellingRequest, 'id' | 'date' | 'status'>) => void;
}

export default function PrayerTestimonySection({ 
  prayers, 
  testimonies, 
  onAddPrayer, 
  onAddTestimony, 
  onAddCounselling 
}: PrayerTestimonySectionProps) {
  
  // Tabs for sub-interaction: Prayer wall & Testimonies, or Counselling Scheduling
  const [activeSubTab, setActiveSubTab] = useState<'wall' | 'counselling'>('wall');

  // Submit forms states
  const [prayerName, setPrayerName] = useState('');
  const [prayerRequestText, setPrayerRequestText] = useState('');
  const [prayerIsPrivate, setPrayerIsPrivate] = useState(false);
  const [prayerSubmitted, setPrayerSubmitted] = useState(false);

  const [testimonyName, setTestimonyName] = useState('');
  const [testimonyContent, setTestimonyContent] = useState('');
  const [testimonySubmitted, setTestimonySubmitted] = useState(false);

  const [counselName, setCounselName] = useState('');
  const [counselEmail, setCounselEmail] = useState('');
  const [counselPhone, setCounselPhone] = useState('');
  const [counselMsg, setCounselMsg] = useState('');
  const [counselSubmitted, setCounselSubmitted] = useState(false);

  // Keep track of prayer agreements locally
  const [agreedPrayers, setAgreedPrayers] = useState<Record<string, number>>({});

  const handleAgreeClick = (id: string) => {
    setAgreedPrayers(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const handlePrayerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prayerRequestText) return;
    
    onAddPrayer({
      name: prayerName || 'Anonymous',
      request: prayerRequestText,
      isPrivate: prayerIsPrivate
    });

    setPrayerSubmitted(true);
    setTimeout(() => {
      setPrayerName('');
      setPrayerRequestText('');
      setPrayerIsPrivate(false);
      setPrayerSubmitted(false);
    }, 3000);
  };

  const handleTestimonySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testimonyContent || !testimonyName) return;

    onAddTestimony({
      name: testimonyName,
      content: testimonyContent
    });

    setTestimonySubmitted(true);
    setTimeout(() => {
      setTestimonyName('');
      setTestimonyContent('');
      setTestimonySubmitted(false);
    }, 4000);
  };

  const handleCounselSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!counselName || !counselEmail || !counselPhone) return;

    onAddCounselling({
      name: counselName,
      email: counselEmail,
      phone: counselPhone,
      message: counselMsg
    });

    setCounselSubmitted(true);
  };

  const handleResetCounsel = () => {
    setCounselName('');
    setCounselEmail('');
    setCounselPhone('');
    setCounselMsg('');
    setCounselSubmitted(false);
  };

  // Only display approved testimonies
  const approvedTestimonies = testimonies.filter(t => t.approved);
  // Only display public prayer requests
  const publicPrayers = prayers.filter(p => !p.isPrivate);

  return (
    <div className="w-full bg-neutral-50/50">
      
      {/* Title Header */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 to-slate-900 z-0"></div>
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono tracking-widest text-amber-400 font-semibold uppercase">PRAYER, MIRACLES & COUNSELLING</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">The Altar of Breakthrough</h1>
          <p className="max-w-xl mx-auto text-slate-300 text-sm">
            Agree with others on the public prayer wall, testify of the goodness of God, or schedule a secure counselling session with the pastor.
          </p>
        </div>
      </section>

      {/* Selector Subtabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex justify-center space-x-1 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveSubTab('wall')}
            className={`px-6 py-3 text-xs font-mono font-bold uppercase border-b-2 transition-all ${
              activeSubTab === 'wall'
                ? 'border-amber-600 text-amber-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            📋 Prayer wall & Testimonies
          </button>
          <button
            onClick={() => setActiveSubTab('counselling')}
            className={`px-6 py-3 text-xs font-mono font-bold uppercase border-b-2 transition-all ${
              activeSubTab === 'counselling'
                ? 'border-amber-600 text-amber-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            🤝 Pastoral Counselling Request
          </button>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {activeSubTab === 'wall' ? (
          // PRAYER WALL & TESTIMONIES VIEW
          <motion.div 
            key="wall-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            {/* Left: Testimonies Grid */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-mono tracking-widest text-amber-600 font-semibold uppercase block">MIRACLE LOGS</span>
                <h2 className="font-serif text-2xl font-bold text-slate-900">Testimonies of the Overcomers</h2>
                <p className="text-slate-500 text-xs">"And they overcame him by the blood of the Lamb, and by the word of their testimony..." — Revelation 12:11</p>
              </div>

              {/* Testimony List */}
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {approvedTestimonies.map((test) => (
                  <div key={test.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm relative space-y-3">
                    <span className="absolute top-4 right-4 text-3xl font-serif text-amber-500/10 pointer-events-none">“</span>
                    <p className="text-slate-600 text-xs leading-relaxed italic">
                      "{test.content}"
                    </p>
                    <div className="flex justify-between items-center pt-2 border-t border-slate-100 text-[10px] font-mono">
                      <span className="font-serif font-bold text-slate-800">{test.name}</span>
                      <span className="text-slate-400">{test.date}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Share Testimony Form */}
              <div className="bg-amber-50/50 p-6 rounded-2xl border border-amber-100 space-y-4">
                <h3 className="font-serif font-bold text-slate-900 text-base">Share Your Testimony</h3>
                {testimonySubmitted ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-white rounded-xl border border-amber-200 text-center text-xs space-y-2">
                    <div className="text-amber-600 text-xl">🎉</div>
                    <strong className="text-slate-900 block font-semibold">Testimony Submitted!</strong>
                    <span className="text-slate-500 block">Thank you. Your miracle report will be reviewed and published upon pastoral team authorization.</span>
                  </motion.div>
                ) : (
                  <form onSubmit={handleTestimonySubmit} className="space-y-3">
                    <input
                      type="text"
                      required
                      value={testimonyName}
                      onChange={(e) => setTestimonyName(e.target.value)}
                      placeholder="Your Name (e.g., Sister Susan)"
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 outline-none focus:border-amber-500"
                    />
                    <textarea
                      required
                      rows={3}
                      value={testimonyContent}
                      onChange={(e) => setTestimonyContent(e.target.value)}
                      placeholder="Write your breakthrough testimony details here..."
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 outline-none focus:border-amber-500"
                    />
                    <button type="submit" className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-mono text-[10px] font-bold uppercase rounded-lg">
                      Submit Testimony
                    </button>
                  </form>
                )}
              </div>

            </div>

            {/* Right: Prayer Wall Grid */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-mono tracking-widest text-amber-600 font-semibold uppercase block">THE INTERCESSION WALL</span>
                <h2 className="font-serif text-2xl font-bold text-slate-900">Agree in Faith & Prayer</h2>
                <p className="text-slate-500 text-xs">Join our staff and global partners as we intercede for submitted needs.</p>
              </div>

              {/* Public Prayer List */}
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {publicPrayers.map((pray) => {
                  const agreedCount = (agreedPrayers[pray.id] || 0) + (pray.status === 'prayed' ? 12 : 0);
                  return (
                    <div key={pray.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-mono text-slate-400">{pray.date}</span>
                        <span className={`text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                          pray.status === 'prayed' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-slate-50 border border-slate-200 text-slate-500'
                        }`}>
                          {pray.status === 'prayed' ? '✓ INTERCEDED' : 'PENDING ALTAR'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-sans">
                        "{pray.request}"
                      </p>
                      <div className="flex justify-between items-center pt-2 border-t border-slate-100">
                        <span className="text-xs font-serif font-bold text-slate-800">For: {pray.name}</span>
                        <button
                          onClick={() => handleAgreeClick(pray.id)}
                          className="px-3 py-1 bg-amber-500/10 text-amber-700 hover:bg-amber-500 hover:text-white rounded-full text-[10px] font-mono font-bold uppercase flex items-center space-x-1 transition-all"
                        >
                          <Heart className="w-3.5 h-3.5 fill-current" />
                          <span>Agree ({agreedCount})</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Submit Prayer Request Form */}
              <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 space-y-4 shadow-xl">
                <h3 className="font-serif font-bold text-white text-base">Submit Altar Prayer Request</h3>
                {prayerSubmitted ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 bg-slate-850 rounded-xl border border-amber-500/20 text-center text-xs space-y-2">
                    <div className="text-amber-400 text-xl">🙏</div>
                    <strong className="text-amber-400 block font-semibold">Prayer Received!</strong>
                    <span className="text-slate-300 block">We have received your petition. It will be raised at the prophetic altar and kept completely confidential.</span>
                  </motion.div>
                ) : (
                  <form onSubmit={handlePrayerSubmit} className="space-y-3.5">
                    <input
                      type="text"
                      value={prayerName}
                      onChange={(e) => setPrayerName(e.target.value)}
                      placeholder="Your Name (Leave blank for Anonymous)"
                      className="w-full bg-slate-850 border border-slate-750 rounded-lg px-3 py-2 text-xs text-slate-100 outline-none focus:border-amber-500"
                    />
                    <textarea
                      required
                      rows={3}
                      value={prayerRequestText}
                      onChange={(e) => setPrayerRequestText(e.target.value)}
                      placeholder="Type your prayer request detail here..."
                      className="w-full bg-slate-850 border border-slate-750 rounded-lg px-3 py-2 text-xs text-slate-100 outline-none focus:border-amber-500"
                    />
                    <label className="flex items-center space-x-2 text-xs text-slate-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={prayerIsPrivate}
                        onChange={(e) => setPrayerIsPrivate(e.target.checked)}
                        className="rounded bg-slate-850 border-slate-750 accent-amber-500"
                      />
                      <span>Make this request completely private (Staff/Pastor access only)</span>
                    </label>
                    <button type="submit" className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-mono text-[10px] font-bold uppercase rounded-lg transition-colors">
                      Raise Request at Altar
                    </button>
                  </form>
                )}
              </div>

            </div>
          </motion.div>
        ) : (
          // PASTORAL COUNSELLING SUBVIEW
          <motion.div 
            key="counselling-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
          >
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
              
              {/* Left Column Description */}
              <div className="md:col-span-5 bg-slate-900 text-white p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase font-bold">COUNSELLING CLINIC</span>
                  <h3 className="font-serif text-2xl font-bold text-white">Pastoral Counsel & Guidance</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Life brings moments where we need sound, biblical guidance, prayer alignment, and prophetic counsel.
                  </p>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Our Senior Pastor and associate counseling staff run weekly physical and Zoom counseling clinics to hear you, pray with you, and find solutions based on scriptures.
                  </p>
                </div>

                <div className="space-y-3 pt-6 border-t border-slate-800 text-[11px] text-slate-300">
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>Clinics: Tuesdays 10 AM — 4 PM</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-amber-400" />
                    <span>Mode: In-person or Zoom Video Call</span>
                  </div>
                </div>
              </div>

              {/* Right Column Form */}
              <div className="md:col-span-7 p-8">
                {counselSubmitted ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-10 space-y-4">
                    <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-7 h-7" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-serif text-lg font-bold text-slate-900">Request Dispatched!</h4>
                      <p className="text-slate-500 text-xs px-4">
                        Thank you, <strong className="text-slate-800">{counselName}</strong>. Our sanctuary administrator will contact you shortly to lock in your preferred clinic slot.
                      </p>
                    </div>
                    <button
                      onClick={handleResetCounsel}
                      className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white font-mono text-[10px] font-bold uppercase rounded-lg"
                    >
                      Book Another slot
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleCounselSubmit} className="space-y-4">
                    <h3 className="font-serif font-bold text-slate-900 text-base">Schedule Guidance Session</h3>
                    
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 block uppercase">Full Name</label>
                      <input
                        type="text"
                        required
                        value={counselName}
                        onChange={(e) => setCounselName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Email Address</label>
                        <input
                          type="email"
                          required
                          value={counselEmail}
                          onChange={(e) => setCounselEmail(e.target.value)}
                          placeholder="johndoe@example.com"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 outline-none focus:border-amber-500"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-slate-400 block uppercase">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={counselPhone}
                          onChange={(e) => setCounselPhone(e.target.value)}
                          placeholder="+1 (555) 000-0000"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 block uppercase">Counselling Brief / Message</label>
                      <textarea
                        rows={3}
                        value={counselMsg}
                        onChange={(e) => setCounselMsg(e.target.value)}
                        placeholder="Please write down what you wish to discuss, to help the pastoral team align in prayers beforehand."
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 outline-none focus:border-amber-500"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-mono font-bold text-xs rounded-xl uppercase tracking-widest transition-colors shadow-md shadow-amber-600/10"
                    >
                      REQUEST COUNSELLING CONFIRMATION
                    </button>
                  </form>
                )}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
