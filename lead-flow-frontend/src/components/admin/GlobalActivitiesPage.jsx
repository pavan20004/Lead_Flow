import React, { useState, useEffect, useCallback } from 'react';
import { Activity, Clock, Search, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { activityService } from '../../services/services';
import LoadingState from '../common/LoadingState';
import ErrorState from '../common/ErrorState';

export default function GlobalActivitiesPage() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pagination, setPagination] = useState({ page: 0, size: 15, totalPages: 1, totalElements: 0 });

  const fetchActivities = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await activityService.getAllActivities(pagination.page, pagination.size);
      setActivities(res.content || []);
      setPagination((prev) => ({
        ...prev,
        totalPages: res.totalPages || 1,
        totalElements: res.totalElements || 0
      }));
    } catch (err) {
      setError(err.message || 'Failed to fetch global activities.');
    } finally {
      setLoading(false);
    }
  }, [pagination.page, pagination.size]);

  useEffect(() => {
    fetchActivities();
  }, [fetchActivities]);

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-600" />
          Global Activity Audit Feed
        </h2>
        <p className="text-xs text-slate-500 font-medium mt-0.5">
          Real-time system audit log tracking lead creation, status changes, assignments, and notes.
        </p>
      </div>

      {loading ? (
        <LoadingState message="Loading system audit log..." />
      ) : error ? (
        <ErrorState title="Activities Log Error" message={error} onRetry={fetchActivities} />
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            {activities.map((act) => (
              <div
                key={act.id}
                className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100 flex items-start gap-4 text-xs transition hover:bg-slate-100/60"
              >
                <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                  {act.performer ? act.performer.name.charAt(0).toUpperCase() : 'S'}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between text-slate-900 font-bold text-sm">
                    <span>{act.details}</span>
                    <span className="text-[11px] text-slate-400 font-semibold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {new Date(act.timestamp).toLocaleString([], {
                        month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mt-1.5 text-slate-500 font-medium text-[11px]">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3 text-slate-400" />
                      Performed by: <strong className="text-slate-700">{act.performer ? act.performer.name : 'System'}</strong>
                    </span>
                    {act.leadId && (
                      <>
                        <span>•</span>
                        <span>Lead Ref #{act.leadId}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">
              Page <strong className="text-slate-900">{pagination.page + 1}</strong> of{' '}
              <strong className="text-slate-900">{pagination.totalPages}</strong> ({pagination.totalElements} total entries)
            </span>

            <div className="flex items-center gap-2">
              <button
                disabled={pagination.page === 0}
                onClick={() => setPagination((prev) => ({ ...prev, page: prev.page - 1 }))}
                className="p-2 border border-slate-200 rounded-xl disabled:opacity-40 hover:bg-slate-50 transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                disabled={pagination.page + 1 >= pagination.totalPages}
                onClick={() => setPagination((prev) => ({ ...prev, page: prev.page + 1 }))}
                className="p-2 border border-slate-200 rounded-xl disabled:opacity-40 hover:bg-slate-50 transition"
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
