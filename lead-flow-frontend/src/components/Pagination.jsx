import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ pagination, onPageChange }) {
  const { page, size, totalPages, totalElements } = pagination;
  const start = totalElements === 0 ? 0 : page * size + 1;
  const end = Math.min((page + 1) * size, totalElements);

  return (
    <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
      <span className="text-xs text-slate-400 font-medium">
        Showing <strong className="text-white">{start}-{end}</strong> of <strong className="text-white">{totalElements}</strong> leads
      </span>

      <div className="flex items-center gap-2">
        <button
          disabled={page <= 0}
          onClick={() => onPageChange(page - 1)}
          className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold rounded-lg transition"
        >
          <ChevronLeft className="w-4 h-4" />
          Previous
        </button>
        <button
          disabled={page >= totalPages - 1 || totalPages === 0}
          onClick={() => onPageChange(page + 1)}
          className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold rounded-lg transition"
        >
          Next
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
