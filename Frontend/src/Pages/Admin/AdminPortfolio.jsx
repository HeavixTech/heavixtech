import { adminFetch } from '../../config/adminSession';
import React, { useState, useRef, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  FolderKanban, Plus, Pencil, Trash2, X, Save,
  AlertCircle, RefreshCw, Layers, BookOpen, UploadCloud, Link2, ImageIcon
} from 'lucide-react';

import { API_BASE, getImageUrl } from '../../config/api';
import { PORTFOLIO_LINK_LABELS, projectLinkKind, publicProjectUrl } from '../../config/portfolioProjectLink';

// ─── Resolve Image Helpers ───────────────────────────────────────────────────
const resolveImage = getImageUrl;

// ─── Toast helper using react-hot-toast ─────────────────────────────────────
const showToast = (message, type) => {
  if (type === 'success') toast.success(message);
  else toast.error(message);
};

// ─── Delete Modal ─────────────────────────────────────────────────────────────
const ConfirmModal = ({ message, onConfirm, onCancel, isDeleting }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/30 backdrop-blur-sm">
    <div className="bg-white border border-gray-100 rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl animate-fadeInSlide">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-10 w-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
          <Trash2 className="h-5 w-5 text-red-500" />
        </div>
        <div>
          <h3 className="text-gray-900 font-bold text-base">Delete Item</h3>
          <p className="text-gray-500 text-xs mt-0.5">This action cannot be undone</p>
        </div>
      </div>
      <p className="text-gray-600 text-sm mb-6 leading-relaxed">{message}</p>
      <div className="flex gap-3">
        <button
          onClick={onCancel}
          disabled={isDeleting}
          className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          disabled={isDeleting}
          className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer disabled:cursor-not-allowed"
        >
          {isDeleting && <RefreshCw className="h-3.5 w-3.5 animate-spin" />}
          {isDeleting ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  </div>
);

// ─── Image Uploader Component ─────────────────────────────────────────────────
const ImageUploader = ({ value, onChange, label = 'Project Image' }) => {
  const fileRef = useRef();
  const [uploading, setUploading] = useState(false);
  const [mode, setMode] = useState('url');
  const [urlInput, setUrlInput] = useState(value?.startsWith('http') ? value : '');

  useEffect(() => {
    if (value?.startsWith('http')) { setUrlInput(value); setMode('url'); }
    else if (value) { setMode('file'); }
  }, [value]);

  const handleFile = async (file) => {
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append('image', file);
    try {
      const res = await adminFetch(`${API_BASE}/upload`, { method: 'POST', body: fd });
      const data = await res.json();
      if (data.url) onChange(data.url);
    } catch {
      onChange(URL.createObjectURL(file));
    } finally {
      setUploading(false);
    }
  };

  const preview = value ? resolveImage(value) : null;

  return (
    <div>
      <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">{label}</label>
      <div className="flex gap-1.5 mb-3 p-1 bg-gray-100 rounded-xl w-fit">
        {[
          { id: 'url', label: 'Paste URL', icon: Link2 },
          { id: 'file', label: 'Upload File', icon: UploadCloud },
        ].map(({ id, label: l, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
              mode === id ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {l}
          </button>
        ))}
      </div>
      <div className="flex gap-3">
        <div
          onClick={() => mode === 'file' && fileRef.current?.click()}
          className={`relative h-20 w-24 rounded-xl overflow-hidden bg-gray-50 border-2 border-dashed shrink-0 flex items-center justify-center transition-all duration-200 ${
            mode === 'file' ? 'border-blue-300 cursor-pointer hover:border-blue-500 hover:bg-blue-50/50' : 'border-gray-200'
          }`}
        >
          {preview ? (
            <img src={preview} alt="preview" className="h-full w-full object-cover" />
          ) : (
            <ImageIcon className="h-6 w-6 text-gray-300" />
          )}
          {uploading && (
            <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
              <RefreshCw className="h-5 w-5 text-blue-500 animate-spin" />
            </div>
          )}
        </div>
        <div className="flex-1 flex flex-col justify-center gap-2">
          {mode === 'url' ? (
            <input
              type="url"
              value={urlInput}
              onChange={(e) => { setUrlInput(e.target.value); onChange(e.target.value); }}
              placeholder="https://images.unsplash.com/..."
              className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          ) : (
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="flex items-center justify-center gap-2 h-10 border-2 border-dashed border-gray-200 hover:border-blue-400 rounded-xl text-sm font-semibold text-gray-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-200"
            >
              {uploading ? (
                <><RefreshCw className="h-4 w-4 animate-spin" /> Uploading…</>
              ) : (
                <><UploadCloud className="h-4 w-4" /> Choose image</>
              )}
            </button>
          )}
          {value && (
            <button type="button" onClick={() => { onChange(''); setUrlInput(''); }} className="text-xs text-red-400 hover:text-red-600 font-semibold text-left">
              × Remove image
            </button>
          )}
        </div>
      </div>
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
    </div>
  );
};

// ─── Main Admin Component ─────────────────────────────────────────────────────
const AdminPortfolio = () => {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [techInput, setTechInput] = useState('');
  const [form, setForm] = useState({
    type: 'Case Study',
    category: '',
    title: '',
    description: '',
    image: '',
    projectUrl: '',
    projectKind: '',
    stats: '',
    tech: [],
  });



  // 1. Fetching portfolios via TanStack Query
  const { data: portfolios = [], isLoading, isError } = useQuery({
    queryKey: ['portfolios'],
    queryFn: async () => {
      const res = await adminFetch(`${API_BASE}/portfolios`);
      if (!res.ok) throw new Error('Could not retrieve portfolio list');
      return res.json();
    },
  });

  // 2. Mutations
  const createMutation = useMutation({
    mutationFn: async (payload) => {
      const res = await adminFetch(`${API_BASE}/portfolios`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Create request failed');
      return res.json();
    },
    onSuccess: () => {
      showToast('Portfolio item created successfully!', 'success');
      queryClient.invalidateQueries({ queryKey: ['portfolios'] });
      resetForm();
    },
    onError: () => showToast('Failed to create portfolio item.', 'error'),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, payload }) => {
      const res = await adminFetch(`${API_BASE}/portfolios/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Update request failed');
      return res.json();
    },
    onSuccess: () => {
      showToast('Portfolio item updated successfully!', 'success');
      queryClient.invalidateQueries({ queryKey: ['portfolios'] });
      resetForm();
    },
    onError: () => showToast('Failed to update portfolio item.', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await adminFetch(`${API_BASE}/portfolios/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete request failed');
      return res.json();
    },
    onSuccess: () => {
      showToast('Portfolio item deleted successfully.', 'success');
      queryClient.invalidateQueries({ queryKey: ['portfolios'] });
      setConfirmDelete(null);
    },
    onError: () => {
      showToast('Failed to delete item.', 'error');
      setConfirmDelete(null);
    },
  });

  const resetForm = () => {
    setForm({
      type: 'Case Study',
      category: '',
      title: '',
      description: '',
      image: '',
      projectUrl: '',
      projectKind: '',
      stats: '',
      tech: [],
    });
    setTechInput('');
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setForm({
      type: item.type,
      category: item.category,
      title: item.title,
      description: item.description,
      image: item.image || '',
      projectUrl: item.projectLink?.url ?? '',
      projectKind: item.projectLink?.kind ?? '',
      stats: item.stats || '',
      tech: item.tech || [],
    });
    setTechInput(item.tech ? item.tech.join(', ') : '');
    setEditId(item._id);
    setShowForm(true);
    requestAnimationFrame(() => document.getElementById('portfolio-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const handleSave = () => {
    if (!form.category || !form.title || !form.description || !form.stats) {
      return showToast('Please fill in all required fields.', 'error');
    }
    if (!form.image) {
      return showToast('Please upload or paste an image link.', 'error');
    }

    // Process tech tags string into clean array
    const processedTech = techInput
      ? techInput.split(',').map((t) => t.trim()).filter((t) => t.length > 0)
      : [];

    const { projectUrl, projectKind, ...fields } = form;
    const destination = publicProjectUrl(projectUrl);
    if (projectUrl.trim() && (!destination || !projectLinkKind(projectKind))) {
      return showToast('Enter a public HTTPS link and choose the correct link type.', 'error');
    }
    const payload = {
      ...fields,
      tech: processedTech,
      projectLink: destination ? { url: destination, kind: projectKind } : null,
    };

    if (editId) {
      updateMutation.mutate({ id: editId, payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  const isSaving = createMutation.isPending || updateMutation.isPending;

  return (
    <div className="space-y-8 font-sans">
      
      {confirmDelete && (
        <ConfirmModal
          message="Are you sure you want to remove this portfolio item from the showcase?"
          onConfirm={() => deleteMutation.mutate(confirmDelete)}
          onCancel={() => setConfirmDelete(null)}
          isDeleting={deleteMutation.isPending}
        />
      )}

      {/* Header Row */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Portfolio Manager</h1>
          <p className="text-gray-400 text-sm mt-1">Add, update, or remove portfolio items displaying on the client side page.</p>
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all duration-200 shadow-sm shadow-blue-200 active:scale-95 cursor-pointer shrink-0"
        >
          <Plus className="h-4 w-4" /> Add Item
        </button>
      </div>

      {/* Form Card */}
      {showForm && (
        <div id="portfolio-form" className="bg-white border-2 border-blue-100 rounded-2xl p-6 space-y-5 shadow-sm animate-fadeInSlide">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900">{editId ? '✏️ Edit Showcase Item' : '➕ Add Showcase Item'}</h3>
            <button onClick={resetForm} className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors"><X className="h-4 w-4" /></button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Type *</label>
              <div className="flex gap-2">
                {['Case Study', 'Insights'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, type: t }))}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold border transition-all duration-200 ${
                      form.type === t
                        ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                        : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}
                  >
                    {t === 'Case Study' ? <Layers className="h-4 w-4" /> : <BookOpen className="h-4 w-4" />}
                    {t === 'Case Study' ? 'Case Studies' : 'Insights / Blogs'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Category *</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                placeholder="e.g. E-Commerce, AI & Automation, Fintech"
                className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Project Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="Scale and optimize digital platform..."
                className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Highlight Stats / Metrics *</label>
              <input
                type="text"
                value={form.stats}
                onChange={(e) => setForm((p) => ({ ...p, stats: e.target.value }))}
                placeholder="e.g. +55% Conversion, $300M+ Reconciled"
                className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Description *</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              placeholder="Provide a detailed description of the project deliverables, bottlenecks, and engineering outcome..."
              className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
            />
          </div>

          <ImageUploader value={form.image} onChange={(v) => setForm((p) => ({ ...p, image: v }))} label="Showcase Cover Image *" />

          <fieldset className="grid grid-cols-1 sm:grid-cols-[2fr_1fr] gap-4">
            <legend className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Public project link (optional)</legend>
            <div>
              <label htmlFor="portfolio-project-url" className="block text-sm font-semibold text-gray-700 mb-1">External HTTPS URL</label>
              <input
                id="portfolio-project-url"
                type="url"
                maxLength={2048}
                aria-describedby="portfolio-project-hint"
                value={form.projectUrl}
                onChange={(e) => setForm((p) => ({ ...p, projectUrl: e.target.value }))}
                placeholder="https://public-project-site.com/"
                className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 focus-visible:ring-2 focus-visible:ring-blue-300"
              />
              <p id="portfolio-project-hint" className="mt-1 text-xs text-gray-500">Check the destination while signed out. Leave blank to keep Request Details.</p>
            </div>
            <div>
              <label htmlFor="portfolio-project-kind" className="block text-sm font-semibold text-gray-700 mb-1">Link type</label>
              <select
                id="portfolio-project-kind"
                value={form.projectKind}
                onChange={(e) => setForm((p) => ({ ...p, projectKind: e.target.value }))}
                className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 focus-visible:ring-2 focus-visible:ring-blue-300"
              >
                <option value="">Choose a type</option>
                {Object.entries(PORTFOLIO_LINK_LABELS).map(([kind, label]) => <option key={kind} value={kind}>{label}</option>)}
              </select>
            </div>
          </fieldset>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Technologies Used (comma separated)</label>
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="e.g. React, Node.js, AWS, TensorFlow"
              className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
            />
          </div>

          <div className="flex gap-3 pt-1">
            <button onClick={resetForm} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors">Cancel</button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-xl text-white text-sm font-bold transition-colors"
            >
              {isSaving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {isSaving ? 'Saving…' : editId ? 'Update Showcase' : 'Publish Item'}
            </button>
          </div>
        </div>
      )}

      {/* Grid of Items */}
      {isLoading ? (
        <div className="flex items-center justify-center h-48"><RefreshCw className="h-8 w-8 text-blue-500 animate-spin" /></div>
      ) : isError ? (
        <div className="flex flex-col items-center justify-center p-8 bg-white border border-gray-150 rounded-2xl shadow-sm text-center">
          <AlertCircle className="h-8 w-8 text-red-500 mb-2" />
          <p className="text-gray-900 font-bold">Failed to load data</p>
          <p className="text-gray-500 text-xs mt-1">Please ensure your database and backend instances are running.</p>
        </div>
      ) : portfolios.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 bg-white border border-gray-100 rounded-2xl shadow-sm text-gray-400">
          <FolderKanban className="h-12 w-12 mb-3 opacity-20" />
          <p className="text-sm font-semibold">No portfolio items found</p>
          <p className="text-xs mt-1">Click "Add Item" to post your first client case study</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 animate-fadeIn">
          {portfolios.map((item) => (
            <div
              key={item._id}
              className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-350 flex flex-col justify-between"
            >
              <div className="relative h-44 bg-gray-50 overflow-hidden">
                <img
                  src={resolveImage(item.image)}
                  alt={item.title}
                  className="h-full w-full object-cover group-hover:scale-103 transition-transform duration-500"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div className="absolute top-3 left-3 bg-slate-900/90 text-teal-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-slate-700/50">
                  {item.stats}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-[9px] font-extrabold uppercase bg-blue-600 text-white px-2 py-0.5 rounded-md">
                    {item.type}
                  </span>
                  <h4 className="text-white text-sm font-bold leading-tight mt-1.5 line-clamp-2">{item.title}</h4>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-gray-400 font-bold mb-2">Category: {item.category}</p>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 mb-4">{item.description}</p>
                </div>

                <div className="space-y-4 pt-3 border-t border-gray-100">
                  {item.tech && item.tech.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {item.tech.map((t, i) => (
                        <span key={i} className="text-[9px] font-semibold text-gray-500 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-full">{t}</span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      disabled={isSaving || deleteMutation.isPending}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 text-xs font-bold text-gray-500 hover:text-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      onClick={() => setConfirmDelete(item._id)}
                      disabled={isSaving || deleteMutation.isPending}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-200 text-xs font-bold text-gray-500 hover:text-red-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminPortfolio;
