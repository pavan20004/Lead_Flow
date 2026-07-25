import React from 'react';
import { Settings, User, Shield, Mail, Lock, CheckCircle2 } from 'lucide-react';

export default function SettingsPage({ currentUser }) {
  return (
    <div className="space-y-6 max-w-4xl">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <Settings className="w-5 h-5 text-blue-600" />
          Account & Platform Settings
        </h2>
        <p className="text-xs text-slate-500 font-medium mt-0.5">
          View your authenticated session details and security configuration.
        </p>
      </div>

      {/* Account Info Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
          <User className="w-4 h-4 text-blue-600" />
          Profile Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div>
            <label className="block text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-1">
              Full Name
            </label>
            <div className="p-3 bg-slate-50 rounded-xl font-bold text-slate-900 border border-slate-100">
              {currentUser?.name || 'N/A'}
            </div>
          </div>

          <div>
            <label className="block text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-1">
              Email Address
            </label>
            <div className="p-3 bg-slate-50 rounded-xl font-bold text-slate-900 border border-slate-100">
              {currentUser?.email || 'N/A'}
            </div>
          </div>

          <div>
            <label className="block text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-1">
              System Role
            </label>
            <div className="p-3 bg-slate-50 rounded-xl font-bold text-slate-900 border border-slate-100 flex items-center gap-2">
              <Shield className="w-4 h-4 text-purple-600" />
              {currentUser?.role === 'ROLE_ADMIN' ? '👑 System Administrator (ROLE_ADMIN)' : '👤 Sales Member (ROLE_MEMBER)'}
            </div>
          </div>

          <div>
            <label className="block text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-1">
              Authentication Method
            </label>
            <div className="p-3 bg-slate-50 rounded-xl font-bold text-slate-900 border border-slate-100 flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-600" />
              Stateless JWT Token
            </div>
          </div>
        </div>
      </div>

      {/* System Status Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          System & Security Status
        </h3>

        <div className="space-y-3 text-xs text-slate-600 font-medium">
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span>Server-side Permission Enforcement (RBAC)</span>
            <span className="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 text-[10px]">
              Active
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span>Database Audit Trail Logging</span>
            <span className="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 text-[10px]">
              Active
            </span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
            <span>REST API Rate Limiting & Auth Filter</span>
            <span className="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 text-[10px]">
              Active
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}
