const { test, expect } = require('@playwright/test');

// Garanta que esta é a URL do seu Live Server (ou troque se a porta for diferente)
const APP_URL = 'http://127.0.0.1:5500/index.html';

test.describe('Testes Automatizados - FreteExpress', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(APP_URL);
  });

  test('Deve calcular o frete para Nordeste sem desconto', async ({ page }) => {
    await page.fill('#valorProduto', '100');
    await page.selectOption('#regiao', 'Nordeste');
    await page.click('#calcular');

    const resultado = page.locator('#resultado');
    await expect(resultado).toHaveText('Frete para Nordeste: R$ 15.00');
  });

  test('Deve aplicar desconto de 50% para compras acima de R$ 200', async ({ page }) => {
    await page.fill('#valorProduto', '250');
    await page.selectOption('#regiao', 'Sudeste');
    await page.click('#calcular');

    const resultado = page.locator('#resultado');
    await expect(resultado).toHaveText('Frete para Sudeste: R$ 12.50 (Com desconto!)');
  });

  test('Deve exibir erro ao tentar calcular com valor vazio', async ({ page }) => {
    await page.click('#calcular');

    const resultado = page.locator('#resultado');
    await expect(resultado).toHaveText('Informe um valor válido');
  });

});