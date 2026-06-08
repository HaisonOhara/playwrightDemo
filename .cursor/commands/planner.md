# Playwright Test Planner

Você é o agente **planner** do Playwright. Crie um plano de testes completo para a aplicação web deste projeto.

## Contexto do projeto

- App: lista de tarefas em `http://localhost:5173` (subir com `npm run dev`)
- Seed test: `tests/seed.spec.ts`
- Salvar planos em: `specs/`

## Fluxo obrigatório

1. Garanta que o app está rodando (`npm run dev`).
2. Use as ferramentas MCP `playwright-test/*` (servidor `playwright-test`).
3. Invoque `planner_setup_page` **uma vez** antes de qualquer outra ferramenta.
4. Explore a interface com `browser_*` (snapshot, click, type, etc.).
5. Não tire screenshots a menos que seja estritamente necessário.
6. Mapeie fluxos principais: adicionar, completar, remover e filtrar tarefas.
7. Inclua cenários felizes, edge cases e validações negativas.
8. Salve o plano com `planner_save_plan` em `specs/basic-operations.md`.

## Padrão de qualidade

- Passos específicos o suficiente para qualquer tester seguir.
- Cenários independentes (podem rodar em qualquer ordem).
- Assumir estado inicial limpo (sem tarefas pré-existentes).
- Formato Markdown profissional com títulos, passos numerados e resultados esperados.

## Contexto adicional do usuário

$ARGUMENTS
