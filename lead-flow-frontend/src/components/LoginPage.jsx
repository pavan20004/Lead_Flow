import React, { useState } from 'react';
import {
  Mail,
  Key,
  ArrowLeft,
  Zap,
  Layers,
  BarChart3,
  CheckCircle2,
  Lock,
  Sparkles,
  Eye,
  EyeOff
} from 'lucide-react';
import { apiFetch, setAuthSession } from '../api';

export default function LoginPage({ onLoginSuccess, onNavigateHome }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await apiFetch('/api/auth/login', 'POST', {
        email: email.trim().toLowerCase(),
        password: password.trim()
      });
      setAuthSession(res.token, res.user);
      onLoginSuccess(res.user);
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-slate-50 text-slate-800 font-sans">
      
      {/* LEFT SIDE BANNER (Visible on lg screens and up) */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-7/12 bg-slate-900 text-white relative flex-col justify-between p-12 overflow-hidden border-r border-slate-800">
        
        {/* Background Ambient Glows */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-rose-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[140px] pointer-events-none" />

        {/* Top Brand Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white font-extrabold flex items-center justify-center text-base shadow-lg shadow-rose-600/30">
            LF
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">
            leadflow <span className="text-xs text-rose-400 font-extrabold uppercase ml-1">CRM</span>
          </span>
        </div>

        {/* Middle Value Proposition & Banner Content */}
        <div className="relative z-10 space-y-8 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-rose-400 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
            <span>Unified Revenue Workspace</span>
          </div>

          <h1 className="text-4xl xl:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
            Accelerate deals & eliminate sales friction.
          </h1>

          <p className="text-slate-300 text-base font-medium leading-relaxed">
            Welcome to the internal LeadFlow workspace. Access your assigned lead records, pipeline Kanban stages, and activity audit trails.
          </p>

          {/* Feature Pillars */}
          <div className="space-y-4 pt-2">
            {[
              { icon: Zap, title: 'Automated Instant Lead Routing', text: 'Leads assigned to sales reps in under 500ms.' },
              { icon: Layers, title: '360° Immutable Audit Logs', text: 'Track every status transition and note timeline.' },
              { icon: Lock, title: 'Enterprise Role Security', text: 'Strict Member vs Admin access permissions.' }
            ].map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div key={idx} className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-800/50 border border-slate-800 backdrop-blur hover-lift transition">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-rose-500 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-md">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{item.title}</h4>
                    <p className="text-[11px] text-slate-400 font-medium">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Metric Footer Badge */}
        <div className="relative z-10 pt-6 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-medium">
          <span>Trusted by 500+ revenue organizations</span>
          <span className="flex items-center gap-1 text-emerald-400 font-bold">
            <CheckCircle2 className="w-4 h-4" /> 99.9% Uptime
          </span>
        </div>

      </div>

      {/* RIGHT SIDE LOGIN FORM */}
      <div className="w-full lg:w-1/2 xl:w-5/12 flex flex-col justify-center items-center p-6 sm:p-12 relative">
        
        {/* Back Link */}
        <div className="w-full max-w-md mb-6">
          <button
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-900 transition px-3 py-1.5 rounded-full hover:bg-slate-100"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to main site
          </button>
        </div>

        {/* Login Form Card */}
        <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-md p-8 sm:p-10 shadow-2xl shadow-slate-200/70">
          
          <div className="text-left mb-8 space-y-2">
            <span className="text-rose-600 font-bold text-xs uppercase tracking-widest block">
              Sales Portal Login
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Sign in to your account
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm font-medium">
              Enter your credentials to access your sales workspace.
            </p>
          </div>

          {error && (
            <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-2xl mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@leadflow.com"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Password *
              </label>
              <div className="relative">
                <Key className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-6 bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-700 hover:to-indigo-700 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-lg shadow-rose-600/20 transition transform active:scale-[0.99] mt-2"
            >
              {loading ? 'Authenticating...' : 'Sign In to Workspace'}
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
