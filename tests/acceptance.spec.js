// Pruebas de aceptación E2E: matriz PA-01 a PA-30 del Capítulo 6.1.1 (una por HU core).
const { test, expect } = require('@playwright/test');
const T = (page, id) => page.getByTestId(id);

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    window.__vib = 0; window.__spoken = [];
    navigator.vibrate = () => { window.__vib++; return true; };
    if (window.speechSynthesis) { window.speechSynthesis.cancel = () => {}; window.speechSynthesis.speak = u => window.__spoken.push(u.text); }
  });
  await page.goto('/pages/index.html');
});

const perfil = async (page, nombre = 'Carlos', mov = 'mov-mu') => {
  await T(page, 'perfil-nombre').fill(nombre); await T(page, mov).check(); await T(page, 'perfil-consent').check(); await T(page, 'perfil-guardar').click();
};
const brigadista = async page => { await T(page, 'brig-codigo').fill('BRIG-2026'); await T(page, 'brig-activar').click(); };
const iniciar = async page => { await T(page, 'guiado-iniciar').click(); };
const avanzar = async (page, n) => { for (let i = 0; i < n; i++) await T(page, 'guiado-siguiente').click(); };

test('PA-01 · HU01 perfil de movilidad con validación', async ({ page }) => {
  await T(page, 'perfil-guardar').click();
  await expect(T(page, 'perfil-msg')).toHaveText('Escribe tu nombre.');
  await perfil(page);
  await expect(T(page, 'perfil-msg')).toHaveText('Perfil guardado para Carlos.');
  await expect(T(page, 'guiado-tipo')).toHaveValue('mu');
});
test('PA-02 · HU03 rol de brigadista por código', async ({ page }) => {
  await T(page, 'brig-codigo').fill('X'); await T(page, 'brig-activar').click();
  await expect(T(page, 'brig-msg')).toContainText('inválido');
  await brigadista(page);
  await expect(T(page, 'brig-msg')).toHaveText('Rol de brigadista activo.');
});
test('PA-03 · HU06 vibración háptica y voz al guiar', async ({ page }) => {
  await T(page, 'guiado-vib').check(); await iniciar(page);
  expect(await page.evaluate(() => window.__vib)).toBeGreaterThan(0);
  expect((await page.evaluate(() => window.__spoken)).length).toBeGreaterThan(0);
});
test('PA-04 · HU07 carga de plano al elegir edificio', async ({ page }) => {
  await T(page, 'edificio-select').selectOption('3');
  await expect(T(page, 'edificio-msg')).toContainText('Plano cargado');
  await expect(T(page, 'plano-select').locator('option')).toHaveCount(3);
});
test('PA-05 · HU08 consentimiento obligatorio y aviso de privacidad', async ({ page }) => {
  await T(page, 'perfil-nombre').fill('Ana'); await T(page, 'mov-sr').check(); await T(page, 'perfil-guardar').click();
  await expect(T(page, 'perfil-msg')).toContainText('aceptar el uso de tus datos');
  await page.getByText('Aviso de privacidad').click();
  await expect(page.getByText('Ley N.º 29733')).toBeVisible();
});
test('PA-06 · HU09 alerta sísmica con cuenta regresiva', async ({ page }) => {
  await T(page, 'sim-sismo').click();
  await expect(T(page, 'alerta-titulo')).toContainText('Sismo detectado');
  await expect(T(page, 'alerta-cuenta')).toContainText('Llegada de la onda en');
  expect(await page.evaluate(() => window.__vib)).toBeGreaterThan(0);
});
test('PA-07 · HU10 alerta de incendio por piso', async ({ page }) => {
  await T(page, 'sim-piso').selectOption('3'); await T(page, 'sim-incendio').click();
  await expect(T(page, 'alerta-titulo')).toHaveText('Incendio en el piso 3');
});
test('PA-08 · HU11 pantalla única con dos acciones', async ({ page }) => {
  await T(page, 'sim-sismo').click();
  await expect(T(page, 'alerta-acciones')).toBeVisible();
  await expect(T(page, 'alerta-acciones').getByRole('button')).toHaveCount(2);
});
test('PA-09 · HU13 lectura en voz alta de la instrucción', async ({ page }) => {
  await iniciar(page); await T(page, 'guiado-voz').click();
  const instruccion = await T(page, 'guiado-instruccion').innerText();
  expect(await page.evaluate(() => window.__spoken.at(-1))).toBe(instruccion);
});
test('PA-10 · HU14 gravedad por zonas con texto, ícono y color', async ({ page }) => {
  await T(page, 'sim-sismo').click();
  for (const t of ['Seguro', 'Precaución', 'Peligro: no pasar']) await expect(T(page, 'gravedad-zonas')).toContainText(t);
});
test('PA-11 · HU15 confirmación «Estoy a salvo»', async ({ page }) => {
  await T(page, 'ayuda-salvo').click(); await expect(T(page, 'dialog-salvo')).toBeVisible(); await T(page, 'salvo-si').click();
  await expect(T(page, 'ayuda-estado')).toContainText('Confirmado');
  await expect(T(page, 'censo-evacuados')).toHaveText('143');
});
test('PA-12 · HU17 ruta sin escaleras en silla de ruedas', async ({ page }) => {
  await T(page, 'guiado-tipo').selectOption('sr'); await iniciar(page); await avanzar(page, 2);
  const t = await T(page, 'guiado-instruccion').innerText();
  expect(t).toContain('rampa'); expect(t).not.toContain('escalera');
});
test('PA-13 · HU18 recálculo por bloqueo en menos de 2 s', async ({ page }) => {
  await iniciar(page); const t0 = Date.now(); await T(page, 'guiado-bloqueo').click();
  await expect(T(page, 'guiado-aviso')).toContainText('ruta recalculada por bloqueo');
  expect(Date.now() - t0).toBeLessThan(2000);
  await expect(T(page, 'guiado-instruccion')).toHaveText('Regresa al pasillo');
});
test('PA-14 · HU19 metros y minutos restantes', async ({ page }) => {
  await iniciar(page); await expect(T(page, 'guiado-metros')).toHaveText(/Quedan \d+ m · aprox\. \d+ min/);
});
test('PA-15 · HU20 baliza simulada cambia de B-1 a B-2', async ({ page }) => {
  await iniciar(page); await expect(T(page, 'guiado-baliza')).toContainText('B-1');
  await avanzar(page, 1); await expect(T(page, 'guiado-baliza')).toContainText('B-2');
});
test('PA-16 · HU21 zona de refugio B resaltada', async ({ page }) => {
  await expect(T(page, 'guiado-plano').locator('.ref')).toHaveCount(1);
  await expect(T(page, 'guiado-plano').locator('.ref')).toContainText('Refugio B');
});
test('PA-17 · HU22 una instrucción por vez', async ({ page }) => {
  await iniciar(page); const a = await T(page, 'guiado-instruccion').innerText(); await avanzar(page, 1);
  const b = await T(page, 'guiado-instruccion').innerText();
  expect(a).not.toBe(b); expect(b.split('\n')).toHaveLength(1);
});
test('PA-18 · HU24 la ruta cambia según el tipo de guiado', async ({ page }) => {
  await T(page, 'guiado-tipo').selectOption('sr'); await iniciar(page); await avanzar(page, 2);
  await expect(T(page, 'guiado-instruccion')).toContainText('rampa oeste');
  await T(page, 'guiado-tipo').selectOption('est'); await iniciar(page); await avanzar(page, 2);
  await expect(T(page, 'guiado-instruccion')).toContainText('escalera A');
});
test('PA-19 · HU25 solicitud de asistencia con ticket #EA-0405', async ({ page }) => {
  await T(page, 'ayuda-pedir').click();
  await expect(T(page, 'dialog-auxilio')).toBeVisible();
  await expect(T(page, 'auxilio-ticket')).toHaveText('#EA-0405');
});
test('PA-20 · HU26 confirmación: Ricardo Gómez viene en camino', async ({ page }) => {
  await T(page, 'ayuda-pedir').click();
  await expect(T(page, 'auxilio-estado')).toContainText('Ricardo Gómez viene en camino (ETA: 2 min)', { timeout: 5000 });
});
test('PA-21 · HU27 respuesta rápida registrada', async ({ page }) => {
  await T(page, 'rap-humo').click(); await expect(T(page, 'ayuda-log')).toHaveText('Enviado: Hay humo');
});
test('PA-22 · HU29 ficha de necesidades con autorización', async ({ page }) => {
  await T(page, 'med-enviar').click(); await expect(T(page, 'med-msg')).toContainText('Describe');
  await T(page, 'med-texto').fill('Necesito apoyo en escaleras'); await T(page, 'med-consent').check(); await T(page, 'med-enviar').click();
  await expect(T(page, 'med-msg')).toContainText('brigadista asignado');
});
test('PA-23 · HU32 rescate completado baja los pendientes', async ({ page }) => {
  await brigadista(page); await T(page, 'cola-lista').getByRole('button').first().click();
  await expect(T(page, 'panel-msg')).toContainText('completado'); await expect(T(page, 'censo-pendientes')).toHaveText('2');
});
test('PA-24 · HU33 filtro del mapa de calor', async ({ page }) => {
  const antes = await T(page, 'mapa-calor').innerText(); await T(page, 'filtro-am').click();
  await expect(T(page, 'filtro-am')).toHaveAttribute('aria-pressed', 'true');
  expect(await T(page, 'mapa-calor').innerText()).not.toBe(antes);
});
test('PA-25 · HU34 cola ordenada por criticidad', async ({ page }) => {
  const primero = T(page, 'cola-lista').locator('li').first();
  await expect(primero).toHaveClass(/r3/); await expect(primero).toContainText('Crítico');
});
test('PA-26 · HU35 ocupantes vulnerables marcados en su zona', async ({ page }) => {
  const zonas = T(page, 'mapa-calor').locator('.z');
  await expect(zonas.nth(1)).toContainText('C'); await expect(zonas.nth(3)).toContainText('I');
});
test('PA-27 · HU36 censo dinámico', async ({ page }) => {
  await expect(T(page, 'censo-evacuados')).toHaveText('142'); await expect(T(page, 'censo-pendientes')).toHaveText('3');
});
test('PA-28 · HU37 vía bloqueada requiere rol de brigadista', async ({ page }) => {
  await T(page, 'bloqueo-marcar').click(); await expect(T(page, 'panel-msg')).toContainText('rol');
  await brigadista(page); await T(page, 'bloqueo-zona').selectOption('3'); await T(page, 'bloqueo-marcar').click();
  await expect(T(page, 'mapa-calor')).toContainText('Bloqueada');
});
test('PA-29 · HU41 plano por piso', async ({ page }) => {
  await T(page, 'edificio-select').selectOption('5'); await expect(T(page, 'plano-select').locator('option')).toHaveCount(5);
  await T(page, 'plano-select').selectOption('Piso 2'); await expect(T(page, 'plano-edificio')).toContainText('Piso 2');
});
test('PA-30 · HU44 registro de refugios', async ({ page }) => {
  await T(page, 'refugio-agregar').click(); await expect(T(page, 'refugio-msg')).toContainText('al menos 3');
  await T(page, 'refugio-nombre').fill('Patio norte'); await T(page, 'refugio-agregar').click();
  await expect(T(page, 'refugio-lista')).toContainText('Patio norte');
});
