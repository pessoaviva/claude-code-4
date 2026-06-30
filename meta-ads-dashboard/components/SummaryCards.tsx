import { Analysis, formatBRL, formatInt, formatPct } from "@/lib/data";

function Card({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: string;
  hint?: string;
  accent?: string;
}) {
  return (
    <div className="rounded-2xl border border-panelborder bg-panel/70 p-5 shadow-lg shadow-black/20 backdrop-blur">
      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
        {label}
      </p>
      <p className={`mt-2 text-2xl font-semibold ${accent ?? "text-white"}`}>
        {value}
      </p>
      {hint ? <p className="mt-1 text-xs text-slate-500">{hint}</p> : null}
    </div>
  );
}

export function SummaryCards({ analysis }: { analysis: Analysis }) {
  const t = analysis.account_totals;
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
      <Card label="Gasto total" value={formatBRL(t.spend)} hint="date_preset=maximum" />
      <Card label="Impressões" value={formatInt(t.impressions)} hint={`Alcance ${formatInt(t.reach)}`} />
      <Card label="Cliques" value={formatInt(t.clicks)} hint={`CPC ${formatBRL(t.cpc)}`} />
      <Card
        label="CTR médio"
        value={formatPct(t.ctr)}
        hint="Benchmark 1,5–2,5%"
        accent="text-emerald-300"
      />
      <Card label="CPM médio" value={formatBRL(t.cpm)} hint="Benchmark R$20–35" />
      <Card
        label="Conversões"
        value={formatInt(t.purchases)}
        hint="Pixel sem evento de Compra"
        accent="text-orange-300"
      />
    </div>
  );
}
