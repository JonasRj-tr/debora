import React, { useState, useEffect } from 'react';
import { onSnapshot, collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, query, orderBy } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Plus, Pencil, Trash2, X, Image as ImageIcon, ExternalLink, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AdminProducts() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
    categoryId: '',
    subcategoryId: '',
    addons: [] as { name: string, price: number }[]
  });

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      ...formData,
      price: parseFloat(formData.price),
      updatedAt: serverTimestamp()
    };

    try {
      if (editingId) {
        await updateDoc(doc(db, 'products', editingId), data);
      } else {
        await addDoc(collection(db, 'products'), { ...data, createdAt: serverTimestamp() });
      }
      setIsModalOpen(false);
      resetForm();
    } catch (err) {
      alert("Erro ao salvar produto. Verifique sua conexão e permissões.");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Deseja realmente remover este produto?")) {
      await deleteDoc(doc(db, 'products', id));
    }
  };

  const handleEdit = (product: any) => {
    setEditingId(product.id);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      imageUrl: product.imageUrl,
      categoryId: product.categoryId,
      subcategoryId: product.subcategoryId || '',
      addons: product.addons || []
    });
    setIsModalOpen(true);
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({ name: '', description: '', price: '', imageUrl: '', categoryId: '', subcategoryId: '', addons: [] });
  };

  const addAddon = () => {
    setFormData({ ...formData, addons: [...formData.addons, { name: '', price: 0 }] });
  };

  const removeAddon = (index: number) => {
    const newAddons = [...formData.addons];
    newAddons.splice(index, 1);
    setFormData({ ...formData, addons: newAddons });
  };

  const updateAddon = (index: number, field: 'name' | 'price', value: string) => {
    const newAddons = [...formData.addons];
    if (field === 'price') {
      newAddons[index].price = parseFloat(value) || 0;
    } else {
      newAddons[index].name = value;
    }
    setFormData({ ...formData, addons: newAddons });
  };

  const filteredSubcategories = subcategories.filter(s => s.categoryId === formData.categoryId);

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="animate-spin text-rose-600 w-10 h-10" /></div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Produtos</h2>
          <p className="text-sm text-gray-500">Gerencie o estoque e catálogo da sua loja.</p>
        </div>
        <button 
          onClick={() => { resetForm(); setIsModalOpen(true); }}
          className="bg-rose-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-rose-700 transition-all flex items-center gap-2 shadow-lg shadow-rose-200"
        >
          <Plus className="w-5 h-5" /> Adicionar Produto
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 uppercase tracking-widest text-[10px] font-black text-gray-400">
              <th className="px-6 py-4">Foto</th>
              <th className="px-6 py-4">Produto</th>
              <th className="px-6 py-4">Categoria</th>
              <th className="px-6 py-4">Preço</th>
              <th className="px-6 py-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="w-12 h-16 rounded-lg bg-gray-100 overflow-hidden">
                    <img src={p.imageUrl} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">{p.name}</td>
                <td className="px-6 py-4 text-gray-500 text-sm">
                  {categories.find(c => c.id === p.categoryId)?.name || 'Sem categoria'}
                </td>
                <td className="px-6 py-4 font-bold text-rose-600">R$ {p.price.toFixed(2)}</td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button onClick={() => handleEdit(p)} className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100]" 
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, y: 100, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 100, scale: 0.9 }}
              className="fixed inset-x-4 top-10 bottom-10 md:inset-auto md:left-1/2 md:-translate-x-1/2 md:w-[600px] bg-white rounded-3xl shadow-2xl z-[101] overflow-hidden flex flex-col"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h3 className="font-bold text-gray-900">{editingId ? 'Editar Produto' : 'Novo Produto'}</h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-200 rounded-full transition-colors"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 overflow-y-auto flex-grow space-y-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Nome do Produto</label>
                  <input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-200 rounded-xl transition-all" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Preço (R$)</label>
                    <input required type="number" step="0.01" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full px-4 py-3 bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-200 rounded-xl transition-all" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Categoria</label>
                    <select required value={formData.categoryId} onChange={e => setFormData({...formData, categoryId: e.target.value, subcategoryId: ''})} className="w-full px-4 py-3 bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-200 rounded-xl transition-all appearance-none">
                      <option value="">Selecione...</option>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Subcategoria (Opcional)</label>
                  <select value={formData.subcategoryId} onChange={e => setFormData({...formData, subcategoryId: e.target.value})} className="w-full px-4 py-3 bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-200 rounded-xl transition-all appearance-none" disabled={!formData.categoryId}>
                    <option value="">Nenhuma</option>
                    {filteredSubcategories.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">URL da Imagem (Externa)</label>
                  <div className="flex gap-2">
                    <input required type="url" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="flex-grow px-4 py-3 bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-200 rounded-xl transition-all" placeholder="https://..." />
                    {formData.imageUrl && (
                      <a href={formData.imageUrl} target="_blank" rel="noreferrer" className="p-3 bg-gray-100 rounded-xl hover:bg-gray-200"><ExternalLink className="w-5 h-5 text-gray-500" /></a>
                    )}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Descrição Detalhada</label>
                  <textarea rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-200 rounded-xl transition-all" />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Complementos / Adicionais</label>
                    <button type="button" onClick={addAddon} className="text-[9px] font-black uppercase tracking-widest text-rose-600 hover:underline">+ Adicionar Opção</button>
                  </div>
                  <div className="space-y-3">
                    {formData.addons.map((addon, index) => (
                      <div key={index} className="flex gap-2 items-center animate-in fade-in slide-in-from-left-2 duration-300">
                        <input 
                          placeholder="Nome (Ex: Pingente Letra)" 
                          value={addon.name} 
                          onChange={e => updateAddon(index, 'name', e.target.value)}
                          className="flex-[2] px-4 py-3 bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-200 rounded-xl transition-all text-xs"
                        />
                        <input 
                          type="number"
                          step="0.01"
                          placeholder="R$" 
                          value={addon.price || ''} 
                          onChange={e => updateAddon(index, 'price', e.target.value)}
                          className="flex-1 px-4 py-3 bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-rose-200 rounded-xl transition-all text-xs font-bold"
                        />
                        <button type="button" onClick={() => removeAddon(index)} className="p-3 text-gray-400 hover:text-red-500 bg-gray-100 rounded-xl">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    {formData.addons.length === 0 && (
                      <p className="text-[9px] text-gray-400 italic text-center py-4 border-2 border-dashed border-gray-100 rounded-xl">Nenhum complemento configurado.</p>
                    )}
                  </div>
                </div>

                <div className="pt-6 flex gap-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-grow py-4 bg-gray-100 text-gray-600 font-bold rounded-2xl hover:bg-gray-200 transition-all">Cancelar</button>
                  <button type="submit" className="flex-grow py-4 bg-rose-600 text-white font-bold rounded-2xl hover:bg-rose-700 transition-all shadow-lg shadow-rose-100">Salvar Produto</button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
