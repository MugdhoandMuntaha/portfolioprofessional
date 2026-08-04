import { useState, useEffect } from "react";
import { fetchPublications, addPublication, updatePublication, deletePublication } from "../../utils/supabaseClient";
import { Plus, Edit2, Trash2, Search, Loader2, BookOpen, ExternalLink, Award, ShieldCheck } from "lucide-react";
import Button from "../../components/ui/Button";
import Toast from "../../components/ui/Toast";

const publicationTypes = [
  "Journal Article",
  "Conference Paper",
  "Book / Chapter",
  "Preprint",
  "Technical Monograph",
];

const categoryOptions = [
  "AI/ML",
  "Cybersecurity",
  "Full-Stack Web Dev",
  "AI/ML & Cybersecurity",
  "Full-Stack Web Dev & Cybersecurity",
  "Cybersecurity & Web Dev",
  "Cloud & Systems",
];

export default function PublicationsManager() {
  const [publications, setPublications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [form, setForm] = useState({
    title: "",
    type: "Journal Article",
    category: "AI/ML",
    authors: "",
    venue: "",
    publisher: "",
    year: new Date().getFullYear(),
    doi: "",
    isbn: "",
    url: "",
    pdf_url: "",
    citations: 0,
    is_peer_reviewed: true,
    is_open_access: true,
    abstract: "",
    key_contributions: "",
  });

  const loadPublications = async () => {
    setLoading(true);
    try {
      const data = await fetchPublications();
      setPublications(data);
    } catch (err) {
      setToast({ message: "Failed to load publications: " + err.message, type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPublications();
  }, []);

  const handleOpenAdd = () => {
    setForm({
      title: "",
      type: "Journal Article",
      category: "AI/ML",
      authors: "Shah Md Al Junaid",
      venue: "",
      publisher: "",
      year: new Date().getFullYear(),
      doi: "",
      isbn: "",
      url: "",
      pdf_url: "",
      citations: 0,
      is_peer_reviewed: true,
      is_open_access: true,
      abstract: "",
      key_contributions: "",
    });
    setIsEditMode(false);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (pub) => {
    setForm({
      title: pub.title || "",
      type: pub.type || "Journal Article",
      category: pub.category || "AI/ML",
      authors: pub.authors || "",
      venue: pub.venue || "",
      publisher: pub.publisher || "",
      year: pub.year || new Date().getFullYear(),
      doi: pub.doi || "",
      isbn: pub.isbn || "",
      url: pub.url || "",
      pdf_url: pub.pdf_url || "",
      citations: pub.citations || 0,
      is_peer_reviewed: pub.is_peer_reviewed ?? true,
      is_open_access: pub.is_open_access ?? true,
      abstract: pub.abstract || "",
      key_contributions: pub.key_contributions || "",
    });
    setCurrentId(pub.id);
    setIsEditMode(true);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this publication?")) return;

    try {
      await deletePublication(id);
      setToast({ message: "Publication deleted successfully", type: "success" });
      loadPublications();
    } catch (err) {
      setToast({ message: "Failed to delete: " + err.message, type: "error" });
    }
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (isEditMode) {
        await updatePublication(currentId, form);
        setToast({ message: "Publication updated successfully", type: "success" });
      } else {
        await addPublication(form);
        setToast({ message: "Publication created successfully", type: "success" });
      }
      setIsModalOpen(false);
      loadPublications();
    } catch (err) {
      setToast({ message: "Operation failed: " + err.message, type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = publications.filter(
    (pub) =>
      pub.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.authors.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.venue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pub.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const inputClasses =
    "w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-white placeholder-gray-500 outline-none transition duration-200";
  const labelClasses = "block text-sm font-medium text-gray-400 mb-1.5";

  return (
    <div className="space-y-6">
      {/* Top Action Panel */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-900 border border-white/5 p-4 rounded-2xl">
        <div className="relative w-full sm:w-80">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
            <Search size={18} />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search papers, books, authors..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/10 focus:border-indigo-500 text-white placeholder-gray-500 outline-none transition"
          />
        </div>
        <Button onClick={handleOpenAdd} variant="primary" icon={Plus} className="w-full sm:w-auto">
          Add Publication
        </Button>
      </div>

      {/* Publications Table */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-3" />
          <p className="text-gray-400 text-sm">Loading publications...</p>
        </div>
      ) : (
        <div className="bg-gray-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/2 border-b border-white/5 text-gray-400 text-xs font-semibold uppercase tracking-wider">
                  <th className="px-6 py-4">Title & Authors</th>
                  <th className="px-6 py-4">Type & Category</th>
                  <th className="px-6 py-4">Venue & Year</th>
                  <th className="px-6 py-4">Metrics / Peer-Reviewed</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-sm text-gray-300">
                {filtered.map((pub) => (
                  <tr key={pub.id} className="hover:bg-white/2 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-3 max-w-md">
                        <div className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <BookOpen size={16} />
                        </div>
                        <div>
                          <p className="font-semibold text-white line-clamp-1">{pub.title}</p>
                          <p className="text-xs text-gray-400 truncate mt-0.5">{pub.authors}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                          {pub.type}
                        </span>
                        <p className="text-[11px] text-gray-400">{pub.category}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-xs font-medium text-gray-300 truncate max-w-xs">{pub.venue}</p>
                      <p className="text-[11px] text-gray-500 font-mono">{pub.year}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1 text-xs">
                        <span className="text-gray-400 flex items-center gap-1">
                          <Award size={12} className="text-amber-400" /> {pub.citations || 0} Citations
                        </span>
                        {pub.is_peer_reviewed && (
                          <span className="text-emerald-400 flex items-center gap-1 text-[11px]">
                            <ShieldCheck size={12} /> Peer-Reviewed
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleOpenEdit(pub)}
                          className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition cursor-pointer"
                          aria-label="Edit publication"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(pub.id)}
                          className="p-2 rounded-xl text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition cursor-pointer"
                          aria-label="Delete publication"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                      No publications found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit/Add Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => !submitting && setIsModalOpen(false)}
          />
          <div className="relative w-full max-w-3xl bg-gray-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl p-6 z-10 max-h-[90vh] flex flex-col">
            <h3 className="text-xl font-bold text-white border-b border-white/5 pb-4 mb-4">
              {isEditMode ? "Edit Publication / Book" : "Create New Publication"}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto flex-1 pr-2">
              <div>
                <label className={labelClasses}>Paper / Book Title</label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleFormChange}
                  placeholder="e.g. Deep Multi-Task Learning for Real-Time Zero-Day Malware Detection"
                  className={inputClasses}
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClasses}>Publication Type</label>
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleFormChange}
                    className={inputClasses}
                  >
                    {publicationTypes.map((t) => (
                      <option key={t} value={t} className="bg-gray-900 text-white">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClasses}>Domain Category</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleFormChange}
                    className={inputClasses}
                  >
                    {categoryOptions.map((c) => (
                      <option key={c} value={c} className="bg-gray-900 text-white">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClasses}>Authors (comma separated)</label>
                  <input
                    type="text"
                    name="authors"
                    value={form.authors}
                    onChange={handleFormChange}
                    placeholder="Shah Md Al Junaid, Dr. Alex Vance"
                    className={inputClasses}
                    required
                  />
                </div>

                <div>
                  <label className={labelClasses}>Venue / Journal / Publisher</label>
                  <input
                    type="text"
                    name="venue"
                    value={form.venue}
                    onChange={handleFormChange}
                    placeholder="IEEE TIFS / Springer / ACM CCS"
                    className={inputClasses}
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className={labelClasses}>Publication Year</label>
                  <input
                    type="number"
                    name="year"
                    value={form.year}
                    onChange={handleFormChange}
                    className={inputClasses}
                    required
                  />
                </div>

                <div>
                  <label className={labelClasses}>DOI (Optional)</label>
                  <input
                    type="text"
                    name="doi"
                    value={form.doi}
                    onChange={handleFormChange}
                    placeholder="10.1109/TIFS.2025.3421098"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label className={labelClasses}>ISBN (Optional)</label>
                  <input
                    type="text"
                    name="isbn"
                    value={form.isbn}
                    onChange={handleFormChange}
                    placeholder="978-3-031-45920-1"
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClasses}>Publication Web URL</label>
                  <input
                    type="url"
                    name="url"
                    value={form.url}
                    onChange={handleFormChange}
                    placeholder="https://doi.org/..."
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label className={labelClasses}>Citations Count</label>
                  <input
                    type="number"
                    name="citations"
                    value={form.citations}
                    onChange={handleFormChange}
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 py-2">
                <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-300">
                  <input
                    type="checkbox"
                    name="is_peer_reviewed"
                    checked={form.is_peer_reviewed}
                    onChange={handleFormChange}
                    className="w-4 h-4 rounded border-white/10 text-indigo-600 focus:ring-indigo-500"
                  />
                  Peer Reviewed
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-300">
                  <input
                    type="checkbox"
                    name="is_open_access"
                    checked={form.is_open_access}
                    onChange={handleFormChange}
                    className="w-4 h-4 rounded border-white/10 text-indigo-600 focus:ring-indigo-500"
                  />
                  Open Access
                </label>
              </div>

              <div>
                <label className={labelClasses}>Abstract / Summary</label>
                <textarea
                  name="abstract"
                  value={form.abstract}
                  onChange={handleFormChange}
                  placeholder="Summary of research problem, proposed method, dataset, and key findings..."
                  rows={4}
                  className={`${inputClasses} resize-none`}
                  required
                />
              </div>

              <div>
                <label className={labelClasses}>Key Technical Contributions (Bullet points)</label>
                <textarea
                  name="key_contributions"
                  value={form.key_contributions}
                  onChange={handleFormChange}
                  placeholder="• Created novel neural architecture...\n• Achieved 99.4% precision on benchmark dataset..."
                  rows={3}
                  className={`${inputClasses} resize-none`}
                />
              </div>

              {/* Action Buttons */}
              <div className="border-t border-white/5 pt-4 mt-6 flex justify-end gap-3">
                <Button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  variant="outline"
                  disabled={submitting}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  icon={submitting ? Loader2 : Plus}
                  disabled={submitting}
                >
                  {submitting ? "Saving..." : isEditMode ? "Save Changes" : "Create Publication"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
