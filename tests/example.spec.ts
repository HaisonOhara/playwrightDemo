import { test, expect } from '@playwright/test';

test.describe('Lista de Tarefas', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('adiciona e completa uma tarefa', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'O que precisa ser feito?' });

    await input.fill('Comprar mantimentos');
    await input.press('Enter');

    await expect(page.getByText('Comprar mantimentos')).toBeVisible();
    await expect(page.getByText('1 item ativo')).toBeVisible();

    await page.getByRole('checkbox', { name: 'Alternar tarefa: Comprar mantimentos' }).check();

    await expect(page.getByText('0 itens ativos')).toBeVisible();
  });

  test('filtra tarefas ativas e concluídas', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'O que precisa ser feito?' });

    await input.fill('Tarefa ativa');
    await input.press('Enter');
    await input.fill('Tarefa concluída');
    await input.press('Enter');

    await page.getByRole('checkbox', { name: 'Alternar tarefa: Tarefa concluída' }).check();

    await page.getByRole('button', { name: 'Ativas' }).click();
    await expect(page.getByText('Tarefa ativa')).toBeVisible();
    await expect(page.getByText('Tarefa concluída')).toBeHidden();

    await page.getByRole('button', { name: 'Concluídas' }).click();
    await expect(page.getByText('Tarefa concluída')).toBeVisible();
    await expect(page.getByText('Tarefa ativa')).toBeHidden();
  });

  test('remove uma tarefa', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'O que precisa ser feito?' });

    await input.fill('Tarefa temporária');
    await input.press('Enter');

    await page.getByRole('button', { name: 'Remover tarefa: Tarefa temporária' }).click();

    await expect(page.getByText('Tarefa temporária')).toBeHidden();
    await expect(page.getByText('Nenhuma tarefa ainda. Adicione uma acima.')).toBeVisible();
  });
});
