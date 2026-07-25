import React, { useState, useEffect, useCallback } from 'react';
import { Kanban, ArrowRight, UserCheck, Eye, Sparkles, PhoneCall, CheckCircle2, Trophy, XCircle } from 'lucide-react';
import { leadService } from '../../services/services';
import LoadingState from '../common/LoadingState';
import ErrorState from '../common/ErrorState';

const PIPELINE_COLUMNS = [
  { id: 'NEW', title: 'New', icon: Sparkles, headerBg: 'bg-sky-50 text-sky-800 border-sky-200' },
  { id: 'CONTACTED', title: 'Contacted', icon: PhoneCall, headerBg: 'bg-amber-50 text-amber-800 border-amber-200' },
  { id: 'QUALIFIED', title: 'Qualified', icon: CheckCircle2, headerBg: 'bg-purple-50 text-purple-800 border-purple-200' },
  { id: 'WON', title: 'Won', icon: Trophy, headerBg: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  { id: 'LOST', title: 'Lost', icon: XCircle, headerBg: 'bg-rose-50 text-rose-800 border-rose-200' }
];

export default function PipelinePage({ currentUser, onNavigate }) {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [movingLeadId, setMovingLeadId] = useState(null);

  const fetchPipelineLeads = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { page: 0, size: 100 };
      if (currentUser?.role === 'ROLE_MEMBER' && currentUser?.id) {
        params.assignedTo = currentUser.id;
      }
      const res = await leadService.getLeads(params);
      setLeads(res.content || []);
    } catch (err) {
      setError(err.message || 'Failed to load pipeline leads.');
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    fetchPipelineLeads();
  }, [fetchPipelineLeads]);

  const handleMoveLead = async (leadId, targetStatus) => {
    const originalLeads = [...leads];
    setMovingLeadId(leadId);

    // Optimistic Update
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: targetStatus } : l))
    );

    try {
      await leadService.updateStatus(leadId, targetStatus, `Moved to ${targetStatus} in Kanban Pipeline`);
    } catch (err) {
      alert(`Failed to update status: ${err.message}. Restoring previous state.`);
      setLeads(originalLeads); // Rollback on failure
    } finally {
      setMovingLeadId(null);
    }
  };

  if (loading) return <LoadingState message="Loading sales pipeline board..." />;
  if (error) return <ErrorState title="Pipeline Board Error" message={error} onRetry={fetchPipelineLeads} />;

  return (
    <div className="space-y-6">
      
      {/* Board Header Info */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Kanban className="w-5 h-5 text-blue-600" />
            {currentUser?.role === 'ROLE_MEMBER' ? 'My Sales Pipeline' : 'Global Sales Pipeline Board'}
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            {currentUser?.role === 'ROLE_MEMBER'
              ? 'Track stage transitions and deal progress for your assigned leads.'
              : 'Manage stage transitions and track deal progress across 5 status columns.'}
          </p>
        </div>
      </div>

      {/* 5-Column Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {PIPELINE_COLUMNS.map((col) => {
          const Icon = col.icon;

          // Normalize WON / CONVERTED & LOST / UNQUALIFIED
          const columnLeads = leads.filter((l) => {
            if (col.id === 'WON') return l.status === 'WON' || l.status === 'CONVERTED';
            if (col.id === 'LOST') return l.status === 'LOST' || l.status === 'UNQUALIFIED';
            if (col.id === 'CONTACTED') return l.status === 'CONTACTED' || l.status === 'IN_PROGRESS';
            return l.status === col.id;
          });

          return (
            <div key={col.id} className="bg-slate-100/70 rounded-3xl p-4 border border-slate-200 flex flex-col min-w-[260px] space-y-3">
              
              {/* Column Header */}
              <div className={`p-3 rounded-2xl border flex items-center justify-between font-bold text-xs ${col.headerBg}`}>
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  <span>{col.title}</span>
                </div>
                <span className="w-5 h-5 rounded-full bg-white/80 text-slate-900 flex items-center justify-center text-[10px] font-extrabold shadow-2xs">
                  {columnLeads.length}
                </span>
              </div>

              {/* Cards List */}
              <div className="flex-1 space-y-3 min-h-[400px]">
                {columnLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className={`bg-white rounded-2xl p-4 border border-slate-200/90 shadow-sm space-y-3 hover:border-slate-300 transition ${
                      movingLeadId === lead.id ? 'opacity-50 animate-pulse' : ''
                    }`}
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm leading-tight">
                        {lead.contactName}
                      </h4>
                      <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
                        {lead.title}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-600 font-medium pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-1.5">
                        <UserCheck className="w-3.5 h-3.5 text-slate-400" />
                        <span>{lead.assignedTo ? lead.assignedTo.name : 'Unassigned'}</span>
                      </div>

                      <button
                        onClick={() => onNavigate(`/admin/leads/${lead.id}`)}
                        className="text-blue-600 hover:text-blue-700 font-bold p-1 rounded-lg hover:bg-blue-50 transition"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Quick Move Selector */}
                    {(!(currentUser?.role === 'ROLE_MEMBER' && (lead.status === 'WON' || lead.status === 'LOST')) &&
                      (currentUser?.role === 'ROLE_ADMIN' || (currentUser?.role === 'ROLE_MEMBER' && lead.assignedTo && lead.assignedTo.id === currentUser.id))) && (
                      <div className="pt-1">
                        <select
                          value={lead.status}
                          onChange={(e) => handleMoveLead(lead.id, e.target.value)}
                          className="w-full text-[10px] font-bold bg-slate-50 border border-slate-200 text-slate-700 rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
                        >
                          {currentUser?.role === 'ROLE_ADMIN' ? (
                            <>
                              <option value="NEW">Stage: NEW</option>
                              <option value="CONTACTED">Stage: CONTACTED</option>
                              <option value="QUALIFIED">Stage: QUALIFIED</option>
                              <option value="WON">Stage: WON</option>
                              <option value="LOST">Stage: LOST</option>
                            </>
                          ) : (
                            <>
                              {lead.status === 'NEW' && (
                                <>
                                  <option value="NEW">Stage: NEW</option>
                                  <option value="CONTACTED">Stage: CONTACTED</option>
                                  <option value="LOST">Stage: LOST</option>
                                </>
                              )}
                              {lead.status === 'CONTACTED' && (
                                <>
                                  <option value="CONTACTED">Stage: CONTACTED</option>
                                  <option value="QUALIFIED">Stage: QUALIFIED</option>
                                  <option value="LOST">Stage: LOST</option>
                                </>
                              )}
                              {lead.status === 'QUALIFIED' && (
                                <>
                                  <option value="QUALIFIED">Stage: QUALIFIED</option>
                                  <option value="WON">Stage: WON</option>
                                  <option value="LOST">Stage: LOST</option>
                                </>
                              )}
                            </>
                          )}
                        </select>
                      </div>
                    )}

                  </div>
                ))}

                {columnLeads.length === 0 && (
                  <div className="h-32 border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center text-[11px] text-slate-400 font-medium">
                    No leads in this stage
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
