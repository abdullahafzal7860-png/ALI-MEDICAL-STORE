/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  Search, 
  Phone, 
  MapPin, 
  Heart, 
  PlusCircle, 
  ShieldCheck, 
  Clock, 
  ShoppingBag,
  MessageCircle,
  Menu,
  X,
  ChevronRight,
  Stethoscope,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MEDICINES, STORE_DETAILS, Medicine } from './constants';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cart, setCart] = useState<{ [key: string]: number }>({});
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(MEDICINES.map(m => m.category)));
    return ['All', ...cats];
  }, []);

  const filteredMedicines = useMemo(() => {
    return MEDICINES.filter(m => {
      const matchesSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           m.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const cartItemsCount = useMemo(() => {
    return Object.values(cart).reduce((sum: number, qty: number) => sum + qty, 0);
  }, [cart]);

  const addToCart = (id: string) => {
    setCart(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[id] > 1) {
        newCart[id] -= 1;
      } else {
        delete newCart[id];
      }
      return newCart;
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      const currentQty = prev[id] || 0;
      const newQty = Math.max(0, currentQty + delta);
      const newCart = { ...prev };
      if (newQty === 0) {
        delete newCart[id];
      } else {
        newCart[id] = newQty;
      }
      return newCart;
    });
  };

  const generateWhatsAppMessage = () => {
    let message = "Assalamualaikum, mujhe yeh dawaaiyan chahiye:\n\n";
    
    (Object.entries(cart) as [string, number][]).forEach(([id, qty]) => {
      const medicine = MEDICINES.find(m => m.id === id);
      if (medicine) {
        message += `• ${medicine.name} – Qty: ${qty}\n`;
      }
    });
    
    message += `\nPlease confirm availability.\nAli Medical Store`;
    return encodeURIComponent(message);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 180; // Adjusted for taller header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-medical-accent selection:text-white bg-white">
      {/* Sticky Header Container */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        {/* Line 1: Logo/Name */}
        <div className="bg-white border-b border-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-center md:justify-start items-center">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('hero')}>
              <div className="bg-medical-accent p-2 rounded-xl shadow-lg shadow-medical-accent/20">
                <PlusCircle className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">
                Ali <span className="text-medical-accent">Medical Store</span>
              </span>
            </div>
          </div>
        </div>

        {/* Line 2: Ticker */}
        <div className="bg-medical-green py-2 overflow-hidden border-b border-medical-accent/10">
          <div className="whitespace-nowrap animate-marquee inline-block text-medical-green-dark font-bold text-xs md:text-sm">
            Aap ki sehat hamari priority hai | Dard aur takleef mein hum aapke saath hain | Asli dawaaiyan yahan dastiyab hain &nbsp;&nbsp;&nbsp;&nbsp;
            Aap ki sehat hamari priority hai | Dard aur takleef mein hum aapke saath hain | Asli dawaaiyan yahan dastiyab hain &nbsp;&nbsp;&nbsp;&nbsp;
            Aap ki sehat hamari priority hai | Dard aur takleef mein hum aapke saath hain | Asli dawaaiyan yahan dastiyab hain
          </div>
        </div>

        {/* Line 3: Nav + Cart */}
        <div className="bg-white/95 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Desktop Nav */}
              <div className="hidden md:flex items-center gap-10">
                {['About', 'Medicines', 'Order', 'Visit'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-base font-bold text-slate-600 hover:text-medical-accent transition-all relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-medical-accent transition-all group-hover:w-full" />
                  </button>
                ))}
              </div>

              {/* Mobile Menu Toggle */}
              <button 
                className="md:hidden p-2 text-slate-600 bg-slate-50 rounded-lg"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>

              {/* Cart Icon (Desktop & Mobile) */}
              <button 
                onClick={() => setIsCartOpen(true)}
                className="flex items-center gap-2 bg-slate-50 hover:bg-medical-blue p-2 md:p-3 rounded-xl md:rounded-2xl transition-all relative group"
              >
                <ShoppingBag className="text-slate-700 group-hover:text-medical-accent" size={24} />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-medical-accent text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                    {cartItemsCount}
                  </span>
                )}
                <span className="hidden md:inline font-bold text-slate-700">Cart</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-white border-b border-slate-100 overflow-hidden shadow-xl"
            >
              <div className="px-4 py-8 space-y-6">
                {['About', 'Medicines', 'Order', 'Visit'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="block w-full text-left text-xl font-bold text-slate-800 border-b border-slate-50 pb-2"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-medical-blue/30">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="text-medical-accent" size={28} />
                  <h2 className="text-2xl font-black text-slate-900">Your Cart</h2>
                </div>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-6 space-y-6">
                {Object.keys(cart).length === 0 ? (
                  <div className="text-center py-20">
                    <ShoppingBag size={64} className="text-slate-200 mx-auto mb-6" />
                    <p className="text-xl font-bold text-slate-400">Your cart is empty</p>
                    <button 
                      onClick={() => { setIsCartOpen(false); scrollToSection('medicines'); }}
                      className="mt-6 text-medical-accent font-bold hover:underline"
                    >
                      Browse Medicines
                    </button>
                  </div>
                ) : (
                  (Object.entries(cart) as [string, number][]).map(([id, qty]) => {
                    const medicine = MEDICINES.find(m => m.id === id);
                    if (!medicine) return null;
                    return (
                      <div key={id} className="flex gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                        <div className="bg-white p-3 rounded-xl shadow-sm flex items-center justify-center">
                          <ShoppingBag className="text-medical-accent" size={24} />
                        </div>
                        <div className="flex-grow">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-slate-900">{medicine.name}</h3>
                            <span className="font-black text-medical-accent">Rs. {medicine.price * qty}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center bg-white border border-slate-200 rounded-lg overflow-hidden">
                              <button 
                                onClick={() => updateQuantity(id, -1)}
                                className="px-3 py-1 hover:bg-slate-50 text-slate-600 font-bold"
                              >
                                -
                              </button>
                              <span className="px-3 py-1 font-black text-slate-900 border-x border-slate-100 min-w-[40px] text-center">
                                {qty}
                              </span>
                              <button 
                                onClick={() => updateQuantity(id, 1)}
                                className="px-3 py-1 hover:bg-slate-50 text-slate-600 font-bold"
                              >
                                +
                              </button>
                            </div>
                            <button 
                              onClick={() => updateQuantity(id, -qty)}
                              className="text-xs font-bold text-red-400 hover:text-red-600"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {Object.keys(cart).length > 0 && (
                <div className="p-6 border-t border-slate-100 bg-slate-50 space-y-4">
                  <div className="flex justify-between items-center text-xl font-black text-slate-900">
                    <span>Total Items:</span>
                    <span>{cartItemsCount}</span>
                  </div>
                  <a
                    href={`https://wa.me/923106040697?text=${generateWhatsAppMessage()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full bg-[#25D366] text-white py-5 rounded-2xl text-xl font-black hover:bg-[#128C7E] transition-all shadow-xl shadow-green-500/20"
                  >
                    <MessageCircle size={28} />
                    Order on WhatsApp
                  </a>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="relative pt-20 pb-32 medical-gradient overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-white/60 text-medical-green-dark text-sm font-bold mb-8">
                <ShieldCheck size={18} />
                100% Authentic Medicines
              </div>
              <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.9] mb-8">
                Caring For <br />
                <span className="text-medical-accent">Your Health</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-700 font-medium mb-10 leading-relaxed max-w-lg">
                Ali Medical Store is always here for you in times of pain and illness. Your health is our priority.
              </p>
              <div className="flex flex-col sm:flex-row gap-5">
                <button
                  onClick={() => scrollToSection('medicines')}
                  className="flex items-center justify-center gap-3 bg-medical-accent text-white px-10 py-5 rounded-[2rem] text-xl font-bold hover:bg-medical-green-dark transition-all shadow-2xl shadow-medical-accent/40"
                >
                  <ShoppingBag size={28} />
                  Start Shopping
                </button>
                <button
                  onClick={() => scrollToSection('visit')}
                  className="flex items-center justify-center gap-2 bg-white text-slate-900 px-10 py-5 rounded-[2rem] text-xl font-bold hover:bg-slate-50 transition-all border border-slate-200 shadow-sm"
                >
                  Visit Store
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-[12px] border-white/50">
                <img 
                  src="https://picsum.photos/seed/medstore/800/1000" 
                  alt="Ali Medical Store" 
                  className="w-full h-auto object-cover aspect-[4/5]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-medical-accent/30 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-medical-blue-dark/20 rounded-full blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex p-4 rounded-3xl bg-medical-blue mb-10">
              <Heart className="text-medical-blue-dark w-12 h-12" />
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-10">About Ali Medical Store</h2>
            <div className="bg-medical-green/30 p-12 rounded-[3rem] border border-medical-accent/10 relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-medical-accent text-white px-6 py-2 rounded-full font-bold text-sm uppercase tracking-widest">
                Our Message
              </div>
              <p className="text-2xl md:text-4xl text-medical-green-dark font-bold italic leading-tight">
                "Ali Medical Store aap ki sehat ka bharosa hai. Dard aur takleef ke waqt hum aapke saath kharay hain. Asli aur mehfooz dawaaiyan faraham karna hamari zimmedari hai."
              </p>
            </div>
            <p className="mt-12 text-xl text-slate-600 leading-relaxed">
              Owned by <strong>Syed Aftab Shirazi & Najam Shirazi</strong>, we have been serving the Chishtian community with dedication and care. We understand that health is wealth, and we strive to provide the best pharmaceutical care.
            </p>
          </div>
        </div>
      </section>

      {/* Medicines Section */}
      <section id="medicines" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">Our Medicines</h2>
              <p className="text-xl text-slate-600">Browse our complete list of authentic medicines. Use the search bar to find specific items quickly.</p>
            </div>
            <div className="w-full md:w-96">
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
                <input
                  type="text"
                  placeholder="Search name or category..."
                  className="w-full pl-14 pr-6 py-5 bg-white border-2 border-slate-100 rounded-2xl focus:outline-none focus:border-medical-accent transition-all shadow-sm text-lg font-medium"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex gap-3 overflow-x-auto pb-8 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-8 py-4 rounded-2xl text-base font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-medical-accent text-white shadow-xl shadow-medical-accent/30 scale-105'
                    : 'bg-white text-slate-600 border border-slate-100 hover:border-medical-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Medicine Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredMedicines.map((med) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={med.id}
                  className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group flex flex-col"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="bg-medical-blue p-4 rounded-2xl group-hover:bg-medical-accent group-hover:text-white transition-all duration-500">
                      <ShoppingBag size={24} />
                    </div>
                    <span className="text-xs font-black px-3 py-1.5 rounded-full bg-medical-green text-medical-green-dark uppercase tracking-wider">
                      In Stock
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-2 group-hover:text-medical-accent transition-colors">{med.name}</h3>
                  <p className="text-slate-500 font-bold mb-6">{med.use}</p>
                  
                  <div className="mt-auto pt-6 border-t border-slate-50 space-y-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-xs text-slate-400 font-bold uppercase mb-1">Price</p>
                        <span className="text-2xl font-black text-medical-accent">Rs. {med.price}</span>
                      </div>
                      
                      {/* Quantity Selector */}
                      <div className="flex items-center bg-slate-50 border border-slate-100 rounded-xl overflow-hidden">
                        <button 
                          onClick={() => updateQuantity(med.id, -1)}
                          className="px-3 py-2 hover:bg-slate-200 text-slate-600 font-bold transition-colors"
                        >
                          -
                        </button>
                        <span className="px-4 py-2 font-black text-slate-900 min-w-[40px] text-center">
                          {cart[med.id] || 0}
                        </span>
                        <button 
                          onClick={() => updateQuantity(med.id, 1)}
                          className="px-3 py-2 hover:bg-slate-200 text-slate-600 font-bold transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button 
                      onClick={() => addToCart(med.id)}
                      className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black hover:bg-medical-accent transition-all flex items-center justify-center gap-2"
                    >
                      <ShoppingBag size={20} />
                      Add to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredMedicines.length === 0 && (
            <div className="text-center py-32 bg-white rounded-[3rem] border-2 border-dashed border-slate-100">
              <Search size={64} className="text-slate-200 mx-auto mb-6" />
              <h3 className="text-2xl font-black text-slate-900 mb-2">No medicines found</h3>
              <p className="text-slate-500 mb-10">Try searching for something else or contact us.</p>
              <a
                href={STORE_DETAILS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-medical-accent text-white px-10 py-4 rounded-2xl font-bold text-lg"
              >
                <MessageCircle size={24} />
                Ask on WhatsApp
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Order Section */}
      <section id="order" className="py-32 bg-medical-blue-dark text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-black mb-10 leading-tight">
              Ghar baithe WhatsApp par order karein aur dawaaiyan hasil karein
            </h2>
            <p className="text-2xl text-blue-100 mb-12 font-medium">
              Simply select your medicines above, add them to your cart, and place a single order on WhatsApp.
            </p>
            <button
              onClick={() => scrollToSection('medicines')}
              className="inline-flex items-center justify-center gap-4 bg-white text-medical-blue-dark px-12 py-6 rounded-[2.5rem] text-2xl font-black hover:bg-blue-50 transition-all shadow-2xl hover:scale-105"
            >
              <ShoppingBag size={32} />
              Browse & Order
            </button>
          </div>
        </div>
      </section>

      {/* Visit Section */}
      <section id="visit" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 rounded-[4rem] overflow-hidden shadow-2xl">
            <div className="grid md:grid-cols-2">
              <div className="p-16 md:p-24 text-white">
                <div className="inline-flex p-4 rounded-3xl bg-medical-accent mb-10">
                  <MapPin size={40} />
                </div>
                <h2 className="text-4xl md:text-6xl font-black mb-8">Visit Our Store</h2>
                <p className="text-2xl text-slate-400 mb-12 leading-relaxed font-medium">
                  "Aap zyada maloomat ke liye hamari shop visit kar saktay hain."
                </p>
                <div className="space-y-10">
                  <div className="flex items-start gap-6">
                    <div className="bg-white/10 p-4 rounded-2xl">
                      <MapPin className="text-medical-accent" size={28} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-black uppercase tracking-widest mb-2">Our Location</p>
                      <p className="text-2xl font-bold">{STORE_DETAILS.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="bg-white/10 p-4 rounded-2xl">
                      <Phone className="text-medical-accent" size={28} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 font-black uppercase tracking-widest mb-2">Call Us</p>
                      <p className="text-2xl font-bold">{STORE_DETAILS.whatsapp}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative min-h-[400px]">
                <img 
                  src="https://picsum.photos/seed/chishtian/1000/1200" 
                  alt="Store Location" 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-20">
            {/* Pakistan Flag Placeholder */}
            <div className="w-24 h-16 bg-[#00401A] rounded-lg mb-8 relative overflow-hidden shadow-xl border-4 border-white">
              <div className="absolute left-0 top-0 w-1/4 h-full bg-white" />
              <div className="absolute left-[60%] top-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-2xl">
                🌙⭐
              </div>
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-4">{STORE_DETAILS.name}</h2>
            <p className="text-xl text-slate-500 font-bold mb-8">
              Owned by {STORE_DETAILS.owners.join(' & ')}
            </p>
            <div className="flex gap-10 text-slate-400">
              <a href="#" className="hover:text-medical-accent transition-colors"><Phone size={28} /></a>
              <a href={STORE_DETAILS.whatsappLink} className="hover:text-medical-accent transition-colors"><MessageCircle size={28} /></a>
              <a href="#" className="hover:text-medical-accent transition-colors"><MapPin size={28} /></a>
            </div>
          </div>
          
          <div className="pt-12 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6 text-sm font-bold text-slate-400 uppercase tracking-widest">
            <p>© {new Date().getFullYear()} Ali Medical Store. All rights reserved.</p>
            <div className="flex gap-12">
              <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
              <a href="#" className="hover:text-slate-900 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Cart Button (Mobile) */}
      <AnimatePresence>
        {cartItemsCount > 0 && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setIsCartOpen(true)}
            className="md:hidden fixed bottom-28 right-10 z-[60] bg-medical-accent text-white p-6 rounded-full shadow-2xl flex items-center justify-center border-4 border-white"
          >
            <ShoppingBag size={32} />
            <span className="absolute -top-2 -right-2 bg-slate-900 text-white text-xs font-black w-8 h-8 rounded-full flex items-center justify-center border-2 border-white">
              {cartItemsCount}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <a
        href={STORE_DETAILS.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-10 right-10 z-[60] bg-[#25D366] text-white p-6 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center group border-4 border-white"
      >
        <MessageCircle size={36} />
        <span className="absolute right-full mr-6 bg-slate-900 text-white px-6 py-3 rounded-2xl text-lg font-black shadow-2xl opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap pointer-events-none translate-x-4 group-hover:translate-x-0">
          Order on WhatsApp
        </span>
      </a>
    </div>
  );
}


