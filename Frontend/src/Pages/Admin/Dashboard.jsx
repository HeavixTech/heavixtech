import { adminFetch } from '../../config/adminSession';
import React, { useState, useEffect, useRef } from 'react';
import toast from 'react-hot-toast';
import {
  Type, Layers, BookOpen, Users, Save, Plus, Pencil, Trash2,
  UploadCloud, X, RefreshCw, Link2, ImageIcon,
} from 'lucide-react';

import { API_BASE, getImageUrl } from '../../config/api';

// ─── Resolve image URL (supports relative /uploads/ and external http) ───────
const resolveImage = getImageUrl;

// ─── Toast helper using react-hot-toast ─────────────────────────────────────
const showToast = (message, type) => {
  if (type === 'success') toast.success(message);
  else toast.error(message);
};

// ─── Confirm Delete Modal ─────────────────────────────────────────────────────
const ConfirmModal = ({ message, onConfirm, onCancel }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/30 backdrop-blur-sm">
    <div className="bg-white border border-gray-100 rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl animate-fadeInSlide">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-10 w-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
          <Trash2 className="h-5 w-5 text-red-500" />
        </div>
        <div>
          <h3 className="text-gray-900 font-bold text-base">Delete Confirmation</h3>
          <p className="text-gray-500 text-xs mt-0.5">This action cannot be undone</p>
        </div>
      </div>
      <p className="text-gray-600 text-sm mb-6 leading-relaxed">{message}</p>
      <div className="flex gap-3">
        <button
          onClick={onCancel}
          className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-semibold transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 px-4 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition-colors shadow-sm shadow-red-200"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
);

// ─── Image Uploader ───────────────────────────────────────────────────────────
const ImageUploader = ({ value, onChange, label = 'Image' }) => {
  const fileRef = useRef();
  const [uploading, setUploading] = useState(false);
  const [mode, setMode] = useState('url'); // 'url' | 'file'
  const [urlInput, setUrlInput] = useState(value?.startsWith('http') ? value : '');

  useEffect(() => {
    if (value?.startsWith('http')) { setUrlInput(value); setMode('url'); }
    else if (value) { setMode('file'); }
  }, []);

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
      // Fallback: use object URL (won't persist)
      onChange(URL.createObjectURL(file));
    } finally {
      setUploading(false);
    }
  };

  const preview = value ? resolveImage(value) : null;

  return (
    <div>
      <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">{label}</label>

      {/* Mode Toggle */}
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
              mode === id
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {l}
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        {/* Preview Thumbnail */}
        <div
          onClick={() => mode === 'file' && fileRef.current?.click()}
          className={`relative h-20 w-24 rounded-xl overflow-hidden bg-gray-50 border-2 border-dashed shrink-0 flex items-center justify-center transition-all duration-200 ${
            mode === 'file' ? 'border-blue-300 cursor-pointer hover:border-blue-500 hover:bg-blue-50/50' : 'border-gray-200'
          }`}
        >
          {preview ? (
            <img src={preview} alt="preview" className="h-full w-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
          ) : (
            <ImageIcon className="h-6 w-6 text-gray-300" />
          )}
          {uploading && (
            <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
              <RefreshCw className="h-5 w-5 text-blue-500 animate-spin" />
            </div>
          )}
          {mode === 'file' && !uploading && (
            <div className="absolute inset-0 bg-blue-600/0 hover:bg-blue-600/10 flex items-end justify-center pb-1.5 transition-colors">
              <span className="text-[9px] font-bold text-blue-600 opacity-0 group-hover:opacity-100">Click</span>
            </div>
          )}
        </div>

        {/* Input area */}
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
              className="flex items-center justify-center gap-2 h-10 border-2 border-dashed border-gray-200 hover:border-blue-400 rounded-xl text-sm font-semibold text-gray-500 hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-200 disabled:opacity-50"
            >
              {uploading ? (
                <><RefreshCw className="h-4 w-4 animate-spin" /> Uploading…</>
              ) : (
                <><UploadCloud className="h-4 w-4" /> Choose image</>
              )}
            </button>
          )}
          {value && (
            <button
              type="button"
              onClick={() => { onChange(''); setUrlInput(''); }}
              className="text-xs text-red-400 hover:text-red-600 font-semibold text-left transition-colors"
            >
              × Remove image
            </button>
          )}
        </div>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </div>
  );
};

// ─── Shared Field Components ──────────────────────────────────────────────────
const FieldLabel = ({ children }) => (
  <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">{children}</label>
);

const TextInput = ({ value, onChange, placeholder, className = '' }) => (
  <input
    type="text"
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className={`w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all ${className}`}
  />
);

const TextArea = ({ value, onChange, placeholder, rows = 3 }) => (
  <textarea
    rows={rows}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className="w-full bg-white border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
  />
);

// ─── Stat Card ────────────────────────────────────────────────────────────────
const StatCard = ({ label, value, color, icon: Icon }) => (
  <div className={`bg-white border border-gray-100 rounded-2xl p-5 shadow-sm flex items-center gap-4`}>
    <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
      <Icon className="h-5 w-5" />
    </div>
    <div>
      <p className="text-2xl font-extrabold text-gray-900">{value}</p>
      <p className="text-xs font-semibold text-gray-400 mt-0.5">{label}</p>
    </div>
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// TAB 1 — Page Headings
// ─────────────────────────────────────────────────────────────────────────────
const HeadingsTab = ({ showToast, onStatsUpdate }) => {
  const [form, setForm] = useState({
    heroBadge: '', heroTitle: '', heroSubtitle: '',
    servicesSubtitle: '', servicesTitle: '',
    caseStudySubtitle: '', caseStudyTitle: '', caseStudyDesc: '',
    teamSubtitle: '', teamTitle: '',
  });
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminFetch(`${API_BASE}/settings`)
      .then((r) => r.json())
      .then((data) => { setForm(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await adminFetch(`${API_BASE}/settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) showToast('All headings saved!', 'success');
      else showToast('Save failed.', 'error');
    } catch { showToast('Backend connection error.', 'error'); }
    finally { setSaving(false); }
  };

  const sections = [
    {
      label: 'Hero Section',
      tag: 'heroBadge + heroTitle + heroSubtitle',
      color: 'bg-violet-50 text-violet-600',
      fields: [
        { key: 'heroBadge', label: 'Announcement Badge', multi: false, ph: 'e.g. Building at the Speed of AI' },
        { key: 'heroTitle', label: 'Main Headline', multi: true, ph: 'e.g. We help companies scale…' },
        { key: 'heroSubtitle', label: 'Subtitle / Description', multi: true, ph: 'Describe the company offering…' },
      ],
    },
    {
      label: 'Transform Your Business',
      tag: 'Services section',
      color: 'bg-blue-50 text-blue-600',
      fields: [
        { key: 'servicesSubtitle', label: 'Small Tag Label', multi: false, ph: 'e.g. OUR SERVICES' },
        { key: 'servicesTitle', label: 'Section Heading', multi: false, ph: 'e.g. Transform Your Business' },
      ],
    },
    {
      label: 'Featured Insights',
      tag: 'Case Studies & Blogs section',
      color: 'bg-teal-50 text-teal-600',
      fields: [
        { key: 'caseStudySubtitle', label: 'Small Tag Label', multi: false, ph: 'e.g. FEATURED INSIGHTS' },
        { key: 'caseStudyTitle', label: 'Section Heading', multi: true, ph: 'e.g. Stories of our transformations…' },
        { key: 'caseStudyDesc', label: 'Section Description', multi: false, ph: 'e.g. From Concept to Completion' },
      ],
    },
    {
      label: 'Team Section',
      tag: 'Engineers & Innovators section',
      color: 'bg-orange-50 text-orange-600',
      fields: [
        { key: 'teamSubtitle', label: 'Small Tag Label', multi: false, ph: 'e.g. OUR MINDS' },
        { key: 'teamTitle', label: 'Section Heading', multi: false, ph: 'e.g. Meet the Engineers & Innovators' },
      ],
    },
  ];

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <RefreshCw className="h-7 w-7 text-blue-500 animate-spin" />
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">Page Headings</h2>
          <p className="text-gray-500 text-sm mt-0.5">Control all visible text headings and descriptions across the homepage.</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-bold rounded-xl transition-all duration-200 shadow-sm shadow-blue-200 active:scale-95 shrink-0"
        >
          {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {saving ? 'Saving…' : 'Save All Headings'}
        </button>
      </div>

      {sections.map((section) => (
        <div key={section.label} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${section.color}`}>{section.label}</span>
            <span className="text-xs text-gray-400">{section.tag}</span>
          </div>
          <div className="space-y-4">
            {section.fields.map((field) => (
              <div key={field.key}>
                <FieldLabel>{field.label}</FieldLabel>
                {field.multi ? (
                  <TextArea
                    value={form[field.key] || ''}
                    onChange={(e) => setForm((p) => ({ ...p, [field.key]: e.target.value }))}
                    placeholder={field.ph}
                  />
                ) : (
                  <TextInput
                    value={form[field.key] || ''}
                    onChange={(e) => setForm((p) => ({ ...p, [field.key]: e.target.value }))}
                    placeholder={field.ph}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// TAB 2 — Services CRUD
// ─────────────────────────────────────────────────────────────────────────────
const ServicesTab = ({ showToast }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [form, setForm] = useState({ title: '', image: '', link: '' });
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    adminFetch(`${API_BASE}/services`)
      .then((r) => r.json())
      .then((d) => { setItems(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const resetForm = () => { setForm({ title: '', image: '', link: '' }); setEditId(null); setShowForm(false); };

  const openEdit = (item) => {
    setForm({ title: item.title, image: item.image || '', link: item.link || '' });
    setEditId(item._id);
    setShowForm(true);
    requestAnimationFrame(() => document.getElementById('svc-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const handleSave = async () => {
    if (!form.title) return showToast('Title is required.', 'error');
    if (!form.image) return showToast('An image URL or uploaded file is required.', 'error');
    setSaving(true);
    try {
      const url = editId ? `${API_BASE}/services/${editId}` : `${API_BASE}/services`;
      const res = await adminFetch(url, {
        method: editId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) { showToast(editId ? 'Service updated!' : 'Service created!', 'success'); resetForm(); load(); }
      else showToast('Failed to save.', 'error');
    } catch { showToast('Backend connection error.', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      const res = await adminFetch(`${API_BASE}/services/${id}`, { method: 'DELETE' });
      if (res.ok) { showToast('Service deleted.', 'success'); load(); }
      else showToast('Failed to delete.', 'error');
    } catch { showToast('Connection error.', 'error'); }
    finally { setConfirmDelete(null); }
  };

  return (
    <div className="space-y-6">
      {confirmDelete && (
        <ConfirmModal
          message="Are you sure you want to delete this service? It will immediately disappear from the homepage."
          onConfirm={() => handleDelete(confirmDelete)}
          onCancel={() => setConfirmDelete(null)}
        />
      )}

      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">Services</h2>
          <p className="text-gray-500 text-sm mt-0.5">Manage "Transform Your Business" service cards on the homepage. <span className="font-semibold text-blue-500">{items.length} active</span></p>
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all duration-200 shadow-sm shadow-blue-200 active:scale-95 shrink-0"
        >
          <Plus className="h-4 w-4" /> Add Service
        </button>
      </div>

      {/* Inline Form */}
      {showForm && (
        <div id="svc-form" className="bg-white border-2 border-blue-100 rounded-2xl p-6 space-y-5 shadow-sm animate-fadeInSlide">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900">{editId ? '✏️ Edit Service' : '➕ New Service'}</h3>
            <button onClick={resetForm} className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div>
            <FieldLabel>Service Title *</FieldLabel>
            <TextInput value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} placeholder="e.g. Generative AI" />
          </div>
          <ImageUploader value={form.image} onChange={(v) => setForm((p) => ({ ...p, image: v }))} label="Card Background Image *" />
          <div>
            <FieldLabel>Link URL (optional)</FieldLabel>
            <TextInput value={form.link} onChange={(e) => setForm((p) => ({ ...p, link: e.target.value }))} placeholder="/services/generative-ai" />
          </div>
          <div className="flex gap-3 pt-1">
            <button onClick={resetForm} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors">
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-xl text-white text-sm font-bold transition-colors"
            >
              {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {saving ? 'Saving…' : editId ? 'Update Service' : 'Add Service'}
            </button>
          </div>
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-40"><RefreshCw className="h-7 w-7 text-blue-500 animate-spin" /></div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 bg-white border border-gray-100 rounded-2xl shadow-sm text-gray-400">
          <Layers className="h-12 w-12 mb-3 opacity-20" />
          <p className="text-sm font-semibold">No services yet</p>
          <p className="text-xs mt-1">Click "Add Service" to create the first one</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {items.map((item) => (
            <div
              key={item._id}
              className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-300"
            >
              <div className="relative h-40 bg-gray-50 overflow-hidden">
                {item.image ? (
                  <img
                    src={resolveImage(item.image)}
                    alt={item.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center">
                    <ImageIcon className="h-8 w-8 text-gray-300" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
                <h4 className="absolute bottom-3 left-4 right-4 text-white text-sm font-bold leading-tight">{item.title}</h4>
              </div>
              <div className="flex gap-2 p-3">
                <button
                  onClick={() => openEdit(item)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 text-xs font-bold text-gray-500 hover:text-blue-600 transition-all duration-200"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  onClick={() => setConfirmDelete(item._id)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-200 text-xs font-bold text-gray-500 hover:text-red-500 transition-all duration-200"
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

// ─────────────────────────────────────────────────────────────────────────────
// TAB 3 — Case Studies & Blogs CRUD
// ─────────────────────────────────────────────────────────────────────────────
const InsightsTab = ({ showToast }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [form, setForm] = useState({ type: 'Case Study', title: '', image: '' });
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    adminFetch(`${API_BASE}/case-studies`)
      .then((r) => r.json())
      .then((d) => { setItems(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const resetForm = () => { setForm({ type: 'Case Study', title: '', image: '' }); setEditId(null); setShowForm(false); };

  const openEdit = (item) => {
    setForm({ type: item.type, title: item.title, image: item.image || '' });
    setEditId(item._id);
    setShowForm(true);
    requestAnimationFrame(() => document.getElementById('ins-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const handleSave = async () => {
    if (!form.title) return showToast('Title is required.', 'error');
    setSaving(true);
    try {
      const url = editId ? `${API_BASE}/case-studies/${editId}` : `${API_BASE}/case-studies`;
      const res = await adminFetch(url, {
        method: editId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) { showToast(editId ? 'Updated!' : 'Created!', 'success'); resetForm(); load(); }
      else showToast('Failed to save.', 'error');
    } catch { showToast('Connection error.', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      const res = await adminFetch(`${API_BASE}/case-studies/${id}`, { method: 'DELETE' });
      if (res.ok) { showToast('Deleted.', 'success'); load(); }
      else showToast('Failed.', 'error');
    } catch { showToast('Error.', 'error'); }
    finally { setConfirmDelete(null); }
  };

  const typeConfig = {
    'Case Study': { color: 'bg-teal-50 text-teal-700 border-teal-200', dot: 'bg-teal-400' },
    'Blogs': { color: 'bg-purple-50 text-purple-700 border-purple-200', dot: 'bg-purple-400' },
  };

  return (
    <div className="space-y-6">
      {confirmDelete && (
        <ConfirmModal
          message="Delete this insight? It will be removed from the homepage immediately."
          onConfirm={() => handleDelete(confirmDelete)}
          onCancel={() => setConfirmDelete(null)}
        />
      )}

      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">Featured Insights</h2>
          <p className="text-gray-500 text-sm mt-0.5">Case Studies and Blog posts shown in the homepage grid. <span className="font-semibold text-teal-600">{items.filter((i) => i.type === 'Case Study').length} case studies</span> · <span className="font-semibold text-purple-600">{items.filter((i) => i.type === 'Blogs').length} blogs</span></p>
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all duration-200 shadow-sm shadow-blue-200 active:scale-95 shrink-0"
        >
          <Plus className="h-4 w-4" /> Add Insight
        </button>
      </div>

      {showForm && (
        <div id="ins-form" className="bg-white border-2 border-blue-100 rounded-2xl p-6 space-y-5 shadow-sm animate-fadeInSlide">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900">{editId ? '✏️ Edit Insight' : '➕ New Insight'}</h3>
            <button onClick={resetForm} className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors"><X className="h-4 w-4" /></button>
          </div>

          {/* Type toggle */}
          <div>
            <FieldLabel>Type *</FieldLabel>
            <div className="flex gap-2">
              {['Case Study', 'Blogs'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, type: t }))}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold border transition-all duration-200 ${
                    form.type === t
                      ? 'bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-200'
                      : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {t === 'Case Study' ? <Layers className="h-4 w-4" /> : <BookOpen className="h-4 w-4" />}
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <FieldLabel>Title *</FieldLabel>
            <TextArea value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} placeholder="Write the insight title…" rows={2} />
          </div>

          <ImageUploader value={form.image} onChange={(v) => setForm((p) => ({ ...p, image: v }))} label="Card Image (optional)" />

          <div className="flex gap-3 pt-1">
            <button onClick={resetForm} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors">Cancel</button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-xl text-white text-sm font-bold transition-colors"
            >
              {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {saving ? 'Saving…' : editId ? 'Update' : 'Add Insight'}
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center h-40"><RefreshCw className="h-7 w-7 text-blue-500 animate-spin" /></div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 bg-white border border-gray-100 rounded-2xl shadow-sm text-gray-400">
          <BookOpen className="h-12 w-12 mb-3 opacity-20" />
          <p className="text-sm font-semibold">No insights yet</p>
          <p className="text-xs mt-1">Click "Add Insight" to publish the first one</p>
        </div>
      ) : (
        <div className="space-y-2">
          {items.map((item) => {
            const cfg = typeConfig[item.type] || typeConfig['Blogs'];
            return (
              <div key={item._id} className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:border-blue-100 hover:shadow-md transition-all duration-300 group">
                <div className="h-14 w-20 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 shrink-0 flex items-center justify-center">
                  {item.image ? (
                    <img src={resolveImage(item.image)} alt={item.title} className="h-full w-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-slate-100 to-indigo-100 flex items-center justify-center">
                      <Layers className="h-5 w-5 text-indigo-300" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-lg border mb-1.5 ${cfg.color}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                    {item.type}
                  </span>
                  <p className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2">{item.title}</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => openEdit(item)} className="p-2 rounded-xl bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 text-gray-400 hover:text-blue-600 transition-all duration-200">
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => setConfirmDelete(item._id)} className="p-2 rounded-xl bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-200 text-gray-400 hover:text-red-500 transition-all duration-200">
                    <Trash2 className="h-3.5 w-3.5" />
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

// ─────────────────────────────────────────────────────────────────────────────
// TAB 4 — Team Members CRUD
// ─────────────────────────────────────────────────────────────────────────────
const TeamTab = ({ showToast }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [form, setForm] = useState({ name: '', role: '', image: '' });
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    adminFetch(`${API_BASE}/team`)
      .then((r) => r.json())
      .then((d) => { setItems(Array.isArray(d) ? d : []); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const resetForm = () => { setForm({ name: '', role: '', image: '' }); setEditId(null); setShowForm(false); };

  const openEdit = (item) => {
    setForm({ name: item.name, role: item.role, image: item.image || '' });
    setEditId(item._id);
    setShowForm(true);
    requestAnimationFrame(() => document.getElementById('team-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };

  const handleSave = async () => {
    if (!form.name || !form.role) return showToast('Name and role are required.', 'error');
    if (!form.image) return showToast('A profile photo is required.', 'error');
    setSaving(true);
    try {
      const url = editId ? `${API_BASE}/team/${editId}` : `${API_BASE}/team`;
      const res = await adminFetch(url, {
        method: editId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) { showToast(editId ? 'Member updated!' : 'Member added!', 'success'); resetForm(); load(); }
      else showToast('Failed to save.', 'error');
    } catch { showToast('Connection error.', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      const res = await adminFetch(`${API_BASE}/team/${id}`, { method: 'DELETE' });
      if (res.ok) { showToast('Member removed.', 'success'); load(); }
      else showToast('Failed.', 'error');
    } catch { showToast('Error.', 'error'); }
    finally { setConfirmDelete(null); }
  };

  return (
    <div className="space-y-6">
      {confirmDelete && (
        <ConfirmModal
          message="Remove this team member from the homepage? This cannot be undone."
          onConfirm={() => handleDelete(confirmDelete)}
          onCancel={() => setConfirmDelete(null)}
        />
      )}

      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900">Team Members</h2>
          <p className="text-gray-500 text-sm mt-0.5">Manage Engineers & Innovators displayed in the homepage marquee. <span className="font-semibold text-blue-500">{items.length} members</span></p>
        </div>
        <button
          onClick={() => { resetForm(); setShowForm(true); }}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all duration-200 shadow-sm shadow-blue-200 active:scale-95 shrink-0"
        >
          <Plus className="h-4 w-4" /> Add Member
        </button>
      </div>

      {showForm && (
        <div id="team-form" className="bg-white border-2 border-blue-100 rounded-2xl p-6 space-y-5 shadow-sm animate-fadeInSlide">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-gray-900">{editId ? '✏️ Edit Member' : '➕ New Member'}</h3>
            <button onClick={resetForm} className="text-gray-400 hover:text-gray-600 p-1 rounded-lg hover:bg-gray-100 transition-colors"><X className="h-4 w-4" /></button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <FieldLabel>Full Name *</FieldLabel>
              <TextInput value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} placeholder="e.g. Dr. Sarah K." />
            </div>
            <div>
              <FieldLabel>Role / Title *</FieldLabel>
              <TextInput value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))} placeholder="e.g. Chief Executive Officer" />
            </div>
          </div>
          <ImageUploader value={form.image} onChange={(v) => setForm((p) => ({ ...p, image: v }))} label="Profile Photo *" />
          <div className="flex gap-3 pt-1">
            <button onClick={resetForm} className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-600 text-sm font-semibold hover:bg-gray-50 transition-colors">Cancel</button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 rounded-xl text-white text-sm font-bold transition-colors"
            >
              {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              {saving ? 'Saving…' : editId ? 'Update Member' : 'Add Member'}
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center h-40"><RefreshCw className="h-7 w-7 text-blue-500 animate-spin" /></div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 bg-white border border-gray-100 rounded-2xl shadow-sm text-gray-400">
          <Users className="h-12 w-12 mb-3 opacity-20" />
          <p className="text-sm font-semibold">No team members yet</p>
          <p className="text-xs mt-1">Add the first member to populate the homepage marquee</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {items.map((member) => (
            <div key={member._id} className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-300">
              <div className="relative h-44 bg-gray-50 overflow-hidden">
                {member.image ? (
                  <img
                    src={resolveImage(member.image)}
                    alt={member.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
                    <Users className="h-10 w-10 text-blue-200" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4">
                  <p className="text-white text-sm font-bold leading-snug">{member.name}</p>
                  <p className="text-white/70 text-xs mt-0.5">{member.role}</p>
                </div>
              </div>
              <div className="flex gap-2 p-3">
                <button onClick={() => openEdit(member)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-gray-50 hover:bg-blue-50 border border-gray-200 hover:border-blue-200 text-xs font-bold text-gray-500 hover:text-blue-600 transition-all duration-200">
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </button>
                <button onClick={() => setConfirmDelete(member._id)} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-gray-50 hover:bg-red-50 border border-gray-200 hover:border-red-200 text-xs font-bold text-gray-500 hover:text-red-500 transition-all duration-200">
                  <Trash2 className="h-3.5 w-3.5" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN DASHBOARD
// ─────────────────────────────────────────────────────────────────────────────
const TABS = [
  { id: 'headings', label: 'Page Headings', icon: Type, desc: 'Titles & subtitles' },
  { id: 'services', label: 'Services', icon: Layers, desc: 'Transform section' },
  { id: 'insights', label: 'Insights', icon: BookOpen, desc: 'Case studies & blogs' },
  { id: 'team', label: 'Team', icon: Users, desc: 'Engineers & innovators' },
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('headings');
  const [counts, setCounts] = useState({ services: 0, insights: 0, team: 0 });

  useEffect(() => {
    Promise.all([
      adminFetch(`${API_BASE}/services`).then((r) => r.json()).catch(() => []),
      adminFetch(`${API_BASE}/case-studies`).then((r) => r.json()).catch(() => []),
      adminFetch(`${API_BASE}/team`).then((r) => r.json()).catch(() => []),
    ]).then(([s, c, t]) => {
      setCounts({
        services: Array.isArray(s) ? s.length : 0,
        insights: Array.isArray(c) ? c.length : 0,
        team: Array.isArray(t) ? t.length : 0,
      });
    });
  }, [activeTab]);

  return (
    <div className="space-y-8">

      {/* Page Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Homepage Manager</h1>
          <p className="text-gray-400 text-sm mt-1">All changes are reflected in real-time on the public homepage.</p>
        </div>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-xs font-bold px-4 py-2 rounded-xl border border-gray-200 bg-white text-gray-600 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50/50 transition-all duration-200 shadow-sm"
        >
          <span>↗</span> Preview Homepage
        </a>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        <StatCard label="Active Services" value={counts.services} color="bg-blue-50 text-blue-600" icon={Layers} />
        <StatCard label="Published Insights" value={counts.insights} color="bg-teal-50 text-teal-600" icon={BookOpen} />
        <StatCard label="Team Members" value={counts.team} color="bg-violet-50 text-violet-600" icon={Users} />
      </div>

      {/* Tabs */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        {/* Tab Bar */}
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-5 py-4 text-sm font-bold whitespace-nowrap border-b-2 transition-all duration-200 shrink-0 ${
                  isActive
                    ? 'border-blue-600 text-blue-600 bg-blue-50/60'
                    : 'border-transparent text-gray-400 hover:text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className={`flex items-center justify-center h-7 w-7 rounded-lg transition-all duration-200 ${
                  isActive ? 'bg-blue-600 text-white shadow-sm shadow-blue-200' : 'bg-gray-100 text-gray-400'
                }`}>
                  <Icon className="h-3.5 w-3.5" />
                </span>
                <span className="hidden sm:block">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'headings' && <HeadingsTab showToast={showToast} />}
          {activeTab === 'services' && <ServicesTab showToast={showToast} />}
          {activeTab === 'insights' && <InsightsTab showToast={showToast} />}
          {activeTab === 'team' && <TeamTab showToast={showToast} />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
