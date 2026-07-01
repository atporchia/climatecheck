import type { ClaimVerdict } from "@/data/claims";

export const VERDICT_LABELS: Record<ClaimVerdict, string> = {
  falso: "False",
  fuorviante: "Misleading",
  parzialmente_vero: "Partly true",
  ritardo: "Delay tactic",
  doomismo: "Doomism",
  complotto: "Unfounded conspiracy",
  falsa_equivalenza: "False equivalence",
};

export const VERDICT_STYLES: Record<ClaimVerdict, string> = {
  falso: "bg-red-500/15 text-red-300 border-red-500/40",
  fuorviante: "bg-accent/15 text-accent border-accent/40",
  parzialmente_vero: "bg-yellow-500/15 text-yellow-300 border-yellow-500/40",
  ritardo: "bg-orange-500/15 text-orange-300 border-orange-500/40",
  doomismo: "bg-purple-500/15 text-purple-300 border-purple-500/40",
  complotto: "bg-red-500/15 text-red-300 border-red-500/40",
  falsa_equivalenza: "bg-accent/15 text-accent border-accent/40",
};

export const VERDICT_HEX: Record<ClaimVerdict, string> = {
  falso: "#f87171",
  fuorviante: "#fb923c",
  parzialmente_vero: "#facc15",
  ritardo: "#fb923c",
  doomismo: "#c084fc",
  complotto: "#f87171",
  falsa_equivalenza: "#fb923c",
};
