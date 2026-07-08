import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, Clock, ArrowRight, UserCheck, Mail, Check, X, ShieldAlert, Sparkles } from 'lucide-react';
import { ChurchEvent } from '../types';

interface EventsSectionProps {
  events: ChurchEvent[];
  onRegisterEvent: (eventId: string, email: string) => void;
}

export default function EventsSection({ events, onRegisterEvent }: EventsSectionProps) {
  const [selectedEvent, setSelectedEvent] = useState<ChurchEvent | null>(null);
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerName, setRegisterName] = useState('');
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent || !registerEmail || !registerName) return;
    
    // Trigger callback
    onRegisterEvent(selectedEvent.id, registerEmail);
    setRegistrationSuccess(true);
  };

  const handleCloseModal = () => {
    setSelectedEvent(null);
    setRegisterEmail('');
    setRegisterName('');
    setRegistrationSuccess(false);
  };

  return (
    <div className="w-full bg-neutral-50/50">
      
      {/* Title Header */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 to-slate-900 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono tracking-widest text-amber-400 font-semibold uppercase">MINISTRY PROGRAM DIRECTORY</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Conferences, Crusades & Vigils</h1>
          <p className="max-w-xl mx-auto text-slate-300 text-sm">
            Discover upcoming local distributions, international prayer summits, youth camps, and register early to secure your physical seats.
          </p>
        </div>
      </section>

      {/* Main List */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        
        <div className="space-y-6">
          {events.map((event) => (
            <div 
              key={event.id} 
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all flex flex-col lg:flex-row h-full group"
            >
              {/* Event Graphic */}
              <div className="lg:w-1/3 h-56 lg:h-auto relative overflow-hidden">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover transform group-hover:scale-102 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                {event.registrationRequired && (
                  <span className="absolute top-4 left-4 bg-amber-600 text-white text-[9px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded shadow-md">
                    REGISTRATION REQUIRED
                  </span>
                )}
              </div>

              {/* Event Info Details */}
              <div className="p-8 lg:w-2/3 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4 text-amber-600" />
                      <span className="font-bold text-slate-700">{event.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4 text-amber-600" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4 text-amber-600" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    {event.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {event.description}
                  </p>
                </div>

                {/* Status Indicator / Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-slate-100">
                  <div className="text-xs text-slate-500">
                    {event.registrationRequired ? (
                      <span className="flex items-center text-slate-500 font-medium font-mono text-[11px]">
                        <UserCheck className="w-4 h-4 text-emerald-600 mr-1.5" />
                        <span>Registered Attendees: <strong className="text-slate-800 font-bold bg-slate-100 px-2 py-0.5 rounded-full">{event.registeredEmails.length}</strong></span>
                      </span>
                    ) : (
                      <span className="flex items-center text-slate-400 font-mono text-[11px]">
                        <Sparkles className="w-4 h-4 text-amber-500 mr-1.5" />
                        <span>Admission is Free & Open to All</span>
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      if (event.registrationRequired) {
                        setSelectedEvent(event);
                      } else {
                        alert(`No registration needed for "${event.title}"! Simply join us at ${event.location} on ${event.date} at ${event.time}.`);
                      }
                    }}
                    className={`px-6 py-3 text-xs font-mono font-bold rounded-xl uppercase tracking-wider transition-all text-center ${
                      event.registrationRequired
                        ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-md shadow-amber-600/10 hover:shadow-amber-600/25'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {event.registrationRequired ? 'Register Seat Now' : 'Check In Schedule'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* Registration Overlay Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs" onClick={handleCloseModal}></div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl relative z-10 border border-slate-150"
            >
              {/* Modal Header */}
              <div className="px-6 py-5 bg-slate-900 text-white flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <UserCheck className="w-5 h-5 text-amber-400" />
                  <h3 className="font-serif font-bold text-lg">Event seat Registration</h3>
                </div>
                <button onClick={handleCloseModal} className="text-slate-400 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6">
                {registrationSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-6 space-y-4"
                  >
                    <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-7 h-7" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-serif text-lg font-bold text-slate-900">Seat Confirmed!</h4>
                      <p className="text-slate-500 text-xs px-4">
                        Thank you for registering, <strong className="text-slate-800">{registerName}</strong>. A digital confirmation badge with entry barcodes has been dispatched to <span className="text-slate-800 font-medium">{registerEmail}</span>.
                      </p>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 text-left text-xs text-slate-500 flex items-start space-x-2">
                      <ShieldAlert className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span>Admission gates open exactly 45 minutes prior to session launch. Show your confirmation email at the deck.</span>
                    </div>
                    <button
                      onClick={handleCloseModal}
                      className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-xs rounded-xl uppercase tracking-wider transition-colors"
                    >
                      Close Confirmation
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="space-y-5">
                    <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-200/50">
                      <span className="text-[9px] font-mono tracking-widest text-amber-700 font-bold block uppercase">Selected Program</span>
                      <h4 className="font-serif font-bold text-slate-900 text-base">{selectedEvent.title}</h4>
                      <div className="text-[10px] font-mono text-slate-500 mt-1 flex space-x-3">
                        <span>📅 {selectedEvent.date}</span>
                        <span>🕒 {selectedEvent.time}</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Full Name</label>
                      <input
                        type="text"
                        required
                        value={registerName}
                        onChange={(e) => setRegisterName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs text-slate-700 outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Email Address</label>
                      <input
                        type="email"
                        required
                        value={registerEmail}
                        onChange={(e) => setRegisterEmail(e.target.value)}
                        placeholder="johndoe@example.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs text-slate-700 outline-none focus:border-amber-500"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-mono font-bold text-xs rounded-xl uppercase tracking-widest transition-colors flex items-center justify-center space-x-2 shadow-md shadow-amber-600/15"
                    >
                      <Mail className="w-4 h-4 text-amber-400" />
                      <span>SUBMIT CONFIRMATION</span>
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
