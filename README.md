# A Volta — Método Guiado (Landing Page)

Landing page de upsell estática para a oferta **A Volta — Método Guiado**.
Página única, responsiva, construída com HTML + Tailwind CSS (via CDN).

## Estrutura

- `index.html` — a landing page completa (single page).
- `vercel.json` — configuração de deploy estático na Vercel (URLs limpas + headers de segurança).

## Integração com a Kirvano (upsell)

A cobrança/recusa é feita pelo **script de upsell da Kirvano**, não por links:

- No fim do `<body>`, um `<script>` inline define `offer`, `nextPageURL` e
  `refusePageURL`, e em seguida o `upsell.min.js` da Kirvano é carregado (nessa
  ordem, para as variáveis já existirem no `window`).
- O botão **"SIM"** tem a classe `kirvano-payment-trigger` (dispara a cobrança).
- O link de **recusa** tem a classe `kirvano-refuse-trigger`.

Para trocar a oferta, altere o valor de `offer` no script inline (o `offer` atual
é `0a5a0f2c-4f07-49c9-965c-15f5efb4f726`).

## Oferta

- Preço promocional desta página: **R$ 59,99** (de R$ 97,00).

## Deploy na Vercel

Por ser um site estático, não há build step.

1. Acesse https://vercel.com/new e importe este repositório do GitHub.
2. Em **Framework Preset**, selecione **Other** (nenhum framework).
3. Deixe **Build Command** vazio e **Output Directory** como a raiz (`.`).
4. Clique em **Deploy**.

A cada push na branch conectada, a Vercel publica automaticamente.

## Desenvolvimento local

Abra `index.html` diretamente no navegador, ou sirva localmente:

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```
