import React, { useState, useEffect, useCallback } from 'react';
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Building2,
  Calendar,
  MessageSquare,
  Clock,
  Send,
  UserPlus,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { leadService, userService } from '../../services/services';
import StatusBadge from '../common/StatusBadge';
import LoadingState from '../common/LoadingState';
import ErrorState from '../common/ErrorState';

export default function LeadDetailsPage({ leadId, currentUser, onBack }) {
  const [lead, setLead] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Note form state
  const [newNote, setNewNote] = useState('');
  const [addingNote, setAddingNote] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [assigning, setAssigning] = useState(false);

  const fetchLeadDetails = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await leadService.getLeadById(leadId);
      setLead(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch lead details.');
    } finally {
      setLoading(false);
    }
  }, [leadId]);

  const fetchUsers = async () => {
    try {
      const uList = await userService.getAllUsers();
      setUsers(uList);
    } catch (err) {
      console.error('Failed to load team users', err);
    }
  };

  useEffect(() => {
    fetchLeadDetails();
    fetchUsers();
  }, [fetchLeadDetails]);

  const handleStatusChange = async (newStatus) => {
    if (!lead || lead.status === newStatus) return;
    setUpdatingStatus(true);
    try {
      const updated = await leadService.updateStatus(lead.id, newStatus, `Status updated to ${newStatus}`);
      setLead(updated);
    } catch (err) {
      alert(`Failed to update status: ${err.message}`);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleAssigneeChange = async (userId) => {
    if (!lead) return;
    setAssigning(true);
    try {
      const updated = await leadService.assignLead(lead.id, userId);
      setLead(updated);
    } catch (err) {
      alert(`Failed to reassign lead: ${err.message}`);
    } finally {
      setAssigning(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setAddingNote(true);
    try {
      const updated = await leadService.addNote(lead.id, newNote.trim());
      setLead(updated);
      setNewNote('');
    } catch (err) {
      alert(`Failed to add note: ${err.message}`);
    } finally {
      setAddingNote(false);
    }
  };

  if (loading) return <LoadingState message="Loading detailed lead record..." />;
  if (error) return <ErrorState title="Lead Details Unavailable" message={error} onRetry={fetchLeadDetails} />;
  if (!lead) return <ErrorState title="Lead Not Found" message="The requested lead does not exist." />;

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 px-4 py-2 rounded-full transition shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Leads
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-500 font-medium">
            Ref #{lead.id}
          </span>
          <StatusBadge status={lead.status} />
        </div>
      </div>

      {/* Hero Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {lead.contactName}
          </h1>
          <p className="text-slate-500 text-sm font-semibold mt-1">
            {lead.title}
          </p>
        </div>

        {/* Action Selectors: Status & Assignee */}
        <div className="flex flex-wrap items-center gap-4 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
          {/* Status Update Selector / Badge */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
              Lead Status
            </label>
            {(! (currentUser?.role === 'ROLE_MEMBER' && (lead.status === 'WON' || lead.status === 'LOST')) &&
              (currentUser?.role === 'ROLE_ADMIN' || (currentUser?.role === 'ROLE_MEMBER' && lead.assignedTo && lead.assignedTo.id === currentUser.id))) ? (
              <div className="relative flex items-center gap-2">
                <select
                  disabled={updatingStatus}
                  value={lead.status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  className="px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl shadow-xs border-0 focus:outline-none cursor-pointer disabled:opacity-50"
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
                {updatingStatus && (
                  <span className="text-xs text-slate-500 font-medium animate-pulse">Updating...</span>
                )}
              </div>
            ) : (
              <StatusBadge status={lead.status} />
            )}
          </div>

          {/* Assigned Member Selector (Admin Only) */}
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
              Assigned To
            </label>
            {currentUser?.role === 'ROLE_ADMIN' ? (
              <select
                disabled={assigning}
                value={lead.assignedTo ? lead.assignedTo.id : ''}
                onChange={(e) => handleAssigneeChange(e.target.value)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs rounded-xl border border-slate-300 focus:outline-none cursor-pointer disabled:opacity-50"
              >
                <option value="">Unassigned</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            ) : (
              <span className="px-4 py-2 bg-slate-100 text-slate-900 font-bold text-xs rounded-xl block border border-slate-200">
                {lead.assignedTo ? lead.assignedTo.name : 'Unassigned'}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Customer & Lead Info Cards */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Customer Information Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <User className="w-4 h-4 text-blue-600" />
              Customer Information
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-3 text-slate-700">
                <User className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-bold text-slate-900">{lead.contactName}</span>
              </div>

              <div className="flex items-center gap-3 text-slate-700">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <a href={`mailto:${lead.contactEmail}`} className="font-semibold text-blue-600 hover:underline">
                  {lead.contactEmail}
                </a>
              </div>

              <div className="flex items-center gap-3 text-slate-700">
                <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-semibold">{lead.contactPhone || 'Not provided'}</span>
              </div>

              <div className="flex items-center gap-3 text-slate-700">
                <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-semibold">{lead.company || 'N/A'}</span>
              </div>

              <div className="flex items-center gap-3 text-slate-700">
                <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="text-slate-500 font-medium">
                  Registered: {new Date(lead.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          {/* Product & Requirement Info Card */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-purple-600" />
              Lead Requirements
            </h3>

            <div className="space-y-2 text-xs">
              <div className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                Interested Product
              </div>
              <div className="text-slate-900 font-bold text-sm bg-slate-50 p-3 rounded-xl border border-slate-100">
                {lead.title}
              </div>

              <div className="text-slate-400 font-bold uppercase tracking-wider text-[10px] pt-2">
                Lead Source
              </div>
              <div className="text-slate-700 font-semibold">
                {lead.source || 'Public Web Form'}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Notes Section & Activity Timeline */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Lead Notes Section */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                Lead Notes ({lead.notes ? lead.notes.length : 0})
              </h3>
              <span className="text-xs text-slate-400 font-medium">Team Comments</span>
            </div>

            {/* Add Note Form */}
            <form onSubmit={handleAddNote} className="space-y-3">
              <textarea
                rows="3"
                required
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                placeholder="Add a new update or customer interaction note..."
                className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={addingNote || !newNote.trim()}
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs rounded-full shadow-xs transition flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  {addingNote ? 'Adding Note...' : 'Add Note'}
                </button>
              </div>
            </form>

            {/* Existing Notes List */}
            <div className="space-y-4 pt-2">
              {lead.notes && lead.notes.length > 0 ? (
                lead.notes.map((note) => (
                  <div key={note.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs space-y-2">
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="font-bold text-slate-900">
                        {note.author ? note.author.name : 'System / Submission'}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">
                        {new Date(note.createdAt).toLocaleString([], {
                          month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <p className="text-slate-800 font-medium leading-relaxed">
                      {note.content}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 italic text-center py-4">No notes added yet.</p>
              )}
            </div>
          </div>

          {/* Activity Timeline Section */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600" />
                Lead Activity Timeline
              </h3>
              <span className="text-xs text-slate-400 font-medium">Audit Log</span>
            </div>

            <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {lead.activities && lead.activities.length > 0 ? (
                lead.activities.map((act) => (
                  <div key={act.id} className="relative text-xs space-y-1">
                    <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-blue-600 ring-4 ring-white" />
                    <div className="flex items-center justify-between text-slate-800">
                      <span className="font-bold text-slate-900">{act.details}</span>
                      <span className="text-[10px] text-slate-400 font-semibold">
                        {new Date(act.timestamp).toLocaleString([], {
                          month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      Performed by: <strong className="text-slate-700">{act.performer ? act.performer.name : 'System'}</strong>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 italic py-2">No activity recorded.</p>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
