import { useState } from 'react';
import { LogOut, User, Menu, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

export function Topbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [layoutDropdownOpen, setLayoutDropdownOpen] = useState(false);

  const layoutOptions = [
    { id: 'admin', label: 'Admin', path: '/admin' },
    { id: 'customer', label: 'Customer', path: '/customer' },
    { id: 'vendor', label: 'Vendor', path: '/vendor' },
  ];

  const activeLayout = layoutOptions.find((o) => location.pathname.startsWith(o.path))?.id || 'admin';

  return (
    <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3 flex items-center justify-between">
      {/* Hamburger menu for mobile */}
      {onMenuClick && (
        <button
          className="md:hidden mr-2 p-2 rounded hover:bg-slate-100 focus:outline-none"
          onClick={onMenuClick}
          aria-label="Open sidebar menu"
        >
          <Menu className="w-6 h-6 text-slate-700" />
        </button>
      )}

      {/* Logo or left space */}
      <div className="flex-1" />

      {/* Layout switcher + User Info + Logout */}
      <div className="flex items-center gap-4 sm:gap-6">
        {/* Layout switcher - dropdown menu */}
        <div className="relative">
          <button
            onClick={() => setLayoutDropdownOpen((s) => !s)}
            className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <span className="font-medium">Layout:</span>
            <span className="font-semibold text-slate-900">{layoutOptions.find((o) => o.id === activeLayout)?.label}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${layoutDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {layoutDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-50">
              <div className="p-1">
                {layoutOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      navigate(opt.path);
                      setLayoutDropdownOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-left transition-colors ${
                      activeLayout === opt.id
                        ? 'bg-slate-800 text-white font-medium'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`w-2 h-2 rounded-full ${activeLayout === opt.id ? 'bg-white' : 'bg-slate-400'}`} />
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
        {/* User Info */}
        <div className="hidden sm:flex items-center gap-2 text-slate-700">
          <User className="w-5 h-5" />
          <span className="font-medium truncate max-w-[100px] sm:max-w-none">{user?.name}</span>
          <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-full uppercase font-semibold">
            {user?.role}
          </span>
        </div>

        {/* Mobile user icon (instead of full name) */}
        <div className="flex sm:hidden items-center justify-center p-2 bg-slate-100 rounded-full">
          <User className="w-4 h-4 text-slate-600" />
        </div>

        {/* Logout Button */}
        <button
          onClick={() => {
            logout();
            navigate('/', { replace: true });
          }}
          className="flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </div>
  </div>
  );
}
