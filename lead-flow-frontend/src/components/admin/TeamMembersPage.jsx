import React, { useState, useEffect, useCallback } from 'react';
import { UserCheck, UserPlus, Shield, CheckCircle2 } from 'lucide-react';
import { userService } from '../../services/services';
import CreateMemberModal from './CreateMemberModal';
import LoadingState from '../common/LoadingState';
import ErrorState from '../common/ErrorState';

export default function TeamMembersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const fetchTeamMembers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const uList = await userService.getAllUsers();
      setUsers(uList);
    } catch (err) {
      setError(err.message || 'Failed to fetch team members.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTeamMembers();
  }, [fetchTeamMembers]);

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-blue-600" />
            Team Members Directory
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Manage employee accounts, assign permissions, and view lead allocation.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-full shadow-md transition flex items-center gap-2 shrink-0"
        >
          <UserPlus className="w-4 h-4" />
          Add Member
        </button>
      </div>

      {/* Main Table */}
      {loading ? (
        <LoadingState message="Loading internal team directory..." />
      ) : error ? (
        <ErrorState title="Team Directory Error" message={error} onRetry={fetchTeamMembers} />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-400 uppercase font-bold text-[10px] tracking-wider">
                  <th className="py-4 px-6">Employee Name</th>
                  <th className="py-4 px-6">Email Address</th>
                  <th className="py-4 px-6">System Role</th>
                  <th className="py-4 px-6">Assigned Leads</th>
                  <th className="py-4 px-6">Account Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {users.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-50/60 transition">
                    
                    {/* Name & Avatar */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center text-xs shadow-xs">
                          {member.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 text-sm">{member.name}</div>
                          <div className="text-[10px] text-slate-400 font-semibold">ID #{member.id}</div>
                        </div>
                      </div>
                    </td>

                    {/* Email */}
                    <td className="py-4 px-6 text-slate-800 font-semibold">
                      {member.email}
                    </td>

                    {/* System Role */}
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                        member.role === 'ROLE_ADMIN'
                          ? 'bg-purple-50 text-purple-700 border border-purple-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}>
                        <Shield className="w-3 h-3" />
                        {member.role === 'ROLE_ADMIN' ? '👑 Admin' : '👤 Member'}
                      </span>
                    </td>

                    {/* Assigned Leads */}
                    <td className="py-4 px-6">
                      <span className="font-extrabold text-slate-900 text-sm bg-slate-100 px-3 py-1 rounded-xl">
                        {member.assignedLeadCount} leads
                      </span>
                    </td>

                    {/* Account Status */}
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Active
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      {isAddModalOpen && (
        <CreateMemberModal
          onClose={() => setIsAddModalOpen(false)}
          onMemberCreated={fetchTeamMembers}
        />
      )}

    </div>
  );
}
