"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DailyPoint } from "@/lib/data";

const METRICS = [
  { key: "spend", label: "Gasto (R$)", color: "#60a5fa" },
  { key: "ctr", label: "CTR (%)", color: "#34d399" },
  { key: "cpc", label: "CPC (R$)", color: "#fbbf24" },
  { key: "cpm", label: "CPM (R$)", color: "#f472b6" },
] as const;

export function TrendChart({ data, note }: { data: DailyPoint[]; note?: string }) {
  const singlePoint = data.length < 2;

  return (
    <div className="rounded-2xl border border-panelborder bg-panel/70 p-5 shadow-lg shadow-black/20 backdrop-blur">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
          Métricas diárias
        </h2>
        <span className="text-xs text-slate-500">spend · CTR · CPC · CPM</span>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
            <CartesianGrid stroke="#23283d" strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              stroke="#64748b"
              tick={{ fontSize: 12, fill: "#94a3b8" }}
            />
            <YAxis stroke="#64748b" tick={{ fontSize: 12, fill: "#94a3b8" }} />
            <Tooltip
              contentStyle={{
                background: "#0b0d17",
                border: "1px solid #23283d",
                borderRadius: 12,
                color: "#e2e8f0",
              }}
            />
            {METRICS.map((m) => (
              <Line
                key={m.key}
                type="monotone"
                dataKey={m.key}
                name={m.label}
                stroke={m.color}
                strokeWidth={2}
                dot={{ r: singlePoint ? 5 : 3, fill: m.color }}
                isAnimationActive={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
        {METRICS.map((m) => (
          <span key={m.key} className="flex items-center gap-1.5 text-xs text-slate-400">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: m.color }}
            />
            {m.label}
          </span>
        ))}
      </div>

      {note ? (
        <p className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
          {note}
        </p>
      ) : null}
    </div>
  );
}
