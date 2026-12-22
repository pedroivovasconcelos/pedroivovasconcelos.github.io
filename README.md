# Portfólio pessoal

Site estático de Pedro Ivo Vasconcelos feito em [Astro](https://astro.build/) 7 e publicado no GitHub Pages em `https://pedroivovasconcelos.github.io`. Ele tem rotas em inglês e uma página inicial em português (`/pt-br/`), tema claro/escuro persistente, metadados estruturados (SEO, `hreflang`, canonical), página 404 e navegação com o `ClientRouter`/View Transitions do Astro.

## Estrutura

- `src/pages/` — rotas: `index`, `about`, `experience`, `projects`, `skills`, `writing`, `resume`, `contact`, `404` e `pt-br/index`.
- `src/components/` — componentes Astro. `Home.astro` desenha a página inicial nos dois idiomas.
- `src/data/home.ts` — textos da página inicial em inglês e português, com a mesma estrutura.
- `src/data/plots.mjs` — desenhos dos projetos antigos, ilustrações da ideia de cada programa (não são dados medidos).
- `src/scripts/loop.js` — controlador de temperatura simulado no topo da página inicial.
- `src/layouts/Layout.astro` — shell, SEO, dados estruturados e ClientRouter.
- `src/scripts/theme.js` — persistência e reidratação do tema após transições.
- `src/styles/global.css` — estilos globais.
- `public/` — `robots.txt`, `sitemap.xml`, ícone, capturas reais dos projetos (`img/`), gravações curtas e sem som deles rodando (`clips/`, WebM e MP4 de até 5 s; a foto de `img/` é o primeiro quadro) e a fonte Archivo (`fonts/`, licença SIL OFL 1.1).
- `tests/` — quatro suítes `node:test`: `verify-build.mjs` (artefato compilado), `empirical-stress-test.mjs` (transições, tema e acessibilidade), `repository-boundary.mjs` (fronteira do repositório público e actions fixadas por SHA) e `content.mjs` (arquivos referenciados, imagens e links apenas para repositórios públicos).
- `SNAPSHOT_INVENTORY.md` e `HANDOFF.md` — registro da revisão inicial do snapshot público (agosto de 2026).

## Desenvolvimento e validação

Pré-requisito: Node.js 22.23.4 ou mais recente (exigência do Astro 7 no `package-lock.json`); o CI usa Node 24.

```bash
npm ci
npm run dev       # servidor local
npm run build     # gera dist/
npm run preview   # serve dist/ localmente
npm test          # roda as quatro suítes sobre o build existente
npm run check     # build + testes (gate completo)
```

`npm run check` valida estrutura, metadados, acessibilidade básica, ClientRouter, persistência de tema e a fronteira do repositório no artefato compilado. Ele não substitui uma revisão visual em navegadores reais.

## CI e publicação

- `.github/workflows/quality.yml` (Site quality) executa `npm ci` e `npm run check` em pull requests e pushes para `main`, sem publicar nada.
- `.github/workflows/deploy-pages.yml` (Deploy Astro site to Pages) monta, verifica e publica o `dist/` no GitHub Pages apenas em `push` para `main` ou `workflow_dispatch`; nunca em pull requests.

Todas as actions externas estão fixadas por SHA, e o teste `repository-boundary.mjs` falha se alguma deixar de estar. Como um merge em `main` publica o site, revise conteúdo, links e privacidade antes de mesclar.

## Privacidade

O site publica apenas informações profissionais públicas aprovadas pelo autor. Não inclua e-mail, telefone, endereço, credenciais, métricas privadas ou detalhes internos de infraestrutura sem aprovação explícita. Artefatos locais de orquestração (`.agents/`, `ORIGINAL_REQUEST.md`, `TEST_*.md`), `node_modules/`, `.astro/` e `dist/` ficam fora do Git (ver `.gitignore`).

Para agentes de código, veja [AGENTS.md](AGENTS.md).
