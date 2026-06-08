# Playwright Skills Demo

Demo em TypeScript mostrando como usar as integrações oficiais do Playwright com agentes de código no Cursor:

1. **Playwright CLI + Skills** — exploração interativa via terminal (`playwright-cli`)
2. **Playwright Test Agents** — planner, generator e healer para testes formais (`@playwright/test`)

## Pré-requisitos

- Node.js 18+
- [Cursor](https://cursor.com/) com suporte a Skills e MCP

## Setup

```bash
npm install
npx playwright install chromium
npm run dev
```

Em outro terminal, valide os testes:

```bash
npm test
```

### Skills oficiais do Playwright CLI

```bash
npx playwright-cli install --skills
```

As skills são instaladas em:

- `.claude/skills/playwright-cli/` (instalação oficial)
- `.cursor/skills/playwright-cli/` (symlink para o Cursor)

### Test Agents

```bash
npx playwright init-agents --loop=vscode
```

Isso gera:

- `.github/agents/` — definições oficiais (planner, generator, healer)
- `.vscode/mcp.json` — config MCP para VS Code/Copilot

Para o **Cursor**, este projeto já inclui:

- `.cursor/commands/planner.md` → `/planner`
- `.cursor/commands/generator.md` → `/generator`
- `.cursor/commands/healer.md` → `/healer`
- `.cursor/mcp.json` — MCP `playwright-test` com wrapper de working directory

Ative o MCP em **Cursor Settings → MCP** e reinicie o Cursor se necessário.

## App demo

Lista de tarefas em `http://localhost:5173` com:

- Adicionar tarefa (Enter)
- Marcar/desmarcar como concluída
- Remover tarefa
- Filtros: Todas / Ativas / Concluídas
- Contador de itens ativos
- Persistência em `localStorage`

## Roteiro de demo (~15–20 min)

### Parte 1 — Playwright CLI Skills (5 min)

1. Suba o app: `npm run dev`
2. No Cursor Agent, use um destes prompts:

**Exploração básica**

> Use playwright skills to test http://localhost:5173. Add two tasks, complete one, and take screenshots for each step.

**Filtro de tarefas ativas**

> Use playwright skills to verify the filter "Ativas" shows only incomplete tasks. Capture snapshot and screenshot on failure.

**Tracing**

> Use playwright skills to record a trace while testing the add-and-delete flow.

3. (Opcional) Rode manualmente no terminal:

```bash
npx playwright-cli open http://localhost:5173
npx playwright-cli type "Comprar mantimentos"
npx playwright-cli press Enter
npx playwright-cli snapshot
npx playwright-cli screenshot
npx playwright-cli close
```

### Parte 2 — Test Agents (10–15 min)

1. Confirme que o MCP `playwright-test` está ativo no Cursor
2. Execute os comandos em sequência:

| Etapa | Comando | Prompt sugerido |
|-------|---------|-----------------|
| Planner | `/planner` | Gerar plano de testes para adicionar, completar, filtrar e remover tarefas. Usar `tests/seed.spec.ts` como seed. |
| Generator | `/generator` | Transformar `specs/basic-operations.md` em testes Playwright. |
| Healer | `/healer` | Executar os testes e corrigir falhas de locator. |

3. Valide os testes gerados:

```bash
npm test
```

### Baseline manual

O arquivo `tests/example.spec.ts` contém testes escritos à mão como referência para comparar com os testes gerados pelos agentes.

## Comparação: CLI Skills vs Test Agents vs MCP

| Abordagem | Melhor para | Token usage | Saída |
|-----------|-------------|-------------|-------|
| **CLI Skills** | Exploração rápida, screenshots, debugging ad-hoc | Baixo (comandos concisos) | Snapshots, screenshots, traces |
| **Test Agents** | Gerar e manter suite de testes formal | Médio (via MCP test server) | `specs/*.md`, `tests/*.spec.ts` |
| **Playwright MCP** | Loops agenticos longos com estado persistente | Alto (árvore de acessibilidade completa) | Automação exploratória |

Referências:

- [Playwright CLI Skills](https://playwright.dev/agent-cli/skills)
- [Playwright Test Agents](https://playwright.dev/docs/test-agents)
- [Playwright MCP](https://github.com/microsoft/playwright-mcp)

## Troubleshooting (Cursor)

### MCP `playwright-test` não encontra o config

O wrapper em `.cursor/playwright-test-wrapper.sh` força o working directory para a raiz do projeto antes de iniciar o MCP server. Se ainda falhar, verifique se o MCP está habilitado e reinicie o Cursor.

### Agentes não aparecem como comandos

Os comandos ficam em `.cursor/commands/`. Digite `/` no chat e procure `planner`, `generator`, `healer`. Reinicie o Cursor após adicionar novos comandos.

### Regenerar agentes após update do Playwright

```bash
npx playwright init-agents --loop=vscode
```

Depois, revise se os comandos em `.cursor/commands/` precisam ser atualizados com base nas novas definições em `.github/agents/`.

### Skills não detectadas

Confirme que existem em `.claude/skills/playwright-cli/SKILL.md` ou `.cursor/skills/playwright-cli/SKILL.md`. Reinstale com:

```bash
npx playwright-cli install --skills
```

### Issue conhecida

O Cursor ainda não consome nativamente as definições de agentes do VS Code ([playwright#37739](https://github.com/microsoft/playwright/issues/37739)). Este projeto usa `.cursor/commands/` como workaround.

## Scripts

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Sobe o app Vite em `:5173` |
| `npm test` | Executa testes Playwright |
| `npm run test:ui` | UI mode do Playwright |
| `npm run playwright:cli` | Atalho para `playwright-cli` |

## Estrutura

```
playwright-skills-demo/
├── src/                    # App TypeScript
├── tests/                  # Testes Playwright
├── specs/                  # Planos gerados pelo planner
├── .claude/skills/         # Skills oficiais do CLI
├── .cursor/
│   ├── commands/           # /planner, /generator, /healer
│   ├── skills/             # Symlink para skills do CLI
│   └── mcp.json            # MCP playwright-test
└── .github/agents/         # Definições oficiais dos Test Agents
```
