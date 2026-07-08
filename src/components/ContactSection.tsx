import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Check, HelpCircle, ShieldAlert } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSending(true);

    // Simulate direct secure email dispatch
    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
    }, 1500);
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSentSuccess(false);
  };

  return (
    <div className="w-full bg-neutral-50/50">
      
      {/* Title Header */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 to-slate-900 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono tracking-widest text-amber-400 font-semibold uppercase">CONTACT SANCTUARY</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">We Love to Hear From You</h1>
          <p className="max-w-xl mx-auto text-slate-300 text-sm">
            Whether you have administrative queries, wish to submit a pastoral question, or need booking confirmation support, connect with us.
          </p>
        </div>
      </section>

      {/* Grid of contact coordinates */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: Contact Info Coordinates */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-mono tracking-widest text-amber-600 font-semibold uppercase block">VISIT OR CALL</span>
            <h2 className="font-serif text-3xl font-bold text-slate-900">Sanctuary Coordinates</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our central sanctuary administration operates daily. Feel free to ring our regional support line or send us direct emails.
            </p>
          </div>

          <div className="space-y-6 text-sm text-slate-600">
            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-amber-500/10 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <strong className="text-slate-900 font-serif block">Physical Address</strong>
                <span>Cathedral of Revelation</span>
                <span className="block text-slate-500 text-xs">777 Grace Avenue, Prophetic Heights, Dallas, TX 75201</span>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-amber-500/10 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <strong className="text-slate-900 font-serif block">Phone & Hotlines</strong>
                <span>Primary Desk: +1 (800) 555-CRIC</span>
                <span className="block text-slate-500 text-xs">Prayer Line (24/7): +1 (800) 555-PRAY (7729)</span>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-amber-500/10 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <strong className="text-slate-900 font-serif block">Email Channels</strong>
                <span>Primary: info@christsrevelationic.org</span>
                <span className="block text-slate-500 text-xs">Admin Desk: admin@christsrevelationic.org</span>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-10 h-10 bg-amber-500/10 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <strong className="text-slate-900 font-serif block">Administrative Hours</strong>
                <span>Monday — Friday: 9:00 AM — 5:00 PM</span>
                <span className="block text-slate-500 text-xs">Saturdays: Closed (Missionary Deployments Only)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive Contact Form & Maps Block */}
        <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-8">
          
          {sentSuccess ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12 space-y-4">
              <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-7 h-7" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif text-xl font-bold text-slate-900">Message Delivered!</h3>
                <p className="text-slate-500 text-xs px-6">
                  Thank you, <strong className="text-slate-800">{name}</strong>. Your correspondence has been routed to the church administrator. Expect a reply within 24 working hours.
                </p>
              </div>
              <button
                onClick={handleResetForm}
                className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white font-mono text-[10px] font-bold uppercase rounded-lg"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <h3 className="font-serif font-bold text-slate-900 text-base">Inquire or Connect</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 block uppercase">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs text-slate-700 outline-none focus:border-amber-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 block uppercase">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="johndoe@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs text-slate-700 outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 block uppercase">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Media inquiry, Event registration support"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs text-slate-700 outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 block uppercase">Message Content</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your query or feedback message here..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 text-xs text-slate-700 outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-xs rounded-xl uppercase tracking-widest transition-colors flex items-center justify-center space-x-2"
              >
                {isSending ? (
                  <span>DISPATCHING MESSAGE...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-amber-400" />
                    <span>SEND SECURE ENVELOPE</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Styled Google Maps iframe/vector placeholder */}
          <div className="space-y-2 pt-6 border-t border-slate-150">
            <h4 className="font-serif font-bold text-slate-900 text-sm flex items-center space-x-1.5">
              <MapPin className="w-4 h-4 text-amber-600" />
              <span>Location Map Tracker</span>
            </h4>
            <div className="aspect-video w-full rounded-2xl border border-slate-200 bg-slate-100 overflow-hidden relative shadow-inner">
              {/* Interactive OpenStreetMap Embed */}
              <iframe
                title="Church Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m4!2s32.781!3d-96.797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864e9903e1e905cb%3A0x1c83c079db813e!2sDallas%20Downtown!5e0!3m2!1sen!2sus!4v1625841029213!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              ></iframe>
            </div>
          </div>

        </div>

      </section>

    </div>
  );
}
