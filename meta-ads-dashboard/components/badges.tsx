import { Recommendation } from "@/lib/data";

const REC_STYLES: Record<
  Recommendation,
  { label: string; emoji: string; className: string }
> = {
  ESCALAR: {
    label: "ESCALAR",
    emoji: "🟢",
    className: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
  },
  MANTER: {
    label: "MANTER",
    emoji: "🟡",
    className: "bg-amber-500/15 text-amber-300 border-amber-500/40",
  },
  PAUSAR: {
    label: "PAUSAR",
    emoji: "🔴",
    className: "bg-rose-500/15 text-rose-300 border-rose-500/40",
  },
  CORRIGIR: {
    label: "CORRIGIR",
    emoji: "⚠️",
    className: "bg-orange-500/15 text-orange-300 border-orange-500/40",
  },
};

export function RecommendationBadge({ rec }: { rec: Recommendation }) {
  const s = REC_STYLES[rec];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide ${s.className}`}
    >
      <span aria-hidden>{s.emoji}</span>
      {s.label}
    </span>
  );
}

const STATUS_STYLES: Record<string, string> = {
  ACTIVE: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40",
  PAUSED: "bg-slate-500/15 text-slate-300 border-slate-500/40",
};

export function StatusBadge({ status }: { status: string }) {
  const className =
    STATUS_STYLES[status] ?? "bg-slate-500/15 text-slate-300 border-slate-500/40";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide ${className}`}
    >
      {status}
    </span>
  );
}
