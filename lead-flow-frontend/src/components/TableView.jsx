import React from 'react';
import { Eye, User } from 'lucide-react';

const STATUS_BADGES = {
  NEW: 'bg-sky-500/10 text-sky-400 border-sky-500/30',
  CONTACTED: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
  IN_PROGRESS: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  QUALIFIED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
  UNQUALIFIED: 'bg-slate-500/10 text-slate-400 border-slate-500/30',
  CONVERTED: 'bg-green-500/20 text-green-300 border-green-500/40',
  LOST: 'bg-rose-500/10 text-rose-400 border-rose-500/30'
};

export default function TableView({ leads, onSelectLead }) {
  if (leads.length === 0) {
    return (
      <div className="glass-card p-12 text-center text-slate-500 font-medium">
        No matching leads found.
      </div>
    );
  }

  return (
    <div className="glass-card overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-900/60 text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-white/10">
          <tr>
            <th className="p-4">Lead Title</th>
            <th className="p-4">Contact</th>
            <th className="p-4">Company</th>
            <th className="p-4">Est. Value</th>
            <th className="p-4">Status</th>
            <th className="p-4">Assigned To</th>
            <th className="p-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/5">
          {leads.map((l) => (
            <tr key={l.id} className="hover:bg-slate-800/40 transition">
              <td className="p-4 font-bold text-white max-w-xs truncate">
                {l.title}
              </td>
              <td className="p-4">
                <div className="font-semibold text-slate-200">{l.contactName}</div>
                <div className="text-xs text-slate-400">{l.contactEmail}</div>
              </td>
              <td className="p-4 font-medium text-sky-400">
                {l.company || '-'}
              </td>
              <td className="p-4 font-bold text-emerald-400">
                {l.estimatedValue ? `$${Number(l.estimatedValue).toLocaleString()}` : '-'}
              </td>
              <td className="p-4">
                <span className={`px-2.5 py-1 text-xs font-bold rounded-full border ${STATUS_BADGES[l.status] || ''}`}>
                  {l.status}
                </span>
              </td>
              <td className="p-4 text-slate-300">
                {l.assignedTo ? (
                  <div className="flex items-center gap-1.5 text-xs font-medium">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    {l.assignedTo.name}
                  </div>
                ) : (
                  <span className="text-xs text-slate-500">Unassigned</span>
                )}
              </td>
              <td className="p-4 text-right">
                <button
                  onClick={() => onSelectLead(l.id)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold rounded-lg transition inline-flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5 text-indigo-400" />
                  Details
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
