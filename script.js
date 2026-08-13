const { test, expect } = require('@playwright/test');

// Altere para a URL em que sua aplicação estiver rodando localmente
const APP_URL = 'http://127.0.0.1:5500/index.html';

test.describe('Testes Automatizados - FreteExpress', () => {

  test.beforeEach(async ({ page }) => {
    // Acessa a aplicação antes de cada teste
    await page.goto(APP_URL);
  });

  // --- CAMINHOS FELIZES (HAPPY PATHS) ---

  test('Deve calcular o frete corretamente para a região Nordeste sem desconto', async ({ page }) => {
    await page.fill('#valorProduto', '100');
    await page.selectOption('#regiao', 'Nordeste');
    await page.click('#calcular');

    const resultado = page.locator('#resultado');
    await expect(resultado).toHaveText('Frete para Nordeste: R$ 15.00');
    await expect(resultado).toHaveClass(/sucesso/);
  });

  test('Deve calcular o frete corretamente para a região Sul sem desconto', async ({ page }) => {
    await page.fill('#valorProduto', '150');
    await page.selectOption('#regiao', 'Sul');
    await page.click('#calcular');

    const resultado = page.locator('#resultado');
    await expect(resultado).toHaveText('Frete para Sul: R$ 30.00');
  });

  test('Deve aplicar desconto de 50% no frete para compras acima de R$ 200', async ({ page }) => {
    // Valor > 200 para Sudeste (frete normal 25.00 -> desconto = 12.50)
    await page.fill('#valorProduto', '250');
    await page.selectOption('#regiao', 'Sudeste');
    await page.click('#calcular');

    const resultado = page.locator('#resultado');
    await expect(resultado).toHaveText('Frete para Sudeste: R$ 12.50 (Com desconto!)');
  });

  // --- CAMINHOS TRISTES E EXCEÇÕES (SAD PATHS) ---

  test('Deve exibir erro ao tentar calcular com campo de valor vazio', async ({ page }) => {
    await page.click('#calcular');

    const resultado = page.locator('#resultado');
    await expect(resultado).toHaveText('Informe um valor válido');
    await expect(resultado).toHaveClass(/erro/);
  });

  test('Deve exibir erro ao informar valor igual a zero', async ({ page }) => {
    await page.fill('#valorProduto', '0');
    await page.click('#calcular');

    const resultado = page.locator('#resultado');
    await expect(resultado).toHaveText('Informe um valor válido');
  });

  test('Deve exibir erro ao informar valor negativo', async ({ page }) => {
    await page.fill('#valorProduto', '-50');
    await page.click('#calcular');

    const resultado = page.locator('#resultado');
    await expect(resultado).toHaveText('Informe um valor válido');
  });

})