import { adminFetch } from '../../config/adminSession';
import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  Mail, Trash2, X, AlertCircle, RefreshCw,
  Clock, CheckCircle2, MessageSquare, ArchiveX,
  ChevronDown, ExternalLink, Phone, Globe, Building2, User, MapPin, Briefcase
} from 'lucide-react';

import { API_BASE } from '../../config/api';

// ─── Status config ────────────────────────────────────────────────────────────
const STATUS_CONFIG = {
  'New':        { color: 'bg-blue-50 text-blue-700 border-blue-200',    dot: 'bg-blue-500',    icon: Mail },
  'In Review':  { color: 'bg-amber-50 text-amber-700 border-amber-200', dot: 'bg-amber-400',   icon: Clock },
  'Replied':    { color: 'bg-emerald-50 text-emerald-700 border-emerald-200', dot: 'bg-emerald-500', icon: CheckCircle2 },
  'Closed':     { color: 'bg-gray-100 text-gray-500 border-gray-200',   dot: 'bg-gray-400',    icon: ArchiveX },
};

const STATUSES = Object.keys(STATUS_CONFIG);

// ─── Toast helper using react-hot-toast ─────────────────────────────────────
const showToast = (message, type) => {
  if (type === 'success') toast.success(message);
  else toast.error(message);
};

// ─── Confirm Delete Modal ─────────────────────────────────────────────────────
const ConfirmModal = ({ onConfirm, onCancel, isDeleting }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/30 backdrop-blur-sm">
    <div className="bg-white border border-gray-100 rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl animate-fadeInSlide">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-10 w-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
          <Trash2 className="h-5 w-5 text-red-500" />
        </div>
        <div>
          <h3 className="font-bold text-gray-900">Delete Inquiry</h3>
          <p className="text-xs text-gray-400 mt-0.5">This cannot be undone</p>
        </div>
      </div>
      <p className="text-sm text-gray-500 mb-6">This inquiry will be permanently removed from the portal.</p>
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

const DetailModal = ({ inquiry, onClose }) => {
  const queryClient = useQueryClient();
  const cfg = STATUS_CONFIG[inquiry.status] || STATUS_CONFIG['New'];

  const statusMutation = useMutation({
    mutationFn: async (status) => {
      const res = await adminFetch(`${API_BASE}/inquiries/${inquiry._id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Update failed');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
      showToast('Status updated!', 'success');
    },
    onError: () => showToast('Failed to update status', 'error'),
  });

  const InfoRow = ({ icon: Icon, label, value, isLink }) => (
    <div className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
      <div className="h-8 w-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 shrink-0">
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{label}</p>
        {isLink && value && value !== '—' ? (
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
            <h3 className="font-extrabold text-gray-900">{inquiry.fullName}</h3>
            <p className="text-xs text-gray-400 mt-0.5">{inquiry.companyName} · {inquiry.region}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg border ${cfg.color}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
              {inquiry.status}
            </span>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Contact Details */}
          <div className="bg-gray-50 rounded-2xl p-4">
            <InfoRow icon={User} label="Full Name" value={inquiry.fullName} />
            <InfoRow icon={Mail} label="Email" value={inquiry.email} />
            <InfoRow icon={Phone} label="Phone" value={inquiry.phone} />
            <InfoRow icon={Building2} label="Company" value={inquiry.companyName} />
            <InfoRow icon={Globe} label="Website" value={inquiry.companyUrl} isLink />
            <InfoRow icon={MapPin} label="Region" value={inquiry.region} />
            <InfoRow icon={Briefcase} label="Looking for a Job" value={inquiry.lookingForJob} />
          </div>

          {/* Services */}
          {inquiry.services && inquiry.services.length > 0 && (
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Services Requested</p>
              <div className="flex flex-wrap gap-2">
                {inquiry.services.map((s, i) => (
                  <span key={i} className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Project Details */}
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Project Details</p>
            <div className="bg-blue-50 border-l-4 border-blue-400 rounded-r-xl p-4">
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{inquiry.projectDetails}</p>
            </div>
          </div>

          {/* Status Control */}
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Update Status</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {STATUSES.map((s) => {
                const scfg = STATUS_CONFIG[s];
                const SIcon = scfg.icon;
                return (
                  <button
                    key={s}
                    onClick={() => statusMutation.mutate(s)}
                    disabled={statusMutation.isPending}
                    className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border text-xs font-bold transition-all duration-200 cursor-pointer ${
                      inquiry.status === s ? scfg.color : 'bg-white border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-600'
                    }`}
                  >
                    <SIcon className="h-4 w-4" />
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Reply */}
          <div>
            <a
              href={`mailto:${inquiry.email}?subject=Re: Your HeavixTech Inquiry&body=Hi ${inquiry.fullName},%0A%0AThank you for reaching out to HeavixTech.%0A%0A`}
              className="w-full flex items-center justify-center gap-2 py-3 bg-teal-500 hover:bg-teal-600 text-white text-sm font-bold rounded-xl transition-colors shadow-sm"
            >
              <Mail className="h-4 w-4" /> Reply via Email
            </a>
          </div>

          {/* Timestamp */}
          <p className="text-[11px] text-gray-400 text-center">
            Submitted: {new Date(inquiry.createdAt).toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' })}
          </p>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN ADMIN ENQUIRIES
// ─────────────────────────────────────────────────────────────────────────────
const AdminEnquiries = () => {
  const queryClient = useQueryClient();
  const [filterStatus, setFilterStatus] = useState('All');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [selected, setSelected] = useState(null);

  // Fetch
  const { data: inquiries = [], isLoading, isError } = useQuery({
    queryKey: ['inquiries'],
    queryFn: async () => {
      const res = await adminFetch(`${API_BASE}/inquiries`);
      if (!res.ok) throw new Error('Failed to load inquiries');
      return res.json();
    },
    refetchInterval: 30000, // auto-refetch every 30s for real-time feel
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await adminFetch(`${API_BASE}/inquiries/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      return res.json();
    },
    onSuccess: () => {
      showToast('Inquiry deleted.', 'success');
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
      setConfirmDelete(null);
    },
    onError: () => { showToast('Failed to delete.', 'error'); setConfirmDelete(null); },
  });

  // Inline status mutation (from card)
  const statusMutation = useMutation({
    mutationFn: async ({ id, status }) => {
      const res = await adminFetch(`${API_BASE}/inquiries/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Update failed');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
      showToast('Status updated!', 'success');
    },
    onError: () => showToast('Update failed.', 'error'),
  });

  const filtered = filterStatus === 'All'
    ? inquiries
    : inquiries.filter((i) => i.status === filterStatus);

  const counts = {
    All: inquiries.length,
    ...Object.fromEntries(STATUSES.map((s) => [s, inquiries.filter((i) => i.status === s).length])),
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
        <DetailModal inquiry={selected} onClose={() => setSelected(null)} />
      )}

      {/* Page Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Client Enquiries</h1>
          <p className="text-gray-400 text-sm mt-1">
            Incoming project inquiries from the contact form.
            <span className="ml-2 font-semibold text-blue-600">{inquiries.filter(i => i.status === 'New').length} new</span>
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400 bg-white border border-gray-100 rounded-xl px-3.5 py-2 shadow-sm">
          <RefreshCw className="h-3.5 w-3.5" />
          Auto-refreshes every 30s
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {STATUSES.map((s) => {
          const cfg = STATUS_CONFIG[s];
          const SIcon = cfg.icon;
          return (
            <div key={s} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex items-center gap-3">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${cfg.color}`}>
                <SIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xl font-extrabold text-gray-900">{counts[s] || 0}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{s}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 flex-wrap">
        {['All', ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-all duration-200 cursor-pointer ${
              filterStatus === s
                ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300 hover:text-gray-700'
            }`}
          >
            {s} <span className={`text-[10px] rounded-full px-1.5 py-0.5 ${filterStatus === s ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>{counts[s] || 0}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex items-center justify-center h-48"><RefreshCw className="h-8 w-8 text-blue-500 animate-spin" /></div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center p-10 bg-white border border-gray-100 rounded-2xl text-center shadow-sm">
          <AlertCircle className="h-10 w-10 text-red-400 mb-3" />
          <p className="font-bold text-gray-900">Unable to load inquiries</p>
          <p className="text-sm text-gray-400 mt-1">Ensure the backend is running on port 5000</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-52 bg-white border border-gray-100 rounded-2xl shadow-sm text-gray-400">
          <MessageSquare className="h-12 w-12 mb-3 opacity-20" />
          <p className="text-sm font-semibold">No inquiries here</p>
          <p className="text-xs mt-1">{filterStatus !== 'All' ? `No "${filterStatus}" inquiries found.` : 'No messages from the contact form yet.'}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((inquiry) => {
            const cfg = STATUS_CONFIG[inquiry.status] || STATUS_CONFIG['New'];
            return (
              <div
                key={inquiry._id}
                className="group bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-300"
              >
                <div className="flex items-start gap-4 p-5">
                  {/* Avatar */}
                  <div className="h-11 w-11 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm">
                    {inquiry.fullName?.charAt(0)?.toUpperCase()}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div>
                        <p className="font-bold text-gray-900">{inquiry.fullName}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{inquiry.companyName} · {inquiry.region}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-lg border ${cfg.color}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                          {inquiry.status}
                        </span>
                        <span className="text-[10px] text-gray-400 font-medium">
                          {new Date(inquiry.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 mt-2 flex-wrap text-xs text-gray-500">
                      <a href={`mailto:${inquiry.email}`} className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                        <Mail className="h-3.5 w-3.5" /> {inquiry.email}
                      </a>
                      <span className="flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5" /> {inquiry.phone}
                      </span>
                    </div>

                    {inquiry.services && inquiry.services.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2.5">
                        {inquiry.services.slice(0, 4).map((s, i) => (
                          <span key={i} className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{s}</span>
                        ))}
                        {inquiry.services.length > 4 && (
                          <span className="text-[10px] font-semibold text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">+{inquiry.services.length - 4} more</span>
                        )}
                      </div>
                    )}

                    <p className="text-xs text-gray-500 mt-3 leading-relaxed line-clamp-2">{inquiry.projectDetails}</p>

                    {/* Action Row */}
                    <div className="flex items-center gap-2 mt-4 flex-wrap">
                      <button
                        onClick={() => setSelected(inquiry)}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold rounded-lg transition-all duration-200"
                      >
                        View Details
                      </button>

                      {/* Quick Status Change */}
                      <div className="relative inline-block">
                        <select
                          value={inquiry.status}
                          onChange={(e) => statusMutation.mutate({ id: inquiry._id, status: e.target.value })}
                          className="appearance-none pl-3 pr-8 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-600 focus:outline-none focus:border-blue-300 cursor-pointer hover:bg-gray-100 transition-colors"
                        >
                          {STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3 w-3 text-gray-400 pointer-events-none" />
                      </div>

                      <button
                        onClick={() => setConfirmDelete(inquiry._id)}
                        disabled={deleteMutation.isPending}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-200 text-gray-400 hover:text-red-500 text-xs font-bold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminEnquiries;
