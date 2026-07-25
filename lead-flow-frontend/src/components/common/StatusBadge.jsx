import React from 'react';

const STATUS_CONFIG = {
  NEW: { label: 'NEW', bg: 'bg-sky-50 text-sky-700 border-sky-200' },
  CONTACTED: { label: 'CONTACTED', bg: 'bg-amber-50 text-amber-700 border-amber-200' },
  IN_PROGRESS: { label: 'IN PROGRESS', bg: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
  QUALIFIED: { label: 'QUALIFIED', bg: 'bg-purple-50 text-purple-700 border-purple-200' },
  UNQUALIFIED: { label: 'UNQUALIFIED', bg: 'bg-slate-100 text-slate-600 border-slate-200' },
  WON: { label: 'WON', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  CONVERTED: { label: 'WON', bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  LOST: { label: 'LOST', bg: 'bg-rose-50 text-rose-700 border-rose-200' }
};

export default function StatusBadge({ status }) {
  const conf = STATUS_CONFIG[status] || { label: status, bg: 'bg-slate-100 text-slate-700 border-slate-200' };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider border ${conf.bg}`}>
      {conf.label}
    </span>
  );
}
