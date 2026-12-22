import { adminFetch } from '../../config/adminSession';
import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  Briefcase, Plus, Pencil, Trash2, X, Save,
  AlertCircle, RefreshCw, MapPin, ClipboardList, ChevronDown, List
} from 'lucide-react';

import { API_BASE } from '../../config/api';

const EMPTY_FORM = {
  title: '',
  department: '',
  location: '',
  type: 'Full-time',
  description: '',
  responsibilities: '',   // stored as newline-separated text in the textarea
};

// ─── Confirm Delete Modal ─────────────────────────────────────────────────────
const ConfirmModal = ({ onConfirm, onCancel, isDeleting }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/30 backdrop-blur-sm">
    <div className="bg-white border border-gray-100 rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-10 w-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
          <Trash2 className="h-5 w-5 text-red-500" />
        </div>
        <div>
          <h3 className="text-gray-900 font-bold text-base">Delete Position</h3>
          <p className="text-gray-500 text-xs mt-0.5">This action cannot be undone</p>
        </div>
      </div>
      <p className="text-gray-600 text-sm mb-6 leading-relaxed">
        This job posting will be permanently removed. Candidates will no longer see it on the website.
      </p>
      <div className="flex gap-3">
        <button onClick={onCancel} disabled={isDeleting} className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-semibold hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">Cancel</button>
        <button onClick={onConfirm} disabled={isDeleting} className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white text-sm font-semibold shadow-sm disabled:cursor-not-allowed cursor-pointer">
          {isDeleting && <RefreshCw className="h-3.5 w-3.5 animate-spin" />}
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  </div>
);

// ─── Job Detail Preview Modal (admin preview) ─────────────────────────────────
const PreviewModal = ({ job, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/30 backdrop-blur-sm p-4">
    <div className="bg-white border border-gray-100 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
      <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-start justify-between rounded-t-2xl z-10">
        <div>
          <h3 className="font-extrabold text-gray-900 text-lg leading-tight">{job.title}</h3>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className="text-[10px] font-extrabold uppercase bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-100">{job.department}</span>
            <span className="text-xs text-gray-400 flex items-center gap-1"><MapPin className="h-3 w-3" />{job.location}</span>
            <span className="text-xs text-gray-400">{job.type}</span>
          </div>
        </div>
        <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 shrink-0 ml-4"><X className="h-4 w-4" /></button>
      </div>
      <div className="p-6 space-y-6">
        {job.description && (
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">About the Role</p>
            <p className="text-sm text-gray-600 leading-relaxed">{job.description}</p>
          </div>
        )}
        {job.responsibilities && job.responsibilities.length > 0 && (
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Key Responsibilities</p>
            <ul className="space-y-2">
              {job.responsibilities.map((r, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-teal-500 shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="pt-2 border-t border-gray-100">
          <p className="text-xs text-gray-400 text-center">This is how it looks to candidates on the Careers page.</p>
        </div>
      </div>
    </div>
  </div>
);

// ─── Main Admin Careers ───────────────────────────────────────────────────────
const AdminCareers = () => {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [previewJob, setPreviewJob] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const f = (field) => (e) => setForm((p) => ({ ...p, [field]: e.target.value }));

  // Fetch
  const { data: jobs = [], isLoading, isError } = useQuery({
    queryKey: ['jobs'],
    queryFn: async () => {
      const res = await adminFetch(`${API_BASE}/jobs`);
      if (!res.ok) throw new Error('Failed to fetch job postings');
      return res.json();
    },
  });

  // Mutations
  const createMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await adminFetch(`${API_BASE}/jobs`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to create job posting');
      return res.json();
    },
    onSuccess: () => { toast.success('Job posting published!'); queryClient.invalidateQueries({ queryKey: ['jobs'] }); resetForm(); },
    onError: () => toast.error('Failed to create job posting.'),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, payload }) => {
      const res = await adminFetch(`${API_BASE}/jobs/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Failed to update job posting');
      return res.json();
    },
    onSuccess: () => { toast.success('Job posting updated!'); queryClient.invalidateQueries({ queryKey: ['jobs'] }); resetForm(); },
    onError: () => toast.error('Failed to update job posting.'),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await adminFetch(`${API_BASE}/jobs/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      return res.json();
    },
    onSuccess: () => { toast.success('Job posting deleted.'); queryClient.invalidateQueries({ queryKey: ['jobs'] }); setConfirmDelete(null); },
    onError: () => { toast.error('Failed to delete.'); setConfirmDelete(null); },
  });

  const resetForm = () => { setForm(EMPTY_FORM); setEditId(null); setShowForm(false); };

  const handleEdit = (job) => {
    setForm({
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      description: job.description || '',
      responsibilities: (job.responsibilities || []).join('\n'),
    });
    setEditId(job._id);
    setShowForm(true);
    setTimeout(() => document.getElementById('job-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const handleSave = () => {
    if (!form.title || !form.department || !form.location || !form.type) {
      return toast.error('Please fill in all required fields.');
    }
    const payload = {
      ...form,
      responsibilities: form.responsibilities
        .split('\n')
        .map((r) => r.trim())
        .filter(Boolean),
    };
    if (editId) updateMutation.mutate({ id: editId, payload });
    else createMutation.mutate(payload);
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  const inputCls = 'w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all placeholder-gray-400';

  return (
    <div className="space-y-8 font-sans">
      {confirmDelete && (
        <ConfirmModal
          onConfirm={() => deleteMutation.mutate(confirmDelete)}
          onCancel={() => setConfirmDelete(null)}
          isDeleting={deleteMutation.isPending}
        />
      )}
      {previewJob && <PreviewModal job={previewJob} onClose={() => setPreviewJob(null)} />}

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Open Job Postings</h1>
          <p className="text-gray-400 text-sm mt-1">Manage positions displayed on the Careers page.</p>
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all duration-200 shadow-sm shadow-blue-200 active:scale-95 cursor-pointer shrink-0"
        >
          <Plus className="h-4 w-4" /> Post New Job
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div id="job-form" className="bg-white border-2 border-blue-100 rounded-2xl p-6 space-y-5 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900 text-base">
              {editId ? '✏️  Edit Job Opening' : '➕  Post New Job Opening'}
            </h3>
            <button onClick={resetForm} className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100"><X className="h-4 w-4" /></button>
          </div>

          {/* Row 1: Title + Department */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Position Title *</label>
              <input value={form.title} onChange={f('title')} placeholder="e.g. Senior Full-Stack Engineer" className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Department *</label>
              <input value={form.department} onChange={f('department')} placeholder="e.g. Engineering, Mobile, Design" className={inputCls} />
            </div>
          </div>

          {/* Row 2: Location + Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Location *</label>
              <input value={form.location} onChange={f('location')} placeholder="e.g. Remote / Hybrid / Lahore" className={inputCls} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Job Type *</label>
              <div className="relative">
                <select value={form.type} onChange={f('type')} className={`${inputCls} appearance-none cursor-pointer pr-10`}>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
                <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Row 3: Description */}
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">
              Role Description
              <span className="ml-2 text-gray-400 font-normal normal-case">Overview paragraph shown to candidates</span>
            </label>
            <textarea
              value={form.description}
              onChange={f('description')}
              rows={4}
              placeholder="Describe the role, the team, and what makes this position exciting..."
              className={`${inputCls} resize-y`}
            />
          </div>

          {/* Row 4: Responsibilities */}
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">
              Key Responsibilities
              <span className="ml-2 text-gray-400 font-normal normal-case">One bullet point per line</span>
            </label>
            <textarea
              value={form.responsibilities}
              onChange={f('responsibilities')}
              rows={6}
              placeholder={`Design and develop scalable backend services\nCollaborate with cross-functional teams\nConduct code reviews and mentor junior engineers\nParticipate in agile sprint planning`}
              className={`${inputCls} resize-y font-mono text-xs leading-6`}
            />
            <p className="text-[11px] text-gray-400 mt-1.5 flex items-center gap-1">
              <List className="h-3 w-3" /> Press Enter after each bullet — each line becomes one responsibility.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button onClick={resetForm} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-600 text-sm font-semibold hover:bg-gray-50">Cancel</button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-xl text-white text-sm font-bold transition-colors"
            >
              {isSaving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {isSaving ? 'Saving…' : editId ? 'Update Posting' : 'Publish Job'}
            </button>
          </div>
        </div>
      )}

      {/* Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center h-48"><RefreshCw className="h-8 w-8 text-blue-500 animate-spin" /></div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center p-8 bg-white border border-gray-100 rounded-2xl shadow-sm text-center">
          <AlertCircle className="h-8 w-8 text-red-500 mb-2" />
          <p className="text-gray-900 font-bold">Failed to load job postings</p>
          <p className="text-gray-500 text-xs mt-1">Ensure your backend is running on port 5000.</p>
        </div>
      ) : jobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 bg-white border border-gray-100 rounded-2xl shadow-sm text-gray-400">
          <Briefcase className="h-12 w-12 mb-3 opacity-20" />
          <p className="text-sm font-semibold">No job listings yet</p>
          <p className="text-xs mt-1">Click "Post New Job" to create your first opening.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {jobs.map((job) => (
            <div key={job._id} className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[9px] font-extrabold uppercase bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-100">
                    {job.department}
                  </span>
                  <span className="text-[9px] font-bold uppercase bg-gray-50 text-gray-500 px-2 py-0.5 rounded border border-gray-200">
                    {job.type}
                  </span>
                </div>
                <h4 className="text-gray-900 text-base font-bold leading-tight mt-2.5">{job.title}</h4>
                <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {job.location}</span>
                </div>

                {/* Description preview */}
                {job.description && (
                  <p className="mt-3 text-xs text-gray-500 leading-relaxed line-clamp-2">{job.description}</p>
                )}

                {/* Responsibilities count badge */}
                {job.responsibilities && job.responsibilities.length > 0 && (
                  <div className="mt-2.5 flex items-center gap-1.5 text-[11px] text-teal-600 font-semibold">
                    <ClipboardList className="h-3.5 w-3.5" />
                    {job.responsibilities.length} responsibilities listed
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-5 pt-4 border-t border-gray-100">
                <button
                  onClick={() => setPreviewJob(job)}
                  disabled={isSaving || deleteMutation.isPending}
                  className="flex-1 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-xs font-bold text-teal-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  Preview
                </button>
                <button
                  onClick={() => handleEdit(job)}
                  disabled={isSaving || deleteMutation.isPending}
                  className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 text-xs font-bold text-gray-500 hover:text-blue-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  onClick={() => setConfirmDelete(job._id)}
                  disabled={isSaving || deleteMutation.isPending}
                  className="flex-1 flex items-center justify-center gap-1 py-2 rounded-xl bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-200 text-xs font-bold text-gray-500 hover:text-red-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminCareers;
