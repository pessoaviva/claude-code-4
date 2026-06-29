# A Volta — Método Guiado (Landing Page)

Landing page de upsell estática para a oferta **A Volta — Método Guiado**.
Página única, responsiva, construída com HTML + Tailwind CSS (via CDN).

## Estrutura

- `index.html` — a landing page completa (single page).
- `vercel.json` — configuração de deploy estático na Vercel (URLs limpas + headers de segurança).

## Antes de publicar

Substitua os dois placeholders em `index.html` (use Ctrl+F):

| Placeholder | O que é |
| --- | --- |
| `{{LINK_UPSELL_KIRVANO}}` | Link de **aceite** da Kirvano (botão "SIM") |
| `{{LINK_RECUSA}}` | Link de **recusa** (ir só para a leitura) |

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
