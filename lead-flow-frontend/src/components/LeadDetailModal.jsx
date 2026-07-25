import React, { useState } from 'react';
import { X, User, MessageSquare, History, Trash2, Send, Clock } from 'lucide-react';
import { apiFetch } from '../api';

const STAGES = [
  { key: 'NEW', label: 'New' },
  { key: 'CONTACTED', label: 'Contacted' },
  { key: 'IN_PROGRESS', label: 'In Progress' },
  { key: 'QUALIFIED', label: 'Qualify' },
  { key: 'UNQUALIFIED', label: 'Unqualify' },
  { key: 'CONVERTED', label: 'Convert' },
  { key: 'LOST', label: 'Lost' }
];

export default function LeadDetailModal({ lead, currentUser, users, onClose, onRefresh }) {
  const [noteContent, setNoteContent] = useState('');
  const [reassignUserId, setReassignUserId] = useState(lead?.assignedTo?.id || '');
  const [loading, setLoading] = useState(false);

  if (!lead) return null;

  const isAdmin = currentUser?.role === 'ROLE_ADMIN';

  const handleStatusChange = async (newStatus) => {
    try {
      await apiFetch(`/api/leads/${lead.id}/status`, 'PATCH', { status: newStatus });
      onRefresh();
    } catch (err) {
      alert(`Status update failed: ${err.message}`);
    }
  };

  const handleReassign = async () => {
    if (!reassignUserId) return;
    try {
      await apiFetch(`/api/leads/${lead.id}/assign`, 'PATCH', {
        assignedToUserId: parseInt(reassignUserId)
      });
      onRefresh();
    } catch (err) {
      alert(`Reassignment failed: ${err.message}`);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteContent.trim()) return;
    try {
      await apiFetch(`/api/leads/${lead.id}/notes`, 'POST', { content: noteContent.trim() });
      setNoteContent('');
      onRefresh();
    } catch (err) {
      alert(`Add note failed: ${err.message}`);
    }
  };

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete lead "${lead.title}"?`)) return;
    try {
      await apiFetch(`/api/leads/${lead.id}`, 'DELETE');
      onClose();
      onRefresh();
    } catch (err) {
      alert(`Delete lead failed: ${err.message}`);
    }
  };

  const formatDate = (str) => {
    if (!str) return '-';
    return new Date(str).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-2xl bg-slate-900 border-l border-white/10 h-full overflow-y-auto p-6 flex flex-col gap-6 shadow-2xl animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-white/10">
          <div>
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 rounded-full">
              {lead.status}
            </span>
            <h2 className="text-2xl font-extrabold text-white mt-2">{lead.title}</h2>
            <span className="text-sm font-semibold text-sky-400">{lead.company || 'Independent Lead'}</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Details Card */}
        <div className="glass-card p-5 grid grid-cols-2 gap-4 text-xs sm:text-sm">
          <div><strong className="text-slate-400">Contact Name:</strong> <span className="text-slate-200 block mt-0.5">{lead.contactName}</span></div>
          <div><strong className="text-slate-400">Email:</strong> <span className="text-slate-200 block mt-0.5">{lead.contactEmail}</span></div>
          <div><strong className="text-slate-400">Phone:</strong> <span className="text-slate-200 block mt-0.5">{lead.contactPhone || 'N/A'}</span></div>
          <div><strong className="text-slate-400">Est. Value:</strong> <span className="text-emerald-400 font-bold block mt-0.5">{lead.estimatedValue ? `$${Number(lead.estimatedValue).toLocaleString()}` : 'N/A'}</span></div>
          <div><strong className="text-slate-400">Source:</strong> <span className="text-slate-200 block mt-0.5">{lead.source || 'N/A'}</span></div>
          <div><strong className="text-slate-400">Created At:</strong> <span className="text-slate-200 block mt-0.5">{formatDate(lead.createdAt)}</span></div>
        </div>

        {/* Pipeline Actions */}
        <div className="glass-card p-5 space-y-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
            Pipeline Workflow Actions
          </label>
          <div className="flex flex-wrap gap-2">
            {STAGES.map((st) => (
              <button
                key={st.key}
                onClick={() => handleStatusChange(st.key)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition ${
                  lead.status === st.key
                    ? 'bg-indigo-600 border-indigo-500 text-white shadow-md'
                    : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* Admin Reassignment */}
          {isAdmin && (
            <div className="pt-4 border-t border-white/10">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Reassign Lead (Admin Privilege)
              </label>
              <div className="flex gap-2">
                <select
                  value={reassignUserId}
                  onChange={(e) => setReassignUserId(e.target.value)}
                  className="flex-1 px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-sm text-slate-200"
                >
                  <option value="">-- Select Team Member --</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.role === 'ROLE_ADMIN' ? 'Admin' : 'Member'})
                    </option>
                  ))}
                </select>
                <button
                  onClick={handleReassign}
                  className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold rounded-xl transition"
                >
                  Reassign
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Timestamped Notes */}
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
            <MessageSquare className="w-4 h-4 text-indigo-400" />
            Timestamped Team Notes
          </h3>

          <form onSubmit={handleAddNote} className="flex gap-2 mb-4">
            <input
              type="text"
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Add call summary or note..."
              className="flex-1 px-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              Add Note
            </button>
          </form>

          <div className="space-y-3">
            {lead.notes && lead.notes.length > 0 ? (
              lead.notes.map((n) => (
                <div key={n.id} className="glass-card p-4 text-xs space-y-1.5">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="font-bold text-slate-200 flex items-center gap-1.5">
                      {n.author?.name || 'System'}
                      <span className="text-[10px] px-2 py-0.5 bg-slate-800 border border-slate-700 rounded-full">
                        {n.author?.role === 'ROLE_ADMIN' ? 'Admin' : 'Member'}
                      </span>
                    </span>
                    <span className="text-slate-500">{formatDate(n.createdAt)}</span>
                  </div>
                  <p className="text-slate-300 italic">"{n.content}"</p>
                </div>
              ))
            ) : (
              <div className="text-xs text-slate-500 italic">No notes posted yet.</div>
            )}
          </div>
        </div>

        {/* Activity Trail */}
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
            <History className="w-4 h-4 text-sky-400" />
            Activity Audit Trail
          </h3>

          <div className="relative pl-6 border-l-2 border-slate-800 space-y-4 my-2">
            {lead.activities && lead.activities.length > 0 ? (
              lead.activities.map((act) => (
                <div key={act.id} className="relative text-xs">
                  <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-sm shadow-indigo-500" />
                  <div className="text-[10px] text-slate-500">{formatDate(act.timestamp)}</div>
                  <div className="font-bold text-slate-200 mt-0.5">
                    {act.action.replace(/_/g, ' ')} – {act.performer ? act.performer.name : 'Public Form / System'}
                  </div>
                  <div className="text-slate-400">{act.details}</div>
                </div>
              ))
            ) : (
              <div className="text-xs text-slate-500 italic">No activities recorded.</div>
            )}
          </div>
        </div>

        {/* Admin Delete Action */}
        {isAdmin && (
          <div className="mt-auto pt-4 border-t border-white/10">
            <button
              onClick={handleDelete}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-rose-500/10 hover:bg-rose-500 text-rose-300 hover:text-white border border-rose-500/30 text-xs font-bold rounded-xl transition"
            >
              <Trash2 className="w-4 h-4" />
              Delete Lead (Admin Only)
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
