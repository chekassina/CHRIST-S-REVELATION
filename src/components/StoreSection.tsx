import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Search, X, Check, ArrowRight, Download, Plus, Minus, Tag, CreditCard } from 'lucide-react';
import { StoreItem, StoreCategory } from '../types';

interface StoreSectionProps {
  storeItems: StoreItem[];
}

interface CartItem {
  item: StoreItem;
  quantity: number;
}

export default function StoreSection({ storeItems }: StoreSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | StoreCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [billingName, setBillingName] = useState('');
  const [billingEmail, setBillingEmail] = useState('');

  // Categories list
  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'book', label: 'Books & Lit.' },
    { id: 'merchandise', label: 'Merchandise' },
    { id: 'digital', label: 'Digital PDF Resources' },
    { id: 'teaching', label: 'Teachings & Albums' },
  ];

  // Filter products
  const filteredProducts = useMemo(() => {
    return storeItems.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [storeItems, searchQuery, selectedCategory]);

  // Cart operations
  const addToCart = (product: StoreItem) => {
    setCart(prevCart => {
      const existing = prevCart.find(c => c.item.id === product.id);
      if (existing) {
        return prevCart.map(c => c.item.id === product.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prevCart, { item: product, quantity: 1 }];
    });
    setIsCartOpen(true);
    setCheckoutComplete(false);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prevCart => {
      return prevCart.map(c => {
        if (c.item.id === id) {
          const newQ = c.quantity + delta;
          return newQ > 0 ? { ...c, quantity: newQ } : c;
        }
        return c;
      }).filter(c => c.quantity > 0);
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prevCart => prevCart.filter(c => c.item.id !== id));
  };

  const subtotal = useMemo(() => {
    return cart.reduce((sum, c) => sum + (c.item.price * c.quantity), 0);
  }, [cart]);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!billingName || !billingEmail) return;
    setCheckoutComplete(true);
  };

  const handleCloseCheckout = () => {
    setCart([]);
    setCheckoutComplete(false);
    setIsCartOpen(false);
    setBillingName('');
    setBillingEmail('');
  };

  return (
    <div className="w-full bg-neutral-50/50">
      
      {/* Header */}
      <section className="bg-slate-900 text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 to-slate-900 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs font-mono tracking-widest text-amber-400 font-semibold uppercase">MINISTRY RESOURCES STORE</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">Wisdom & Faith Merchandise</h1>
          <p className="max-w-xl mx-auto text-slate-300 text-sm">
            Invest in spiritual tools, best-selling hardcovers, apparel, and direct digital PDF studies written to establish your faith.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        
        {/* Filter / Search Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 pb-6 border-b border-slate-200">
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg border transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-amber-600 border-amber-600 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:text-amber-600'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            <div className="relative flex-grow lg:flex-grow-0">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search literature..."
                className="w-full lg:w-64 bg-white border border-slate-200 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-700 focus:border-amber-500 outline-none"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            </div>

            {/* Shopping Bag Button with count */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 text-xs font-mono font-bold uppercase rounded-lg flex items-center space-x-2 relative"
            >
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              <span>Cart ({cart.reduce((sum, c) => sum + c.quantity, 0)})</span>
            </button>
          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between overflow-hidden hover:shadow-lg transition-all group">
                <div>
                  <div className="aspect-square relative overflow-hidden bg-slate-50 border-b border-slate-100">
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 left-3 bg-slate-900/85 text-white text-[9px] font-mono font-bold uppercase tracking-wide px-2 py-0.5 rounded">
                      {product.category}
                    </span>
                  </div>

                  <div className="p-5 space-y-1.5">
                    <h3 className="font-serif font-bold text-base text-slate-900 line-clamp-1 group-hover:text-amber-600 transition-colors">
                      {product.title}
                    </h3>
                    <div className="text-amber-700 font-mono font-bold text-sm">
                      ${product.price.toFixed(2)}
                    </div>
                    <p className="text-slate-500 text-xs line-clamp-3 leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1">
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-mono font-bold rounded-lg uppercase tracking-wide transition-colors flex items-center justify-center space-x-1.5"
                  >
                    <Plus className="w-4 h-4 text-amber-400" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-200">
            <span className="text-3xl">📚</span>
            <h3 className="font-serif font-bold text-lg text-slate-800 mt-2">No Products Found</h3>
            <p className="text-slate-500 text-xs mt-1">Try selecting another filter or search keyword.</p>
          </div>
        )}

      </section>

      {/* Slide-out Shopping Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-xs" onClick={() => setIsCartOpen(false)}></div>
            
            <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col justify-between z-50">
              
              {/* Cart Header */}
              <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-900 text-white">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-amber-400" />
                  <h3 className="font-serif text-lg font-bold">Your Ministry Cart</h3>
                </div>
                <button onClick={() => setIsCartOpen(false)} className="text-slate-400 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Cart Content */}
              <div className="flex-grow overflow-y-auto p-6 space-y-4">
                {checkoutComplete ? (
                  // Receipt Panel
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6 text-center py-6"
                  >
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                      <Check className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-serif text-xl font-bold text-slate-900">Payment Successful!</h4>
                      <p className="text-slate-500 text-xs">
                        Thank you for your seed and support, <strong className="text-slate-850">{billingName}</strong>. A receipt has been sent to <span className="text-slate-800 font-medium">{billingEmail}</span>.
                      </p>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-left space-y-3">
                      <h5 className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider">Acquired Resources</h5>
                      {cart.map((c) => (
                        <div key={c.item.id} className="flex justify-between items-center text-xs border-b border-slate-200/50 pb-2">
                          <div className="font-serif text-slate-850 font-medium">
                            {c.item.title} <span className="font-sans font-normal text-slate-400">x{c.quantity}</span>
                          </div>
                          {c.item.category === 'digital' ? (
                            <button
                              onClick={() => alert(`Simulating PDF Download: ${c.item.title}`)}
                              className="px-2 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded font-mono text-[9px] font-bold flex items-center space-x-1"
                            >
                              <Download className="w-3 h-3" />
                              <span>DOWNLOAD</span>
                            </button>
                          ) : (
                            <span className="font-mono text-slate-500 font-semibold">${(c.item.price * c.quantity).toFixed(2)}</span>
                          )}
                        </div>
                      ))}
                      <div className="flex justify-between text-xs pt-1">
                        <strong className="text-slate-900 font-semibold">Total Seed Sown:</strong>
                        <strong className="text-amber-700 font-mono font-bold">${subtotal.toFixed(2)}</strong>
                      </div>
                    </div>

                    <button
                      onClick={handleCloseCheckout}
                      className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-mono font-bold text-xs rounded-xl uppercase tracking-wide transition-colors"
                    >
                      Return to Store
                    </button>
                  </motion.div>
                ) : cart.length > 0 ? (
                  // Items List & Checkout Form
                  <div className="space-y-6">
                    <div className="space-y-4">
                      {cart.map((c) => (
                        <div key={c.item.id} className="flex space-x-4 border-b border-slate-100 pb-4 items-center">
                          <img 
                            src={c.item.image} 
                            alt={c.item.title} 
                            className="w-16 h-16 object-cover rounded-lg bg-slate-50 flex-shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-grow space-y-1">
                            <h4 className="font-serif text-sm font-bold text-slate-900 line-clamp-1">{c.item.title}</h4>
                            <div className="text-xs font-mono text-amber-700 font-semibold">${c.item.price.toFixed(2)}</div>
                            
                            <div className="flex justify-between items-center pt-1">
                              <div className="flex items-center space-x-1 border border-slate-200 rounded-md bg-slate-50">
                                <button 
                                  onClick={() => updateQuantity(c.item.id, -1)}
                                  className="p-1 hover:text-amber-600 text-slate-500"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="px-2 text-xs font-mono font-semibold text-slate-850">{c.quantity}</span>
                                <button 
                                  onClick={() => updateQuantity(c.item.id, 1)}
                                  className="p-1 hover:text-amber-600 text-slate-500"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <button 
                                onClick={() => removeFromCart(c.item.id)}
                                className="text-[10px] font-mono text-red-500 hover:underline"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Checkout Billing Form */}
                    <form onSubmit={handleCheckoutSubmit} className="space-y-4 pt-4 border-t border-slate-100">
                      <h4 className="font-serif text-sm font-bold text-slate-900 flex items-center space-x-1.5">
                        <CreditCard className="w-4 h-4 text-amber-600" />
                        <span>Sow seed / Checkout Details</span>
                      </h4>
                      
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Full Name</label>
                        <input
                          type="text"
                          required
                          value={billingName}
                          onChange={(e) => setBillingName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Email Address</label>
                        <input
                          type="email"
                          required
                          value={billingEmail}
                          onChange={(e) => setBillingEmail(e.target.value)}
                          placeholder="johndoe@example.com"
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-200/50 space-y-1">
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>Subtotal:</span>
                          <span className="font-mono">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-600">
                          <span>Secure Gateway Service:</span>
                          <span className="text-[10px] font-mono text-green-600 font-bold uppercase">Free</span>
                        </div>
                        <div className="flex justify-between text-sm font-serif font-bold text-slate-900 pt-2 border-t border-slate-200/50">
                          <span>Grand Total Seed:</span>
                          <span className="text-amber-700 font-mono font-bold">${subtotal.toFixed(2)}</span>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-mono font-bold text-xs rounded-xl uppercase tracking-widest shadow-md shadow-amber-600/10 transition-colors flex items-center justify-center space-x-2"
                      >
                        <span>SOW SACRED SEED NOW</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="text-center py-20 space-y-2">
                    <span className="text-4xl block">🛒</span>
                    <h4 className="font-serif font-bold text-base text-slate-800">Your Cart is Empty</h4>
                    <p className="text-slate-500 text-xs">Add books, media teachings, or physical merchandise to begin support.</p>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
