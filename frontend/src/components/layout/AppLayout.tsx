import { useState } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Menu, X, LogOut, Home, FileText, BarChart3 } from 'lucide-react';

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/#/admin/login');
  };

  const menuItems = [
    { label: 'Dashboard', icon: Home, href: '/admin/dashboard' },
    { label: 'Encuestas', icon: FileText, href: '/admin/surveys' },
    { label: 'Analítica', icon: BarChart3, href: '/admin/analytics' },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-0'
        } bg-indigo-900 text-white transition-all duration-300 overflow-hidden flex flex-col`}
      >
        <div className="p-6 border-b border-indigo-800">
          <h1 className="text-xl font-bold">Panel Admin</h1>
          <p className="text-indigo-200 text-sm">Caracterización Territorial</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.href}
              onClick={() => navigate(item.href)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-800 transition text-left"
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-indigo-800 space-y-3">
          <div className="px-4 py-2">
            <p className="text-sm text-indigo-200">Conectado como:</p>
            <p className="font-semibold">{user?.email}</p>
            {user?.role && <p className="text-xs text-indigo-300 uppercase">{user.role}</p>}
          </div>

          <button
            onClick={() => navigate('/surveys')}
            className="w-full flex items-center gap-2 px-4 py-2 bg-indigo-700 hover:bg-indigo-600 rounded-lg transition text-sm"
          >
            <FileText className="w-4 h-4" />
            Ver Encuestas Públicas
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition text-sm"
          >
            <LogOut className="w-4 h-4" />
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            {sidebarOpen ? (
              <X className="w-6 h-6 text-gray-700" />
            ) : (
              <Menu className="w-6 h-6 text-gray-700" />
            )}
          </button>

          <div className="flex-1 ml-4">
            <p className="text-gray-600 text-sm">Bienvenido, {user?.full_name || 'Usuario'}</p>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
