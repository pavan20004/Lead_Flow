import React from 'react';
import {
  LayoutDashboard,
  Users,
  Kanban,
  UserCheck,
  Activity,
  Settings,
  LogOut,
  X
} from 'lucide-react';

export default function Sidebar({ user, currentRoute, onNavigate, onLogout, isOpen, onCloseMobile }) {
  const isAdmin = user?.role === 'ROLE_ADMIN';

  const menuItems = isAdmin
    ? [
        { id: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: '/admin/leads', label: 'Leads', icon: Users },
        { id: '/admin/pipeline', label: 'Pipeline', icon: Kanban },
        { id: '/admin/team', label: 'Team Members', icon: UserCheck },
        { id: '/admin/activities', label: 'Activities', icon: Activity },
        { id: '/admin/settings', label: 'Settings', icon: Settings },
      ]
    : [
        { id: '/member/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: '/member/leads', label: 'My Leads', icon: Users },
        { id: '/member/pipeline', label: 'Pipeline', icon: Kanban },
        { id: '/member/activities', label: 'Activities', icon: Activity },
        { id: '/member/settings', label: 'Settings', icon: Settings },
      ];

  return (
    <>
      {/* Backdrop for Mobile */}
      {isOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 bg-slate-900 text-slate-300 flex flex-col border-r border-slate-800 transition-transform duration-300 transform lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-6 flex items-center justify-between border-b border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-rose-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md">
              LF
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              leadflow <span className="text-xs text-rose-500 font-extrabold uppercase ml-1">CRM</span>
            </span>
          </div>

          <button
            onClick={onCloseMobile}
            className="p-1 text-slate-400 hover:text-white lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Quick Info */}
        <div className="p-4 mx-4 mt-4 rounded-2xl bg-slate-800/60 border border-slate-700/50 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold flex items-center justify-center text-xs shadow">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xs font-bold text-white truncate">{user?.name || 'User'}</h4>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block truncate">
              {isAdmin ? '👑 Admin' : '👤 Sales Member'}
            </span>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentRoute === item.id || (
              (currentRoute.includes('/leads') && item.id.includes('/leads')) ||
              (currentRoute.includes('/dashboard') && item.id.includes('/dashboard'))
            );

            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  if (onCloseMobile) onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'text-slate-400 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Logout Action */}
        <div className="p-4 border-t border-slate-800/80">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
