# AGENTS.md

Guia para agentes de código neste repositório (site estático Astro publicado no GitHub Pages).

## Comandos

```bash
npm ci
npm run dev      # desenvolvimento
npm run check    # build + testes; mesmo gate do CI (Site quality)
```

Requer Node.js ≥ 22.23.4 (o CI usa Node 24).

## Regras

- Este repositório é **público** e um merge em `main` publica o site (`deploy-pages.yml`). Não faça merge, não dispare `workflow_dispatch` e não faça deploy sem aprovação explícita do autor.
- Não adicione e-mail, telefone, endereço, credenciais, métricas privadas, detalhes de clientes ou links novos para repositórios privados.
- Mantenha as actions de `.github/workflows/` fixadas por SHA (o teste `tests/repository-boundary.mjs` verifica isso).
- Não versione `.agents/`, `ORIGINAL_REQUEST.md`, `TEST_*.md`, `node_modules/`, `.astro/` ou `dist/`.
- `SNAPSHOT_INVENTORY.md` contém frases verificadas pelos testes; ao editá-lo, rode `npm run check`.
- Ao criar ou renomear uma rota em `src/pages/`, atualize `public/sitemap.xml` e os metadados (`canonical`, `hreflang`) no `Layout.astro`.
- Não afrouxe nem remova testes para deixar o CI verde.

## Convenções

- Documentação em PT-BR; o conteúdo do site está em inglês, com a página inicial em português em `src/pages/pt-br/`.
- Mensagens de commit curtas e descritivas (o histórico mistura Conventional Commits e frases em inglês).
