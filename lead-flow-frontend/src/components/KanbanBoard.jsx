import React from 'react';
import { User, DollarSign } from 'lucide-react';

const STAGES = [
  { key: 'NEW', label: 'New Inquiries', color: 'border-sky-500/50 text-sky-400 bg-sky-500/10' },
  { key: 'CONTACTED', label: 'Contacted', color: 'border-purple-500/50 text-purple-400 bg-purple-500/10' },
  { key: 'IN_PROGRESS', label: 'In Progress', color: 'border-amber-500/50 text-amber-400 bg-amber-500/10' },
  { key: 'QUALIFIED', label: 'Qualified', color: 'border-emerald-500/50 text-emerald-400 bg-emerald-500/10' },
  { key: 'UNQUALIFIED', label: 'Unqualified', color: 'border-slate-500/50 text-slate-400 bg-slate-500/10' },
  { key: 'CONVERTED', label: 'Converted', color: 'border-green-500/50 text-green-400 bg-green-500/10' },
  { key: 'LOST', label: 'Lost', color: 'border-rose-500/50 text-rose-400 bg-rose-500/10' }
];

export default function KanbanBoard({ leads, onSelectLead }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4 overflow-x-auto pb-4">
      {STAGES.map((st) => {
        const stageLeads = leads.filter((l) => l.status === st.key);

        return (
          <div
            key={st.key}
            className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 flex flex-col min-h-[450px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
              <span className={`text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border ${st.color}`}>
                {st.label}
              </span>
              <span className="text-xs font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
                {stageLeads.length}
              </span>
            </div>

            {/* Cards */}
            <div className="space-y-3 flex-1">
              {stageLeads.map((l) => (
                <div
                  key={l.id}
                  onClick={() => onSelectLead(l.id)}
                  className="glass-card p-4 hover:border-indigo-500/50 hover:shadow-indigo-500/10 transition cursor-pointer group"
                >
                  <h4 className="font-bold text-sm text-slate-100 group-hover:text-indigo-300 transition line-clamp-2">
                    {l.title}
                  </h4>
                  <div className="text-xs text-sky-400 font-semibold mt-1">
                    {l.company || 'N/A'}
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-white/5 text-xs">
                    <span className="font-bold text-emerald-400 flex items-center gap-1">
                      {l.estimatedValue ? `$${Number(l.estimatedValue).toLocaleString()}` : 'N/A'}
                    </span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <User className="w-3 h-3 text-slate-500" />
                      {l.assignedTo ? l.assignedTo.name.split(' ')[0] : 'Unassigned'}
                    </span>
                  </div>
                </div>
              ))}

              {stageLeads.length === 0 && (
                <div className="text-center py-8 text-xs text-slate-600 font-medium">
                  No leads
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
