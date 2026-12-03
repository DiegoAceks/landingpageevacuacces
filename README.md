<div align="center">

# EvacuAcces

**Evacuación accesible, guiada y confirmada por personas.**
Landing page interactiva del proyecto **VíaSegura** · HCI for UX Design (1ASI0784) · UPC

[![HTML5](https://img.shields.io/badge/HTML5-semántico-E34F26?logo=html5&logoColor=white)](pages/index.html)
[![CSS3](https://img.shields.io/badge/CSS3-tokens%20%2B%20mobile--first-1572B6?logo=css3&logoColor=white)](css/styles.css)
[![JavaScript ES6](https://img.shields.io/badge/JavaScript-ES6%20vanilla-F7DF1E?logo=javascript&logoColor=black)](js/main.js)
[![WCAG 2.2](https://img.shields.io/badge/WCAG%202.2-AA%20%C2%B7%20AAA%20en%20alto%20contraste-0F172A)](#accesibilidad)
[![Playwright](https://img.shields.io/badge/Playwright-30%20PA%20%C3%97%20escritorio%20y%20m%C3%B3vil-2EAD33?logo=playwright&logoColor=white)](tests/acceptance.spec.js)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-desplegado-222222?logo=github&logoColor=white)](https://diegoaceks.github.io/landingpageevacuacces/pages/index.html)

[**Ver demo en vivo**](https://diegoaceks.github.io/landingpageevacuacces/pages/index.html) ·
[Repositorio](https://github.com/DiegoAceks/landingpageevacuacces) ·
[Prototipo en Figma](https://www.figma.com/design/YggMgOZZ9ydo9BgCWV9PpN/Sin-t%C3%ADtulo?node-id=3-4&t=hU4hhJvPPrE3c9RL-1)

</div>

---

## Tabla de contenidos

1. [El problema en el Perú](#el-problema-en-el-perú)
2. [Enfoque HCI inclusivo](#enfoque-hci-inclusivo)
3. [Personas y actores](#personas-y-actores)
4. [Qué incluye la demo](#qué-incluye-la-demo)
5. [Validación con usuarios](#validación-con-usuarios)
6. [Matriz de trazabilidad HU ↔ web ↔ prueba](#matriz-de-trazabilidad)
7. [Accesibilidad](#accesibilidad)
8. [Arquitectura del repositorio](#arquitectura-del-repositorio)
9. [Cómo ejecutar el proyecto y las pruebas](#cómo-ejecutar-el-proyecto-y-las-pruebas)
10. [Alcance y límites de la demo](#alcance-y-límites-de-la-demo)
11. [Equipo](#equipo)

---

## El problema en el Perú

Según el **Censo Nacional 2017 del INEI**, **3 051 612 personas (10,4 %)** declararon tener alguna discapacidad. Aun así, las alertas y los planes de evacuación suelen diseñarse para quien baja escaleras rápido, escucha la alarma y lee un cartel sin esfuerzo.

Las entrevistas del proyecto muestran tres brechas concretas:

| Brecha | Qué ocurre | Evidencia (entrevistas) |
|---|---|---|
| **Barreras físicas** | Las escaleras exigen más esfuerzo y apresurarse aumenta el riesgo de caída. | «Apresurarme aumenta el riesgo de caerme.» (E2) |
| **Confianza en lo humano** | Quien se desplaza con apoyo prefiere confirmar con una persona antes de seguir una ruta automática. | «Prefiero confirmación de una persona antes de confiar en una aplicación.» (E1) |
| **Brigadas sin información** | Los brigadistas recorren piso por piso sin una lista actualizada y descubren los bloqueos sobre la marcha. | «No siempre tenemos una lista actualizada de personas que necesitan asistencia.» (E5) |

**EvacuAcces** responde con tres piezas conectadas: guiado accesible sin escaleras, ayuda humana confirmada y un panel de control para brigadistas.

## Enfoque HCI inclusivo

- **Una instrucción por pantalla.** Baja la carga cognitiva en el momento de mayor estrés (HU11, HU22).
- **Nunca solo color.** Cada estado de gravedad combina color, ícono y texto: «✓ Seguro», «▲ Precaución», «⛔ Peligro: no pasar» (HU14).
- **Canales redundantes.** Texto, voz sintetizada y vibración, activables por el usuario (HU06, HU13).
- **Humano en el circuito.** La ruta automática se complementa con un botón directo para pedir asistencia y una confirmación explícita de quién va en camino (HU25, HU26).
- **Consentimiento antes que datos.** No se guarda el perfil sin aceptar el uso de datos de movilidad y salud, con aviso de privacidad visible (HU08, Ley N.º 29733).
- **Controles de accesibilidad siempre a mano.** Barra superior con tamaño de texto y alto contraste, persistente entre visitas.
- **Objetivos táctiles grandes.** Botones y campos de al menos 48 px de alto; navegación completa por teclado con foco visible.
- **Respeto por `prefers-reduced-motion`.** Se desactivan parpadeos y transiciones.

## Personas y actores

| Actor | Perfil | Qué necesita de EvacuAcces |
|---|---|---|
| **Carlos A.** | 35 años · persona con movilidad reducida (muletas / silla de ruedas) | Rutas sin escaleras, zonas de refugio y confirmación humana. |
| **Isabel D.** | 68 años · adulta mayor | Tarjeta *turn-by-turn* de baja carga cognitiva, una instrucción a la vez, lectura en voz alta. |
| **Ricardo Gómez** | 38 años · Jefe de Brigada | Dashboard con mapa de calor, cola priorizada y censo en vivo. Código demo: `BRIG-2026`. |

## Qué incluye la demo

La landing presenta el proyecto y, debajo, una **simulación completa y funcional** de seis áreas. Cada control muestra la HU que cumple.

| # | Área (`id`) | Qué se puede probar |
|---|---|---|
| 1 | **Perfil** (`#perfil`) | Registro con perfil de movilidad, consentimiento y aviso de privacidad; activación del rol de brigadista. |
| 2 | **Alerta** (`#alerta`) | Simular sismo (cuenta regresiva) o incendio por piso; pantalla única con dos acciones; gravedad por zonas. |
| 3 | **Guiado** (`#guiado`) | Ruta según tipo de guiado, voz y vibración, distancia y tiempo, balizas simuladas, recálculo por bloqueo, zona de refugio. |
| 4 | **Ayuda humana** (`#ayuda`) | Solicitud con ticket, confirmación del brigadista, respuestas rápidas, ficha de necesidades y «Estoy a salvo». |
| 5 | **Panel de brigadistas** (`#panel`) | Censo dinámico, cola por criticidad, mapa de calor con filtros y marcado de vías bloqueadas. |
| 6 | **Edificio** (`#edificio`) | Carga de plano por edificio y piso (simula el QR) y registro de refugios y puntos de encuentro. |

## Validación con usuarios

Pruebas de usabilidad realizadas sobre la landing desplegada, con tres segmentos de usuarios.

| Indicador | Resultado |
|---|---|
| **SUS global** | **83,25 / 100 · Grado A (excelente)**, por encima del referente de 68 puntos |
| S1 · Movilidad reducida | 85,0 |
| S2 · Adultos mayores | 79,5 |
| S3 · Brigadistas (dashboard web) | 85,25 |
| **Tasa de éxito de tareas** | **94,4 %** (85 de 90 tareas completadas) |

## Matriz de trazabilidad

**Alcance:** de las 45 HU tabuladas en el backlog MoSCoW (265 SP), la web cubre las **30 HU core**: **19 Must Have (141 SP) + 11 Should Have**. Cada una tiene una prueba de aceptación (`PA-01` a `PA-30`, Capítulo 6.1.1 del informe) que se ejecuta con Playwright.

| PA | HU | Historia de usuario | MoSCoW | Área web | `data-testid` principales |
|---|---|---|---|---|---|
| PA-01 | HU01 | Registro de ocupante con perfil de accesibilidad | Must | Perfil | `perfil-nombre`, `mov-*`, `perfil-guardar`, `perfil-msg`, `guiado-tipo` |
| PA-02 | HU03 | Registro de brigadistas de seguridad | Should | Perfil | `brig-codigo`, `brig-activar`, `brig-msg` |
| PA-03 | HU06 | Retroalimentación háptica y por voz | Should | Guiado | `guiado-vib`, `guiado-iniciar` |
| PA-04 | HU07 | Asignación de edificio habitual mediante QR/GPS | Should | Edificio | `edificio-select`, `edificio-msg`, `plano-select` |
| PA-05 | HU08 | Gestión de datos personales y privacidad de salud | Must | Perfil | `perfil-consent`, `perfil-guardar`, `perfil-msg` |
| PA-06 | HU09 | Recepción de alerta sísmica temprana | Must | Alerta | `sim-sismo`, `alerta-titulo`, `alerta-cuenta` |
| PA-07 | HU10 | Notificación de alarma de incendio por piso | Should | Alerta | `sim-piso`, `sim-incendio`, `alerta-titulo` |
| PA-08 | HU11 | Interfaz de pantalla única de emergencia | Must | Alerta | `alerta-pantalla`, `alerta-acciones` |
| PA-09 | HU13 | Emisión de mensajes de voz sintetizada | Should | Guiado | `guiado-voz`, `guiado-instruccion` |
| PA-10 | HU14 | Visualización de gravedad del siniestro por zonas | Should | Alerta | `gravedad-zonas` |
| PA-11 | HU15 | Confirmación manual «Estoy a salvo» | Must | Ayuda humana | `ayuda-salvo`, `dialog-salvo`, `salvo-si`, `ayuda-estado`, `censo-evacuados` |
| PA-12 | HU17 | Cálculo de ruta inicial para silla de ruedas | Must | Guiado | `guiado-tipo`, `guiado-iniciar`, `guiado-siguiente`, `guiado-instruccion` |
| PA-13 | HU18 | Recálculo dinámico por bloqueo en pasillo | Must | Guiado | `guiado-bloqueo`, `guiado-aviso`, `guiado-instruccion` |
| PA-14 | HU19 | Indicador de distancia y tiempo estimado | Should | Guiado | `guiado-metros` |
| PA-15 | HU20 | Guiado por balizas BLE (simuladas) | Must | Guiado | `guiado-baliza`, `guiado-siguiente` |
| PA-16 | HU21 | Identificación y guiado hacia zonas de refugio | Must | Guiado | `guiado-plano` |
| PA-17 | HU22 | Navegación paso a paso (*turn-by-turn*) | Must | Guiado | `guiado-instruccion`, `guiado-siguiente` |
| PA-18 | HU24 | Selector de guiado por tipo de discapacidad motriz | Should | Guiado | `guiado-tipo`, `guiado-instruccion` |
| PA-19 | HU25 | Botón directo «Solicitar asistencia humana» | Must | Ayuda humana | `ayuda-pedir`, `dialog-auxilio`, `auxilio-ticket` |
| PA-20 | HU26 | Confirmación de «Ayuda humana en camino» | Must | Ayuda humana | `auxilio-estado` |
| PA-21 | HU27 | Chat simplificado por botones de estado | Should | Ayuda humana | `rap-bien`, `rap-humo`, `rap-moverme`, `rap-aire`, `ayuda-log` |
| PA-22 | HU29 | Envío de ficha médica básica al cuerpo de rescate | Should | Ayuda humana | `med-texto`, `med-consent`, `med-enviar`, `med-msg` |
| PA-23 | HU32 | Confirmación de rescate completado por el brigadista | Must | Panel | `cola-lista`, `panel-msg`, `censo-pendientes` |
| PA-24 | HU33 | Mapa de calor del edificio en vivo | Must | Panel | `filtro-todos`, `filtro-pmr`, `filtro-am`, `mapa-calor` |
| PA-25 | HU34 | Listado priorizado de solicitudes de auxilio | Must | Panel | `cola-lista` |
| PA-26 | HU35 | Geolocalización en plano interior de ocupantes vulnerables | Must | Panel | `mapa-calor` |
| PA-27 | HU36 | Censo dinámico de evacuados vs. pendientes | Must | Panel | `censo-evacuados`, `censo-pendientes` |
| PA-28 | HU37 | Marcado rápido de vías bloqueadas | Must | Panel | `bloqueo-zona`, `bloqueo-marcar`, `panel-msg`, `mapa-calor` |
| PA-29 | HU41 | Carga de planos del edificio, por piso | Must | Edificio | `edificio-select`, `plano-select`, `plano-edificio` |
| PA-30 | HU44 | Registro de zonas de refugio y puntos de encuentro | Should | Edificio | `refugio-nombre`, `refugio-tipo`, `refugio-agregar`, `refugio-msg`, `refugio-lista` |

> Las demás HU del informe (por ejemplo HU12, HU38 y HU47, clasificadas *Won't Have*) quedan fuera del alcance de la web y se documentan en el informe.

## Accesibilidad

**Paleta 60-30-10** y ratios medidos con la fórmula de luminancia relativa de WCAG:

| Rol | Color | Uso | Ratio medido |
|---|---|---|---|
| 60 % · Fondo | `#F8FAFC` | Superficie base | Texto `#0F172A` sobre fondo: **17,06 : 1** |
| 30 % · Estructura | `#1E293B` | Barra de accesibilidad, pantalla de emergencia, panel | Texto `#F8FAFC` sobre estructura: **13,98 : 1** |
| 10 % · Crítico | `#B91C1C` | Botón de acción crítica | Texto blanco sobre rojo: **6,47 : 1** |
| 10 % · Confirmado | `#10B981` | Botón y estado de confirmación | Texto `#0F172A` sobre verde: **7,04 : 1** |
| Alto contraste | `#000000` + `#FFEE00` | Clase `.high-contrast` | **17,48 : 1** |

**Nivel declarado, con precisión.** La interfaz cumple **WCAG 2.2 AA** en todos sus componentes y alcanza **AAA (≥ 7 : 1)** en el texto principal, en el verde de confirmación y en el modo de alto contraste. El rojo crítico (6,47 : 1) y los enlaces (6,41 : 1) superan AA, y AAA solo para texto grande o en negrita; por eso el badge dice «AA · AAA en alto contraste» y no «AAA» a secas.

Medidas implementadas: enlace «Saltar al contenido», barra de herramientas accesible, texto escalable de 87,5 % a 150 %, foco visible de doble anillo, regiones `aria-live` para alertas y estados, diálogos nativos `<dialog>` con `showModal()`, `aria-pressed` en filtros y alto contraste, y `prefers-reduced-motion`.

## Arquitectura del repositorio

```text
landingpageevacuacces/
├── index.html                  # Redirección a pages/index.html
├── pages/
│   └── index.html              # Landing + 6 áreas interactivas + diálogos nativos
├── css/
│   └── styles.css              # Tokens, mobile-first, .high-contrast, reduced-motion
├── js/
│   └── main.js                 # Estado, Web Speech, Vibration API, LocalStorage
├── tests/
│   └── acceptance.spec.js      # Suite Playwright: PA-01 a PA-30
├── assets/
│   ├── images/  icons/  fonts/  videos/
├── docs/                       # Informe, capturas y evidencias
├── playwright.config.js        # Proyectos: desktop (Chrome) y mobile (Pixel 5)
├── package.json                # Scripts: start, test
├── favicon.ico
└── .gitignore
```

| Capa | Decisión |
|---|---|
| **Estructura** | HTML semántico con landmarks, `aria-labelledby` por sección y `data-testid` estables para las pruebas. |
| **Estilos** | Variables CSS (`--bg`, `--ink`, `--red`, `--ok`, `--fs`…), diseño mobile-first y un único conmutador `.high-contrast`. |
| **Lógica** | JavaScript ES6 sin dependencias. Estado en un objeto reactivo `S` y render por funciones (`renderPanel`, `gravedad`, `paso`). |
| **APIs del navegador** | `speechSynthesis` (voz), `navigator.vibrate` (háptica), `localStorage` (perfil, tipo de guiado, edificio, tamaño de texto y contraste), `<dialog>`. |
| **Pruebas** | Playwright simula vibración y voz para verificarlas sin hardware. |

## Cómo ejecutar el proyecto y las pruebas

**Requisitos:** Node.js 18 o superior.

```bash
# 1. Clonar e instalar
git clone https://github.com/DiegoAceks/landingpageevacuacces.git
cd landingpageevacuacces
npm install
npx playwright install chromium

# 2. Servir la demo en local → http://127.0.0.1:4173/pages/index.html
npm start

# 3. Ejecutar las 30 pruebas de aceptación (escritorio + móvil)
npm test            # equivale a: npx playwright test

# Variantes útiles
npx playwright test --project=desktop        # solo Chrome de escritorio
npx playwright test --project=mobile         # solo Pixel 5
npx playwright test -g "PA-13"               # una prueba concreta
npx playwright test --ui                     # modo interactivo
npx playwright test --reporter=html && npx playwright show-report
```

Si usas un Chromium propio, define `PW_CHROMIUM_PATH` con la ruta del ejecutable antes de correr las pruebas. Playwright levanta el servidor local por su cuenta si no hay uno activo.

**Última ejecución verificada:** 30 de 30 pruebas aprobadas en el proyecto `desktop` y 30 de 30 en el proyecto `mobile`.

## Alcance y límites de la demo

- Es una **simulación sin servidor**: no se envía información a ningún sistema externo.
- Las alertas sísmicas, las balizas BLE y los 142 evacuados son **datos de ejemplo**. El censo parte de una base ficticia de 140 evacuados más los ocupantes del escenario.
- `BRIG-2026` es un **código de demostración público**, no un mecanismo de autenticación real.
- `localStorage` guarda solo en el navegador del usuario el perfil, el tipo de guiado, el edificio, los refugios y las preferencias de accesibilidad.
- La voz depende de que el navegador admita `speechSynthesis`; si no, la app muestra la instrucción en texto. La vibración requiere un dispositivo compatible.

## Equipo

**Grupo 2 · VíaSegura** · Universidad Peruana de Ciencias Aplicadas (UPC) · Curso HCI for UX Design (1ASI0784)

| Integrante | Código | Carrera | Rol en el equipo |
|---|---|---|---|
| Horna Díaz, Diego Sahid | U202512246 | Ingeniería de Software | Team Leader & Project Manager |
| Parimango Valverde, Marzi Zoe | U20251B068 | Ingeniería de Software | Investigadora UX & Analista Funcional |
| Rodriguez Beingolea, Mayra Yadira | U20251H453 | Ingeniería de Sistemas de Información | Líder de Investigación UX & Analista de Requerimientos |
| Huacachi Rivera, William Gonzalo | U20251A657 | Ingeniería de Sistemas de Información | Líder de Arquitectura & Validaciones |
| Blas Ordinola, Favio Alonso | U202513125 | Ingeniería de Software | Investigador de Usuario & Analista Cualitativo |

---

<div align="center">

Proyecto académico · EvacuAcces by VíaSegura · 2026

</div>
