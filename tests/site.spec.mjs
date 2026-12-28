import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Cualquier error de consola cuenta, también lo que bloquee la política de seguridad.
test.beforeEach(({ page }) => {
  page.problems = [];
  page.on('pageerror', (error) => page.problems.push(error.message));
  page.on('console', (message) => message.type() === 'error' && page.problems.push(message.text()));
});

test('se elige un juego con el ratón y con el teclado', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'BOUNDRY' })).toBeVisible();
  await expect(page.getByRole('tabpanel')).toHaveCount(1);

  await page.getByRole('tab', { name: 'Loopline' }).click();
  await expect(page.getByRole('heading', { name: 'Loopline' })).toBeVisible();
  await expect(page).toHaveURL(/#loopline$/);

  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Sucker’s Prize' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('heading', { name: 'BOUNDRY' })).toBeVisible();
  expect(page.problems).toEqual([]);
});

test('la página no salta al cambiar de juego', async ({ page }) => {
  await page.goto('/');
  const tops = [];
  for (const tab of await page.getByRole('tab').all()) {
    await tab.click();
    tops.push(await page.locator('#estudio').evaluate((element) => element.offsetTop));
  }
  expect(new Set(tops).size).toBe(1);
});

test('un enlace directo abre ese juego a la vista', async ({ page }) => {
  await page.goto('/#suckers-prize');
  await expect(page.getByRole('heading', { name: 'Sucker’s Prize' })).toBeInViewport();
  await expect(page.getByRole('tab', { name: 'Sucker’s Prize' })).toHaveAttribute('aria-selected', 'true');
});

test('sin JavaScript se ven los tres juegos', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');
  for (const name of ['BOUNDRY', 'Loopline', 'Sucker’s Prize']) {
    await expect(page.getByRole('heading', { name })).toBeVisible();
  }
  await context.close();
});

for (const width of [320, 390, 768, 1440]) {
  test(`nada se sale de la pantalla a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    for (const tab of await page.getByRole('tab').all()) {
      await tab.click();
      // .page recorta lo que sobra, así que se mide cada elemento y no el ancho del documento.
      const outside = await page.locator('main *:visible, header *:visible').evaluateAll((all, limit) => all
        .filter((element) => !element.closest('svg') && element.getBoundingClientRect().right > limit + 0.5)
        .map((element) => element.className || element.tagName), width);
      expect(outside).toEqual([]);
    }
  });
}

for (const path of ['/#boundry', '/#loopline', '/#suckers-prize', '/no-existe']) {
  test(`accesibilidad de ${path}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}
