import { useState, useEffect } from "react";
import {
  fetchMarketplaceApps,
  addMarketplaceApp,
  updateMarketplaceApp,
  deleteMarketplaceApp,
  uploadFile,
} from "../../utils/supabaseClient";
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  Loader2,
  ExternalLink,
  Upload,
  Sparkles,
  ShoppingBag,
  Star,
  Download,
  Smartphone,
  Globe,
  Terminal,
  Layers,
  X,
  Check,
} from "lucide-react";
import Button from "../../components/ui/Button";
import Toast from "../../components/ui/Toast";

export default function AppsManager() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const initialForm = {
    title: "",
    slug: "",
    tagline: "",
    description: "",
    category: "AI & ML",
    platform: "Web PWA",
    version: "1.0.0",
    size: "15 MB",
    downloads: "1,000+",
    rating: 4.9,
    review_count: 24,
    icon_url: "",
    banner_url: "",
    apk_url: "",
    live_url: "",
    github_url: "",
    featured: false,
    is_editors_choice: false,
    content_rating: "Everyone",
    features: [],
    tags: [],
    sort_order: 0,
  };

  const [form, setForm] = useState(initialForm);
  const [featuresInput, setFeaturesInput] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [uploadingIcon, setUploadingIcon] = useState(false);
  const [uploadingBanner, setUploadingBanner] = useState(false);

  const loadApps = async () => {
    setLoading(true);
    try {
      const data = await fetchMarketplaceApps();
      setApps(data);
    } catch (err) {
      setToast({ message: "Failed to load apps: " + err.message, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApps();
  }, []);

  const handleOpenAdd = () => {
    setForm(initialForm);
    setFeaturesInput("");
    setTagsInput("");
    setIsEditMode(false);
    setCurrentId(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (app) => {
    setForm({
      title: app.title || "",
      slug: app.slug || "",
      tagline: app.tagline || "",
      description: app.description || "",
      category: app.category || "AI & ML",
      platform: app.platform || "Web PWA",
      version: app.version || "1.0.0",
      size: app.size || "15 MB",
      downloads: app.downloads || "1,000+",
      rating: app.rating || 4.9,
      review_count: app.review_count || 24,
      icon_url: app.icon_url || "",
      banner_url: app.banner_url || "",
      apk_url: app.apk_url || "",
      live_url: app.live_url || "",
      github_url: app.github_url || "",
      featured: Boolean(app.featured),
      is_editors_choice: Boolean(app.is_editors_choice),
      content_rating: app.content_rating || "Everyone",
      features: app.features || [],
      tags: app.tags || [],
      sort_order: app.sort_order ?? 0,
    });
    setFeaturesInput((app.features || []).join("\n"));
    setTagsInput((app.tags || []).join(", "));
    setIsEditMode(true);
    setCurrentId(app.id);
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    if (type === "icon") setUploadingIcon(true);
    else setUploadingBanner(true);

    try {
      const fileExt = file.name.split(".").pop();
      const fileName = `apps/${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
      const publicUrl = await uploadFile("portfolio", fileName, file);

      if (type === "icon") {
        setForm((prev) => ({ ...prev, icon_url: publicUrl }));
      } else {
        setForm((prev) => ({ ...prev, banner_url: publicUrl }));
      }
      setToast({ message: "Image uploaded successfully!", type: "success" });
    } catch (err) {
      console.warn("Image upload warning:", err);
      setToast({ message: "Upload fallback: Enter URL manually or check storage", type: "info" });
    } finally {
      if (type === "icon") setUploadingIcon(false);
      else setUploadingBanner(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const parsedFeatures = featuresInput
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean);

      const parsedTags = tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const payload = {
        ...form,
        slug: form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        features: parsedFeatures,
        tags: parsedTags,
        rating: Number(form.rating) || 4.9,
        sort_order: Number(form.sort_order) || 0,
      };

      if (isEditMode) {
        await updateMarketplaceApp(currentId, payload);
        setToast({ message: "App updated successfully!", type: "success" });
      } else {
        await addMarketplaceApp(payload);
        setToast({ message: "App added to Marketplace!", type: "success" });
      }

      setIsModalOpen(false);
      loadApps();
    } catch (err) {
      console.error("Save error:", err);
      setToast({ message: "Save failed: " + err.message, type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}" from the Marketplace?`)) {
      return;
    }

    try {
      await deleteMarketplaceApp(id);
      setToast({ message: "App removed from Marketplace.", type: "success" });
      loadApps();
    } catch (err) {
      setToast({ message: "Delete failed: " + err.message, type: "error" });
    }
  };

  const filteredApps = apps.filter((app) =>
    app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    app.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-heading text-white flex items-center gap-2.5">
            <ShoppingBag className="text-indigo-400" />
            <span>App Store &amp; Marketplace Manager</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-400">
            Publish, edit, and curate applications listed on your Google Play Store-style marketplace.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button onClick={handleOpenAdd} className="flex items-center gap-2 cursor-pointer">
            <Plus size={16} />
            <span>Add New App</span>
          </Button>
        </div>
      </div>

      {/* Search Filter */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Filter apps by title or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-900 border border-white/10 text-white text-xs placeholder-gray-500 focus:outline-hidden focus:border-indigo-500"
        />
      </div>

      {/* App List Table / Cards */}
      {loading ? (
        <div className="py-20 flex justify-center items-center">
          <Loader2 size={32} className="animate-spin text-indigo-500" />
        </div>
      ) : filteredApps.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-gray-900 border border-white/5 space-y-3">
          <ShoppingBag size={40} className="mx-auto text-gray-600" />
          <p className="text-sm font-semibold text-gray-300">No applications found</p>
          <p className="text-xs text-gray-500">Click "Add New App" above to publish your first application.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredApps.map((app) => (
            <div
              key={app.id}
              className="p-4 rounded-2xl bg-gray-900 border border-white/10 flex flex-col justify-between gap-4 shadow-sm hover:border-indigo-500/40 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-800 border border-white/10 flex-shrink-0">
                    {app.icon_url ? (
                      <img src={app.icon_url} alt={app.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white font-bold bg-indigo-600">
                        {app.title.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-white truncate font-heading">{app.title}</h3>
                    <p className="text-[11px] text-indigo-400 font-medium">{app.category}</p>
                    <div className="flex items-center gap-2 text-[11px] text-gray-400 pt-0.5">
                      <span className="flex items-center gap-0.5 text-amber-400 font-bold">
                        <Star size={10} className="fill-amber-400" />
                        {Number(app.rating).toFixed(1)}
                      </span>
                      <span>•</span>
                      <span>{app.downloads}</span>
                      <span>•</span>
                      <span>{app.platform}</span>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                  {app.tagline || app.description}
                </p>

                <div className="flex items-center gap-1.5 flex-wrap">
                  {app.is_editors_choice && (
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30">
                      Editor's Choice
                    </span>
                  )}
                  {app.featured && (
                    <span className="px-2 py-0.5 rounded-md text-[9px] font-bold bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                      Featured
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded-md text-[9px] font-mono bg-white/5 text-gray-400">
                    v{app.version}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {app.live_url && (
                    <a
                      href={app.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                      title="Open Live URL"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenEdit(app)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
                    title="Edit App"
                  >
                    <Edit2 size={13} />
                  </button>
                  <button
                    onClick={() => handleDelete(app.id, app.title)}
                    className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors cursor-pointer"
                    title="Delete App"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-2xl max-h-[90vh] bg-gray-900 rounded-2xl border border-white/10 p-6 overflow-y-auto text-white space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="text-lg font-bold font-heading">
                {isEditMode ? "Edit Application" : "Add New Application"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Row 1: Title & Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">App Title *</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white focus:outline-hidden focus:border-indigo-500"
                    placeholder="e.g. DeepShield AI"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Slug / Identifier</label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white focus:outline-hidden focus:border-indigo-500"
                    placeholder="e.g. deepshield-ai"
                  />
                </div>
              </div>

              {/* Tagline */}
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Tagline (One-liner)</label>
                <input
                  type="text"
                  required
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white focus:outline-hidden focus:border-indigo-500"
                  placeholder="Short, punchy summary of the app"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Full Description *</label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white focus:outline-hidden focus:border-indigo-500"
                  placeholder="Detailed explanation of the problem, features, and capabilities..."
                />
              </div>

              {/* Category & Platform */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white focus:outline-hidden focus:border-indigo-500"
                  >
                    <option value="AI & ML">AI & Machine Learning</option>
                    <option value="Mobile Apps">Mobile Apps</option>
                    <option value="Web Apps">Web Apps</option>
                    <option value="Dev Tools">Dev Tools</option>
                    <option value="Utilities">Utilities & Tools</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Platform</label>
                  <select
                    value={form.platform}
                    onChange={(e) => setForm({ ...form, platform: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white focus:outline-hidden focus:border-indigo-500"
                  >
                    <option value="Web PWA">Web PWA</option>
                    <option value="Android APK">Android APK</option>
                    <option value="CLI / Docker">CLI / Docker</option>
                    <option value="Desktop">Desktop (Win/Linux/macOS)</option>
                  </select>
                </div>
              </div>

              {/* Version, Size, Downloads, Rating */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Version</label>
                  <input
                    type="text"
                    value={form.version}
                    onChange={(e) => setForm({ ...form, version: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white"
                    placeholder="1.0.0"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">App Size</label>
                  <input
                    type="text"
                    value={form.size}
                    onChange={(e) => setForm({ ...form, size: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white"
                    placeholder="15 MB"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Downloads</label>
                  <input
                    type="text"
                    value={form.downloads}
                    onChange={(e) => setForm({ ...form, downloads: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white"
                    placeholder="1,000+"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Rating (1-5)</label>
                  <input
                    type="number"
                    step="0.1"
                    min="1"
                    max="5"
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: parseFloat(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white"
                  />
                </div>
              </div>

              {/* URLs: Live, APK, GitHub */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Live Demo / Web URL</label>
                  <input
                    type="url"
                    value={form.live_url}
                    onChange={(e) => setForm({ ...form, live_url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">APK Download URL</label>
                  <input
                    type="url"
                    value={form.apk_url}
                    onChange={(e) => setForm({ ...form, apk_url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white"
                    placeholder="https://...app.apk"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">GitHub Repo URL</label>
                  <input
                    type="url"
                    value={form.github_url}
                    onChange={(e) => setForm({ ...form, github_url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white"
                    placeholder="https://github.com/..."
                  />
                </div>
              </div>

              {/* Icon URL & Banner URL */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Icon Image URL</label>
                  <input
                    type="text"
                    value={form.icon_url}
                    onChange={(e) => setForm({ ...form, icon_url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
                <div>
                  <label className="block text-gray-300 font-semibold mb-1">Banner Image URL</label>
                  <input
                    type="text"
                    value={form.banner_url}
                    onChange={(e) => setForm({ ...form, banner_url: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white"
                    placeholder="https://images.unsplash.com/..."
                  />
                </div>
              </div>

              {/* Features (One per line) */}
              <div>
                <label className="block text-gray-300 font-semibold mb-1">
                  Features (One bullet point per line)
                </label>
                <textarea
                  rows={3}
                  value={featuresInput}
                  onChange={(e) => setFeaturesInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white"
                  placeholder="Sub-3.2ms inference latency&#10;Zero-trust network integration&#10;Offline mode support"
                />
              </div>

              {/* Tags (Comma separated) */}
              <div>
                <label className="block text-gray-300 font-semibold mb-1">Tags (Comma separated)</label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-gray-950 border border-white/10 text-white"
                  placeholder="AI, PyTorch, Flutter, Android"
                />
              </div>

              {/* Toggles: Featured & Editor's Choice */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="rounded border-gray-700 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                  />
                  <span className="font-semibold text-gray-300">Featured in Hero</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={form.is_editors_choice}
                    onChange={(e) => setForm({ ...form, is_editors_choice: e.target.checked })}
                    className="rounded border-gray-700 text-amber-500 focus:ring-amber-500 w-4 h-4"
                  />
                  <span className="font-semibold text-amber-400">Editor's Choice Badge</span>
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl hover:bg-white/10 text-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <Button type="submit" disabled={submitting} className="flex items-center gap-2">
                  {submitting && <Loader2 size={14} className="animate-spin" />}
                  <span>{isEditMode ? "Save Changes" : "Publish to Store"}</span>
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
