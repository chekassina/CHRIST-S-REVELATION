import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, CreditCard, DollarSign, CheckCircle2, Gift, Send, Sparkles, User, ShieldAlert } from 'lucide-react';
import { GivingRecord } from '../types';

interface GivingSectionProps {
  onAddGivingRecord: (record: Omit<GivingRecord, 'id' | 'date'>) => void;
}

export default function GivingSection({ onAddGivingRecord }: GivingSectionProps) {
  const [givingType, setGivingType] = useState<'tithe' | 'offering' | 'donation' | 'partnership'>('tithe');
  const [amount, setAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  
  // Payment state
  const [isSowing, setIsSowing] = useState(false);
  const [giveReceipt, setGiveReceipt] = useState<any | null>(null);

  const presets = [20, 50, 100, 250, 500];

  const handlePresetsClick = (val: number) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomAmount(val);
    setAmount(val ? parseFloat(val) : 0);
  };

  const handleGiveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || amount <= 0) return;

    setIsSowing(true);

    // Simulate holy transaction
    setTimeout(() => {
      setIsSowing(false);
      const receipt = {
        transactionId: 'TXN-' + Math.floor(100000 + Math.random() * 900000),
        name,
        email,
        amount,
        type: givingType,
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
      };
      
      setGiveReceipt(receipt);

      // Trigger state update
      onAddGivingRecord({
        name,
        email,
        amount,
        type: givingType
      });
    }, 2000);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setAmount(50);
    setCustomAmount('');
    setGiveReceipt(null);
  };

  return (
    <div className="w-full bg-neutral-50/50">
      
      {/* Title Header */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 to-slate-900 z-0"></div>
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono tracking-widest text-amber-400 font-semibold uppercase">ONLINE GIVING & STEWARDSHIP</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Sowing Into Kingdom Soil</h1>
          <p className="max-w-xl mx-auto text-slate-300 text-sm">
            "Honor the LORD with your wealth, with the firstfruits of all your crops; then your barns will be filled to overflowing." — Proverbs 3:9-10
          </p>
        </div>
      </section>

      {/* Giving Board Form and Info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="text-xs font-mono tracking-widest text-amber-600 font-semibold uppercase block">COVENANT SUPPORT</span>
            <h2 className="font-serif text-3xl font-bold text-slate-900">Where Does Your Seed Go?</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              At Christ's Revelation International Church, we process every seed, tithe, and donation with absolute integrity and kingdom dedication. Your partnership empowers multiple ministries:
            </p>
          </div>

          <div className="space-y-4">
            
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex space-x-4">
              <div className="w-10 h-10 bg-amber-500/10 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Gift className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-sm text-slate-900">Mercy Wings & Food Outreaches</h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Funding local soup kitchens, distributing grocery bags to hundreds of suburbs monthly, and supporting struggling families.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex space-x-4">
              <div className="w-10 h-10 bg-amber-500/10 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Send className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-sm text-slate-900">Global Crusade Deployments</h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Publishing free literature and organizing regional crusades in communities to spread salvation, hope, and healing.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex space-x-4">
              <div className="w-10 h-10 bg-amber-500/10 text-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-serif font-bold text-sm text-slate-900">Sanctuary Media & Portal Broadcasting</h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Expanding our web bandwidth, streaming, and sermon center infrastructure to broadcast God's raw word around the world.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Giving Form Column */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
          
          <div className="px-8 py-5 bg-slate-900 text-white border-b border-slate-800">
            <h3 className="font-serif text-lg font-bold">Secure Online Giving Sanctuary</h3>
            <p className="text-[10px] font-mono text-amber-400">SSL ENCRYPTED TRANSACTIONS</p>
          </div>

          <div className="p-8">
            <AnimatePresence mode="wait">
              {isSowing ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-16 text-center space-y-4"
                >
                  <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                  <h4 className="font-serif font-semibold text-lg text-slate-800">Processing Your Holy Seed...</h4>
                  <p className="text-slate-400 text-xs">Securing gateway authorization. Please do not close this browser.</p>
                </motion.div>
              ) : giveReceipt ? (
                // Certificate Receipt
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Styled Certificate */}
                  <div className="border-4 border-double border-amber-500 bg-amber-50/20 rounded-2xl p-6 sm:p-10 text-center space-y-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-bl-full pointer-events-none"></div>
                    
                    <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white text-lg font-bold mx-auto shadow-md">
                      †
                    </div>

                    <div className="space-y-2">
                      <span className="font-mono text-[9px] tracking-widest text-amber-600 font-bold uppercase block">COVENANT PARTNERSHIP DECREE</span>
                      <h4 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">Certificate of Seed Blessing</h4>
                      <p className="text-[11px] text-slate-500 max-w-sm mx-auto leading-relaxed italic">
                        "Your seed has been sown into good soil. May God multiply your store of seed and increase the harvest of your righteousness."
                      </p>
                    </div>

                    <div className="py-4 border-y border-amber-500/20 max-w-md mx-auto space-y-1.5 text-xs text-slate-600">
                      <div>Partner Name: <strong className="text-slate-850">{giveReceipt.name}</strong></div>
                      <div>Support Type: <strong className="text-slate-850 font-mono uppercase tracking-wide text-[11px]">{giveReceipt.type}</strong></div>
                      <div>Sown Value: <strong className="text-amber-700 font-mono font-bold text-sm">${giveReceipt.amount.toFixed(2)}</strong></div>
                      <div>Decree Date: <span>{giveReceipt.date}</span></div>
                    </div>

                    <div className="text-[10px] font-mono text-slate-400">
                      Transaction Reference: {giveReceipt.transactionId}
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={handleReset}
                      className="w-full py-3 border border-slate-300 text-slate-700 hover:bg-slate-50 font-mono font-semibold text-xs rounded-xl uppercase tracking-wide transition-colors"
                    >
                      Sow Another Seed
                    </button>
                    <button
                      onClick={() => alert('Certificate downloaded to your machine in mock-PDF form!')}
                      className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-mono font-semibold text-xs rounded-xl uppercase tracking-wide transition-colors flex items-center justify-center space-x-1"
                    >
                      <DollarSign className="w-4 h-4 text-amber-400" />
                      <span>PRINT BADGE</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                // Giving Form
                <form onSubmit={handleGiveSubmit} className="space-y-6">
                  
                  {/* Category select grids */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Giving Category</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: 'tithe', label: 'Tithe' },
                        { id: 'offering', label: 'Offering' },
                        { id: 'donation', label: 'Missions' },
                        { id: 'partnership', label: 'Partner' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setGivingType(item.id as any)}
                          className={`py-3 px-1 rounded-xl text-xs font-serif font-bold uppercase transition-all border text-center ${
                            givingType === item.id
                              ? 'bg-amber-50 border-amber-500 text-amber-700 ring-2 ring-amber-500/10'
                              : 'bg-white border-slate-100 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Preset amounts */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Seed Amount (USD)</label>
                    <div className="grid grid-cols-5 gap-2">
                      {presets.map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => handlePresetsClick(val)}
                          className={`py-2 px-1 text-xs font-mono font-bold rounded-lg border transition-all text-center ${
                            amount === val && !customAmount
                              ? 'bg-slate-900 border-slate-900 text-white'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          ${val}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Amount Input */}
                  <div className="relative">
                    <input
                      type="number"
                      value={customAmount}
                      onChange={handleCustomChange}
                      placeholder="Or enter custom seed amount..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-3 text-xs text-slate-700 outline-none focus:border-amber-500"
                    />
                    <DollarSign className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                  </div>

                  {/* Giver Credentials */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Full Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-700 outline-none focus:border-amber-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Email Address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="johndoe@example.com"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-700 outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  {/* Credit Card Input */}
                  <div className="space-y-1.5 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Card Details (Simulation Only)</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="4111 2222 3333 4444"
                        className="w-full bg-white border border-slate-200 rounded-lg pl-10 pr-4 py-2.5 text-xs text-slate-700 outline-none focus:border-amber-500"
                      />
                      <CreditCard className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <input
                        type="text"
                        placeholder="MM / YY"
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 outline-none focus:border-amber-500"
                      />
                      <input
                        type="text"
                        placeholder="CVC"
                        className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div className="bg-amber-50 p-4 rounded-xl border border-amber-200/50 flex items-start space-x-2 text-[11px] text-slate-600">
                    <ShieldAlert className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>Transactions are strictly simulated in-browser. No physical cash will be captured or settled during this test deployment.</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white font-mono font-bold text-xs rounded-xl uppercase tracking-widest shadow-md shadow-amber-600/10 hover:shadow-amber-600/25 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Heart className="w-4 h-4 text-white fill-white" />
                    <span>SOW SEED OF ${amount} NOW</span>
                  </button>

                </form>
              )}
            </AnimatePresence>
          </div>

        </div>

      </section>

    </div>
  );
}
