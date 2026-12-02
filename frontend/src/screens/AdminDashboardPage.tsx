import React, { useState } from 'react';
import {
  ShieldAlert,
  CheckCircle2,
  Trash2,
  UserX,
  Server,
  AlertOctagon
} from 'lucide-react';
import { ReportedItem } from '../types';

interface AdminDashboardPageProps {
  reports: ReportedItem[];
  onResolveReport: (reportId: string, action: 'dismiss' | 'delete' | 'suspend') => void;
  onExitAdmin: () => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  reports,
  onResolveReport,
  onExitAdmin
}) => {
  const [activeTab, setActiveTab] = useState<'posts' | 'users'>('posts');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'resolved'>('all');

  const filteredReports = reports.filter((r) => {
    if (activeTab === 'posts' && r.targetType !== 'post') return false;
    if (activeTab === 'users' && r.targetType !== 'user') return false;
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    return true;
  });

  const pendingCount = reports.filter((r) => r.status === 'pending').length;
  const resolvedCount = reports.filter((r) => r.status === 'resolved').length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Django Admin Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-mono mb-2 border border-slate-700">
            <Server className="w-3.5 h-3.5 text-emerald-400" />
            <span>Django Backend Moderation API • v4.2 REST</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
            Admin Moderation Dashboard
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Review reported posts, inspect abusive traveler profiles, and enforce community safety rules.
          </p>
        </div>

        <button
          onClick={onExitAdmin}
          className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl border border-slate-600 transition-colors self-start md:self-auto"
        >
          Exit Moderation Console
        </button>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Pending Reports
          </span>
          <h3 className="text-2xl font-black text-rose-600 mt-1">{pendingCount}</h3>
          <p className="text-[11px] text-slate-500 mt-1">Action required by staff</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Resolved Cases
          </span>
          <h3 className="text-2xl font-black text-emerald-600 mt-1">{resolvedCount}</h3>
          <p className="text-[11px] text-slate-500 mt-1">Handled &amp; audited</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Moderation Rate
          </span>
          <h3 className="text-2xl font-black text-primary-600 mt-1">98.4%</h3>
          <p className="text-[11px] text-slate-500 mt-1">Response &lt; 2 hours</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-card">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Community Trust
          </span>
          <h3 className="text-2xl font-black text-adventure-500 mt-1">Verified</h3>
          <p className="text-[11px] text-slate-500 mt-1">Local Guide checks active</p>
        </div>
      </div>

      {/* Filter and Switcher */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/90 shadow-card mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Post vs User Switcher */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('posts')}
            className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'posts'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldAlert className="w-4 h-4 text-rose-500" />
            <span>Reported Posts ({reports.filter((r) => r.targetType === 'post').length})</span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'users'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <AlertOctagon className="w-4 h-4 text-amber-500" />
            <span>Reported Users ({reports.filter((r) => r.targetType === 'user').length})</span>
          </button>
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-2 text-xs">
          <span className="font-semibold text-slate-500">Status:</span>
          {(['all', 'pending', 'resolved'] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1 rounded-lg font-bold capitalize transition-all ${
                statusFilter === st
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Reports Table / List */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-card overflow-hidden">
        {filteredReports.length === 0 ? (
          <div className="p-12 text-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-2" />
            <h4 className="text-base font-bold text-slate-800">No reports found</h4>
            <p className="text-xs text-slate-500 mt-1">
              All reported {activeTab === 'posts' ? 'content' : 'user accounts'} under this filter have been handled.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredReports.map((item) => (
              <div key={item.id} className="p-5 sm:p-6 hover:bg-slate-50/50 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                        item.status === 'pending'
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        {item.status}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">
                        {item.reason}
                      </span>
                      <span className="text-xs text-slate-400">
                        Reported by <strong>@{item.reportedBy}</strong> • {item.createdAt}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900">
                      {item.targetTitle}
                    </h4>

                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-200/70 font-mono">
                      &quot;{item.details}&quot;
                    </p>
                  </div>

                  {/* Actions for Moderator */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {item.status === 'pending' ? (
                      <>
                        <button
                          onClick={() => onResolveReport(item.id, 'dismiss')}
                          className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors"
                        >
                          Dismiss (False Report)
                        </button>

                        {item.targetType === 'post' ? (
                          <button
                            onClick={() => onResolveReport(item.id, 'delete')}
                            className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Delete Post &amp; Warn</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => onResolveReport(item.id, 'suspend')}
                            className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs flex items-center gap-1.5"
                          >
                            <UserX className="w-3.5 h-3.5" />
                            <span>Suspend User</span>
                          </button>
                        )}
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Resolved &amp; Logged
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
