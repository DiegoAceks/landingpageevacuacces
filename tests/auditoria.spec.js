// Pruebas de las 5 observaciones de la auditoría (AU-01 a AU-07).
const { test, expect } = require('@playwright/test');
const T = (page, id) => page.getByTestId(id);

test.beforeEach(async ({ page }) => { await page.goto('/pages/index.html'); });

test('AU-01 · HU17/HU24 ruta estándar vs inclusiva, badge y ETA a 0,6 m/s', async ({ page }) => {
  await T(page, 'guiado-iniciar').click();
  await expect(T(page, 'guiado-ruta')).toContainText('Ruta estándar (general)');
  await expect(T(page, 'guiado-badge')).toBeHidden();
  await T(page, 'guiado-tipo').selectOption('sr'); await T(page, 'guiado-iniciar').click();
  await expect(T(page, 'guiado-ruta')).toContainText('Ruta 100% libre de barreras');
  await expect(T(page, 'guiado-ruta')).toContainText('Rampa Oeste');
  await expect(T(page, 'guiado-badge')).toBeVisible();
  await expect(T(page, 'guiado-eta')).toContainText('0,6 m/s');
  await expect(T(page, 'guiado-eta')).toHaveText(/ETA: 0 min 59 s/); // 35 m / 0,6 m/s = 58,3 s, redondeado hacia arriba
  await expect(T(page, 'guiado-ruta')).not.toContainText('escalera');
});
test('AU-02 · un perfil de movilidad bloquea la ruta estándar', async ({ page }) => {
  await T(page, 'perfil-nombre').fill('Carlos'); await T(page, 'mov-mu').check(); await T(page, 'perfil-consent').check(); await T(page, 'perfil-guardar').click();
  await expect(page.locator('#tipo option[value=est]')).toBeDisabled();
  await T(page, 'guiado-iniciar').click();
  for (let i = 0; i < 4; i++) { const t = await T(page, 'guiado-instruccion').innerText(); expect(t.toLowerCase()).not.toContain('escalera'); if (await T(page, 'guiado-siguiente').isEnabled()) await T(page, 'guiado-siguiente').click(); }
  await T(page, 'guiado-bloqueo').click();
  for (let i = 0; i < 4; i++) { const t = await T(page, 'guiado-instruccion').innerText(); expect(t.toLowerCase()).not.toContain('escalera'); if (await T(page, 'guiado-siguiente').isEnabled()) await T(page, 'guiado-siguiente').click(); }
});
test('AU-03 · menú móvil colapsable: aria-expanded, Escape y áreas táctiles', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  const btn = T(page, 'menu-btn'), nav = T(page, 'nav-menu');
  await expect(btn).toBeVisible(); await expect(btn).toHaveAttribute('aria-expanded', 'false'); await expect(nav).toBeHidden();
  const box = await btn.boundingBox(); expect(box.width).toBeGreaterThanOrEqual(48); expect(box.height).toBeGreaterThanOrEqual(48);
  await btn.click(); await expect(btn).toHaveAttribute('aria-expanded', 'true'); await expect(nav).toBeVisible();
  await expect(btn).toHaveAttribute('aria-label', 'Cerrar menú de navegación');
  for (const a of await nav.getByRole('link').all()) { const b = await a.boundingBox(); expect(b.height).toBeGreaterThanOrEqual(48); }
  await page.keyboard.press('Escape'); await expect(btn).toHaveAttribute('aria-expanded', 'false'); await expect(btn).toBeFocused(); await expect(nav).toBeHidden();
  await page.setViewportSize({ width: 1280, height: 800 }); await expect(btn).toBeHidden(); await expect(nav).toBeVisible();
});
test('AU-04 · enlace simulado con radar y cancelación (heurística 3)', async ({ page }) => {
  await T(page, 'ayuda-pedir').click();
  const enlace = T(page, 'enlace-simulado');
  await expect(enlace).toBeVisible(); await expect(enlace).toHaveAttribute('role', 'status'); await expect(enlace).toHaveAttribute('aria-live', 'polite');
  await expect(enlace).toContainText('SIMULACIÓN DE ENLACE DE EMERGENCIA (Centro de Mando Activo)');
  await expect(enlace).toContainText('Centro de Mando Torre A (Brigadista asignado: Ricardo Gómez - BRIG-2026)');
  await expect(T(page, 'dialog-auxilio')).toContainText('SIMULACIÓN DE ENLACE DE EMERGENCIA');
  await T(page, 'auxilio-cancelar').click();
  await expect(T(page, 'dialog-auxilio')).toBeHidden(); await expect(enlace).toBeHidden();
  await expect(T(page, 'ayuda-estado')).toContainText('cancelada'); await expect(T(page, 'censo-pendientes')).toHaveText('3');
  await T(page, 'ayuda-pedir').click(); await expect(T(page, 'auxilio-ticket')).toHaveText('#EA-0405');
});
test('AU-05 · metadatos SEO, Open Graph, Twitter Card y canonical', async ({ page }) => {
  const meta = (sel) => page.locator(sel).getAttribute('content');
  for (const p of ['og:title', 'og:description', 'og:image', 'og:url']) expect(await meta(`meta[property="${p}"]`)).toBeTruthy();
  expect(await meta('meta[property="og:type"]')).toBe('website'); expect(await meta('meta[name="twitter:card"]')).toBe('summary_large_image');
  expect(await page.locator('link[rel=canonical]').getAttribute('href')).toBe('https://diegoaceks.github.io/landingpageevacuacces/pages/index.html');
  expect(await meta('meta[name="author"]')).toContain('VíaSegura');
});
test('AU-06 · foco visible de 3 px en controles', async ({ page }) => {
  await page.keyboard.press('Tab'); await page.keyboard.press('Tab');
  const o = await page.evaluate(() => { const s = getComputedStyle(document.activeElement); return { w: s.outlineWidth, c: s.outlineColor, st: s.outlineStyle }; });
  expect(o.w).toBe('3px'); expect(o.st).toBe('solid'); expect(o.c).toBe('rgb(16, 185, 129)');
});
const contrasteMinimo = async (page) => page.evaluate(() => {
  const rgb = c => c.match(/[\d.]+/g).map(Number);
  const lum = ([r, g, b]) => { const f = x => { x /= 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
  const bgOf = el => { for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; const v = rgb(c); if (v.length < 4 || v[3] > 0) return v.slice(0, 3); } return [255, 255, 255]; };
  let min = 99, who = '';
  for (const el of document.querySelectorAll('body *')) {
    if (!el.offsetParent && getComputedStyle(el).position !== 'fixed') continue;
    if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    const a = lum(rgb(getComputedStyle(el).color).slice(0, 3)), b = lum(bgOf(el)), r = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
    if (r < min) { min = r; who = el.tagName + '.' + el.className + ' "' + el.textContent.trim().slice(0, 30) + '"'; }
  }
  return { min: +min.toFixed(2), who };
});
test('AU-07 · contraste de texto: AA en modo normal y AAA en alto contraste', async ({ page }) => {
  const n = await contrasteMinimo(page); expect(n.min, n.who).toBeGreaterThanOrEqual(4.5);
  await T(page, 'a11y-contrast').click();
  await T(page, 'sim-sismo').click(); await T(page, 'ayuda-pedir').click(); await T(page, 'auxilio-cerrar').click();
  const h = await contrasteMinimo(page); expect(h.min, h.who).toBeGreaterThanOrEqual(7);
});
