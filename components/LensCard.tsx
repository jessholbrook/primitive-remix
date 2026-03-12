"use client";

export interface Lens {
  id: string;
  name: string;
  emoji: string;
  description: string;
  color: string;
  glowColor: string;
}

export const LENSES: Lens[] = [
  {
    id: "film-noir",
    name: "Film Noir Narrator",
    emoji: "🕵️",
    description: "Dark, cynical, rainy streets. Every sentence drips with world-weary suspicion.",
    color: "#2d2d3a",
    glowColor: "rgba(148, 163, 184, 0.4)",
  },
  {
    id: "wes-anderson",
    name: "Wes Anderson",
    emoji: "🎬",
    description: "Whimsical, precise, pastel feelings. Symmetrical compositions of the soul.",
    color: "#3d2e2e",
    glowColor: "rgba(251, 191, 146, 0.4)",
  },
  {
    id: "attenborough",
    name: "David Attenborough",
    emoji: "🦋",
    description: "Nature narrator with wonder and gravitas. Observing the extraordinary in the ordinary.",
    color: "#1e3a2f",
    glowColor: "rgba(110, 231, 183, 0.4)",
  },
  {
    id: "shakespeare",
    name: "Shakespeare Soliloquy",
    emoji: "🎭",
    description: "Iambic, dramatic, thee and thou. To remix, or not to remix — that is the question.",
    color: "#3a2e1e",
    glowColor: "rgba(251, 213, 113, 0.4)",
  },
  {
    id: "sports",
    name: "Sports Commentator",
    emoji: "🏟️",
    description: "Action-packed, breathless, play-by-play. And the crowd goes wild!",
    color: "#1e2a3a",
    glowColor: "rgba(96, 165, 250, 0.4)",
  },
  {
    id: "anime",
    name: "Anime Episode Recap",
    emoji: "⚡",
    description: "Dramatic, 'previously on...', power levels rising. The final form approaches!",
    color: "#3a1e3a",
    glowColor: "rgba(232, 121, 249, 0.4)",
  },
  {
    id: "corporate",
    name: "Corporate Memo",
    emoji: "📊",
    description: "Buzzwords, synergy, action items. Let's circle back and leverage our core competencies.",
    color: "#1e2e3a",
    glowColor: "rgba(147, 197, 253, 0.4)",
  },
  {
    id: "storybook",
    name: "Children's Storybook",
    emoji: "📖",
    description: "Once upon a time... Gentle, colorful imagery and a warm, cozy feeling.",
    color: "#2e3a1e",
    glowColor: "rgba(190, 242, 100, 0.4)",
  },
];

interface LensCardProps {
  lens: Lens;
  selected: boolean;
  loading: boolean;
  onClick: () => void;
}

export default function LensCard({
  lens,
  selected,
  loading,
  onClick,
}: LensCardProps) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="relative group text-left rounded-xl p-5 border transition-all duration-300 ease-out cursor-pointer disabled:cursor-wait"
      style={{
        backgroundColor: lens.color,
        borderColor: selected ? lens.glowColor : "rgba(255,255,255,0.08)",
        boxShadow: selected
          ? `0 0 24px ${lens.glowColor}, 0 0 48px ${lens.glowColor.replace("0.4", "0.15")}`
          : "none",
        transform: selected ? "scale(1.03)" : undefined,
      }}
    >
      {/* Hover glow overlay */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          boxShadow: `0 0 20px ${lens.glowColor}, inset 0 0 20px ${lens.glowColor.replace("0.4", "0.05")}`,
        }}
      />

      <div className="relative z-10">
        <div className="text-3xl mb-3">{lens.emoji}</div>
        <h3 className="text-base font-semibold text-white mb-1">
          {lens.name}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
          {lens.description}
        </p>
      </div>

      {/* Loading indicator */}
      {loading && selected && (
        <div className="absolute inset-0 rounded-xl flex items-center justify-center bg-black/40 z-20">
          <div
            className="w-6 h-6 border-2 border-t-transparent rounded-full animate-spin"
            style={{ borderColor: lens.glowColor, borderTopColor: "transparent" }}
          />
        </div>
      )}
    </button>
  );
}
