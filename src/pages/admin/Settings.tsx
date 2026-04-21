import React, { useState, useEffect } from 'react';
import { onSnapshot, doc, setDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Save, Instagram, Facebook, MessageCircle, Link as LinkIcon, Loader2 } from 'lucide-react';

export default function AdminSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    whatsappNumber: '',
    instagramUrl: '',
    facebookUrl: '',
    logoUrl: ''
  });

  useEffect(() => {
    const docRef = doc(db, 'settings', 'global');
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setSettings(docSnap.data() as any);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'settings', 'global'), settings);
      alert("Configurações salvas com sucesso!");
    } catch (err) {
      alert("Erro ao salvar.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="animate-spin text-brand-rose w-10 h-10" /></div>;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-2">
        <h2 className="text-3xl font-serif italic text-brand-ink">Configurações Gerais</h2>
        <div className="h-1 w-12 bg-brand-rose" />
      </div>

      <div className="bg-white border border-brand-border p-10 shadow-sm">
        <form onSubmit={handleSave} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Contact */}
            <div className="space-y-6">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-rose border-b border-brand-border pb-2">Contato & Vendas</h3>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B] flex items-center">
                  <MessageCircle className="w-4 h-4 mr-2 text-green-500" /> WhatsApp (recebimento de pedidos)
                </label>
                <input 
                  type="text" 
                  placeholder="Ex: 5511999999999" 
                  value={settings.whatsappNumber}
                  onChange={e => setSettings({...settings, whatsappNumber: e.target.value})}
                  className="w-full px-5 py-4 bg-brand-bg border border-brand-border text-[12px] font-bold tracking-widest focus:ring-0 focus:border-brand-rose outline-none uppercase transition-all"
                />
                <p className="text-[9px] text-gray-400 uppercase tracking-widest pl-2">Inclua o 55 + DDD + Número</p>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B] flex items-center">
                  <LinkIcon className="w-4 h-4 mr-2 text-brand-rose" /> Logo da Loja (URL externa)
                </label>
                <input 
                  type="url" 
                  placeholder="https://..." 
                  value={settings.logoUrl}
                  onChange={e => setSettings({...settings, logoUrl: e.target.value})}
                  className="w-full px-5 py-4 bg-brand-bg border border-brand-border text-[12px] font-bold tracking-widest focus:ring-0 focus:border-brand-rose outline-none transition-all"
                />
              </div>
            </div>

            {/* Social */}
            <div className="space-y-6">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-brand-rose border-b border-brand-border pb-2">Redes Sociais</h3>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B] flex items-center">
                  <Instagram className="w-4 h-4 mr-2 text-brand-rose" /> Instagram URL
                </label>
                <input 
                  type="url" 
                  placeholder="https://instagram.com/..." 
                  value={settings.instagramUrl}
                  onChange={e => setSettings({...settings, instagramUrl: e.target.value})}
                  className="w-full px-5 py-4 bg-brand-bg border border-brand-border text-[12px] font-bold tracking-widest focus:ring-0 focus:border-brand-rose outline-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#6B6B6B] flex items-center">
                  <Facebook className="w-4 h-4 mr-2 text-[#1877F2]" /> Facebook URL
                </label>
                <input 
                  type="url" 
                  placeholder="https://facebook.com/..." 
                  value={settings.facebookUrl}
                  onChange={e => setSettings({...settings, facebookUrl: e.target.value})}
                  className="w-full px-5 py-4 bg-brand-bg border border-brand-border text-[12px] font-bold tracking-widest focus:ring-0 focus:border-brand-rose outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-brand-border flex justify-end">
            <button 
              type="submit" 
              disabled={saving}
              className="bg-brand-ink text-white px-12 py-5 text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-2 hover:bg-brand-rose transition-all disabled:opacity-50"
            >
              {saving ? <Loader2 className="animate-spin w-4 h-4" /> : <Save className="w-4 h-4" />}
              Salvar Configurações
            </button>
          </div>
        </form>
      </div>

      {settings.logoUrl && (
        <div className="bg-white border border-brand-border p-10 flex flex-col items-center">
          <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-[#6B6B6B] mb-8">Prévia da Logomarca</h3>
          <div className="p-8 bg-brand-bg border border-brand-border rounded-lg">
            <img src={settings.logoUrl} alt="Logo Preview" className="h-32 object-contain" referrerPolicy="no-referrer" />
          </div>
        </div>
      )}
    </div>
  );
}
