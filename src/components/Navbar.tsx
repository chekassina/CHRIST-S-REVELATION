import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Heart, Shield, Calendar, Phone, Clock } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isAdmin: boolean;
  setIsAdmin: (isAdmin: boolean) => void;
}

export default function Navbar({ currentTab, setCurrentTab, isAdmin, setIsAdmin }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'sermons', label: 'Sermon Centre' },
    { id: 'media', label: 'Media Gallery' },
    { id: 'events', label: 'Events' },
    { id: 'store', label: 'Church Store' },
    { id: 'giving', label: 'Online Giving' },
    { id: 'prayer', label: 'Prayer & Testimonies' },
    { id: 'blog', label: 'Blog & News' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setCurrentTab(id);
    setIsOpen(false);
  };

  return (
    <header className="w-full z-50 bg-white shadow-sm border-b border-slate-100">
      {/* Top Banner Ticker */}
      <div className="w-full bg-slate-900 text-slate-200 text-xs py-2 px-4 flex flex-col md:flex-row justify-between items-center space-y-1 md:space-y-0 font-sans tracking-wide">
        <div className="flex items-center space-x-4">
          <span className="flex items-center text-amber-400">
            <Clock className="w-3.5 h-3.5 mr-1" />
            Service Times: Sundays 8:30 AM & 10:30 AM | Wednesdays 6:00 PM
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-slate-400">Need Prayer?</span>
          <a href="#prayer-request" onClick={() => handleNavClick('prayer')} className="hover:text-amber-400 font-medium transition-colors text-amber-300">
            Submit Prayer Request
          </a>
          <span className="text-slate-600">|</span>
          <span className="flex items-center text-slate-300">
            <Phone className="w-3.5 h-3.5 mr-1" />
            +1 (800) 555-CRIC
          </span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Church Logo */}
        <div 
          className="flex items-center space-x-3 cursor-pointer"
          onClick={() => handleNavClick('home')}
          id="church-logo-container"
        >
          <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center shadow-md shadow-amber-500/20 text-white relative">
            {/* Crown and Cross SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M8 7h8m-5 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0z" />
            </svg>
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
          </div>
          <div>
            <span className="font-serif font-bold text-lg leading-tight block text-slate-900 tracking-tight">
              CHRIST'S REVELATION
            </span>
            <span className="text-xs font-mono tracking-widest text-amber-600 block font-semibold uppercase">
              International Church
            </span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-1">
          {menuItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                  isActive
                    ? 'text-amber-700 bg-amber-50/70 font-semibold border-b-2 border-amber-600 rounded-b-none'
                    : 'text-slate-600 hover:text-amber-600 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="hidden lg:flex items-center space-x-3">
          <button
            id="nav-give-button"
            onClick={() => handleNavClick('giving')}
            className="flex items-center space-x-1.5 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-medium rounded-full shadow-md shadow-amber-600/10 hover:shadow-amber-600/20 transition-all duration-200"
          >
            <Heart className="w-4 h-4" />
            <span>Give Online</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center space-x-2">
          <button
            onClick={() => handleNavClick('giving')}
            className="p-2 bg-amber-600 text-white rounded-full shadow-sm"
            title="Give Online"
          >
            <Heart className="w-4 h-4" />
          </button>
          
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Slide-out */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden border-t border-slate-100 bg-white"
          >
            <div className="px-2 pt-2 pb-4 space-y-1">
              {menuItems.map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left block px-4 py-2.5 rounded-md text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-amber-50 text-amber-700 font-semibold border-l-4 border-amber-600'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-amber-600'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-4 pb-2 border-t border-slate-100 px-4 flex flex-col space-y-2">
                <button
                  onClick={() => handleNavClick('giving')}
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-md font-medium"
                >
                  <Heart className="w-5 h-5" />
                  <span>Give Online (Tithes & Offerings)</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
