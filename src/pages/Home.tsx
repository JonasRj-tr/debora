import { useState, useEffect } from 'react';
import { onSnapshot, collection, query, limit, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Home() {
  const [featured, setFeatured] = useState<any[]>([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(8));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      setFeatured(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center px-4 sm:px-20 overflow-hidden bg-[#F2EDE7]">
        <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:block">
          <img 
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1200" 
            alt="Hero Jewelry" 
            className="w-full h-full object-cover transform translate-x-20 skew-x-6 opacity-90"
          />
        </div>
        
        <div className="relative z-10 max-w-2xl space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-rose block">Lançamento de Outono</span>
            <h1 className="text-6xl md:text-8xl font-serif leading-[0.9] text-brand-ink">
              Joias que <br /> <span className="italic font-light">contam histórias.</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm md:text-base text-[#6B6B6B] max-w-md leading-relaxed uppercase tracking-wider"
          >
            Peças exclusivas com banho de ouro 18k e design orgânico para momentos inesquecíveis.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="pt-4"
          >
            <Link 
              to="/produtos" 
              className="px-8 py-4 bg-brand-ink text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-brand-rose transition-all inline-block shadow-2xl shadow-black/10"
            >
              Ver Coleção Aurora
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-brand-border pb-8">
          <div className="space-y-2">
            <h2 className="text-4xl font-serif italic text-brand-ink">Destaques</h2>
            <p className="text-[10px] uppercase tracking-[0.3em] text-brand-rose font-bold">Curadoria Exclusiva</p>
          </div>
          <Link to="/produtos" className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B] hover:text-brand-rose transition-colors flex items-center group">
            Ver todas <ChevronRight className="ml-1 w-3 h-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16">
          {featured.map((product) => (
            <motion.div 
              key={product.id}
              whileHover={{ y: -5 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] bg-[#ECE9E4] relative overflow-hidden flex items-center justify-center p-4">
                <div className="absolute inset-0 flex items-center justify-center text-brand-rose/10 text-5xl font-serif italic selection:bg-transparent pointer-events-none uppercase">JOIA</div>
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="relative z-10 w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full bg-white/90 backdrop-blur-sm py-3 text-[10px] font-bold uppercase tracking-widest opacity-0 transform translate-y-4 transition-all group-hover:opacity-100 group-hover:translate-y-0"
                  >
                    Adicionar
                  </button>
                </div>
              </div>
              <div className="pt-6 space-y-1">
                <h3 className="text-sm font-medium text-brand-ink uppercase tracking-wider">{product.name}</h3>
                <p className="text-[10px] text-[#6B6B6B] uppercase tracking-widest">Coleção Aurora</p>
                <p className="text-base font-bold text-brand-rose pt-1">R$ {product.price.toFixed(2)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-white border-y border-brand-border py-24 flex flex-col items-center text-center px-4">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="max-w-2xl space-y-6"
        >
          <span className="text-brand-rose text-2xl font-serif italic">Nossa Essência</span>
          <h3 className="text-3xl font-serif text-brand-ink">
            "A beleza não reside no excesso, mas na <br /> <span className="italic font-light">clareza de cada detalhe.</span>"
          </h3>
          <p className="text-xs text-[#6B6B6B] uppercase tracking-[0.2em] leading-loose">
            Trabalhamos com curadoria cuidadosa, garantindo que cada peça entregue o brilho e a durabilidade que nossas clientes buscam em uma semi-joia de luxo.
          </p>
        </motion.div>
      </section>

      {/* New About Summary Section */}
      <section className="py-24 bg-brand-bg relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 md:order-1">
            <div className="space-y-4">
              <span className="text-brand-rose text-[10px] font-black uppercase tracking-[0.4em] block">Sua história em semijoias</span>
              <h2 className="text-4xl font-serif text-brand-ink leading-tight">
                Personalização <br /> <span className="italic font-light">Exclusiva Deborah.</span>
              </h2>
            </div>
            <p className="text-sm text-[#6B6B6B] leading-relaxed uppercase tracking-wider max-w-lg">
              Especialistas em peças personalizadas de alto padrão: colares com nomes, pingentes de filhos e iniciais que exaltam sua autoestima.
            </p>
            <ul className="space-y-6 text-[10px] font-black uppercase tracking-[0.2em] text-brand-ink">
              <li className="flex items-center gap-4">
                <div className="w-2 h-2 bg-brand-rose rounded-full" />
                Banho em Ouro 18k e Ródio Premium
              </li>
              <li className="flex items-center gap-4">
                <div className="w-2 h-2 bg-brand-rose rounded-full" />
                Acabamento Fino com Zircônias
              </li>
              <li className="flex items-center gap-4">
                <div className="w-2 h-2 bg-brand-rose rounded-full" />
                Ideal para presentes inesquecíveis
              </li>
            </ul>
            <Link 
              to="/sobre" 
              className="px-10 py-5 bg-white border border-brand-border text-brand-ink text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-brand-ink hover:text-white transition-all inline-block shadow-sm"
            >
              Conheça Nossa Marca
            </Link>
          </div>
          <div className="relative order-1 md:order-2">
            <div className="aspect-[4/5] bg-brand-rose/5 overflow-hidden border border-brand-border">
              <img 
                src="https://images.unsplash.com/photo-1596944214829-d81a4f00021e?auto=format&fit=crop&q=80&w=1000" 
                alt="Personalizados" 
                className="w-full h-full object-cover mix-blend-multiply opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-32 h-32 border-t-2 border-r-2 border-brand-rose" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border-b-2 border-l-2 border-brand-rose" />
          </div>
        </div>
      </section>
    </div>
  );
}

