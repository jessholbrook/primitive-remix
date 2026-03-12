"use client";

import { useState } from "react";
import LensCard, { LENSES, Lens } from "../components/LensCard";
import SplitView from "../components/SplitView";

const DEFAULT_TEXT = `The morning meeting started at 9am. Sarah presented the quarterly numbers, which were mostly flat. Tom from engineering mentioned the new feature was behind schedule. Everyone nodded and agreed to "circle back" next week. After the meeting, people returned to their desks, checked their email, and wondered where the morning had gone. The office coffee machine was broken again.`;

export default function Home() {
  const [inputText, setInputText] = useState(DEFAULT_TEXT);
  const [selectedLens, setSelectedLens] = useState<Lens | null>(null);
  const [remixedText, setRemixedText] = useState<string | null>(null);
  const [originalSnapshot, setOriginalSnapshot] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [chainCount, setChainCount] = useState(0);

  async function handleLensClick(lens: Lens) {
    if (loading) return;
    if (!inputText.trim()) return;

    setSelectedLens(lens);
    setLoading(true);
    setOriginalSnapshot(inputText);
    setRemixedText(null);

    try {
      const res = await fetch("/api/remix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText, style: lens.id }),
      });

      if (!res.ok) {
        throw new Error("Remix failed");
      }

      const data = await res.json();
      setRemixedText(data.remixed);
    } catch (err) {
      console.error(err);
      setRemixedText("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleChain(remixed: string) {
    setInputText(remixed);
    setChainCount((c) => c + 1);
    setSelectedLens(null);
    setRemixedText(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleReset() {
    setInputText(DEFAULT_TEXT);
    setSelectedLens(null);
    setRemixedText(null);
    setChainCount(0);
  }

  return (
    <main className="min-h-screen px-4 py-12 md:px-8 lg:px-16 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">
          <span style={{ color: "#a78bfa" }}>Remix</span>
        </h1>
        <p className="text-lg" style={{ color: "#94a3b8" }}>
          Style transfer for text. Paste anything, pick a lens, see the
          transformation.
        </p>
      </div>

      {/* Input Area */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-3">
          <label
            htmlFor="input-text"
            className="text-sm font-medium uppercase tracking-wider"
            style={{ color: "#94a3b8" }}
          >
            Your Text
            {chainCount > 0 && (
              <span
                className="ml-2 px-2 py-0.5 rounded-full text-xs"
                style={{
                  backgroundColor: "rgba(167, 139, 250, 0.2)",
                  color: "#a78bfa",
                }}
              >
                {chainCount}x remixed
              </span>
            )}
          </label>
          {chainCount > 0 && (
            <button
              onClick={handleReset}
              className="text-xs px-3 py-1 rounded-lg transition-colors cursor-pointer"
              style={{
                color: "#94a3b8",
                backgroundColor: "rgba(255,255,255,0.05)",
              }}
            >
              Reset to original
            </button>
          )}
        </div>
        <textarea
          id="input-text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          rows={5}
          className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-[15px] leading-relaxed resize-y focus:outline-none focus:border-white/20 transition-colors placeholder:text-slate-600"
          placeholder="Paste or type any text here..."
        />
      </div>

      {/* Lens Grid */}
      <div className="mb-10">
        <h2
          className="text-sm font-medium uppercase tracking-wider mb-4"
          style={{ color: "#94a3b8" }}
        >
          Choose a Lens
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LENSES.map((lens) => (
            <LensCard
              key={lens.id}
              lens={lens}
              selected={selectedLens?.id === lens.id}
              loading={loading && selectedLens?.id === lens.id}
              onClick={() => handleLensClick(lens)}
            />
          ))}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center gap-3 py-12">
          <div
            className="w-5 h-5 border-2 border-t-transparent rounded-full animate-spin"
            style={{ borderColor: "#a78bfa", borderTopColor: "transparent" }}
          />
          <span style={{ color: "#94a3b8" }}>
            Remixing with {selectedLens?.name}...
          </span>
        </div>
      )}

      {/* Split View Result */}
      {!loading && remixedText && selectedLens && (
        <SplitView
          original={originalSnapshot}
          remixed={remixedText}
          lens={selectedLens}
          onChain={handleChain}
        />
      )}
    </main>
  );
}
