import { useState, useEffect } from 'react';
import { onSnapshot, collection, query, where, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { Filter, Search, X, Check } from 'lucide-react';

export default function Products() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  // Addon Selection State
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [tempAddons, setTempAddons] = useState<{name: string, price: number}[]>([]);

  useEffect(() => {
    const qProducts = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
    const qCategories = collection(db, 'categories');
    const qSubcategories = collection(db, 'subcategories');

    const unsubProducts = onSnapshot(qProducts, (snap) => {
      setProducts(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });

    const unsubCategories = onSnapshot(qCategories, (snap) => {
      setCategories(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    const unsubSubcategories = onSnapshot(qSubcategories, (snap) => {
      setSubcategories(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubProducts();
      unsubCategories();
      unsubSubcategories();
    };
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory ? p.categoryId === activeCategory : true;
    const matchesSubcategory = activeSubcategory ? p.subcategoryId === activeSubcategory : true;
    return matchesSearch && matchesCategory && matchesSubcategory;
  });

  const handleAddToCartClick = (product: any) => {
    if (product.addons && product.addons.length > 0) {
      setSelectedProduct(product);
      setTempAddons([]);
    } else {
      addToCart(product);
    }
  };

  const toggleAddon = (addon: { name: string, price: number }) => {
    setTempAddons(prev => 
      prev.find(a => a.name === addon.name)
        ? prev.filter(a => a.name !== addon.name)
        : [...prev, addon]
    );
  };

  const relevantSubcategories = activeCategory 
    ? subcategories.filter(s => s.categoryId === activeCategory)
    : [];

  return (
    <div className="flex min-h-[calc(100vh-80px-80px)] overflow-hidden">
      {/* Sidebar Filters */}
      <aside className="w-72 border-r border-brand-border p-8 hidden lg:flex flex-col space-y-12 bg-white sticky top-20 overflow-y-auto">
        <div className="space-y-6">
          <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-rose">Categorias</h3>
          <ul className="space-y-4 text-[12px] uppercase tracking-widest text-[#4A4A4A] font-medium">
            <li 
              className={`cursor-pointer transition-colors ${!activeCategory ? 'text-black font-black' : 'hover:text-brand-rose'}`}
              onClick={() => { setActiveCategory(null); setActiveSubcategory(null); }}
            >
              Exibir Tudo
            </li>
            {categories.map((cat) => (
              <li 
                key={cat.id}
                className={`cursor-pointer transition-colors ${activeCategory === cat.id ? 'text-black font-black' : 'hover:text-brand-rose'}`}
                onClick={() => { setActiveCategory(cat.id); setActiveSubcategory(null); }}
              >
                {cat.name}
              </li>
            ))}
          </ul>
        </div>

        {activeCategory && relevantSubcategories.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-rose">Subcategorias</h3>
            <ul className="space-y-4 text-[12px] uppercase tracking-widest text-[#4A4A4A] font-medium">
              <li 
                className={`cursor-pointer transition-colors ${!activeSubcategory ? 'text-black font-black' : 'hover:text-brand-gold'}`}
                onClick={() => setActiveSubcategory(null)}
              >
                Todas de {categories.find(c => c.id === activeCategory)?.name}
              </li>
              {relevantSubcategories.map((sub) => (
                <li 
                  key={sub.id}
                  className={`cursor-pointer transition-colors ${activeSubcategory === sub.id ? 'text-black font-black' : 'hover:text-brand-rose'}`}
                  onClick={() => setActiveSubcategory(sub.id)}
                >
                  {sub.name}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        <div className="mt-auto p-6 bg-[#F2EDE7] rounded-sm text-center space-y-4">
          <p className="text-[10px] font-bold uppercase tracking-widest text-brand-rose">Dúvidas no pedido?</p>
          <a 
            href="https://wa.me/5511999999999" 
            className="block w-full py-3 bg-white text-[9px] font-black uppercase tracking-widest rounded shadow-sm border border-brand-border hover:bg-brand-bg transition-colors"
          >
            Chamar no WhatsApp
          </a>
        </div>
      </aside>

      {/* Main Catalog View */}
      <section className="flex-1 p-6 md:p-12 overflow-hidden flex flex-col bg-brand-bg">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-serif italic text-brand-ink">
              {activeCategory ? categories.find(c => c.id === activeCategory)?.name : 'Nossas Peças'}
            </h1>
            <p className="text-xs text-[#6B6B6B] uppercase tracking-widest">
              {filteredProducts.length} itens encontrados no catálogo.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="BUSCAR..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-4 bg-white border border-brand-border text-[10px] font-bold tracking-widest focus:ring-0 focus:border-brand-rose outline-none uppercase"
            />
          </div>
        </div>

        {/* Mobile Categories (Scrollable) */}
        <div className="lg:hidden flex overflow-x-auto pb-6 gap-4 scrollbar-hide">
          <button 
            onClick={() => { setActiveCategory(null); setActiveSubcategory(null); }}
            className={`whitespace-nowrap px-6 py-2 text-[10px] uppercase font-bold tracking-widest border transition-all ${!activeCategory ? 'bg-brand-ink text-white border-brand-ink' : 'bg-white border-brand-border text-[#6B6B6B]'}`}
          >
            Tudo
          </button>
          {categories.map(cat => (
            <button 
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setActiveSubcategory(null); }}
              className={`whitespace-nowrap px-6 py-2 text-[10px] uppercase font-bold tracking-widest border transition-all ${activeCategory === cat.id ? 'bg-brand-ink text-white border-brand-ink' : 'bg-white border-brand-border text-[#6B6B6B]'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-8 animate-pulse">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="aspect-[3/4] bg-[#ECE9E4]"></div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
              {filteredProducts.map((product) => (
                <motion.div 
                  key={product.id}
                  layout
                  className="group"
                >
                  <div className="aspect-[3/4] bg-[#ECE9E4] relative overflow-hidden flex items-center justify-center p-4">
                    <div className="absolute inset-0 flex items-center justify-center text-brand-rose/10 text-5xl font-serif italic selection:bg-transparent pointer-events-none uppercase">SITE</div>
                    <img 
                      src={product.imageUrl} 
                      alt={product.name} 
                      className="relative z-10 w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 right-4 z-20">
                      <button 
                        onClick={() => handleAddToCartClick(product)}
                        className="w-full bg-white/90 backdrop-blur-sm py-3 text-[10px] font-bold uppercase tracking-widest opacity-0 transform translate-y-4 transition-all group-hover:opacity-100 group-hover:translate-y-0"
                      >
                        {product.addons?.length > 0 ? 'Personalizar' : 'Adicionar'}
                      </button>
                    </div>
                  </div>
                  <div className="pt-6 space-y-1 text-center md:text-left">
                    <h3 className="text-[11px] font-bold text-brand-ink uppercase tracking-wider">{product.name}</h3>
                    <p className="text-[10px] text-[#A0A0A0] uppercase tracking-widest italic">{categories.find(c => c.id === product.categoryId)?.name || 'Peça Exclusiva'}</p>
                    <p className="text-sm font-black text-brand-rose pt-2 uppercase tracking-tighter">R$ {product.price.toFixed(2)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center space-y-4">
              <span className="text-brand-gold font-serif italic text-4xl">Ops...</span>
              <p className="text-xs uppercase tracking-[0.2em] text-[#6B6B6B]">Nenhuma joia encontrada nestes critérios.</p>
              <button 
                onClick={() => { setActiveCategory(null); setActiveSubcategory(null); setSearch(''); }}
                className="text-[10px] font-black uppercase tracking-widest text-[#2C2C2C] underline underline-offset-4 decoration-brand-rose"
              >
                Exibir catálogo completo
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Addon Selection Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setSelectedProduct(null)} 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white max-w-md w-full relative z-10 overflow-hidden shadow-2xl"
            >
              <div className="p-8 space-y-8">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-serif italic text-brand-ink">{selectedProduct.name}</h2>
                    <p className="text-[10px] uppercase tracking-widest text-gray-400">Personalize seu pedido</p>
                  </div>
                  <button onClick={() => setSelectedProduct(null)} className="p-2 hover:bg-brand-bg rounded-full transition-colors">
                    <X className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-rose">Complementos Disponíveis</h3>
                  <div className="space-y-3">
                    {selectedProduct.addons.map((addon: any, index: number) => {
                      const isSelected = tempAddons.find(a => a.name === addon.name);
                      return (
                        <div 
                          key={index} 
                          onClick={() => toggleAddon(addon)}
                          className={`flex items-center justify-between p-5 border cursor-pointer transition-all ${isSelected ? 'border-brand-ink bg-brand-ink/5' : 'border-brand-border bg-white hover:border-brand-rose/30'}`}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-5 h-5 rounded-sm border flex items-center justify-center transition-colors ${isSelected ? 'bg-brand-ink border-brand-ink' : 'border-brand-border bg-white'}`}>
                              {isSelected && <Check className="w-3 h-3 text-white" />}
                            </div>
                            <span className="text-[11px] font-black uppercase tracking-widest text-brand-ink">{addon.name}</span>
                          </div>
                          <span className="text-[10px] font-black text-brand-rose">+ R$ {addon.price.toFixed(2)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-6 border-t border-brand-border space-y-6">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Total com adicionais</span>
                    <span className="text-2xl font-serif italic text-brand-ink">
                      R$ {(selectedProduct.price + tempAddons.reduce((acc, a) => acc + a.price, 0)).toFixed(2)}
                    </span>
                  </div>
                  <button 
                    onClick={() => { addToCart(selectedProduct, tempAddons); setSelectedProduct(null); }}
                    className="w-full py-5 bg-black text-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-brand-rose transition-all shadow-xl shadow-black/10"
                  >
                    Adicionar à Sacola
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

