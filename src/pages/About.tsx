import React from 'react';
import { motion } from 'motion/react';
import { Gem, Heart, Star, Sparkles, ShieldCheck, MessageCircle } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-brand-bg min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-brand-ink">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1573408302185-9127fe5a5100?auto=format&fit=crop&q=80&w=2000" 
            alt="Joalheria Artesanal" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 text-center space-y-6 px-4">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand-rose text-[10px] font-black uppercase tracking-[0.5em] block"
          >
            Nossa Essência
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-serif italic text-white"
          >
            Deborah Joias
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.2 }}
            className="h-px w-24 bg-brand-rose mx-auto"
          />
        </div>
      </section>

      {/* Brand Narrative */}
      <section className="py-24 max-w-4xl mx-auto px-6 text-center space-y-12">
        <div className="space-y-6">
          <h2 className="text-3xl font-serif text-brand-ink leading-tight">
            Elegância, autoestima e exclusividade em <span className="italic">cada detalhe.</span>
          </h2>
          <p className="text-[#6B6B6B] leading-loose text-lg font-light">
            Especializada em acessórios femininos de alto padrão, a Deborah Joias nasceu para mulheres que valorizam o estilo e a sofisticação tanto no dia a dia quanto em ocasiões inesquecíveis. Nossa curadoria foca em peças modernas, delicadas e, acima de tudo, <span className="text-brand-rose font-bold">personalizadas</span>.
          </p>
        </div>
      </section>

      {/* Materials & Quality */}
      <section className="bg-white border-y border-brand-border py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <div className="space-y-2">
              <span className="text-brand-rose text-[10px] font-black uppercase tracking-[0.3em]">Qualidade Premium</span>
              <h3 className="text-4xl font-serif text-brand-ink italic">Compromisso com o Brilho</h3>
            </div>
            <p className="text-[#6B6B6B] leading-relaxed">
              Trabalhamos com materiais nobres que garantem a aparência de joia real com a acessibilidade que você merece. Nossas peças recebem tratamentos rigorosos de acabamento fino.
            </p>
            <div className="grid grid-cols-2 gap-6 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-bg flex items-center justify-center rounded-full text-brand-rose">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-ink">Banho Ouro 18k</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-bg flex items-center justify-center rounded-full text-brand-rose">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-ink">Prata 925</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-bg flex items-center justify-center rounded-full text-brand-rose">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-ink">Ródio Branco/Negro</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-bg flex items-center justify-center rounded-full text-brand-rose">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-ink">Zircônias Finas</span>
              </div>
            </div>
          </div>
          <div className="relative aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1584302174644-02d5f2d40954?auto=format&fit=crop&q=80&w=1000" 
              alt="Detalhe de Joia" 
              className="w-full h-full object-cover shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -left-10 bg-brand-rose text-white p-10 hidden lg:block">
              <Sparkles className="w-8 h-8 mb-4" />
              <p className="text-sm font-serif italic italic leading-relaxed">
                "Beleza que transforma a autoestima."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Differentials - Grid */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl font-serif text-brand-ink">Por que escolher a Deborah?</h2>
          <div className="h-px w-20 bg-brand-rose mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="p-10 bg-white border border-brand-border text-center space-y-6 hover:shadow-xl transition-shadow">
            <Gem className="w-10 h-10 text-brand-rose mx-auto" />
            <h4 className="text-[12px] font-black uppercase tracking-widest text-brand-ink">Personalização Única</h4>
            <p className="text-[11px] text-[#6B6B6B] leading-loose">Colares com nomes, iniciais e símbolos que contam a sua própria história com exclusividade.</p>
          </div>

          <div className="p-10 bg-white border border-brand-border text-center space-y-6 hover:shadow-xl transition-shadow">
            <Heart className="w-10 h-10 text-brand-rose mx-auto" />
            <h4 className="text-[12px] font-black uppercase tracking-widest text-brand-ink">Presentes Memoráveis</h4>
            <p className="text-[11px] text-[#6B6B6B] leading-loose">A opção ideal para surpreender quem você ama com uma peça que carrega significado eterno.</p>
          </div>

          <div className="p-10 bg-white border border-brand-border text-center space-y-6 hover:shadow-xl transition-shadow">
            <MessageCircle className="w-10 h-10 text-brand-rose mx-auto" />
            <h4 className="text-[12px] font-black uppercase tracking-widest text-brand-ink">Atendimento Direto</h4>
            <p className="text-[11px] text-[#6B6B6B] leading-loose">Suporte via WhatsApp rápido e humano, do fechamento do pedido até a entrega final.</p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-brand-rose py-20 text-center px-6">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="text-3xl md:text-5xl font-serif italic text-white leading-tight">Pronta para brilhar de forma única?</h2>
          <p className="text-white/80 text-[10px] font-bold uppercase tracking-[0.3em]">Explore nosso catálogo e encontre sua peça personalizada.</p>
          <button className="px-12 py-5 bg-white text-brand-rose font-black uppercase tracking-[0.3em] text-[10px] hover:bg-brand-ink hover:text-white transition-all shadow-2xl">
            Ver Catálogo Completo
          </button>
        </div>
      </section>

      {/* Reseller Info */}
      <section className="py-24 text-center px-6 bg-white border-t border-brand-border">
        <div className="max-w-3xl mx-auto space-y-6">
          <Star className="w-12 h-12 text-brand-rose mx-auto mb-4" />
          <h3 className="text-2xl font-serif text-brand-ink">Oportunidade de Revenda</h3>
          <p className="text-sm text-[#6B6B6B] leading-relaxed">
            Interessada em levar a elegância da Deborah Joias para mais mulheres? <br />
            Oferecemos condições especiais para revenda e consignado. Entre em contato e faça parte do nosso time de sucesso.
          </p>
        </div>
      </section>
    </div>
  );
}
