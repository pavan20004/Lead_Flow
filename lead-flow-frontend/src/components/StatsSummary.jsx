import React from 'react';
import { DollarSign, Layers, Users, Zap, CheckCircle2 } from 'lucide-react';

export default function StatsSummary({ leads, totalElements }) {
  const total = totalElements || 0;
  const newCount = leads.filter((l) => l.status === 'NEW').length;
  const inProgressCount = leads.filter((l) => l.status === 'IN_PROGRESS' || l.status === 'CONTACTED').length;
  const qualifiedCount = leads.filter((l) => l.status === 'QUALIFIED' || l.status === 'CONVERTED').length;
  const totalValue = leads.reduce((sum, l) => sum + (l.estimatedValue || 0), 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      <div className="glass-card p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-bold uppercase tracking-wider">Total Leads</span>
          <Layers className="w-4 h-4 text-indigo-400" />
        </div>
        <div className="text-2xl font-extrabold text-white mt-3">{total}</div>
      </div>

      <div className="glass-card p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-bold uppercase tracking-wider">New Inquiries</span>
          <Zap className="w-4 h-4 text-sky-400" />
        </div>
        <div className="text-2xl font-extrabold text-sky-400 mt-3">{newCount}</div>
      </div>

      <div className="glass-card p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-bold uppercase tracking-wider">In Progress</span>
          <Users className="w-4 h-4 text-amber-400" />
        </div>
        <div className="text-2xl font-extrabold text-amber-400 mt-3">{inProgressCount}</div>
      </div>

      <div className="glass-card p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-bold uppercase tracking-wider">Qualified</span>
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
        </div>
        <div className="text-2xl font-extrabold text-emerald-400 mt-3">{qualifiedCount}</div>
      </div>

      <div className="glass-card p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-xs font-bold uppercase tracking-wider">Est. Pipeline Value</span>
          <DollarSign className="w-4 h-4 text-purple-400" />
        </div>
        <div className="text-2xl font-extrabold text-purple-400 mt-3">
          ${totalValue.toLocaleString(undefined, { minimumFractionDigits: 0 })}
        </div>
      </div>
    </div>
  );
}
