import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { LogIn, Lock, Mail } from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/admin');
    } catch (err: any) {
      setError('Credenciais inválidas ou acesso negado.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-bg px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white border border-brand-border p-12 shadow-2xl shadow-black/5"
      >
        <div className="text-center mb-12 space-y-2">
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-rose block">Acesso Privado</span>
          <h2 className="text-5xl font-serif italic text-brand-ink">Login</h2>
          <div className="h-px w-12 bg-brand-rose mx-auto mt-4" />
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          {error && (
            <div className="bg-[#FDF2F2] text-[#A64444] text-[10px] font-black uppercase tracking-widest px-4 py-3 border border-[#FADEDE] italic text-center">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#6B6B6B] pl-1">E-mail Administrativo</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-rose/50 w-4 h-4" />
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-brand-bg border border-brand-border text-[12px] font-bold tracking-widest focus:ring-0 focus:border-brand-rose outline-none transition-all placeholder:text-gray-300"
                placeholder="EX: ADMIN@DEBORASEMIS.COM"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#6B6B6B] pl-1">Chave de Acesso</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-rose/50 w-4 h-4" />
              <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-brand-bg border border-brand-border text-[12px] font-bold tracking-widest focus:ring-0 focus:border-brand-rose outline-none transition-all placeholder:text-gray-300"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-5 bg-brand-ink text-white text-[10px] font-black uppercase tracking-[0.3em] hover:bg-brand-rose transition-all flex items-center justify-center group disabled:opacity-50"
          >
            {loading ? 'AUTENTICANDO...' : 'ENTRAR NO PAINEL'}
            <LogIn className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-12 text-center">
          <p className="text-[9px] text-gray-400 uppercase tracking-widest leading-loose">
            Deborah Joias &copy; 2024 <br /> Sistema de Gestão de Catálogo
          </p>
        </div>
      </motion.div>
    </div>
  );
}
