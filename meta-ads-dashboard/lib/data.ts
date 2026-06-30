import analysisJson from "@/data/analysis.json";
import campaignsJson from "@/data/raw/campaigns.json";
import dailyJson from "@/data/raw/insights_daily.json";

export type Recommendation = "ESCALAR" | "MANTER" | "PAUSAR" | "CORRIGIR";

export type CampaignAnalysis = {
  id: string;
  name: string;
  status: string;
  objective: string;
  spend: number;
  impressions: number;
  clicks: number;
  purchases: number;
  cpa: number | null;
  cpa_label: string;
  ctr: number | null;
  ctr_vs_benchmark: string;
  ctr_assessment: string;
  cpm: number | null;
  cpm_vs_benchmark: string;
  cpm_assessment: string;
  cpc: number | null;
  roas: number;
  roas_assessment: string;
  recommendation: Recommendation;
  recommendation_emoji: string;
  rationale: string;
  action_items: string[];
};

export type Analysis = {
  generated_at: string;
  account_id: string;
  currency: string;
  assumptions: {
    ticket_medio: number;
    break_even_cpa: number;
    roas_meta: number;
    benchmark_ctr_nicho: { min: number; max: number; label: string };
    benchmark_cpm_brasil: { min: number; max: number; label: string };
  };
  account_totals: {
    spend: number;
    impressions: number;
    reach: number;
    clicks: number;
    ctr: number;
    cpc: number;
    cpm: number;
    frequency: number;
    purchases: number;
    revenue: number;
    roas: number;
    cpa: number | null;
  };
  campaigns: CampaignAnalysis[];
  next_steps_gerais: string[];
};

export type DailyPoint = {
  date: string;
  campaign_id: string;
  campaign_name: string;
  spend: number;
  impressions: number;
  reach: number;
  clicks: number;
  ctr: number;
  cpc: number;
  cpm: number;
  frequency: number;
  purchases: number;
};

export const analysis = analysisJson as Analysis;

export const campaignsMeta = campaignsJson as {
  fetched_at: string;
  account_id: string;
  currency: string;
  source: string;
};

export const daily = (dailyJson.daily as DailyPoint[]).slice().sort((a, b) =>
  a.date.localeCompare(b.date)
);

export const dailyNote = dailyJson.note as string;

export function formatBRL(value: number | null | undefined): string {
  if (value === null || value === undefined) return "—";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function formatInt(value: number | null | undefined): string {
  if (value === null || value === undefined) return "—";
  return new Intl.NumberFormat("pt-BR").format(value);
}

export function formatPct(value: number | null | undefined): string {
  if (value === null || value === undefined) return "—";
  return `${value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}%`;
}
