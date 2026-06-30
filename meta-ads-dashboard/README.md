# Dashboard Meta Ads — Ele Volta? (Método das 3 Cartas)

Dashboard em **Next.js 14 (App Router) + TypeScript + Tailwind + Recharts** para
acompanhar a performance das campanhas de tráfego pago no Meta Ads da conta
`act_741811555147578`.

Os dados são carregados de **JSON local em build time** — o app **não** chama a
Meta Graph API em runtime.

## Estrutura

```
meta-ads-dashboard/
├── data/
│   ├── raw/
│   │   ├── campaigns.json       # campanhas (id, status, métricas)
│   │   ├── adsets.json          # ad sets
│   │   ├── ads.json             # ads (inclui "Creatina darklab — Cópia" ativo)
│   │   └── insights_daily.json  # série temporal dia a dia (level=campaign)
│   └── analysis.json            # CPA, CTR/CPM vs benchmark, ROAS, recomendações
├── app/                         # App Router (layout + page principal)
├── components/                  # Cards, gráfico, tabela, recomendações
└── lib/data.ts                  # tipos + loaders + formatadores pt-BR
```

## Rodar localmente

```bash
npm install
npm run dev
# http://localhost:3000
```

## Atualizar os dados

Os JSONs em `data/raw/` foram coletados da Meta Graph API v21.0 (base
`https://graph.facebook.com/v21.0/`) na conta `act_741811555147578`, com
`date_preset=maximum`. Para atualizar, refaça as chamadas de
campaigns / adsets / ads / insights e regenere `data/analysis.json`.

> Se a API retornar **erro 190**, o token expirou — renove-o no Meta Business
> Manager e refaça a coleta.

## Resumo da análise atual

- **Toda a atividade real está concentrada em 28/set/2025** (R$9,38 de gasto).
- **`[creatina] cretina darklab`** — `CORRIGIR ⚠️`: CTR de 4,30% (muito acima do
  benchmark 1,5–2,5%) e CPM saudável (R$22,39), mas **0 compras rastreadas** —
  o Pixel nunca disparou evento de Compra. Sem sinal de conversão é impossível
  otimizar por Vendas ou medir ROAS/CPA. Corrigir Pixel + CAPI no checkout da
  Kirvano antes de escalar.
- **`Nova campanha de Reconhecimento`** — `CORRIGIR ⚠️`: R$0 gasto, nunca rodou;
  objetivo (OUTCOME_SALES) incoerente com o nome. Revisar config ou mesclar com
  a campanha de aquisição fria planejada.
