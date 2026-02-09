import { test, expect } from '@playwright/test';

const pages = [
  { path: '/', title: /Balance & Mc Hair|Friseursalon in Lyssach/i },
  { path: '/leistungen', title: /Leistungen/i },
  { path: '/preise', title: /Preise/i },
  { path: '/ueber-uns', title: /Über uns|Ueber uns/i },
  { path: '/faq', title: /FAQ/i },
  { path: '/kontakt', title: /Kontakt/i },
  { path: '/impressum', title: /Impressum/i },
  { path: '/datenschutz', title: /Datenschutz/i }
];

test.describe('Seiten & SEO Basis', () => {
  for (const pageDef of pages) {
    test(`lädt ${pageDef.path} ohne Fehler und hat SEO-Grundlagen`, async ({ page }) => {
      const response = await page.goto(pageDef.path);
      expect(response?.ok()).toBeTruthy();
      await expect(page).toHaveTitle(pageDef.title);

      const metaDesc = page.locator('meta[name="description"]');
      await expect(metaDesc).toHaveCount(1);
      await expect(metaDesc).toHaveAttribute('content', /\S.{20,}/);

      await expect(page.locator('h1')).toHaveCount(1);
    });
  }
});

test.describe('Navigation', () => {
  test('Header-Links funktionieren', async ({ page }) => {
    await page.goto('/');
    const nav = page.locator('header nav:visible').first();
    const expected = [
      { name: /Start/i, path: '/' },
      { name: /Leistungen/i, path: '/leistungen' },
      { name: /Über uns/i, path: '/ueber-uns' },
      { name: /FAQ/i, path: '/faq' },
      { name: /Kontakt/i, path: '/kontakt' }
    ];

    for (const link of expected) {
      await nav.getByRole('link', { name: link.name }).first().click();
      await expect(page).toHaveURL(new RegExp(`${link.path.replace('/', '\\/')}$`));
    }
  });

  test('Footer-Links funktionieren', async ({ page }) => {
    await page.goto('/');
    const footer = page.locator('footer');
    const footerLinks = [
      '/leistungen',
      '/ueber-uns',
      '/faq',
      '/kontakt',
      '/impressum',
      '/datenschutz'
    ];

    for (const href of footerLinks) {
      await footer.locator(`a[href="${href}"]`).first().click();
      await expect(page).toHaveURL(new RegExp(`${href.replace('/', '\\/')}$`));
    }
  });
});

test.describe('CTA Aktionen', () => {
  test('Kontakt- und Telefon-CTA sind vorhanden und korrekt verlinkt', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /Kontaktanfrage senden/i })).toHaveAttribute('href', '/kontakt');
    await expect(page.getByRole('link', { name: /Anrufen:/i })).toHaveAttribute('href', /^tel:/);
    await expect(page.getByRole('link', { name: /Mc Hair anrufen/i }).first()).toHaveAttribute('href', /^tel:/);
  });
});

test.describe('Kontaktformular', () => {
  test('zeigt Validierungsfehler bei ungültigen Eingaben', async ({ page }) => {
    await page.goto('/kontakt');
    await page.getByRole('button', { name: /Anfrage absenden/i }).click();
    await expect(page.getByText(/Bitte geben Sie Ihren Namen ein\./)).toBeVisible();
  });

  test('zeigt Erfolg bei gültigen Eingaben', async ({ page }) => {
    await page.goto('/kontakt');

    await page.getByLabel('Name*').fill('Max Muster');
    await page.getByLabel('E-Mail*').fill('max@example.com');
    await page.getByLabel('Telefon').fill('+41 79 123 45 67');
    await page.getByLabel('Gewünschte Leistung').fill('Schnitt & Farbe');
    await page.getByLabel('Nachricht*').fill('Ich möchte einen Termin für nächste Woche anfragen.');
    await page.getByRole('checkbox').check();

    await page.getByRole('button', { name: /Anfrage absenden/i }).click();
    await expect(page.getByText(/Vielen Dank\./)).toBeVisible();
  });
});

test.describe('Interne Links ohne 404', () => {
  test('alle internen Links aus der Startseite liefern keine 404', async ({ page }) => {
    await page.goto('/');
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((anchors) => anchors.map((a) => a.getAttribute('href')).filter(Boolean) as string[]);

    const unique = [...new Set(hrefs)];
    for (const href of unique) {
      const response = await page.request.get(href);
      expect(response.status(), `Fehlerhafter Link: ${href}`).toBeLessThan(400);
    }
  });
});

test.describe('Accessibility Basis', () => {
  test('Formularfelder besitzen Labels', async ({ page }) => {
    await page.goto('/kontakt');
    await expect(page.getByLabel('Name*')).toHaveCount(1);
    await expect(page.getByLabel('E-Mail*')).toHaveCount(1);
    await expect(page.getByLabel('Telefon')).toHaveCount(1);
    await expect(page.getByLabel('Gewünschte Leistung')).toHaveCount(1);
    await expect(page.getByLabel('Nachricht*')).toHaveCount(1);
  });

  test('interaktive Elemente sind fokussierbar', async ({ page }) => {
    await page.goto('/');
    const interactive = page.locator('a:visible, button:visible');
    const count = await interactive.count();
    expect(count).toBeGreaterThan(3);

    const checks = Math.min(count, 8);
    for (let i = 0; i < checks; i += 1) {
      await interactive.nth(i).focus();
      await expect(interactive.nth(i)).toBeFocused();
    }
  });

  test('Bilder enthalten sinnvolle Alt-Texte', async ({ page }) => {
    await page.goto('/');
    const images = page.locator('img');
    const count = await images.count();
    for (let i = 0; i < count; i += 1) {
      await expect(images.nth(i)).toHaveAttribute('alt', /\S+/);
    }
  });
});
