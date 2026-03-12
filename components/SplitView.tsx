"use client";

import { useEffect, useState } from "react";
import { Lens } from "./LensCard";

interface SplitViewProps {
  original: string;
  remixed: string;
  lens: Lens;
  onChain: (remixedText: string) => void;
}

export default function SplitView({
  original,
  remixed,
  lens,
  onChain,
}: SplitViewProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, [remixed]);

  return (
    <div
      className="w-full transition-all duration-500 ease-out"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Original */}
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-slate-400" />
            <h3 className="text-sm font-medium uppercase tracking-wider text-slate-400">
              Original
            </h3>
          </div>
          <div className="text-[15px] leading-relaxed whitespace-pre-wrap text-slate-300">
            {original}
          </div>
        </div>

        {/* Remixed */}
        <div
          className="rounded-xl border p-6"
          style={{
            backgroundColor: `${lens.color}33`,
            borderColor: lens.glowColor.replace("0.4", "0.25"),
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="text-lg">{lens.emoji}</span>
              <h3 className="text-sm font-medium uppercase tracking-wider text-slate-300">
                {lens.name}
              </h3>
            </div>
            <button
              onClick={() => onChain(remixed)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 cursor-pointer hover:scale-105"
              style={{
                backgroundColor: lens.glowColor.replace("0.4", "0.15"),
                color: "#e2e8f0",
                border: `1px solid ${lens.glowColor.replace("0.4", "0.3")}`,
              }}
              title="Use this remixed text as input for another style"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17 1l4 4-4 4" />
                <path d="M3 11V9a4 4 0 0 1 4-4h14" />
                <path d="M7 23l-4-4 4-4" />
                <path d="M21 13v2a4 4 0 0 1-4 4H3" />
              </svg>
              Chain Remix
            </button>
          </div>
          <div className="text-[15px] leading-relaxed whitespace-pre-wrap text-slate-200">
            {remixed}
          </div>
        </div>
      </div>
    </div>
  );
}
