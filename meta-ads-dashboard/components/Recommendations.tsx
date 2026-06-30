import { CampaignAnalysis, formatBRL, formatPct } from "@/lib/data";
import { RecommendationBadge } from "./badges";

function MetricChip({ label, value, tone }: { label: string; value: string; tone: string }) {
  return (
    <div className="rounded-xl border border-panelborder bg-ink/40 px-3 py-2">
      <p className="text-[11px] uppercase tracking-wider text-slate-500">{label}</p>
      <p className={`text-sm font-semibold ${tone}`}>{value}</p>
    </div>
  );
}

export function Recommendations({
  campaigns,
  nextSteps,
}: {
  campaigns: CampaignAnalysis[];
  nextSteps: string[];
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
        Recomendações detalhadas
      </h2>

      {campaigns.map((c) => (
        <div
          key={c.id}
          className="rounded-2xl border border-panelborder bg-panel/70 p-5 shadow-lg shadow-black/20 backdrop-blur"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-white">{c.name}</h3>
              <p className="text-xs text-slate-500">
                {c.objective} · {c.status} · ID {c.id}
              </p>
            </div>
            <RecommendationBadge rec={c.recommendation} />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <MetricChip
              label="CTR"
              value={formatPct(c.ctr)}
              tone={c.ctr_vs_benchmark === "acima" ? "text-emerald-300" : "text-slate-300"}
            />
            <MetricChip label="CPM" value={formatBRL(c.cpm)} tone="text-slate-200" />
            <MetricChip label="CPA" value={c.cpa_label} tone="text-orange-300" />
            <MetricChip
              label="ROAS"
              value={c.roas ? `${c.roas.toFixed(2)}x` : "0,00x"}
              tone="text-orange-300"
            />
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">{c.rationale}</p>

          <div className="mt-3 space-y-1.5 text-xs text-slate-400">
            <p className="text-slate-400">• {c.ctr_assessment}</p>
            <p className="text-slate-400">• {c.cpm_assessment}</p>
            <p className="text-slate-400">• {c.roas_assessment}</p>
          </div>

          {c.action_items.length ? (
            <div className="mt-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Plano de ação
              </p>
              <ul className="mt-2 space-y-1.5">
                {c.action_items.map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm text-slate-300">
                    <span className="text-slate-600">{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ))}

      <div className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-5">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-200">
          Próximos passos gerais
        </h3>
        <ul className="mt-3 space-y-2">
          {nextSteps.map((step, i) => (
            <li key={i} className="flex gap-2 text-sm text-slate-300">
              <span className="text-blue-400">→</span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
