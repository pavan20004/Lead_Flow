import React, { useState, useEffect } from 'react';
import {
  Users,
  Sparkles,
  PhoneCall,
  CheckCircle2,
  Trophy,
  XCircle,
  ArrowRight,
  Clock,
  Activity,
  UserCheck
} from 'lucide-react';
import { dashboardService } from '../../services/services';
import StatusBadge from '../common/StatusBadge';
import LoadingState from '../common/LoadingState';
import ErrorState from '../common/ErrorState';

export default function DashboardOverviewPage({ user, onNavigate }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isMember = user?.role === 'ROLE_MEMBER';
  const leadsRoute = isMember ? '/member/leads' : '/admin/leads';
  const activitiesRoute = isMember ? '/member/activities' : '/admin/activities';

  const loadStats = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await dashboardService.getStats();
      setStats(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch dashboard statistics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  if (loading) return <LoadingState message="Loading sales analytics overview..." />;
  if (error) return <ErrorState title="Dashboard Statistics Unavailable" message={error} onRetry={loadStats} />;

  const statCards = [
    { label: isMember ? 'My Total Leads' : 'Total Leads', value: stats.totalLeads, icon: Users, color: 'from-blue-600 to-indigo-600', badge: isMember ? 'My Pipeline' : 'Total Pipeline' },
    { label: 'New', value: stats.newLeads, icon: Sparkles, color: 'from-sky-500 to-blue-600', badge: 'Unprocessed' },
    { label: 'Contacted', value: stats.contactedLeads, icon: PhoneCall, color: 'from-amber-500 to-orange-600', badge: 'In Touch' },
    { label: 'Qualified', value: stats.qualifiedLeads, icon: CheckCircle2, color: 'from-purple-600 to-violet-600', badge: 'High Intent' },
    { label: 'Won', value: stats.wonLeads, icon: Trophy, color: 'from-emerald-600 to-teal-600', badge: 'Closed Deals' },
    { label: 'Lost', value: stats.lostLeads, icon: XCircle, color: 'from-rose-500 to-pink-600', badge: 'Archived' },
  ];

  return (
    <div className="space-y-8">
      
      {/* Personalized Greeting Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex items-center justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Good morning, {user?.name || 'Team Member'} 👋
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm font-medium mt-1">
            {isMember
              ? "Here's what's happening with your assigned leads and customer follow-ups today."
              : "Here's an overview of the global enterprise sales pipeline and team operations."}
          </p>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-xs font-bold text-slate-200">
          <UserCheck className="w-4 h-4 text-emerald-400" />
          {isMember ? 'Sales Member Portal' : 'Administrator Portal'}
        </div>
      </div>

      {/* 6 Summary Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((c, idx) => {
          const Icon = c.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 transition"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${c.color} text-white flex items-center justify-center shadow-sm`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {c.badge}
                </span>
              </div>
              <div>
                <span className="text-2xl font-extrabold text-slate-900 block tracking-tight">
                  {c.value}
                </span>
                <span className="text-xs font-semibold text-slate-500 block mt-0.5">
                  {c.label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pipeline Lifecycle Breakdown */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-600" />
            {isMember ? 'My Lead Pipeline Breakdown' : 'Global Lead Pipeline Overview'}
          </h3>
          <span className="text-xs text-slate-500 font-medium">
            Active Status Breakdown
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-2">
          {[
            { label: 'NEW', count: stats.newLeads, color: 'bg-sky-500' },
            { label: 'CONTACTED', count: stats.contactedLeads, color: 'bg-amber-500' },
            { label: 'QUALIFIED', count: stats.qualifiedLeads, color: 'bg-purple-600' },
            { label: 'WON', count: stats.wonLeads, color: 'bg-emerald-500' },
            { label: 'LOST', count: stats.lostLeads, color: 'bg-rose-500' }
          ].map((item) => {
            const percentage = stats.totalLeads > 0 ? Math.round((item.count / stats.totalLeads) * 100) : 0;
            return (
              <div key={item.label} className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>{item.label}</span>
                  <span className="text-slate-900">{item.count}</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color}`} style={{ width: `${percentage}%` }} />
                </div>
                <span className="text-[10px] text-slate-400 font-semibold block text-right">
                  {percentage}% of pipeline
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Grid: Recent Leads & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Recent Leads (approx 5) */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                {isMember ? 'My Recent Leads' : 'Recent Leads'}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {isMember ? 'Leads assigned to you requiring follow-up' : 'Latest submissions across enterprise products'}
              </p>
            </div>
            <button
              onClick={() => onNavigate(leadsRoute)}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 transition flex items-center gap-1"
            >
              View All Leads
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 uppercase font-bold text-[10px] tracking-wider">
                  <th className="py-3 px-2">Customer</th>
                  <th className="py-3 px-2">Product</th>
                  <th className="py-3 px-2">Status</th>
                  <th className="py-3 px-2 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                {stats.recentLeads && stats.recentLeads.length > 0 ? (
                  stats.recentLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-3 px-2">
                        <div className="font-bold text-slate-900">{lead.contactName}</div>
                        <div className="text-[11px] text-slate-400">{lead.contactEmail}</div>
                      </td>
                      <td className="py-3 px-2 text-slate-800 font-semibold">{lead.title}</td>
                      <td className="py-3 px-2">
                        <StatusBadge status={lead.status} />
                      </td>
                      <td className="py-3 px-2 text-right">
                        <button
                          onClick={() => onNavigate(isMember ? `/member/leads/${lead.id}` : `/admin/leads/${lead.id}`)}
                          className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-lg transition"
                        >
                          Details
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="py-6 text-center text-slate-400 italic">
                      {isMember ? 'No assigned leads in your queue yet.' : 'No recent leads recorded yet.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Activity Feed */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Recent Activity</h3>
              <p className="text-xs text-slate-500 font-medium">
                {isMember ? 'Activity feed on your assigned leads' : 'Real-time audit log of team actions'}
              </p>
            </div>
            <button
              onClick={() => onNavigate(activitiesRoute)}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 transition"
            >
              All Activity
            </button>
          </div>

          <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
            {stats.recentActivities && stats.recentActivities.length > 0 ? (
              stats.recentActivities.map((act) => (
                <div key={act.id} className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/80 border border-slate-100 text-xs">
                  <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {act.performer ? act.performer.name.charAt(0).toUpperCase() : 'S'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-800 leading-snug">
                      {act.details}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-400 font-bold">
                      <span>{act.performer ? act.performer.name : 'System'}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400 text-center py-6">No recent activity recorded.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
