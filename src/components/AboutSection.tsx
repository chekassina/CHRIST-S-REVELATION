import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, HeartHandshake, Eye, BookOpen, Compass } from 'lucide-react';

export default function AboutSection() {
  const leadership = [
    {
      name: 'Pastor Emmanuel Chris',
      role: 'Founder & Senior Pastor',
      bio: 'Anointed with an apostolic mantle, Pastor Emmanuel is dedicated to preaching the word of Faith and Grace, raising global leaders who manifest supernatural exploits.',
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=500&q=80',
    },
    {
      name: 'Pastor Sarah Jenkins',
      role: 'Associate Pastor / Worship lead',
      bio: 'Pastor Sarah carries a strong prophetic and worship grace. She oversees the Sanctuary Choir, creative ministries, and coordinates our global media outreach portals.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80',
    },
    {
      name: 'Deaconess Lydia Cole',
      role: 'Director of Mercy Wings & Outreach',
      bio: 'A compassionate pillar overseeing missionary deployments, food bank networks, and orphanage partnerships, bringing real solutions to communities in need.',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=80',
    },
    {
      name: 'Youth Pastor Timothy Adams',
      role: 'Youth and Camp Coordinator',
      bio: 'Timothy leads our vibrant "Ignited Youth" community with dynamic discipleship programs, focusing on building strong Christian character in teenagers and young adults.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80',
    }
  ];

  const articlesOfFaith = [
    {
      title: 'The Scriptures Inspired',
      description: 'We believe the Bible is the fully inspired, infallible, and authoritative Word of God, our supreme rule of faith and conduct.',
    },
    {
      title: 'The One True God',
      description: 'We believe in one eternal God manifested as Father, Son, and Holy Spirit—co-equal, co-eternal, and infinitely perfect.',
    },
    {
      title: 'The Deity of Jesus Christ',
      description: 'We believe in the virgin birth, sinless life, miraculous ministry, substitutionary death, physical resurrection, and imminent return of the Lord Jesus Christ.',
    },
    {
      title: 'Salvation by Sovereign Grace',
      description: 'We believe salvation is received strictly through faith in the finished work of Jesus Christ, completely independent of human works.',
    },
    {
      title: 'The Baptism of the Holy Spirit',
      description: 'We believe in the baptism of the Holy Spirit with the initial physical evidence of speaking in other tongues, equipping believers with power for life and service.',
    },
    {
      title: 'Divine Healing & Deliverance',
      description: 'We believe that healing for the spirit, soul, and physical body was fully paid for by Jesus\' stripes and is available to all believers today.',
    }
  ];

  return (
    <div className="w-full bg-neutral-50/50">
      
      {/* Page Title Header */}
      <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 to-slate-900 z-0"></div>
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono tracking-widest text-amber-400 font-semibold uppercase">ABOUT OUR SANCTUARY</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Our Roots, Vision & Faith</h1>
          <p className="max-w-2xl mx-auto text-slate-300 text-sm sm:text-base">
            Discover the supernatural story of Christ's Revelation International, our statement of eternal faith, and the team God raised to pilot this global vessel.
          </p>
        </div>
      </section>

      {/* History & Origin */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono tracking-widest text-amber-600 font-semibold uppercase block">THE REVELATION ORIGIN</span>
            <h2 className="font-serif text-3xl font-bold text-slate-900">How We Began</h2>
          </div>
          <p className="text-slate-600 leading-relaxed text-sm">
            Christ's Revelation International Church was born out of an intense apostolic encounter in the autumn of 2012, when God spoke clearly to Pastor Emmanuel Chris to <strong className="text-slate-800">"Go raise a supernatural army equipped with the revelation of grace, delivering men from the clutches of legalism and spiritual poverty."</strong>
          </p>
          <p className="text-slate-600 leading-relaxed text-sm">
            Starting with just seven people in a small living room, the power of the Holy Spirit was evident from day one. Miracles of healing, financial breakthroughs, and profound scriptural illumination began attracting seeking souls from all over. What began as a local fellowship quickly grew into a sanctuary congregation, necessitating a move to our current Cathedral of Revelation.
          </p>
          <p className="text-slate-600 leading-relaxed text-sm">
            Today, CRIC has expanded beyond a single physical sanctuary into a global online family of thousands. We deploy missionary teams, stream divine word, operate the Mercy Wings community programs, and continuously reach people across continents via radio, audio archives, and digital literature.
          </p>
        </div>
        
        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden shadow-md h-48 border border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=400&q=80" 
                alt="Worship scene" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow-md h-64 border border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=400&q=80" 
                alt="Baptism and cross" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="space-y-4 pt-8">
            <div className="rounded-xl overflow-hidden shadow-md h-64 border border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1444090542259-0af8fa96557e?auto=format&fit=crop&w=400&q=80" 
                alt="Hands praying" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="rounded-xl overflow-hidden shadow-md h-48 border border-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=400&q=80" 
                alt="Smiles at church outreach" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Mandates */}
      <section className="bg-slate-900 text-white py-20 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          
          <div className="bg-slate-850 p-8 rounded-2xl border border-slate-850 space-y-4 shadow-xl">
            <div className="w-12 h-12 bg-amber-500/25 text-amber-400 rounded-full flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold">Our Vision</h3>
            <p className="text-slate-350 text-sm leading-relaxed">
              To be an international apostolic ministry hub raising a global family of believers who are rooted in the revelation of Grace, standing in total Victory, and fully executing their calling in the marketplace.
            </p>
          </div>

          <div className="bg-slate-850 p-8 rounded-2xl border border-slate-850 space-y-4 shadow-xl">
            <div className="w-12 h-12 bg-amber-500/25 text-amber-400 rounded-full flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold">Our Mission</h3>
            <p className="text-slate-350 text-sm leading-relaxed">
              To preach the uncompromised gospel of Jesus Christ worldwide, make faithful disciples, deploy active humanitarian outreach programs, and host healing and prophetic conferences to break chains and impact nations.
            </p>
          </div>

          <div className="bg-slate-850 p-8 rounded-2xl border border-slate-850 space-y-4 shadow-xl">
            <div className="w-12 h-12 bg-amber-500/25 text-amber-400 rounded-full flex items-center justify-center">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-2xl font-bold">Our Values</h3>
            <p className="text-slate-350 text-sm leading-relaxed">
              Absolute Christ-Centeredness, Prophetic Precision, Deep Integrity, Genuine Community Fellowship, and Passionate Outreach and Compassion for those in broken situations.
            </p>
          </div>

        </div>
      </section>

      {/* Statement of Faith */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-12">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono tracking-widest text-amber-600 font-semibold uppercase block">PILLARS OF REVELATION</span>
          <h2 className="font-serif text-3xl font-bold text-slate-900">Statement of Faith</h2>
          <p className="max-w-xl mx-auto text-slate-500 text-sm">
            What we eternally hold as true, backed by the scriptures and apostolic foundations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articlesOfFaith.map((faith, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex space-x-4">
              <div className="text-amber-600 mt-1 flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-serif font-bold text-base text-slate-900">
                  {faith.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  {faith.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Meet the Pastor & Leadership */}
      <section className="bg-amber-50/50 border-t border-amber-100/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono tracking-widest text-amber-600 font-semibold uppercase block">THE CRIC LEADERS</span>
            <h2 className="font-serif text-3xl font-bold text-slate-900">Meet the Leadership Team</h2>
            <p className="max-w-xl mx-auto text-slate-500 text-sm">
              Servants of God dedicated to ministering truth, building lives, and operating sanctuary operations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader, index) => (
              <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 flex flex-col h-full group hover:shadow-xl transition-shadow">
                <div className="h-72 overflow-hidden relative">
                  <img 
                    src={leader.image} 
                    alt={leader.name} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-4 pt-10">
                    <span className="text-xs font-mono text-amber-400 font-semibold uppercase block">
                      {leader.role}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex flex-col justify-between flex-grow space-y-2">
                  <h3 className="font-serif text-lg font-bold text-slate-900">
                    {leader.name}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {leader.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
