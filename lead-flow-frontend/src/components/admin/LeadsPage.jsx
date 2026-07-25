import React, { useState, useEffect, useCallback } from 'react';
import { Search, Filter, RefreshCw, Eye, UserPlus, ChevronLeft, ChevronRight } from 'lucide-react';
import { leadService, userService } from '../../services/services';
import StatusBadge from '../common/StatusBadge';
import LoadingState from '../common/LoadingState';
import EmptyState from '../common/EmptyState';
import ErrorState from '../common/ErrorState';

export default function LeadsPage({ currentUser, onNavigate }) {
  const [leads, setLeads] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filters & Pagination
  const [filters, setFilters] = useState({
    status: '',
    assignedTo: '',
    search: '',
    product: ''
  });

  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    totalPages: 1,
    totalElements: 0
  });

  const fetchUsers = async () => {
    try {
      const uList = await userService.getAllUsers();
      setUsers(uList);
    } catch (err) {
      console.error('Failed to load users for filter:', err);
    }
  };

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await leadService.getLeads({
        page: pagination.page,
        size: pagination.size,
        status: filters.status,
        assignedTo: filters.assignedTo,
        search: filters.search || filters.product
      });
      setLeads(res.content || []);
      setPagination((prev) => ({
        ...prev,
        totalPages: res.totalPages || 1,
        totalElements: res.totalElements || 0
      }));
    } catch (err) {
      setError(err.message || 'Failed to load leads from server.');
    } finally {
      setLoading(false);
    }
  }, [pagination.page, pagination.size, filters]);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const handleStatusChangeInline = async (leadId, newStatus) => {
    try {
      await leadService.updateStatus(leadId, newStatus, 'Status updated via Leads Table');
      fetchLeads();
    } catch (err) {
      alert(`Status update failed: ${err.message}`);
    }
  };

  const handleAssignInline = async (leadId, userId) => {
    try {
      await leadService.assignLead(leadId, userId);
      fetchLeads();
    } catch (err) {
      alert(`Assignment failed: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Controls & Filters */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by customer name, email, or company..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition"
            />
          </div>

          {/* Filter Dropdowns */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Status Filter */}
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-600"
            >
              <option value="">All Statuses</option>
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="QUALIFIED">Qualified</option>
              <option value="WON">Won</option>
              <option value="LOST">Lost</option>
            </select>

            {/* Assigned Member Filter */}
            <select
              value={filters.assignedTo}
              onChange={(e) => setFilters({ ...filters, assignedTo: e.target.value })}
              className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-700 focus:outline-none focus:border-blue-600"
            >
              <option value="">All Assignees</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name} ({u.role === 'ROLE_ADMIN' ? 'Admin' : 'Member'})
                </option>
              ))}
            </select>

            {/* Reset Filters Button */}
            {(filters.status || filters.assignedTo || filters.search) && (
              <button
                onClick={() => setFilters({ status: '', assignedTo: '', search: '', product: '' })}
                className="px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition"
              >
                Reset Filters
              </button>
            )}
          </div>

        </div>
      </div>

      {/* Main Table Content */}
      {loading ? (
        <LoadingState message="Fetching server-side paginated leads..." />
      ) : error ? (
        <ErrorState title="Unable to load leads" message={error} onRetry={fetchLeads} />
      ) : leads.length === 0 ? (
        <EmptyState
          title="No leads match your criteria"
          message="Try adjusting your status or assignee filters to view more leads."
        />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-400 uppercase font-bold text-[10px] tracking-wider">
                  <th className="py-4 px-4">Customer</th>
                  <th className="py-4 px-4">Contact Info</th>
                  <th className="py-4 px-4">Product Interest</th>
                  <th className="py-4 px-4">Status</th>
                  <th className="py-4 px-4">Assigned To</th>
                  <th className="py-4 px-4">Created Date</th>
                  <th className="py-4 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-50/60 transition">
                    
                    {/* Customer Name */}
                    <td className="py-4 px-4">
                      <div className="font-bold text-slate-900 text-sm">{lead.contactName}</div>
                      {lead.company && (
                        <div className="text-[11px] text-slate-400">{lead.company}</div>
                      )}
                    </td>

                    {/* Contact Info */}
                    <td className="py-4 px-4">
                      <div className="text-slate-800 font-semibold">{lead.contactEmail}</div>
                      <div className="text-[11px] text-slate-400">{lead.contactPhone || 'No phone'}</div>
                    </td>

                    {/* Product Interest */}
                    <td className="py-4 px-4 text-slate-800 font-bold max-w-[200px] truncate">
                      {lead.title}
                    </td>

                    {/* Status */}
                    <td className="py-4 px-4">
                      {(!(currentUser?.role === 'ROLE_MEMBER' && (lead.status === 'WON' || lead.status === 'LOST')) &&
                        (currentUser?.role === 'ROLE_ADMIN' || (currentUser?.role === 'ROLE_MEMBER' && lead.assignedTo && lead.assignedTo.id === currentUser.id))) ? (
                        <select
                          value={lead.status}
                          onChange={(e) => handleStatusChangeInline(lead.id, e.target.value)}
                          className="bg-transparent text-xs font-bold focus:outline-none border-b border-dashed border-slate-300 hover:border-slate-500 cursor-pointer"
                        >
                          {currentUser?.role === 'ROLE_ADMIN' ? (
                            <>
                              <option value="NEW">NEW</option>
                              <option value="CONTACTED">CONTACTED</option>
                              <option value="QUALIFIED">QUALIFIED</option>
                              <option value="WON">WON</option>
                              <option value="LOST">LOST</option>
                            </>
                          ) : (
                            <>
                              {lead.status === 'NEW' && (
                                <>
                                  <option value="NEW">NEW</option>
                                  <option value="CONTACTED">CONTACTED</option>
                                  <option value="LOST">LOST</option>
                                </>
                              )}
                              {lead.status === 'CONTACTED' && (
                                <>
                                  <option value="CONTACTED">CONTACTED</option>
                                  <option value="QUALIFIED">QUALIFIED</option>
                                  <option value="LOST">LOST</option>
                                </>
                              )}
                              {lead.status === 'QUALIFIED' && (
                                <>
                                  <option value="QUALIFIED">QUALIFIED</option>
                                  <option value="WON">WON</option>
                                  <option value="LOST">LOST</option>
                                </>
                              )}
                            </>
                          )}
                        </select>
                      ) : (
                        <StatusBadge status={lead.status} />
                      )}
                    </td>

                    {/* Assigned To */}
                    <td className="py-4 px-4">
                      {currentUser?.role === 'ROLE_ADMIN' ? (
                        <select
                          value={lead.assignedTo ? lead.assignedTo.id : ''}
                          onChange={(e) => handleAssignInline(lead.id, e.target.value)}
                          className="bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl px-2.5 py-1 text-xs font-bold text-slate-800 focus:outline-none"
                        >
                          <option value="">Unassigned</option>
                          {users.map((u) => (
                            <option key={u.id} value={u.id}>
                              {u.name}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="font-bold text-slate-800">
                          {lead.assignedTo ? lead.assignedTo.name : 'Unassigned'}
                        </span>
                      )}
                    </td>

                    {/* Created Date */}
                    <td className="py-4 px-4 text-slate-400 text-[11px]">
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4 text-right">
                      <button
                        onClick={() => onNavigate(`/admin/leads/${lead.id}`)}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition inline-flex items-center gap-1 shadow-xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Details
                      </button>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between bg-slate-50/50">
            <span className="text-xs text-slate-500 font-medium">
              Showing page <strong className="text-slate-900">{pagination.page + 1}</strong> of{' '}
              <strong className="text-slate-900">{pagination.totalPages}</strong> ({pagination.totalElements} total leads)
            </span>

            <div className="flex items-center gap-2">
              <button
                disabled={pagination.page === 0}
                onClick={() => setPagination((prev) => ({ ...prev, page: prev.page - 1 }))}
                className="p-2 border border-slate-200 rounded-xl disabled:opacity-40 hover:bg-white transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                disabled={pagination.page + 1 >= pagination.totalPages}
                onClick={() => setPagination((prev) => ({ ...prev, page: prev.page + 1 }))}
                className="p-2 border border-slate-200 rounded-xl disabled:opacity-40 hover:bg-white transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
