import { useCart } from '../context/CartContext';
import { Trash2, Minus, Plus, ShoppingBag, Send, MapPin, Truck, User, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Cart({ settings }: { settings: any }) {
  const { items, removeFromCart, updateQuantity, total, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: '',
    state: ''
  });
  const [shippingCost, setShippingCost] = useState<number | null>(null);
  const [isLoadingCep, setIsLoadingCep] = useState(false);

  // Auto-fill address from CEP
  useEffect(() => {
    const fetchCep = async () => {
      const cleanCep = formData.cep.replace(/\D/g, '');
      if (cleanCep.length === 8) {
        setIsLoadingCep(true);
        try {
          const res = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
          const data = await res.json();
          if (!data.erro) {
            setFormData(prev => ({
              ...prev,
              street: data.logradouro,
              neighborhood: data.bairro,
              city: data.localidade,
              state: data.uf
            }));
            // Estimate shipping based on region
            calculateShipping(data.uf);
          }
        } catch (error) {
          console.error("Error fetching CEP:", error);
        } finally {
          setIsLoadingCep(false);
        }
      }
    };
    fetchCep();
  }, [formData.cep]);

  const calculateShipping = (uf: string) => {
    // Estimativa realista de frete (SEDEX/PAC) para joias (leve)
    // SP/RJ/MG: R$ 18-25
    // Sul/Centro-Oeste: R$ 28-35
    // Norte/Nordeste: R$ 45-58
    const baseRates: Record<string, number> = {
      'SP': 19.90, 'RJ': 22.90, 'MG': 21.90, 'ES': 24.90,
      'PR': 28.50, 'SC': 28.50, 'RS': 32.90,
      'DF': 29.90, 'GO': 32.50, 'MS': 34.90, 'MT': 36.90,
      'BA': 38.50, 'PE': 42.90, 'CE': 45.90, 'PB': 44.90, 'AL': 44.90, 'RN': 46.90, 'SE': 43.90, 'MA': 52.90, 'PI': 50.90,
      'AM': 58.90, 'PA': 56.90, 'RO': 54.90, 'AC': 59.90, 'RR': 62.90, 'AP': 60.90, 'TO': 48.90
    };
    setShippingCost(baseRates[uf] || 45.00);
  };

  const handleCheckout = () => {
    if (!settings?.whatsappNumber) {
      alert("Configuração de WhatsApp não encontrada.");
      return;
    }

    if (!formData.name || !formData.cep || !formData.street || !formData.number) {
      alert("Por favor, preencha todos os campos de entrega.");
      return;
    }

    const shippingMsg = shippingCost !== null ? `📦 *Frete:* R$ ${shippingCost.toFixed(2)}` : '📦 *Frete:* A combinar';
    const totalWithShipping = total + (shippingCost || 0);

    const message = encodeURIComponent(
      `🛍️ *NOVO PEDIDO - DEBORAH JOIAS*\n\n` +
      `👤 *CLIENTE*\n` +
      `• Nome: ${formData.name}\n` +
      `• WhatsApp: ${formData.whatsapp}\n\n` +
      `📍 *ENTREGA*\n` +
      `• Endereço: ${formData.street}, ${formData.number}${formData.complement ? ` (${formData.complement})` : ''}\n` +
      `• Bairro: ${formData.neighborhood}\n` +
      `• Cidade: ${formData.city} - ${formData.state}\n` +
      `• CEP: ${formData.cep}\n\n` +
      `💍 *PRODUTOS*\n` +
      items.map(item => {
        const addonsText = item.selectedAddons?.map(a => `  └─ + ${a.name}: R$ ${a.price.toFixed(2)}`).join('\n') || '';
        return `• ${item.name} (${item.quantity}x) - R$ ${(item.price * item.quantity).toFixed(2)}${addonsText ? `\n${addonsText}` : ''}`;
      }).join('\n') +
      `\n\n${shippingMsg}\n` +
      `💰 *TOTAL: R$ ${totalWithShipping.toFixed(2)}*\n\n` +
      `Olá Deborah! Acabei de montar meu pedido e gostaria de seguir com o pagamento.`
    );

    window.open(`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}?text=${message}`, '_blank');
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center space-y-8 bg-brand-bg min-h-[calc(100vh-160px)] flex flex-col items-center justify-center">
        <div className="w-32 h-32 bg-[#F2EDE7] rounded-full flex items-center justify-center mx-auto mb-4 text-brand-rose">
          <ShoppingBag className="w-12 h-12" />
        </div>
        <div className="space-y-4">
          <h2 className="text-4xl font-serif italic text-brand-ink tracking-tight">Sua sacola está vazia</h2>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B6B6B] max-w-xs mx-auto">Nenhuma joia foi selecionada para brilhar com você hoje.</p>
        </div>
        <Link to="/produtos" className="px-12 py-5 bg-brand-ink text-white font-black uppercase tracking-[0.3em] text-[10px] hover:bg-brand-rose transition-colors block">
          Explorar Coleções
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 bg-brand-bg min-h-[calc(100vh-160px)]">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-brand-border pb-8">
        <h1 className="text-5xl font-serif italic text-brand-ink">Minha Sacola</h1>
        <p className="text-[10px] uppercase tracking-widest text-[#6B6B6B]">Revisão de Itens e Finalização</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
        <div className="lg:col-span-2 space-y-16">
          {/* Cart Items */}
          <div className="space-y-12">
            {items.map((item) => (
              <motion.div 
                key={item.id}
                layout
                className="flex items-start gap-8 pb-12 border-b border-brand-border group"
              >
                <div className="w-28 h-36 md:w-36 md:h-48 bg-[#ECE9E4] flex-shrink-0 overflow-hidden relative p-4">
                  <img 
                    src={item.imageUrl} 
                    alt={item.name} 
                    className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-grow space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-brand-ink text-[12px] uppercase tracking-widest">{item.name}</h3>
                      <p className="text-[10px] text-[#A0A0A0] uppercase tracking-widest italic mt-1">Acabamento Premium</p>
                      
                      {item.selectedAddons && item.selectedAddons.length > 0 && (
                        <div className="mt-3 space-y-1">
                          {item.selectedAddons.map((addon, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-[#A0A0A0]">
                              <span className="w-1 h-1 bg-brand-rose rounded-full" />
                              <span>{addon.name} (+ R$ {addon.price.toFixed(2)})</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="p-1 text-gray-400 hover:text-brand-rose transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-base font-black text-brand-rose">R$ {item.price.toFixed(2)}</p>
                  
                  <div className="flex items-center gap-6 pt-2">
                    <div className="flex items-center bg-white border border-brand-border rounded-sm overflow-hidden">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-3 hover:bg-brand-bg transition-colors"
                      >
                        <Minus className="w-3 h-3 text-brand-ink" />
                      </button>
                      <span className="w-10 text-center text-[11px] font-black">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-3 hover:bg-brand-bg transition-colors"
                      >
                        <Plus className="w-3 h-3 text-brand-ink" />
                      </button>
                    </div>
                    <div className="text-right flex-grow">
                      <p className="text-gray-400 text-[9px] mb-1 uppercase tracking-[0.2em]">Subtotal do Item</p>
                      <p className="font-black text-brand-ink text-lg uppercase tracking-tighter">R$ {(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Delivery Form */}
          <div className="space-y-12 pt-12 border-t-2 border-brand-ink/5">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-brand-ink text-white flex items-center justify-center rounded-full">
                <MapPin className="w-5 h-5" />
              </div>
              <h2 className="text-2xl font-serif text-brand-ink italic">Dados de Entrega</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B] flex items-center gap-2">
                  <User className="w-3 h-3" /> Nome Completo
                </label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="EX: MARIA SOUZA"
                  className="w-full p-4 bg-white border border-brand-border text-[11px] font-black tracking-widest outline-none focus:border-brand-rose transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B] flex items-center gap-2">
                  <Phone className="w-3 h-3" /> WhatsApp
                </label>
                <input 
                  type="text" 
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                  placeholder="(00) 00000-0000"
                  className="w-full p-4 bg-white border border-brand-border text-[11px] font-black tracking-widest outline-none focus:border-brand-rose transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B] flex items-center gap-2">
                  <Truck className="w-3 h-3" /> CEP
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    maxLength={9}
                    value={formData.cep}
                    onChange={(e) => setFormData({...formData, cep: e.target.value})}
                    placeholder="00000-000"
                    className="w-full p-4 bg-white border border-brand-border text-[11px] font-black tracking-widest outline-none focus:border-brand-rose transition-colors"
                  />
                  {isLoadingCep && (
                    <div className="absolute right-4 top-1/2 -translate-y-1/2">
                      <div className="w-4 h-4 border-2 border-brand-rose border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B]">Logradouro / Rua</label>
                <input 
                  type="text" 
                  value={formData.street}
                  onChange={(e) => setFormData({...formData, street: e.target.value})}
                  className="w-full p-4 bg-brand-bg/50 border border-brand-border text-[11px] font-black tracking-widest outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B]">Número</label>
                  <input 
                    type="text" 
                    value={formData.number}
                    onChange={(e) => setFormData({...formData, number: e.target.value})}
                    className="w-full p-4 bg-white border border-brand-border text-[11px] font-black tracking-widest outline-none focus:border-brand-rose"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B]">Compl.</label>
                  <input 
                    type="text" 
                    value={formData.complement}
                    onChange={(e) => setFormData({...formData, complement: e.target.value})}
                    className="w-full p-4 bg-white border border-brand-border text-[11px] font-black tracking-widest outline-none focus:border-brand-rose"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B]">Bairro</label>
                <input 
                  type="text" 
                  value={formData.neighborhood}
                  className="w-full p-4 bg-brand-bg/50 border border-brand-border text-[11px] font-black tracking-widest outline-none"
                  readOnly
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B]">Cidade</label>
                  <input 
                    type="text" 
                    value={formData.city}
                    className="w-full p-4 bg-brand-bg/50 border border-brand-border text-[11px] font-black tracking-widest outline-none"
                    readOnly
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B]">UF</label>
                  <input 
                    type="text" 
                    value={formData.state}
                    className="w-full p-4 bg-brand-bg/50 border border-brand-border text-[11px] font-black tracking-widest text-center outline-none"
                    readOnly
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 space-y-10 border border-brand-border h-fit sticky top-32 shadow-2xl shadow-black/5">
          <div className="space-y-2">
            <h2 className="text-[11px] font-black text-brand-rose uppercase tracking-[0.3em]">Resumo do Pedido</h2>
            <div className="h-px bg-brand-border w-12" />
          </div>
          
          <div className="space-y-6">
            <div className="flex justify-between text-[11px] uppercase tracking-widest text-[#6B6B6B]">
              <span>Subtotal Peças</span>
              <span className="font-black text-brand-ink">R$ {total.toFixed(2)}</span>
            </div>
            
            <div className="flex justify-between text-[11px] uppercase tracking-widest text-[#6B6B6B] items-center">
              <span>Frete Correios</span>
              <AnimatePresence mode="wait">
                {shippingCost !== null ? (
                  <motion.span 
                    key="cost"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="font-black text-brand-rose"
                  >
                    R$ {shippingCost.toFixed(2)}
                  </motion.span>
                ) : (
                  <motion.span 
                    key="pending"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[9px] font-black text-gray-300"
                  >
                    AGUARDANDO CEP
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <div className="pt-8 border-t border-brand-border flex flex-col items-end gap-2">
              <span className="text-[#A0A0A0] text-[9px] uppercase tracking-[0.4em] font-black">Total do Pedido</span>
              <span className="text-brand-ink font-serif text-4xl italic">R$ {(total + (shippingCost || 0)).toFixed(2)}</span>
            </div>
          </div>

          <button 
            onClick={handleCheckout}
            className="w-full py-5 bg-black text-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-brand-rose transition-all flex items-center justify-center group shadow-xl shadow-black/10"
          >
            FINALIZAR PEDIDO
            <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
          
          <div className="space-y-4">
             <div className="flex items-center gap-3 text-[#25D366] justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
                <span className="text-[9px] font-black uppercase tracking-widest">Enviamos para todo Brasil</span>
             </div>
             <p className="text-[9px] text-gray-400 text-center uppercase tracking-widest leading-relaxed">
               O cálculo é baseado na sua região <br /> via integração automática.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}

