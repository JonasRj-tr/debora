import React, { useState, useEffect } from 'react';
import { onSnapshot, collection, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Plus, Pencil, Trash2, Tag, Loader2, ListTree } from 'lucide-react';

export default function AdminCategories() {
  const [categories, setCategories] = useState<any[]>([]);
  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [newCat, setNewCat] = useState('');
  const [newSub, setNewSub] = useState({ name: '', categoryId: '' });

  useEffect(() => {
    const qCategories = collection(db, 'categories');
    const qSubcategories = collection(db, 'subcategories');

    const unsubCategories = onSnapshot(qCategories, (snap) => {
      setCategories(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setLoading(false);
    });

    const unsubSubcategories = onSnapshot(qSubcategories, (snap) => {
      setSubcategories(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => {
      unsubCategories();
      unsubSubcategories();
    };
  }, []);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCat.trim()) return;
    await addDoc(collection(db, 'categories'), { name: newCat });
    setNewCat('');
  };

  const handleAddSubcategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSub.name.trim() || !newSub.categoryId) return;
    await addDoc(collection(db, 'subcategories'), { name: newSub.name, categoryId: newSub.categoryId });
    setNewSub({ name: '', categoryId: '' });
  };

  const handleDeleteCategory = async (id: string) => {
    if (confirm("Ao excluir a categoria, as subcategorias NÃO serão excluídas automaticamente, mas perderão o vínculo. Deseja continuar?")) {
      await deleteDoc(doc(db, 'categories', id));
    }
  };

  const handleDeleteSubcategory = async (id: string) => {
    if (confirm("Deseja remover esta subcategoria?")) {
      await deleteDoc(doc(db, 'subcategories', id));
    }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="animate-spin text-rose-600 w-10 h-10" /></div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Categories */}
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <Tag className="w-6 h-6 text-rose-600" /> Categorias
          </h2>
          <p className="text-sm text-gray-500">Principais divisões da loja.</p>
        </div>

        <form onSubmit={handleAddCategory} className="flex gap-2">
          <input 
            type="text" 
            placeholder="Nova Categoria (ex: Brincos)" 
            value={newCat}
            onChange={e => setNewCat(e.target.value)}
            className="flex-grow px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-rose-200 outline-none transition-all"
          />
          <button type="submit" className="bg-gray-900 text-white px-6 py-3 rounded-xl hover:bg-rose-600 transition-all font-bold">
            <Plus className="w-5 h-5" />
          </button>
        </form>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <ul className="divide-y divide-gray-50">
            {categories.map(cat => (
              <li key={cat.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <span className="font-medium text-gray-900">{cat.name}</span>
                <button onClick={() => handleDeleteCategory(cat.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Subcategories */}
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <ListTree className="w-6 h-6 text-rose-600" /> Subcategorias
          </h2>
          <p className="text-sm text-gray-500">Refinamento das categorias principais.</p>
        </div>

        <form onSubmit={handleAddSubcategory} className="space-y-2">
          <div className="flex gap-2">
            <select 
              value={newSub.categoryId}
              onChange={e => setNewSub({...newSub, categoryId: e.target.value})}
              className="w-1/3 px-3 py-3 bg-white border border-gray-200 rounded-xl outline-none"
            >
              <option value="">Cat...</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input 
              type="text" 
              placeholder="Ex: Argolas" 
              value={newSub.name}
              onChange={e => setNewSub({...newSub, name: e.target.value})}
              className="flex-grow px-4 py-3 bg-white border border-gray-200 rounded-xl outline-none"
            />
            <button type="submit" className="bg-gray-900 text-white px-6 py-3 rounded-xl hover:bg-rose-600 transition-all font-bold">
              <Plus className="w-5 h-5" />
            </button>
          </div>
        </form>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <ul className="divide-y divide-gray-50">
            {subcategories.map(sub => (
              <li key={sub.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div>
                  <span className="font-medium text-gray-900">{sub.name}</span>
                  <span className="text-[10px] uppercase tracking-widest text-gray-400 ml-2">
                    em {categories.find(c => c.id === sub.categoryId)?.name || 'Sem Pai'}
                  </span>
                </div>
                <button onClick={() => handleDeleteSubcategory(sub.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
