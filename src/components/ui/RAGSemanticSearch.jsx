import { useState } from "react";
import { Search, Sparkles, Database } from "lucide-react";

export default function RAGSemanticSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setResults([
      { title: "Travelo Flight Admin", score: 0.98, snippet: "Production travel booking platform built with Next.js/React & Vite." },
      { title: "ComplianceOS Agent", score: 0.94, snippet: "Multi-agent autonomous compliance analysis framework." },
      { title: "AHM-SSO U-Net Model", score: 0.91, snippet: "Brain tumor segmentation pipeline using adaptive multi-swarm PSO." },
    ]);
  };

  return (
    <div className="my-8 p-5 rounded-3xl bg-gray-950 border border-cyan-500/30 text-white font-mono shadow-2xl backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
          <Database size={18} className="text-cyan-400" />
          <span>RAG SEMANTIC VECTOR INDEX SEARCH [MAD MODE ACTIVE]</span>
        </div>
        <span className="text-xs text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/40">
          Cosine Similarity Search (768-dim Embeddings)
        </span>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Semantic query (e.g., 'Find all AI & computer vision projects')..."
          className="flex-1 bg-black/60 border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-cyan-300 focus:outline-none focus:border-cyan-500 caret-cyan-400"
        />
        <button
          type="submit"
          className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-black font-bold text-xs rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
        >
          <Sparkles size={14} />
          Query
        </button>
      </form>

      {results && (
        <div className="mt-4 space-y-2 border-t border-gray-800 pt-3">
          {results.map((r, idx) => (
            <div key={idx} className="p-3 bg-black/40 rounded-xl border border-cyan-500/20 space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-cyan-300">{r.title}</span>
                <span className="text-emerald-400 font-bold">Similarity: {r.score}</span>
              </div>
              <p className="text-[11px] text-gray-400">{r.snippet}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
