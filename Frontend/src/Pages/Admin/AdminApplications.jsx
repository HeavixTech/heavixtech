import { adminFetch } from '../../config/adminSession';
import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  User, Mail, Phone, ExternalLink, Briefcase, Trash2, X, Check,
  AlertCircle, RefreshCw, Clock, CheckCircle2, ArchiveX, ChevronDown,
  FileText, MessageSquare, Link2
} from 'lucide-react';

import { API_BASE } from '../../config/api';

const STATUS_CONFIG = {
  'Applied':      { color: 'bg-blue-50 text-blue-700 border-blue-200',    dot: 'bg-blue-500',    icon: Mail },
  'Reviewed':     { color: 'bg-amber-50 text-amber-700 border-amber-200',  dot: 'bg-amber-400',   icon: Clock },
  'Interviewing': { color: 'bg-purple-50 text-purple-700 border-purple-200', dot: 'bg-purple-500', icon: MessageSquare },
  'Accepted':     { color: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500', icon: CheckCircle2 },
  'Rejected':     { color: 'bg-gray-100 text-gray-500 border-gray-200',   dot: 'bg-gray-400',    icon: ArchiveX },
};

const STATUSES = Object.keys(STATUS_CONFIG);

// ─── Confirm Delete Modal ─────────────────────────────────────────────────────
const ConfirmModal = ({ onConfirm, onCancel, isDeleting }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/30 backdrop-blur-sm">
    <div className="bg-white border border-gray-100 rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl animate-fadeInSlide">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-10 w-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
          <Trash2 className="h-5 w-5 text-red-500" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900">Delete Application</h3>
          <p className="text-xs text-gray-400 mt-0.5">This cannot be undone</p>
        </div>
      </div>
      <p className="text-sm text-gray-500 mb-6">This application will be permanently deleted from the database.</p>
      <div className="flex gap-3">
        <button onClick={onCancel} disabled={isDeleting} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">Cancel</button>
        <button onClick={onConfirm} disabled={isDeleting} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white text-sm font-semibold shadow-sm disabled:cursor-not-allowed cursor-pointer">
          {isDeleting && <RefreshCw className="h-3.5 w-3.5 animate-spin" />}
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  </div>
);

// ─── Detail Modal ─────────────────────────────────────────────────────────────
const DetailModal = ({ application, onClose }) => {
  const queryClient = useQueryClient();
  const cfg = STATUS_CONFIG[application.status] || STATUS_CONFIG['Applied'];

  const statusMutation = useMutation({
    mutationFn: async (status) => {
      const res = await adminFetch(`${API_BASE}/applications/${application._id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Update failed');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      toast.success('Candidate status updated!');
    },
    onError: () => toast.error('Failed to update status.'),
  });

  const InfoRow = ({ icon: Icon, label, value, isLink }) => (
    <div className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
      <div className="h-8 w-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{label}</p>
        {isLink && value ? (
          <a href={value} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-blue-600 hover:underline flex items-center gap-1 mt-0.5">
            {value} <ExternalLink className="h-3 w-3" />
          </a>
        ) : (
          <p className="text-sm font-semibold text-gray-800 mt-0.5 break-words">{value || '—'}</p>
        )}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/30 backdrop-blur-sm p-4">
      <div className="bg-white border border-gray-100 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fadeInSlide">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10 rounded-t-2xl">
          <div>
            <h3 className="font-extrabold text-gray-900">{application.fullName}</h3>
            <p className="text-xs text-gray-400 mt-0.5">{application.position}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg border ${cfg.color}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
              {application.status}
            </span>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Candidate Info Details */}
          <div className="bg-gray-50 rounded-2xl p-4">
            <InfoRow icon={User} label="Full Name" value={application.fullName} />
            <InfoRow icon={Mail} label="Email" value={application.email} />
            <InfoRow icon={Phone} label="Phone" value={application.phone} />
            <InfoRow icon={Briefcase} label="Position Applied For" value={application.position} />
            <InfoRow icon={Link2} label="LinkedIn Profile" value={application.linkedin} isLink />
          </div>

          {/* Cover Letter */}
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Cover Letter / Message</p>
            <div className="bg-teal-50 border-l-4 border-teal-400 rounded-r-xl p-4">
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{application.message}</p>
            </div>
          </div>

          {/* Status Changer */}
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Update Application Status</p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {STATUSES.map((s) => {
                const scfg = STATUS_CONFIG[s];
                const SIcon = scfg.icon;
                return (
                  <button
                    key={s}
                    onClick={() => statusMutation.mutate(s)}
                    disabled={statusMutation.isPending}
                    className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border text-xs font-bold transition-all duration-200 cursor-pointer ${
                      application.status === s ? scfg.color : 'bg-white border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-600'
                    }`}
                  >
                    <SIcon className="h-4 w-4" />
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Mail CTA */}
          <div>
            <a
              href={`mailto:${application.email}?subject=Regarding your HeavixTech application for ${application.position}&body=Hi ${application.fullName},%0A%0AThank you for applying to HeavixTech.%0A%0A`}
              className="w-full flex items-center justify-center gap-2 py-3 bg-teal-600 hover:bg-teal-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm"
            >
              <Mail className="h-4 w-4" /> Contact via Email
            </a>
          </div>

          {/* Timestamp */}
          <p className="text-[11px] text-gray-400 text-center">
            Submitted: {new Date(application.createdAt).toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' })}
          </p>
        </div>
      </div>
    </div>
  );
};

// ─── Main Admin Applications Component ──────────────────────────────────────
const AdminApplications = () => {
  const queryClient = useQueryClient();
  const [filterStatus, setFilterStatus] = useState('All');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [selected, setSelected] = useState(null);

  // Fetch
  const { data: applications = [], isLoading, isError } = useQuery({
    queryKey: ['applications'],
    queryFn: async () => {
      const res = await adminFetch(`${API_BASE}/applications`);
      if (!res.ok) throw new Error('Failed to load applications');
      return res.json();
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await adminFetch(`${API_BASE}/applications/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      return res.json();
    },
    onSuccess: () => {
      toast.success('Application deleted.');
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      setConfirmDelete(null);
    },
    onError: () => { toast.error('Failed to delete.'); setConfirmDelete(null); },
  });

  // Status mutation
  const statusMutation = useMutation({
    mutationFn: async ({ id, status }) => {
      const res = await adminFetch(`${API_BASE}/applications/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Update failed');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      toast.success('Status updated!');
    },
    onError: () => toast.error('Update failed.'),
  });

  const filtered = filterStatus === 'All'
    ? applications
    : applications.filter((a) => a.status === filterStatus);

  const counts = {
    All: applications.length,
    ...Object.fromEntries(STATUSES.map((s) => [s, applications.filter((a) => a.status === s).length])),
  };

  return (
    <div className="space-y-8 font-sans">
      {confirmDelete && (
        <ConfirmModal
          onConfirm={() => deleteMutation.mutate(confirmDelete)}
          onCancel={() => setConfirmDelete(null)}
          isDeleting={deleteMutation.isPending}
        />
      )}
      {selected && (
        <DetailModal application={selected} onClose={() => setSelected(null)} />
      )}

      {/* Header Row */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Recruitment Applications</h1>
          <p className="text-gray-400 text-sm mt-1">Review applicant resumes and cover letters for published positions.</p>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {['All', ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-200 cursor-pointer ${
              filterStatus === s
                ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'
            }`}
          >
            {s} <span className={`text-[10px] rounded-full px-1.5 py-0.5 ${filterStatus === s ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>{counts[s] || 0}</span>
          </button>
        ))}
      </div>

      {/* Content Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center h-48"><RefreshCw className="h-8 w-8 text-blue-500 animate-spin" /></div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center p-10 bg-white border border-gray-100 rounded-2xl text-center shadow-sm">
          <AlertCircle className="h-10 w-10 text-red-400 mb-3" />
          <p className="font-bold text-gray-900">Unable to load applications</p>
          <p className="text-sm text-gray-400 mt-1">Ensure the backend server is running on port 5000</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-52 bg-white border border-gray-100 rounded-2xl shadow-sm text-gray-400 text-center">
          <FileText className="h-12 w-12 mb-3 opacity-20 text-gray-600" />
          <p className="text-sm font-semibold">No applications found</p>
          <p className="text-xs mt-1">No candidate applications in this category yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((app) => {
            const cfg = STATUS_CONFIG[app.status] || STATUS_CONFIG['Applied'];
            return (
              <div
                key={app._id}
                className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="h-11 w-11 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm">
                    {app.fullName?.charAt(0)?.toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-gray-900 truncate">{app.fullName}</h4>
                    <p className="text-xs text-gray-400 font-semibold mt-0.5">{app.position}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-500 flex-wrap">
                      <span className="truncate">{app.email}</span>
                      <span>·</span>
                      <span>{app.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap shrink-0 w-full sm:w-auto">
                  <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-lg border ${cfg.color}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                    {app.status}
                  </span>

                  <button
                    onClick={() => setSelected(app)}
                    className="flex-1 sm:flex-none px-3.5 py-1.5 bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    Details
                  </button>

                  <div className="relative flex-1 sm:flex-none">
                    <select
                      value={app.status}
                      onChange={(e) => statusMutation.mutate({ id: app._id, status: e.target.value })}
                      className="w-full appearance-none pl-3 pr-8 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-600 focus:outline-none cursor-pointer hover:bg-gray-100"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
                  </div>

                  <button
                    onClick={() => setConfirmDelete(app._id)}
                    disabled={deleteMutation.isPending}
                    className="p-1.5 rounded-lg border border-gray-200 hover:border-red-200 hover:bg-red-50 text-gray-400 hover:text-red-500 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors"
                  >
                    {deleteMutation.isPending && confirmDelete === app._id
                      ? <RefreshCw className="h-4 w-4 animate-spin" />
                      : <Trash2 className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminApplications;
