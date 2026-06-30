import {
  CampaignAnalysis,
  formatBRL,
  formatInt,
  formatPct,
} from "@/lib/data";
import { RecommendationBadge, StatusBadge } from "./badges";

function Cell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <td className={`px-3 py-3 align-middle ${className}`}>{children}</td>;
}

export function CampaignsTable({ campaigns }: { campaigns: CampaignAnalysis[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-panelborder bg-panel/70 shadow-lg shadow-black/20 backdrop-blur">
      <div className="border-b border-panelborder px-5 py-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
          Campanhas
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="text-xs uppercase tracking-wider text-slate-500">
            <tr className="border-b border-panelborder">
              <th className="px-3 py-3 font-medium">Campanha</th>
              <th className="px-3 py-3 font-medium">Status</th>
              <th className="px-3 py-3 font-medium">Gasto</th>
              <th className="px-3 py-3 font-medium">Impr.</th>
              <th className="px-3 py-3 font-medium">Cliques</th>
              <th className="px-3 py-3 font-medium">CTR</th>
              <th className="px-3 py-3 font-medium">CPC</th>
              <th className="px-3 py-3 font-medium">CPM</th>
              <th className="px-3 py-3 font-medium">Compras</th>
              <th className="px-3 py-3 font-medium">CPA</th>
              <th className="px-3 py-3 font-medium">Recomendação</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c) => (
              <tr key={c.id} className="border-b border-panelborder/60 last:border-0">
                <Cell className="max-w-[220px]">
                  <span className="font-medium text-white">{c.name}</span>
                  <span className="block text-xs text-slate-500">{c.objective}</span>
                </Cell>
                <Cell>
                  <StatusBadge status={c.status} />
                </Cell>
                <Cell className="tabular-nums">{formatBRL(c.spend)}</Cell>
                <Cell className="tabular-nums">{formatInt(c.impressions)}</Cell>
                <Cell className="tabular-nums">{formatInt(c.clicks)}</Cell>
                <Cell className="tabular-nums text-emerald-300">{formatPct(c.ctr)}</Cell>
                <Cell className="tabular-nums">{formatBRL(c.cpc)}</Cell>
                <Cell className="tabular-nums">{formatBRL(c.cpm)}</Cell>
                <Cell className="tabular-nums">{formatInt(c.purchases)}</Cell>
                <Cell className="tabular-nums text-orange-300">{c.cpa_label}</Cell>
                <Cell>
                  <RecommendationBadge rec={c.recommendation} />
                </Cell>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
