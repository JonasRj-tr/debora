import { Navigate, Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Tag, Package, Settings, LogOut, ExternalLink } from 'lucide-react';
import { signOut } from 'firebase/auth';
import { auth } from '../../lib/firebase';

export default function AdminDashboard() {
  const { user, isAdmin, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (loading) return <div>Carregando...</div>;
  if (!user || !isAdmin) return <Navigate to="/admin/login" />;

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/');
  };

  const navItems = [
    { label: 'Produtos', icon: Package, path: '/admin/produtos' },
    { label: 'Categorias', icon: Tag, path: '/admin/categorias' },
    { label: 'Configurações', icon: Settings, path: '/admin/config' },
  ];

  return (
    <div className="min-h-screen bg-brand-bg flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-brand-border flex flex-col h-screen sticky top-0 overflow-hidden">
        <div className="p-10 border-b border-brand-border">
          <Link to="/" className="flex flex-col leading-tight">
            <span className="text-xl font-serif tracking-[0.2em] font-light uppercase text-brand-rose block">Deborah</span>
            <span className="text-[9px] tracking-[0.3em] font-black uppercase text-brand-ink">Joias Gestor</span>
          </Link>
        </div>

        <nav className="flex-grow p-6 space-y-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (location.pathname === '/admin' && item.path === '/admin/produtos');
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex items-center gap-4 px-6 py-4 text-[10px] uppercase font-black tracking-widest transition-all ${isActive ? 'bg-brand-rose text-white shadow-xl shadow-brand-rose/20' : 'text-[#6B6B6B] hover:text-brand-rose hover:bg-brand-bg'}`}
              >
                <item.icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-brand-rose'}`} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 space-y-2">
          <Link to="/" className="flex items-center gap-4 px-6 py-4 text-[10px] uppercase font-black tracking-widest text-[#6B6B6B] hover:bg-brand-bg transition-colors">
            <ExternalLink className="w-4 h-4 text-brand-rose" />
            Visualizar Site
          </Link>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-6 py-4 text-[10px] uppercase font-black tracking-widest text-[#A64444] hover:bg-[#FDF2F2] transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Encerrar Sessão
          </button>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-grow p-12 overflow-y-auto bg-brand-bg">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
