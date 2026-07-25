import React from 'react';
import { Search, Plus, LayoutGrid, List } from 'lucide-react';

export default function ControlBar({
  filters,
  setFilters,
  users,
  viewMode,
  setViewMode,
  onOpenCreate
}) {
  return (
    <div className="glass-card p-4 mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
      {/* Filters Group */}
      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto flex-1">
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            placeholder="Search by title, name, email, company..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900/70 border border-slate-700/80 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition"
          />
        </div>

        {/* Status Filter */}
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          className="px-3.5 py-2.5 bg-slate-900/70 border border-slate-700/80 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition"
        >
          <option value="">All Statuses</option>
          <option value="NEW">New</option>
          <option value="CONTACTED">Contacted</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="QUALIFIED">Qualified</option>
          <option value="UNQUALIFIED">Unqualified</option>
          <option value="CONVERTED">Converted</option>
          <option value="LOST">Lost</option>
        </select>

        {/* Assignee Filter */}
        <select
          value={filters.assignedTo}
          onChange={(e) => setFilters({ ...filters, assignedTo: e.target.value })}
          className="px-3.5 py-2.5 bg-slate-900/70 border border-slate-700/80 rounded-xl text-sm text-slate-200 focus:outline-none focus:border-indigo-500 transition"
        >
          <option value="">All Team Members</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name} ({u.role === 'ROLE_ADMIN' ? 'Admin' : 'Member'})
            </option>
          ))}
        </select>
      </div>

      {/* View Switcher & Action */}
      <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
        <div className="flex bg-slate-900/80 p-1 rounded-xl border border-white/5">
          <button
            onClick={() => setViewMode('kanban')}
            className={`p-2 rounded-lg transition ${
              viewMode === 'kanban'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Kanban Board View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`p-2 rounded-lg transition ${
              viewMode === 'table'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
            title="Table List View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={onOpenCreate}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-xl shadow-md shadow-indigo-500/20 transition"
        >
          <Plus className="w-4 h-4" />
          New Lead
        </button>
      </div>
    </div>
  );
}
