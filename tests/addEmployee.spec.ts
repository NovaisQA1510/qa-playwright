import { test, expect } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';
const ADMIN = { username: 'Admin', password: 'admin123' };

test.describe('PIM · Add Employee', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(`${BASE_URL}/web/index.php/auth/login`);
    await page.getByRole('textbox', { name: 'Username' }).fill(ADMIN.username);
    await page.getByRole('textbox', { name: 'Password' }).fill(ADMIN.password);
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/dashboard/index');
  });

  // ─────────────────────────────────────────────
  // POSITIVOS
  // ─────────────────────────────────────────────

  test('CT-BDD-001 · cadastro completo com dados válidos', async ({ page }) => {
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('link', { name: 'Add Employee' }).click();
    await page.waitForURL('**/pim/addEmployee');

    await page.getByRole('textbox', { name: 'First Name' }).fill('João');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Silva');

    const autoId = await page.getByRole('textbox').nth(4).inputValue();
    expect(autoId.trim(), 'Employee ID deve ser gerado automaticamente').not.toBe('');

    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForURL('**/pim/viewPersonalDetails/empNumber/**', { timeout: 10_000 });

    await expect(page.getByText('João Silva')).toBeVisible();
    await expect(page.getByRole('textbox').nth(4)).toHaveValue(autoId);
  });

  test('CT-BDD-002 · Employee ID editado manualmente', async ({ page }) => {
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('link', { name: 'Add Employee' }).click();
    await page.waitForURL('**/pim/addEmployee');

    await page.getByRole('textbox', { name: 'First Name' }).fill('Maria');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Oliveira');

    await page.getByRole('textbox').nth(4).clear();
    await page.getByRole('textbox').nth(4).fill('0381');

    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForURL('**/pim/viewPersonalDetails/empNumber/**', { timeout: 10_000 });

    await expect(page.getByRole('textbox').nth(4)).toHaveValue('0381');
  });

  test('CT-BDD-003 · colaborador visível na listagem com status ativo', async ({ page }) => {
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.waitForURL('**/pim/viewEmployeeList');

    await page.getByRole('textbox', { name: 'Employee Name' }).fill('João');
    await page.getByRole('button', { name: 'Search' }).click();

    const row = page.getByRole('row').filter({ hasText: 'João Silva' });
    await expect(row).toBeVisible();
    await expect(row).toContainText('Active');
  });

  test('CT-BDD-004 · upload de foto PNG válido', async ({ page }) => {
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('link', { name: 'Employee List' }).click();
    await page.waitForURL('**/pim/viewEmployeeList');

    await page.getByRole('textbox', { name: 'Employee Name' }).fill('João');
    await page.getByRole('button', { name: 'Search' }).click();
    await page.getByRole('row').filter({ hasText: 'João Silva' }).getByRole('link').first().click();
    await page.waitForURL('**/pim/viewPersonalDetails/empNumber/**');

    const [fileChooser] = await Promise.all([
      page.waitForEvent('filechooser'),
      page.locator('form').getByRole('img', { name: 'profile picture' }).click(),
    ]);
    await fileChooser.setFiles({
      name: 'foto.png',
      mimeType: 'image/png',
      buffer: Buffer.alloc(1024),
    });

    await expect(page.locator('.oxd-toast--success')).toBeVisible({ timeout: 8_000 });
  });

  test('CT-BDD-005 · credenciais de login criadas com sucesso', async ({ page }) => {
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('link', { name: 'Add Employee' }).click();
    await page.waitForURL('**/pim/addEmployee');

    await page.getByRole('textbox', { name: 'First Name' }).fill('Carlos');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Souza');

    await page.locator('.oxd-switch-input').click();
    await expect(page.getByText('Login Details')).toBeVisible();

    await page.getByRole('textbox').nth(5).fill('csouza_hr');
    await page.getByRole('radio', { name: 'Enabled' }).check();
    await page.locator('input[type="password"]').first().fill('Admin@1234!');
    await page.locator('input[type="password"]').nth(1).fill('Admin@1234!');

    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForURL('**/pim/viewPersonalDetails/empNumber/**', { timeout: 10_000 });

    await expect(page.getByText('Carlos Souza')).toBeVisible();
  });

  // ─────────────────────────────────────────────
  // NEGATIVOS
  // ─────────────────────────────────────────────

  test('CT-BDD-006 · salvar sem First Name exibe erro de validação', async ({ page }) => {
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('link', { name: 'Add Employee' }).click();
    await page.waitForURL('**/pim/addEmployee');

    await page.getByRole('textbox', { name: 'Last Name' }).fill('Silva');
    await page.getByRole('button', { name: 'Save' }).click();

    await expect(page.getByText('Required')).toBeVisible();
    await expect(page).toHaveURL(/pim\/addEmployee/);
  });

  test('CT-BDD-007 · username duplicado exibe "Already exists"', async ({ page }) => {
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('link', { name: 'Add Employee' }).click();
    await page.waitForURL('**/pim/addEmployee');

    await page.getByRole('textbox', { name: 'First Name' }).fill('Teste');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Duplicado');

    await page.locator('.oxd-switch-input').click();
    await expect(page.getByText('Login Details')).toBeVisible();

    await page.getByRole('textbox').nth(5).fill('Admin');
    await page.locator('input[type="password"]').first().fill('Admin@1234!');
    await page.locator('input[type="password"]').nth(1).fill('Admin@1234!');

    await page.getByRole('button', { name: 'Save' }).click();

    await expect(page.getByText('Already exists')).toBeVisible({ timeout: 8_000 });
  });

  test('CT-BDD-008 · upload de PDF exibe erro de formato inválido', async ({ page }) => {
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('link', { name: 'Employee List' }).click();
    await page.waitForURL('**/pim/viewEmployeeList');

    await page.getByRole('textbox', { name: 'Employee Name' }).fill('João');
    await page.getByRole('button', { name: 'Search' }).click();
    await page.getByRole('row').filter({ hasText: 'João Silva' }).getByRole('link').first().click();
    await page.waitForURL('**/pim/viewPersonalDetails/empNumber/**');

    const [fileChooser] = await Promise.all([
      page.waitForEvent('filechooser'),
      page.locator('form').getByRole('img', { name: 'profile picture' }).click(),
    ]);
    await fileChooser.setFiles({
      name: 'documento.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.alloc(1024),
    });

    await expect(
      page.getByText(/file type not allowed|invalid file type/i)
    ).toBeVisible({ timeout: 8_000 });
  });

});
