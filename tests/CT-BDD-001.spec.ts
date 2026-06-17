import { test, expect } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

test.describe('CT-BDrador com dD-001 · Cadastro de colaboados válidos', () => {

  test.beforeEach(async ({ page }) => {
    // Given: administrador autenticado
    await page.goto(`${BASE_URL}/web/index.php/auth/login`);
    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForURL('**/dashboard/index');
  });

  test('deve cadastrar colaborador, redirecionar ao perfil e exibir Employee ID', async ({ page }) => {

    // And: menu PIM acessível
    await expect(page.getByRole('link', { name: 'PIM' })).toBeVisible();

    // When: navega até PIM > Add Employee
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.getByRole('link', { name: 'Add Employee' }).click();
    await page.waitForURL('**/pim/addEmployee');
    await expect(page.getByRole('heading', { name: 'Add Employee' })).toBeVisible();

    // And: preenche First Name e Last Name
    await page.getByPlaceholder('First Name').fill('João');
    await page.getByPlaceholder('Last Name').fill('Silva');

    // And: verifica que Employee ID foi gerado automaticamente
    const employeeIdInput = page.locator('input.oxd-input').nth(4);
    const autoId = await employeeIdInput.inputValue();
    expect(autoId.trim(), 'Employee ID deve ser gerado automaticamente').not.toBe('');

    // And: clica em Save
    await page.getByRole('button', { name: 'Save' }).click();

    // Then: redireciona para tela de perfil
    await page.waitForURL('**/pim/viewPersonalDetails/empNumber/**', { timeout: 10_000 });

    // And: nome visível no perfil
    await expect(page.getByText('João Silva')).toBeVisible({ timeout: 8_000 });

    // And: Employee ID gerado está visível no perfil
    await expect(page.locator('input.oxd-input').nth(4)).toHaveValue(autoId);
  });

});
