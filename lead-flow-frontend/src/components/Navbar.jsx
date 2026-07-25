import React from 'react';
import { LogIn, LogOut, LayoutDashboard } from 'lucide-react';

export default function Navbar({ user, activeTab, setActiveTab, onLogout }) {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-6 py-3.5 shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left: Brand Logo & Navigation Links */}
        <div className="flex items-center gap-10">
          <div 
            onClick={() => setActiveTab('public')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-full bg-rose-600 text-white font-extrabold flex items-center justify-center text-sm shadow-md group-hover:bg-rose-700 transition">
              LF
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">
              leadflow
            </span>
          </div>

          {/* Public Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold">
            <button
              onClick={() => setActiveTab('products')}
              className={`transition ${
                activeTab === 'products'
                  ? 'text-blue-600 font-bold border-b-2 border-blue-600 pb-0.5'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Products
            </button>
            <button
              onClick={() => setActiveTab('public')}
              className={`transition ${
                activeTab === 'public'
                  ? 'text-blue-600 font-bold border-b-2 border-blue-600 pb-0.5'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Contact Sales
            </button>
            <button
              onClick={() => setActiveTab('why')}
              className={`transition ${
                activeTab === 'why'
                  ? 'text-blue-600 font-bold border-b-2 border-blue-600 pb-0.5'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Why LeadFlow
            </button>
          </nav>
        </div>

        {/* Right: Conditional Workspace / Auth */}
        <div className="flex items-center gap-4">

          {/* Render Sales Workspace ONLY for Logged In Users */}
          {user ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTab('workspace')}
                className={`px-4 py-2 text-xs font-bold rounded-full border transition flex items-center gap-1.5 ${
                  activeTab === 'workspace'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'border-slate-300 text-slate-700 hover:border-slate-400'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-sky-500" />
                Sales Workspace
              </button>

              <span className="text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
                {user.role === 'ROLE_ADMIN' ? '👑 Admin' : '👤 Member'}
              </span>

              <button
                onClick={onLogout}
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-slate-600 hover:text-rose-600 transition"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => setActiveTab('login')}
              className={`flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold rounded-full transition shadow-sm ${
                activeTab === 'login'
                  ? 'bg-slate-900 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
