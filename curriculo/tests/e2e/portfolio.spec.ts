import { expect, test } from '@playwright/test';

test('answers who, proof and next step in the first viewport', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Victor Alonso Heringer.*Full Stack/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Engenheiro de Software Full Stack',
  );
  await expect(page.getByRole('heading', { level: 1 })).toContainText('foco em backend');

  const proof = page.locator('.proof-band');
  await expect(proof.getByRole('link', { name: /Héstia/ })).toHaveAttribute(
    'href',
    'https://hestia.webhorizon.com.br',
  );
  await expect(proof.getByRole('link', { name: /Chronos/ })).toHaveAttribute(
    'href',
    'https://chronos.webhorizon.com.br',
  );
  await expect(proof.getByRole('link', { name: /GQUIM/ })).toBeVisible();

  const hero = page.locator('.hero');
  await expect(hero.getByRole('button', { name: 'Baixar currículo' })).toBeVisible();
  await expect(hero.getByRole('link', { name: 'Ver projetos' })).toBeVisible();
  await expect(hero.getByRole('link', { name: 'LinkedIn' })).toBeVisible();
});

test('presents the cases, client work and history', async ({ page }) => {
  await page.goto('/');

  for (const name of [
    'Héstia',
    'Chronos',
    'League Analytics Studio',
    'GQUIM',
    'Agah Arquitetura',
    'Web Horizon',
    'Nexus',
    'MBA em Data Science e Analytics',
  ]) {
    await expect(page.getByRole('heading', { name, exact: true }).first()).toBeVisible();
  }
  await expect(page.getByAltText('Retrato de Victor Alonso Heringer')).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'victor.heringer@webhorizon.com.br' }),
  ).toHaveAttribute('href', 'mailto:victor.heringer@webhorizon.com.br');

  const details = page.locator('.case-back').first();
  await expect(details.getByText('Arquitetura', { exact: true })).toBeHidden();
  await details.locator('summary').click();
  await expect(details.getByText('Arquitetura', { exact: true })).toBeVisible();
});

test('keeps every section visible without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Experiência' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Vamos conversar sobre a vaga.' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Projetos' }).first()).toBeVisible();
  await context.close();
});

test('has no horizontal overflow', async ({ page }) => {
  await page.goto('/');

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));

  expect(dimensions.content).toBe(dimensions.viewport);
});

test('toggles the theme', async ({ page }) => {
  await page.goto('/');

  const before = await page.locator('html').getAttribute('data-theme');
  await page.getByRole('button', { name: 'Alternar tema claro/escuro' }).click();
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', before ?? '');
});

test('runs the command palette from the keyboard and returns focus', async ({ page }) => {
  await page.goto('/');

  const trigger = page.locator('[data-command-open]');
  await trigger.focus();
  await page.keyboard.press('Control+k');
  const dialog = page.getByRole('dialog', { name: 'Buscar e navegar' });
  await expect(dialog).toBeVisible();

  const input = page.getByRole('combobox');
  await expect(input).toBeFocused();
  await input.fill('Exper');
  await expect(page.getByRole('option', { name: /Experiência/ })).toHaveAttribute(
    'aria-selected',
    'true',
  );

  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await page.keyboard.press('Control+k');
  await input.fill('Exper');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#experiencia$/);
});

test('serves the English version as a real route', async ({ page }) => {
  await page.goto('/en/');

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Full Stack Software Engineer',
  );
  await expect(page.getByRole('button', { name: 'Download résumé' }).first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Projects', exact: true })).toBeVisible();
});

test('opens the localized printable resume from the export button', async ({ page }) => {
  await page.goto('/');

  // Locate by role in the hero: the accessible name changes while the résumé is preparing.
  const exportButton = page.locator('.hero [data-export-resume]');
  const popupPromise = page.waitForEvent('popup');

  await exportButton.click();
  await expect(exportButton).toContainText('Preparando currículo…');

  const resumePage = await popupPromise;
  await resumePage.waitForURL(/\/resume\/\?print=1$/);
  await expect(resumePage).toHaveTitle('Victor-Alonso-Heringer-Curriculo-PT.pdf');
  await resumePage.close();
});

test('shows accessible feedback when resume export cannot open', async ({ page }) => {
  await page.addInitScript(() => {
    window.open = () => null;
  });
  await page.goto('/');

  const exportButton = page.getByRole('button', { name: 'Baixar currículo' }).first();
  await exportButton.focus();
  await page.keyboard.press('Enter');

  await expect(
    page.getByRole('status').filter({ hasText: 'Não foi possível gerar' }),
  ).toBeVisible();
  await expect(exportButton).toBeEnabled();
});

test('renders an ATS-oriented bilingual resume route', async ({ page }) => {
  await page.goto('/resume/');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Victor Alonso Heringer' }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Experiência profissional' })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Projetos de engenharia selecionados' }),
  ).toBeVisible();
  await expect(page.getByText('victor.heringer@webhorizon.com.br')).toBeVisible();
  const languageLink = page.getByRole('link', { name: 'EN' });
  await expect(languageLink).toHaveAttribute('href', /\/en\/resume\/$/);
  await languageLink.click();
  await expect(page).toHaveURL(/\/en\/resume\/$/);
  await expect(page.getByRole('heading', { name: 'Professional experience' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Selected engineering projects' })).toBeVisible();

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBe(dimensions.viewport);

  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.resume-toolbar')).toBeHidden();
});

test('invokes the browser print interface from the resume page', async ({ page }) => {
  await page.addInitScript(() => {
    window.print = () => {
      document.body.dataset.printInvoked = 'true';
    };
  });
  await page.goto('/en/resume/');

  const printButton = page.getByRole('button', { name: 'Print or save PDF' });
  await printButton.click();

  await expect(page.locator('body')).toHaveAttribute('data-print-invoked', 'true');
  await expect(printButton).not.toHaveAttribute('aria-busy');
});

test('generates a real text-based PDF document', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name === 'mobile', 'One PDF artifact validation is sufficient.');
  await page.goto('/resume/');
  await page.emulateMedia({ media: 'print' });

  const pdf = await page.pdf({ format: 'A4', printBackground: true });
  const pdfSource = pdf.toString('latin1');

  expect(pdf.subarray(0, 4).toString()).toBe('%PDF');
  expect(pdf.byteLength).toBeGreaterThan(20_000);
  expect(pdfSource.match(/\/Type\s*\/Page\b/g)).toHaveLength(2);
  expect(pdfSource.match(/\/Subtype\s*\/Link\b/g)?.length).toBeGreaterThanOrEqual(3);
  expect(pdfSource).toContain('/ToUnicode');
});
