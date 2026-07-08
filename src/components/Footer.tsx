import React from 'react';
import { Mail, Phone, MapPin, Clock, Facebook, Youtube, Twitter, Heart } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Ministry Intro */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-500 rounded-full flex items-center justify-center text-white font-serif font-bold text-lg">
              †
            </div>
            <div>
              <span className="font-serif font-bold text-base block text-white tracking-tight leading-none">
                CHRIST'S REVELATION
              </span>
              <span className="text-[10px] font-mono tracking-widest text-amber-400 font-semibold uppercase block mt-1">
                International Church
              </span>
            </div>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Reaching the unreached, preaching the word of Faith, and raising an empowered global family to manifest the glorious revelation of Jesus Christ in our generation.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-full hover:bg-amber-500 hover:text-white transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-full hover:bg-amber-500 hover:text-white transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-full hover:bg-amber-500 hover:text-white transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-serif font-semibold text-lg text-white border-b-2 border-amber-500/30 pb-2 mb-4">
            Navigation Hub
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <button onClick={() => handleNavClick('home')} className="hover:text-amber-400 transition-colors cursor-pointer text-left">
                Home / Sanctuary Landing
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('about')} className="hover:text-amber-400 transition-colors cursor-pointer text-left">
                Vision, Mission & Beliefs
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('sermons')} className="hover:text-amber-400 transition-colors cursor-pointer text-left">
                Sermons & Written Studies
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('events')} className="hover:text-amber-400 transition-colors cursor-pointer text-left">
                Conferences & Programs
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('store')} className="hover:text-amber-400 transition-colors cursor-pointer text-left">
                Books & Ministry Store
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('prayer')} className="hover:text-amber-400 transition-colors cursor-pointer text-left">
                Prayer Room & Testimonies
              </button>
            </li>
          </ul>
        </div>

        {/* Worship Hours */}
        <div>
          <h3 className="font-serif font-semibold text-lg text-white border-b-2 border-amber-500/30 pb-2 mb-4">
            Service Schedule
          </h3>
          <ul className="space-y-3.5 text-sm text-slate-400">
            <li className="flex items-start">
              <Clock className="w-4 h-4 mr-2.5 mt-0.5 text-amber-400 flex-shrink-0" />
              <div>
                <strong className="text-white block font-medium">Sunday Worship Service</strong>
                <span>8:30 AM — 10:15 AM (First Service)</span>
                <span className="block">10:30 AM — 12:30 PM (Glory Service)</span>
              </div>
            </li>
            <li className="flex items-start">
              <Clock className="w-4 h-4 mr-2.5 mt-0.5 text-amber-400 flex-shrink-0" />
              <div>
                <strong className="text-white block font-medium">Wednesday Revelation Bible Study</strong>
                <span>6:00 PM — 7:30 PM (Midweek Service)</span>
              </div>
            </li>
            <li className="flex items-start">
              <Clock className="w-4 h-4 mr-2.5 mt-0.5 text-amber-400 flex-shrink-0" />
              <div>
                <strong className="text-white block font-medium">Friday Prophetic Prayer Hour</strong>
                <span>11:00 PM — 12:30 AM (Half Night Vigil)</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Get in Touch */}
        <div>
          <h3 className="font-serif font-semibold text-lg text-white border-b-2 border-amber-500/30 pb-2 mb-4">
            Contact Sanctuary
          </h3>
          <ul className="space-y-3.5 text-sm text-slate-400">
            <li className="flex items-start">
              <MapPin className="w-5 h-5 mr-2.5 mt-0.5 text-amber-400 flex-shrink-0" />
              <span>
                <strong>Cathedral of Revelation</strong><br />
                777 Grace Avenue, Prophetic Heights,<br />
                Dallas, TX 75201
              </span>
            </li>
            <li className="flex items-center">
              <Phone className="w-4 h-4 mr-2.5 text-amber-400 flex-shrink-0" />
              <span className="hover:text-amber-400 transition-colors">
                +1 (800) 555-CRIC
              </span>
            </li>
            <li className="flex items-center">
              <Mail className="w-4 h-4 mr-2.5 text-amber-400 flex-shrink-0" />
              <span className="hover:text-amber-400 transition-colors text-xs">
                info@christsrevelationic.org
              </span>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p>© {currentYear} Christ's Revelation International Church (CRIC). All rights reserved.</p>
        <p className="flex items-center space-x-1">
          <span>Spreading the Gospel of Grace Worldwide</span>
          <Heart className="w-3 h-3 text-red-500 fill-red-500" />
        </p>
      </div>
    </footer>
  );
}
