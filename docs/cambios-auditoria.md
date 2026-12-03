# Cambios de la auditoría (5 observaciones)

Todo está aplicado en el repositorio de este zip y verificado con `npx playwright test` (37 pruebas × escritorio y móvil, 74 en total).

## 1. HU17 / HU24: ruta estándar vs. ruta inclusiva
Decisión de diseño: no usé la etiqueta «Certificada WCAG» porque no existe una certificación WCAG que la página pueda otorgar a una ruta; el badge dice «✓ Ruta accesible: sin escaleras». Los datos del refugio (capacidad 8, presurizada) están rotulados «datos de simulación».

**pages/index.html** (dentro de la tarjeta de instrucción):
```html
<p id="g-ruta" class="route-kind" data-testid="guiado-ruta"></p><p><span id="g-badge" class="badge" data-testid="guiado-badge" hidden>✓ Ruta accesible: sin escaleras</span></p><p id="g-met" data-testid="guiado-metros"></p><p id="g-eta" data-testid="guiado-eta"></p>
```
Opciones del selector `#tipo`: «Ruta estándar (general)», «Ruta inclusiva adaptada: muletas, bastón o adulto mayor», «Ruta inclusiva adaptada: silla de ruedas».

**js/main.js** (constantes y `paso()`; con un perfil guardado la ruta estándar queda deshabilitada):
```js
const SPEED = { est: 1.2, mu: 0.6, sr: 0.6 }, RISK = { 3: 'Crítico', 2: 'Alto', 1: 'Medio' };
const accesible = () => S.type !== 'est';
const route = () => (S.alt ? ALT : RT)[accesible() ? 'acc' : 'est'];
...
function paso() {
  const r = route(), acc = accesible(), v = SPEED[S.type];
  /* HU17 / HU24: diferenciación explícita entre ruta estándar y ruta inclusiva adaptada */
  $('#g-badge').hidden = !acc;
  $('#g-ruta').textContent = acc
    ? `Ruta inclusiva adaptada (PMR / silla de ruedas / adulto mayor). Ruta 100% libre de barreras: diríjase a la ${S.alt ? 'Rampa Este' : 'Rampa Oeste'} / Zona de Refugio Seguro Piso 5 (capacidad: 8 personas, presurizada; datos de simulación).`
    : 'Ruta estándar (general): incluye escaleras y no es apta para movilidad reducida.';
  const rest = r.slice(S.step).reduce((a, x) => a + x[1], 0), sec = Math.ceil(rest / v);
  $('#g-met').textContent = `Quedan ${rest} m · aprox. ${Math.max(1, Math.ceil(sec / 60))} min`;
  $('#g-eta').textContent = `ETA: ${Math.floor(sec / 60)} min ${sec % 60} s (a ${String(v).replace('.', ',')} m/s${acc ? ', velocidad reducida' : ''})`;
  if (S.step >= r.length) { $('#g-ins').textContent = 'Llegaste al destino. Pulsa «Estoy a salvo» en Ayuda humana.'; $('#g-met').textContent = 'Quedan 0 m'; $('#g-eta').textContent = 'ETA: 0 min 0 s'; $('#b-sig').disabled = true; return; }
  $('#g-ins').textContent = r[S.step][0];
  $('#g-pos').textContent = `Baliza B-${S.step + 1} · Piso 5 · precisión ±2 m`;
  if ($('#vib').checked) { buzz(200); speak(r[S.step][0]); }
}
/* Con un perfil de movilidad guardado, la ruta estándar queda bloqueada: nunca se ofrece un tramo con escaleras */
function bloquearEstandar() {
  const o = $('#tipo option[value=est]'); o.disabled = !!S.profile;
  if (S.profile && S.type === 'est') S.type = 'mu';
  $('#tipo').value = S.type; $('#tipo').title = S.profile ? 'Tu perfil usa siempre la ruta inclusiva adaptada.' : '';
}
```

## 2. Navegación móvil (≤ 768 px)
**pages/index.html**:
```html
<header class="top"><div class="bar"><a class="logo" href="#inicio">EvacuAcces</a>
<button type="button" id="btn-menu" class="menu-btn" data-testid="menu-btn" aria-expanded="false" aria-controls="nav-menu" aria-label="Abrir menú de navegación"><span class="burger" aria-hidden="true"></span><span class="menu-txt">Menú</span></button>
<nav id="nav-menu" data-testid="nav-menu" aria-label="Secciones"><a href="#proyecto">Proyecto</a><a href="#como">Cómo funciona</a><a href="#segmentos">Para quién</a><a href="#equipo">Equipo</a><a href="#demo">Demo</a></nav></div></header>
```
**css/styles.css** (añadir antes del `@media (max-width:767px)`):
```css
/* navegación móvil colapsable */
.menu-btn{display:none;align-items:center;gap:.6rem;min-height:3rem;min-width:3rem;margin:0 0 0 auto;padding:0 1rem;border-radius:12px;border:2px solid var(--bd);background:var(--card);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}
.burger,.burger::before,.burger::after{display:block;width:1.3rem;height:2px;background:currentColor;border-radius:2px;transition:transform .2s ease,opacity .2s ease}.burger{position:relative}.burger::before,.burger::after{content:"";position:absolute;left:0}.burger::before{top:-6px}.burger::after{top:6px}
.menu-btn[aria-expanded=true] .burger{background:transparent}.menu-btn[aria-expanded=true] .burger::before{transform:translateY(6px) rotate(45deg)}.menu-btn[aria-expanded=true] .burger::after{transform:translateY(-6px) rotate(-45deg)}
/* ruta, simulación y radar */
.badge{display:inline-block;background:var(--ok);color:#0F172A;font-weight:800;border-radius:999px;padding:.25rem .8rem;font-size:.9rem}.route-kind{font-weight:600;margin:.2rem 0}
.radar{display:flex;gap:.8rem;align-items:center;border:2px dashed var(--bd);border-radius:12px;padding:.7rem .9rem;margin:.6rem 0;background:#F1F5F9;font-size:.92rem}.radar[hidden]{display:none}
.pulse{flex:none;position:relative;width:1.1rem;height:1.1rem;border-radius:50%;background:var(--red)}.pulse::after{content:"";position:absolute;inset:-.5rem;border:2px solid var(--red);border-radius:50%;animation:ping 1.4s ease-out infinite}
@keyframes ping{from{transform:scale(.4);opacity:.9}to{transform:scale(1.2);opacity:0}}
.sim-tag{display:inline-block;background:var(--ink);color:#fff;font-weight:800;font-size:.8rem;border-radius:6px;padding:.2rem .5rem;margin:.2rem 0}
.high-contrast .radar,.high-contrast .menu-btn{background:#000;color:#FFEE00;border-color:#FFEE00}.high-contrast .sim-tag{background:#FFEE00;color:#000}.high-contrast .badge{background:#FFEE00;color:#000}.high-contrast .pulse,.high-contrast .pulse::after{background:#FFEE00;border-color:#FFEE00}.high-contrast .pulse::after{background:transparent}
@media (max-width:768px){.menu-btn{display:inline-flex}.top{position:static}.bar{padding:.4rem .9rem}nav#nav-menu{display:flex;flex-direction:column;width:100%;max-height:0;overflow:hidden;visibility:hidden;transition:max-height .25s ease,visibility .25s}
nav#nav-menu.open{max-height:24rem;visibility:visible}nav#nav-menu a{display:flex;align-items:center;min-height:3rem;min-width:3rem;padding:0 .4rem;border-top:1px solid var(--line)}}
```
**js/main.js**:
```js
/* ---------- Navegación móvil accesible (≤768 px) ---------- */
const btnMenu = $('#btn-menu'), navMenu = $('#nav-menu'), mq = matchMedia('(max-width: 768px)');
function setMenu(abierto) {
  navMenu.classList.toggle('open', abierto); btnMenu.setAttribute('aria-expanded', String(abierto));
  btnMenu.setAttribute('aria-label', abierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
}
btnMenu.onclick = () => setMenu(btnMenu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('keydown', e => { if (e.key === 'Escape' && btnMenu.getAttribute('aria-expanded') === 'true') { setMenu(false); btnMenu.focus(); } });
navMenu.addEventListener('click', e => { if (e.target.closest('a') && mq.matches) setMenu(false); });
mq.addEventListener('change', () => setMenu(false));
```

## 3. Enlace simulado y cancelación (HU19 / HU35, heurística 3)
**pages/index.html** (tarjeta de Ayuda humana, bajo `#a-est`) y el diálogo `#dlg-aux` con `.sim-tag` y el botón `#aux-cancel`:
```html
<div id="enlace" class="radar" data-testid="enlace-simulado" role="status" aria-live="polite" hidden><span class="pulse" aria-hidden="true"></span><div><b>SIMULACIÓN DE ENLACE DE EMERGENCIA (Centro de Mando Activo)</b><br><span>Conexión simulada con Centro de Mando Torre A (Brigadista asignado: Ricardo Gómez - BRIG-2026).</span></div></div>
<button class="b-sec" id="b-cancel" type="button" data-testid="ayuda-cancelar" hidden>Cancelar llamada / Falsa alarma</button>
```
**js/main.js**:
```js
/* Heurística 3 de Nielsen: control y libertad del usuario */
function cancelarLlamada() {
  clearTimeout(S.tm); S.occ = S.occ.filter(o => !o.mine); S.tk = null;
  $('#enlace').hidden = true; $('#b-cancel').hidden = true; $('#aux-est').textContent = '';
  $('#a-est').textContent = 'Solicitud cancelada: falsa alarma registrada. No se enviará ningún brigadista.';
  if (aux.open) aux.close(); renderPanel();
}
$('#aux-cancel').onclick = cancelarLlamada; $('#b-cancel').onclick = cancelarLlamada;
```

## 4. SEO y metadatos (dentro de `<head>`)
```html
<meta name="author" content="VíaSegura · Grupo 2 · UPC 2026-2">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#1E293B">
<link rel="canonical" href="https://diegoaceks.github.io/landingpageevacuacces/pages/index.html">
<meta property="og:type" content="website">
<meta property="og:locale" content="es_PE">
<meta property="og:site_name" content="EvacuAcces">
<meta property="og:title" content="EvacuAcces · Evacuación accesible y guiada">
<meta property="og:description" content="Guiado sin escaleras, ayuda humana confirmada y panel para brigadistas. Proyecto de VíaSegura (UPC).">
<meta property="og:url" content="https://diegoaceks.github.io/landingpageevacuacces/pages/index.html">
<meta property="og:image" content="https://diegoaceks.github.io/landingpageevacuacces/assets/images/og-evacuacces.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="EvacuAcces: evacuar con seguridad, sin quedarte atrás">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="EvacuAcces · Evacuación accesible y guiada">
<meta name="twitter:description" content="Guiado sin escaleras, ayuda humana confirmada y panel para brigadistas.">
<meta name="twitter:image" content="https://diegoaceks.github.io/landingpageevacuacces/assets/images/og-evacuacces.png">
<link rel="icon" href="../favicon.ico">
```
Se creó `assets/images/og-evacuacces.png` (1200×630) para `og:image`.

## 5. Foco visible y alto contraste
```css
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible,[tabindex]:focus-visible{outline:3px solid #10B981;outline-offset:2px;box-shadow:0 0 0 6px #0F172A}
.high-contrast a:focus-visible,.high-contrast button:focus-visible,.high-contrast input:focus-visible,.high-contrast select:focus-visible,.high-contrast textarea:focus-visible,.high-contrast summary:focus-visible,.high-contrast [tabindex]:focus-visible{outline:3px solid #FFFFFF;box-shadow:0 0 0 6px #000}
[hidden]{display:none!important}
@media (prefers-reduced-motion:reduce){.pulse::after{animation:none!important;opacity:.6;transform:scale(1)}*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
```
Verificación automática (AU-07): contraste mínimo de texto ≥ 4,5:1 en modo normal (AA) y ≥ 7:1 en alto contraste (AAA). El modo normal **no** cumple AAA en todos los textos (por ejemplo, blanco sobre #B91C1C = 6,5:1), por eso el informe y el README deben decir «WCAG 2.2 AA» y reservar AAA para el modo de alto contraste.

## Resultados observados que cambiaron en la matriz del informe
- PA-11 (HU15): evacuados = 143 tras confirmar.
- PA-20 (HU26): «Ricardo Gómez viene en camino (ETA: 2 min)».
- PA-27 (HU36): evacuados 142, pendientes 3.
