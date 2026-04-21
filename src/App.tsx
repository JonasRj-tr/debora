/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { ShoppingCart, User as UserIcon, Menu, X, Instagram, Facebook } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import { onSnapshot, doc, collection, query, orderBy, limit } from 'firebase/firestore';
import { db } from './lib/firebase';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import AdminCategories from './pages/admin/Categories';
import AdminSettings from './pages/admin/Settings';
import About from './pages/About';
import SplashScreen from './components/SplashScreen';

const LOGO_DEFAULT = "https://imgur.com/25baf441-3307-453a-b8f7-4d1c929ce589";

function Navbar({ settings }: { settings: any }) {
  const { items } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  if (isAdminPath) return null;

  return (
    <nav className="h-24 border-b border-brand-border px-4 sm:px-10 flex items-center justify-between bg-white sticky top-0 z-50 overflow-hidden shadow-sm">
      <div className="flex items-center space-x-12">
        <Link to="/" className="flex flex-col leading-tight group">
          <span className="text-2xl md:text-3xl font-serif tracking-[0.2em] font-light uppercase text-brand-rose transition-colors block">Deborah</span>
          <span className="text-[10px] md:text-[11px] tracking-[0.4em] font-semibold uppercase -mt-1 text-brand-ink">Joias</span>
        </Link>
        <div className="hidden md:flex items-center space-x-12 text-[10px] font-black uppercase tracking-[0.3em] text-brand-ink/80">
            <Link to="/" className={`${location.pathname === '/' ? 'text-brand-rose' : 'hover:text-brand-rose transition-colors'}`}>Início</Link>
            <Link to="/produtos" className={`${location.pathname === '/produtos' ? 'text-brand-rose' : 'hover:text-brand-rose transition-colors'}`}>Catálogo</Link>
            <Link to="/sobre" className={`${location.pathname === '/sobre' ? 'text-brand-rose' : 'hover:text-brand-rose transition-colors'}`}>A Marca</Link>
        </div>
      </div>

      <div className="flex items-center space-x-6">
        <Link to="/carrinho" className="relative flex items-center group">
          <div className="w-10 h-10 bg-brand-rose flex items-center justify-center text-white rounded-full transition-transform group-hover:scale-105">
            <ShoppingCart className="w-5 h-5" />
          </div>
          {items.length > 0 && (
            <span className="absolute -top-1 -right-1 bg-brand-ink text-white text-[9px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
              {items.length}
            </span>
          )}
        </Link>
        
        <button className="lg:hidden p-2 text-brand-ink" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-20 left-0 right-0 bg-white border-b border-brand-border py-6 px-8 space-y-6 shadow-xl z-50"
          >
            <Link to="/" className="block text-xs uppercase tracking-widest font-black text-brand-ink hover:text-brand-rose" onClick={() => setIsOpen(false)}>Início</Link>
            <Link to="/produtos" className="block text-xs uppercase tracking-widest font-black text-brand-ink hover:text-brand-rose" onClick={() => setIsOpen(false)}>Catálogo</Link>
            <Link to="/sobre" className="block text-xs uppercase tracking-widest font-black text-brand-ink hover:text-brand-rose" onClick={() => setIsOpen(false)}>A Marca</Link>
            <div className="pt-4 border-t border-brand-border">
              <Link to="/admin" className="block text-[10px] uppercase tracking-widest font-black text-brand-rose" onClick={() => setIsOpen(false)}>Acesso Restrito</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Footer({ settings }: { settings: any }) {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  if (isAdminPath) return null;

  return (
    <footer className="border-t border-brand-border bg-white px-4 sm:px-10 py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex flex-col leading-tight opacity-50">
            <span className="text-lg font-serif tracking-[0.2em] font-light uppercase text-brand-ink">Deborah</span>
            <span className="text-[8px] tracking-[0.3em] font-semibold uppercase -mt-1 text-brand-ink">Joias</span>
          </div>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest text-center md:text-left">
            © 2024 Deborah Joias. <br className="md:hidden" /> Exclusividade e Brilho para você.
          </span>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="flex space-x-6">
            {settings?.instagramUrl && (
              <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="text-brand-ink/40 hover:text-brand-rose transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            )}
            {settings?.facebookUrl && (
              <a href={settings.facebookUrl} target="_blank" rel="noreferrer" className="text-brand-ink/40 hover:text-brand-rose transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            )}
          </div>
          <Link to="/admin" className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-rose/60 hover:text-brand-rose transition-colors">
            Acesso Restrito
          </Link>
        </div>
      </div>
    </footer>
  );
}


function MainApp() {
  const [settings, setSettings] = useState<any>(null);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const docRef = doc(db, 'settings', 'global');
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setSettings(docSnap.data());
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>
      <Navbar settings={settings} />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produtos" element={<Products />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/carrinho" element={<Cart settings={settings} />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />}>
            <Route index element={<AdminProducts />} />
            <Route path="produtos" element={<AdminProducts />} />
            <Route path="categorias" element={<AdminCategories />} />
            <Route path="config" element={<AdminSettings />} />
          </Route>
        </Routes>
      </main>
      <Footer settings={settings} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <MainApp />
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

