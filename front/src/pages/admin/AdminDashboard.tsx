import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { usePortfolio } from '../../context/PortfolioContext';
import {
  createResource,
  deleteResource,
  getResource,
  reorderResource,
  updateResource,
  uploadFile,
} from '../../services/adminService';
import { OwnedStocksPanel } from '../../components/stocks/OwnedStocksPanel';

type FieldType = 'text' | 'textarea' | 'number' | 'boolean' | 'array' | 'json';

interface FieldConfig {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
}

interface ResourceConfig {
  key: string;
  label: string;
  endpoint: string;
  fields: FieldConfig[];
  titleField?: string;
  group?: string;
  clientFilter?: (item: any) => boolean;
  fixedValues?: Record<string, any>;
  hiddenFieldKeys?: string[];
  description?: string;
}

const resources: ResourceConfig[] = [
  {
    key: 'profile',
    label: 'Profile',
    endpoint: 'profile',
    titleField: 'name',
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'greeting', label: 'Greeting', type: 'text' },
      { key: 'roles', label: 'Roles (comma separated)', type: 'array' },
      { key: 'headline', label: 'Headline', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'profileImage', label: 'Profile Image URL/Path', type: 'text' },
      { key: 'heroTags', label: 'Hero Tags (comma separated)', type: 'array' },
      { key: 'ctaPrimaryText', label: 'Primary CTA Text', type: 'text' },
      { key: 'ctaPrimaryLink', label: 'Primary CTA Link', type: 'text' },
      { key: 'ctaSecondaryText', label: 'Secondary CTA Text', type: 'text' },
      { key: 'ctaSecondaryLink', label: 'Secondary CTA Link', type: 'text' },
      { key: 'isActive', label: 'Active', type: 'boolean' },
    ],
  },
  {
    key: 'about',
    label: 'About',
    endpoint: 'about',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'subtitle', label: 'Subtitle', type: 'text' },
      { key: 'paragraphs', label: 'Paragraphs (one per line)', type: 'array' },
      { key: 'highlights', label: 'Highlights JSON [{label,value}]', type: 'json' },
      { key: 'image', label: 'Image URL', type: 'text' },
      { key: 'displayOrder', label: 'Display Order', type: 'number' },
      { key: 'isEnabled', label: 'Enabled', type: 'boolean' },
    ],
  },
  {
    key: 'skills',
    label: 'Skills',
    endpoint: 'skills',
    titleField: 'name',
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'category', label: 'Category', type: 'text' },
      { key: 'proficiencyLevel', label: 'Proficiency Level', type: 'text' },
      { key: 'icon', label: 'Icon', type: 'text' },
      { key: 'displayOrder', label: 'Display Order', type: 'number' },
      { key: 'isEnabled', label: 'Enabled', type: 'boolean' },
    ],
  },
  {
    key: 'experience',
    label: 'Experience',
    endpoint: 'experience',
    titleField: 'role',
    fields: [
      { key: 'role', label: 'Role', type: 'text' },
      { key: 'company', label: 'Company', type: 'text' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'startDate', label: 'Start Date', type: 'text' },
      { key: 'endDate', label: 'End Date', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'highlights', label: 'Highlights (one per line)', type: 'array' },
      { key: 'technologies', label: 'Technologies (comma separated)', type: 'array' },
      { key: 'displayOrder', label: 'Display Order', type: 'number' },
      { key: 'isEnabled', label: 'Enabled', type: 'boolean' },
    ],
  },
  {
    key: 'projects',
    label: 'Projects',
    endpoint: 'projects',
    titleField: 'name',
    fields: [
      { key: 'name', label: 'Name', type: 'text' },
      { key: 'category', label: 'Category', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'technologies', label: 'Technologies (comma separated)', type: 'array' },
      { key: 'image', label: 'Image URL', type: 'text' },
      { key: 'githubUrl', label: 'GitHub URL', type: 'text' },
      { key: 'liveDemoUrl', label: 'Live Demo URL', type: 'text' },
      { key: 'featured', label: 'Featured', type: 'boolean' },
      { key: 'displayOrder', label: 'Display Order', type: 'number' },
      { key: 'isEnabled', label: 'Enabled', type: 'boolean' },
    ],
  },
  {
    key: 'education',
    label: 'Education',
    endpoint: 'education',
    titleField: 'institution',
    fields: [
      { key: 'institution', label: 'Institution', type: 'text' },
      { key: 'degree', label: 'Degree', type: 'text' },
      { key: 'field', label: 'Field', type: 'text' },
      { key: 'startDate', label: 'Start Date', type: 'text' },
      { key: 'endDate', label: 'End Date', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'grade', label: 'Grade', type: 'text' },
      { key: 'displayOrder', label: 'Display Order', type: 'number' },
      { key: 'isEnabled', label: 'Enabled', type: 'boolean' },
    ],
  },
  {
    key: 'achievements',
    label: 'Achievements',
    endpoint: 'achievements',
    titleField: 'title',
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'issuer', label: 'Issuer', type: 'text' },
      { key: 'date', label: 'Date', type: 'text' },
      { key: 'url', label: 'URL', type: 'text' },
      { key: 'displayOrder', label: 'Display Order', type: 'number' },
      { key: 'isEnabled', label: 'Enabled', type: 'boolean' },
    ],
  },
  {
    key: 'social-links',
    label: 'Social Links',
    endpoint: 'social-links',
    titleField: 'platform',
    fields: [
      { key: 'platform', label: 'Platform', type: 'text' },
      { key: 'label', label: 'Label', type: 'text' },
      { key: 'url', label: 'URL', type: 'text' },
      { key: 'icon', label: 'Icon', type: 'text' },
      { key: 'displayOrder', label: 'Display Order', type: 'number' },
      { key: 'isEnabled', label: 'Enabled', type: 'boolean' },
    ],
  },
  {
    key: 'contact',
    label: 'Contact Info',
    endpoint: 'contact',
    titleField: 'email',
    fields: [
      { key: 'email', label: 'Email', type: 'text' },
      { key: 'phone', label: 'Phone', type: 'text' },
      { key: 'location', label: 'Location', type: 'text' },
      { key: 'headline', label: 'Headline', type: 'text' },
      { key: 'subtext', label: 'Subtext', type: 'textarea' },
      { key: 'availability', label: 'Availability', type: 'text' },
      { key: 'isEnabled', label: 'Enabled', type: 'boolean' },
    ],
  },
  {
    key: 'sections',
    label: 'Section Settings',
    endpoint: 'sections',
    titleField: 'label',
    fields: [
      { key: 'key', label: 'Key', type: 'text' },
      { key: 'label', label: 'Label', type: 'text' },
      { key: 'path', label: 'Path', type: 'text' },
      { key: 'displayOrder', label: 'Display Order', type: 'number' },
      { key: 'enabled', label: 'Enabled', type: 'boolean' },
    ],
  },
  {
    key: 'custom-pages',
    label: 'Custom Pages (Settings)',
    endpoint: 'custom-pages',
    titleField: 'title',
    group: 'Custom Pages',
    description: 'Create/edit custom pages here. After creating a page, use its page-specific "Manage Content" entry below to add items/details (e.g. stocks, cards).',
    fields: [
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'slug', label: 'Slug (unique, e.g. investment)', type: 'text' },
      { key: 'path', label: 'Path (e.g. /investment)', type: 'text' },
      { key: 'navLabel', label: 'Navbar Label', type: 'text' },
      { key: 'sectionLabel', label: 'Section Label (small top text)', type: 'text' },
      { key: 'heading', label: 'Heading', type: 'text' },
      { key: 'accent', label: 'Accent Heading', type: 'text' },
      { key: 'subheading', label: 'Subheading', type: 'textarea' },
      { key: 'template', label: 'Template (circular/cards)', type: 'text', placeholder: 'circular' },
      { key: 'displayOrder', label: 'Display Order', type: 'number' },
      { key: 'enabled', label: 'Enabled', type: 'boolean' },
    ],
  },
  {
    key: 'custom-page-items',
    label: 'All Custom Page Items',
    endpoint: 'custom-page-items',
    titleField: 'title',
    group: 'Custom Pages',
    description: 'Advanced view of all custom page items. Prefer the page-specific "Manage Content" entries below for easier adding/editing.',
    fields: [
      { key: 'page', label: 'Page ID (Custom Page _id)', type: 'text' },
      { key: 'pagePath', label: 'Page Path (must match page path, e.g. /investment)', type: 'text' },
      { key: 'title', label: 'Title / Name', type: 'text', placeholder: 'e.g. Stock name or item title' },
      { key: 'subtitle', label: 'Subtitle', type: 'text', placeholder: 'e.g. TICKER • Company Name' },
      { key: 'description', label: 'Description / Notes', type: 'textarea' },
      { key: 'meta', label: 'Details (comma separated)', type: 'array', placeholder: 'e.g. Buy Date: 01/01/2026, Qty: 10, Buy Price: ₹100' },
      { key: 'footer', label: 'Badge / Status', type: 'text', placeholder: 'e.g. Holding, Sold' },
      { key: 'image', label: 'Image URL', type: 'text' },
      { key: 'link', label: 'Link URL', type: 'text' },
      { key: 'displayOrder', label: 'Display Order', type: 'number' },
      { key: 'isEnabled', label: 'Enabled', type: 'boolean' },
    ],
  },
];

function toFormValue(value: any, type: FieldType) {
  if (type === 'array') {
    if (Array.isArray(value)) {
      // paragraphs/highlights-like simple string arrays handled by newline or comma in specific cases; default join
      if (value.length && typeof value[0] === 'object') return JSON.stringify(value, null, 2);
      return value.join(', ');
    }
    return '';
  }
  if (type === 'json') return value ? JSON.stringify(value, null, 2) : '';
  if (type === 'boolean') return Boolean(value);
  if (type === 'number') return value ?? 0;
  return value ?? '';
}

function fromFormValue(raw: any, type: FieldType, key: string) {
  if (type === 'array') {
    const str = String(raw ?? '').trim();
    if (!str) return [];
    // special case: paragraphs/highlights entered as lines
    if (key === 'paragraphs' || key === 'highlights') {
      if (str.startsWith('[')) {
        try { return JSON.parse(str); } catch { return str.split('\n').map((s) => s.trim()).filter(Boolean); }
      }
      return str.split('\n').map((s) => s.trim()).filter(Boolean);
    }
    if (str.startsWith('[')) {
      try { return JSON.parse(str); } catch { /* fallthrough */ }
    }
    return str.split(',').map((s) => s.trim()).filter(Boolean);
  }
  if (type === 'json') {
    const str = String(raw ?? '').trim();
    if (!str) return key === 'highlights' ? [] : undefined;
    try { return JSON.parse(str); } catch { return str; }
  }
  if (type === 'boolean') return Boolean(raw);
  if (type === 'number') {
    const n = Number(raw);
    return Number.isFinite(n) ? n : 0;
  }
  return raw;
}

function ResourceManager({ config, onChanged }: { config: ResourceConfig; onChanged?: () => void }) {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<any | null>(null);
  const [form, setForm] = useState<Record<string, any>>({});
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getResource<any>(config.endpoint);
      const arr = Array.isArray(data) ? data : [];
      setItems(config.clientFilter ? arr.filter(config.clientFilter) : arr);
    } catch (e: any) {
      setError(e?.response?.data?.message || e?.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [config.endpoint, config.key]);

  const openCreate = () => {
    const initial: Record<string, any> = { ...(config.fixedValues || {}) };
    config.fields.forEach((f) => {
      if (initial[f.key] !== undefined) return;
      initial[f.key] = f.type === 'boolean' ? true : f.type === 'number' ? 0 : f.type === 'array' || f.type === 'json' ? '' : '';
      if (f.key === 'isEnabled' || f.key === 'enabled' || f.key === 'isActive') initial[f.key] = true;
    });
    if (config.fixedValues) Object.assign(initial, config.fixedValues);
    setEditing({});
    setForm(initial);
  };

  const openEdit = (item: any) => {
    const next: Record<string, any> = { ...(config.fixedValues || {}) };
    config.fields.forEach((f) => {
      next[f.key] = toFormValue(item[f.key], f.type);
    });
    if (config.fixedValues) Object.assign(next, config.fixedValues);
    setEditing(item);
    setForm(next);
  };

  const onSave = async () => {
    try {
      setSaving(true);
      const payload: Record<string, any> = { ...(config.fixedValues || {}) };
      config.fields.forEach((f) => {
        payload[f.key] = fromFormValue(form[f.key], f.type, f.key);
      });
      if (config.fixedValues) Object.assign(payload, config.fixedValues);
      if (editing && editing._id) {
        await updateResource(config.endpoint, editing._id, payload);
      } else {
        await createResource(config.endpoint, payload);
      }
      setEditing(null);
      await load();
      onChanged?.();
    } catch (e: any) {
      alert(e?.response?.data?.message || e?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const onDelete = async (id: string) => {
    if (!confirm('Delete this item?')) return;
    try {
      await deleteResource(config.endpoint, id);
      await load();
      onChanged?.();
    } catch (e: any) {
      alert(e?.response?.data?.message || e?.message || 'Delete failed');
    }
  };

  const onToggle = async (item: any) => {
    const key = item.isEnabled !== undefined ? 'isEnabled' : item.enabled !== undefined ? 'enabled' : item.isActive !== undefined ? 'isActive' : null;
    if (!key) return;
    try {
      await updateResource(config.endpoint, item._id, { [key]: !item[key] });
      await load();
      onChanged?.();
    } catch (e: any) {
      alert(e?.response?.data?.message || e?.message || 'Update failed');
    }
  };

  const move = async (index: number, dir: -1 | 1) => {
    const arr = [...items];
    const j = index + dir;
    if (j < 0 || j >= arr.length) return;
    [arr[index], arr[j]] = [arr[j], arr[index]];
    const updates = arr.map((it, i) => ({ id: it._id, displayOrder: i + 1 }));
    try {
      await reorderResource(config.endpoint, updates);
      await load();
      onChanged?.();
    } catch (e: any) {
      alert(e?.response?.data?.message || e?.message || 'Reorder failed');
    }
  };

  const onUpload = async (file: File, fieldKey: string) => {
    try {
      setUploading(true);
      const res = await uploadFile(file);
      setForm((f) => ({ ...f, [fieldKey]: res.url || res.path }));
    } catch (e: any) {
      alert(e?.response?.data?.message || e?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const visibleFields = config.fields.filter((f) => !config.hiddenFieldKeys?.includes(f.key));

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-xl font-semibold text-white">{config.label}</h2>
          {config.description && <p className="mt-1 text-sm text-slate-400">{config.description}</p>}
        </div>
        <button onClick={openCreate} className="w-full shrink-0 rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-[#0b0b0f] hover:bg-orange-400 sm:w-auto">Add New</button>
      </div>
      {loading && <div className="text-slate-400">Loading...</div>}
      {error && <div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</div>}

      <div className="space-y-3">
        {items.map((item, idx) => (
          <div key={item._id} className="rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 flex-1">
                <div className="font-medium text-white break-words">{item[config.titleField || 'name'] || item.title || item.label || item.role || item.institution || item.platform || item._id}</div>
                <div className="text-xs text-slate-400 break-all">
                  ID: {item._id}
                  {item.displayOrder != null ? ` • Order: ${item.displayOrder}` : ''}
                  {item.pagePath ? ` • Page: ${item.pagePath}` : ''}
                  {item.subtitle ? ` • ${item.subtitle}` : ''}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {(item.isEnabled !== undefined || item.enabled !== undefined || item.isActive !== undefined) && (
                  <button onClick={() => onToggle(item)} className="rounded-md border border-white/15 px-3 py-1.5 text-xs text-slate-200 hover:border-orange-400/50">
                    {(item.isEnabled ?? item.enabled ?? item.isActive) ? 'Disable' : 'Enable'}
                  </button>
                )}
                {item.displayOrder != null && (
                  <>
                    <button onClick={() => move(idx, -1)} className="rounded-md border border-white/15 px-2 py-1.5 text-xs text-slate-200 hover:border-orange-400/50">↑</button>
                    <button onClick={() => move(idx, 1)} className="rounded-md border border-white/15 px-2 py-1.5 text-xs text-slate-200 hover:border-orange-400/50">↓</button>
                  </>
                )}
                <button onClick={() => openEdit(item)} className="rounded-md border border-orange-400/40 px-3 py-1.5 text-xs text-orange-200 hover:bg-orange-500/10">Edit</button>
                <button onClick={() => onDelete(item._id)} className="rounded-md border border-red-500/40 px-3 py-1.5 text-xs text-red-200 hover:bg-red-500/10">Delete</button>
              </div>
            </div>
          </div>
        ))}
        {!loading && items.length === 0 && <div className="rounded-xl border border-dashed border-white/15 p-6 text-center text-slate-400">No items yet. Click &quot;Add New&quot; to add details/items for this page.</div>}
      </div>

      {editing && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#111318] p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">{editing._id ? 'Edit' : 'Create'} {config.label}</h3>
              <button onClick={() => setEditing(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {visibleFields.map((f) => (
                <div key={f.key} className={f.type === 'textarea' || f.type === 'json' ? 'sm:col-span-2' : ''}>
                  <label className="mb-1 block text-sm text-slate-300">{f.label}</label>
                  {f.type === 'boolean' ? (
                    <label className="inline-flex items-center gap-2 text-sm text-slate-200">
                      <input type="checkbox" checked={Boolean(form[f.key])} onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.checked }))} />
                      Enabled / True
                    </label>
                  ) : f.type === 'textarea' || f.type === 'json' || (f.type === 'array' && (f.key === 'paragraphs' || f.key === 'highlights')) ? (
                    <textarea
                      value={form[f.key] ?? ''}
                      onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
                      rows={f.type === 'json' ? 6 : 4}
                      className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-orange-400/60"
                      placeholder={f.placeholder}
                    />
                  ) : (
                    <input
                      type={f.type === 'number' ? 'number' : 'text'}
                      value={form[f.key] ?? ''}
                      onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
                      className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-orange-400/60"
                      placeholder={f.placeholder}
                    />
                  )}
                  {(f.key === 'image' || f.key === 'profileImage') && (
                    <div className="mt-2">
                      <input type="file" accept="image/*" onChange={(e) => { const file = e.target.files?.[0]; if (file) onUpload(file, f.key); }} className="text-xs text-slate-400" />
                      {uploading && <span className="ml-2 text-xs text-orange-300">Uploading...</span>}
                    </div>
                  )}
                  {f.type === 'array' && !(f.key === 'paragraphs' || f.key === 'highlights') && (
                    <p className="mt-1 text-xs text-slate-500">Comma-separated values</p>
                  )}
                  {f.type === 'json' && <p className="mt-1 text-xs text-slate-500">Valid JSON</p>}
                </div>
              ))}
            </div>
            {config.fixedValues && (config.fixedValues.pagePath || config.fixedValues.page) && (
              <p className="mt-3 text-xs text-slate-500">Items are automatically linked to this page ({config.fixedValues.pagePath || config.fixedValues.page}).</p>
            )}
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setEditing(null)} className="rounded-lg border border-white/15 px-4 py-2 text-sm text-slate-200">Cancel</button>
              <button onClick={onSave} disabled={saving} className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-[#0b0b0f] hover:bg-orange-400 disabled:opacity-60">{saving ? 'Saving...' : 'Save'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const customItemFields: FieldConfig[] = [
  { key: 'title', label: 'Title / Name', type: 'text', placeholder: 'e.g. Stock name or item title' },
  { key: 'subtitle', label: 'Subtitle', type: 'text', placeholder: 'e.g. TICKER • Company Name' },
  { key: 'description', label: 'Description / Notes', type: 'textarea', placeholder: 'Add details, notes, thesis, etc.' },
  { key: 'meta', label: 'Details (comma separated)', type: 'array', placeholder: 'e.g. Buy Date: 01/01/2026, Qty: 10, Buy Price: ₹100, Exchange: NSE' },
  { key: 'footer', label: 'Badge / Status', type: 'text', placeholder: 'e.g. Holding, Sold, Watching' },
  { key: 'image', label: 'Image URL', type: 'text' },
  { key: 'link', label: 'Link URL', type: 'text' },
  { key: 'displayOrder', label: 'Display Order', type: 'number' },
  { key: 'isEnabled', label: 'Enabled', type: 'boolean' },
];

export function AdminDashboard() {
  const { admin, logout } = useAuth();
  const { data, refresh } = usePortfolio();
  const [active, setActive] = useState(resources[0].key);
  const [customPages, setCustomPages] = useState<any[]>([]);

  const loadCustomPages = async () => {
    try {
      const list = await getResource<any>('custom-pages');
      setCustomPages(Array.isArray(list) ? list : []);
    } catch {
      setCustomPages([]);
    }
  };

  useEffect(() => {
    loadCustomPages();
  }, []);

  const dynamicPageConfigs = useMemo<ResourceConfig[]>(() => {
    const norm = (p: string) => (p || '').replace(/\/+$/, '') || '/';
    return [...customPages]
      .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0))
      .map((p) => ({
        key: `custom-page-content:${p._id}`,
        label: `${p.navLabel || p.title || p.slug || 'Custom Page'} (Content)`,
        endpoint: 'custom-page-items',
        titleField: 'title',
        group: 'Custom Pages',
        description: `Manage items/details for "${p.title || p.path}" (${p.path || '/'}). Add cards like stocks, entries, or any details to show on this page.`,
        clientFilter: (item: any) =>
          (item.page && String(item.page) === String(p._id)) ||
          (item.pagePath && norm(item.pagePath) === norm(p.path)),
        fixedValues: { page: p._id, pagePath: p.path },
        hiddenFieldKeys: ['page', 'pagePath'],
        fields: [
          { key: 'page', label: 'Page ID', type: 'text' },
          { key: 'pagePath', label: 'Page Path', type: 'text' },
          ...customItemFields,
        ],
      }));
  }, [customPages]);

  const allConfigs = useMemo(() => {
    // Insert dynamic per-page content managers after "custom-pages" settings entry
    const holdingsEntry: ResourceConfig = {
      key: 'holdings',
      label: 'Owned Stocks (P&L)',
      endpoint: 'holdings',
      fields: [],
    };
    const idx = resources.findIndex((r) => r.key === 'custom-page-items');
    if (idx === -1) return [...resources, holdingsEntry, ...dynamicPageConfigs];
    const copy = [...resources];
    copy.splice(idx, 0, holdingsEntry, ...dynamicPageConfigs);
    return copy;
  }, [dynamicPageConfigs]);

  const activeConfig = useMemo(() => allConfigs.find((r) => r.key === active) || allConfigs[0] || resources[0], [active, allConfigs]);

  useEffect(() => {
    if (!allConfigs.find((r) => r.key === active) && allConfigs.length) {
      setActive(allConfigs[0].key);
    }
  }, [active, allConfigs]);

  const stats = [
    { label: 'Skills', value: data?.skills?.length ?? 0 },
    { label: 'Projects', value: data?.projects?.length ?? 0 },
    { label: 'Experience', value: data?.experience?.length ?? 0 },
    { label: 'Custom Pages', value: customPages.length },
    { label: 'Achievements', value: data?.achievements?.length ?? 0 },
  ];

  const onResourceChanged = async () => {
    if (active === 'custom-pages') {
      await loadCustomPages();
    }
    await refresh();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-white sm:text-3xl">Admin Dashboard</h1>
          <p className="mt-1 break-words text-slate-400">Signed in as {admin?.name} ({admin?.email})</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button onClick={() => { refresh(); loadCustomPages(); }} className="rounded-lg border border-white/15 px-4 py-2 text-sm text-slate-200 hover:border-orange-400/50">Refresh Site Data</button>
          <button onClick={logout} className="rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15">Logout</button>
        </div>
      </div>

      <div className="mb-8 flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="min-w-[150px] shrink-0 snap-start rounded-xl border border-white/10 bg-white/5 p-4 sm:min-w-0">
            <div className="text-xs uppercase tracking-wider text-slate-500">{s.label}</div>
            <div className="mt-1 text-2xl font-semibold text-orange-300">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-2xl border border-white/10 bg-white/5 p-3 lg:sticky lg:top-24">
          <div className="mb-2 px-2 text-xs uppercase tracking-wider text-slate-500">Manage</div>
          <div className="max-h-[45vh] space-y-1 overflow-auto pr-1 lg:max-h-none lg:overflow-visible lg:pr-0">
            {allConfigs.map((r, i) => {
              const prev = allConfigs[i - 1];
              const showGroupHeader = r.group === 'Custom Pages' && prev?.group !== 'Custom Pages';
              const isDynamicContent = r.key.startsWith('custom-page-content:');
              return (
                <div key={r.key}>
                  {showGroupHeader && <div className="mt-3 mb-1 px-2 text-[11px] uppercase tracking-wider text-slate-500">Custom Pages</div>}
                  <button
                    onClick={() => setActive(r.key)}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition ${
                      active === r.key ? 'bg-orange-500/15 text-orange-300 border border-orange-500/30' : 'text-slate-300 hover:bg-white/5 border border-transparent'
                    } ${isDynamicContent ? 'pl-5' : ''}`}
                  >
                    {isDynamicContent ? `↳ ${r.label}` : r.label}
                  </button>
                </div>
              );
            })}
          </div>
          <div className="mt-4 rounded-lg border border-white/10 bg-black/20 p-3 text-xs text-slate-400">
            <p><strong>Custom pages:</strong> create a page in <strong>Custom Pages (Settings)</strong>, then open its <strong>(Content)</strong> entry to add items/details (e.g. stocks, cards).</p>
            <p className="mt-2">Use <strong>Section Settings</strong> for built-in navigation order/visibility.</p>
          </div>
        </aside>

        <section className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6">
          {activeConfig.key === 'holdings' ? (
            <OwnedStocksPanel />
          ) : (
            <ResourceManager key={activeConfig.key} config={activeConfig} onChanged={onResourceChanged} />
          )}
        </section>
      </div>
    </div>
  );
}
