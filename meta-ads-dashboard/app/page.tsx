import { SummaryCards } from "@/components/SummaryCards";
import { TrendChart } from "@/components/TrendChart";
import { CampaignsTable } from "@/components/CampaignsTable";
import { Recommendations } from "@/components/Recommendations";
import { analysis, campaignsMeta, daily, dailyNote } from "@/lib/data";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-blue-300">
          Meta Ads · {analysis.account_id}
        </p>
        <h1 className="mt-1 text-3xl font-bold text-white sm:text-4xl">
          Ele Volta? — Método das 3 Cartas
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Performance das campanhas de tráfego pago. Dados de {campaignsMeta.source},
          gerados em {analysis.generated_at}. Meta do projeto:{" "}
          <span className="text-slate-200">
            ROAS ≥ {analysis.assumptions.roas_meta.toLocaleString("pt-BR")} com ticket
            médio de R${analysis.assumptions.ticket_medio} (break-even ~R$
            {analysis.assumptions.break_even_cpa} de CPA)
          </span>
          .
        </p>
      </header>

      <section className="mb-8">
        <SummaryCards analysis={analysis} />
      </section>

      <section className="mb-8">
        <TrendChart data={daily} note={dailyNote} />
      </section>

      <section className="mb-8">
        <CampaignsTable campaigns={analysis.campaigns} />
      </section>

      <Recommendations
        campaigns={analysis.campaigns}
        nextSteps={analysis.next_steps_gerais}
      />

      <footer className="mt-12 border-t border-panelborder pt-6 text-xs text-slate-600">
        Dados carregados de JSON local em build time (sem chamadas à API em runtime).
        Token de acesso da Meta pode expirar — em caso de erro 190, renove o token no
        Meta Business Manager e rode novamente a coleta.
      </footer>
    </main>
  );
}
