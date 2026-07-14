# Entrega — Ejercicio previo OpenSpec

## Parte A — Micro-tarea: Validador de email

*Micro-tarea:* Implementar una función pura `isValidEmail(email)` en JavaScript que valide formatos de email habituales en aplicaciones web.

*Pilar 1 — Herramienta:* **Cursor (Agent mode)**.
Elegí Cursor y no ChatGPT web ni completion inline porque la tarea implica generar código + tests en archivos concretos y verificar que corren. Agent mode puede crear archivos, ejecutar `node` y iterar si algo falla. Para una función de ~30 líneas, un CLI agentic sería overkill; completion suelta no garantiza el archivo ni los tests.

*Pilar 2 — Contexto:* Aporté:
- Lenguaje: **JavaScript (Node.js)**, sin framework ni dependencias externas.
- Tipo de función: **pura**, recibe string, devuelve boolean.
- Alcance consciente: validación **pragmática** (formato razonable), no RFC 5322 completo.
- Casos de ejemplo explícitos: emails válidos e inválidos típicos (sin `@`, doble `@`, espacios, dominio sin TLD, puntos consecutivos).

Omití conscientemente:
- Regex RFC 5322 exhaustiva (complejidad desproporcionada para micro-tarea).
- Validación DNS/MX del dominio (eso es otra capa, no formato).
- Todo el repo del máster — no aplica; tarea aislada.

*Pilar 3 — Prompt:* Estructurado con la **anatomía de prompt técnico 2026** del Módulo 1:

```
1. CONTEXTO/ROLE
   Estás en un micro-proyecto Node.js sin dependencias. Solo JavaScript estándar.

2. OBJETIVO / TAREA
   Implementa isValidEmail(email) que devuelva true/false según si el string
   tiene un formato de email razonable para uso en formularios web.

3. CRITERIOS DE ÉXITO EXPLÍCITOS
   Sabes que terminaste cuando:
   - Existe src/emailValidator.js con la función exportada
   - Existe src/emailValidator.test.js con al menos 10 casos (válidos e inválidos)
   - `node src/emailValidator.test.js` termina sin errores
   - Rechaza: sin @, doble @, espacios, dominio sin punto, local part vacía,
     puntos al inicio/fin del local part, puntos consecutivos (..)

4. RESTRICCIONES / ANTIPATTERNS
   - No uses librerías externas (validator, zod, etc.)
   - No implementes RFC 5322 completo
   - No metas lógica de red/DNS
   - Mantén la función legible en ~30 líneas

5. RECURSOS / CONTEXTO
   Casos de prueba sugeridos:
   ✓ "user@example.com"
   ✓ "maria.garcia+tag@empresa.co"
   ✗ "invalid", "sin-arroba.com", "doble@@arroba.com", " espacio@mail.com"

6. FORMATO DE SALIDA
   Dos archivos en src/: emailValidator.js y emailValidator.test.js.
   El test debe imprimir cuántos casos pasaron al ejecutarse con node.

7. CLARIFICACIÓN
   Si hay ambigüedad sobre qué tan estricta debe ser la validación, prioriza
   casos habituales en formularios y documenta en un comentario qué no cubre.
```

*Resultado:* **Una iteración.** La primera versión pasó 10/11 casos; falló en `" espacio@mail.com"` porque hacía `trim()` antes de validar y aceptaba espacios al inicio/fin. Corregí para rechazar si `email !== email.trim()`.

*Mejora si lo repitiera:* Escribiría primero solo la lista de casos de prueba (test-first prompting del Módulo 1) y pediría implementación después. Así fijo el contrato antes del código y evito ambigüedades como “¿trim o rechazar espacios?”.

---

## Parte B — Evidencia OpenSpec

### Versión instalada

```
PS> openspec --version
1.6.0
```

### Estructura generada por `openspec init`

```
openspec/
├── config.yaml          # schema: spec-driven + contexto del proyecto (opcional)
├── changes/             # propuestas de cambio activas
│   └── archive/         # cambios completados y archivados
└── specs/               # specs "oficiales" del proyecto (fuente de verdad)

.cursor/
├── commands/            # 6 slash commands (/opsx:propose, apply, etc.)
│   ├── opsx-propose.md
│   ├── opsx-apply.md
│   ├── opsx-explore.md
│   ├── opsx-update.md
│   ├── opsx-sync.md
│   └── opsx-archive.md
└── skills/              # 6 skills (uno por comando, ~87–161 líneas c/u)
    ├── openspec-propose/
    ├── openspec-apply-change/
    ├── openspec-explore/
    ├── openspec-update-change/
    ├── openspec-sync-specs/
    └── openspec-archive-change/
```

La carpeta `openspec/` commiteada en el repo es la evidencia viva de la instalación.

---

## Parte C — 3 observaciones de la exploración

### 1. Mucho detalle y explicaciones en cada skill/comando

Cada archivo de `.cursor/commands/` y `.cursor/skills/` no es un one-liner: son guías operativas completas (60–160 líneas) con pasos concretos, comandos CLI exactos (`openspec new change`, `openspec status --json`), reglas de cuándo preguntar al usuario y qué **no** hacer (ej. no adivinar el change activo). OpenSpec no asume que el agente "ya sabe" el workflow — le enseña el proceso paso a paso. Conecta directamente con el **Pilar 2 (Contexto)** del Módulo 1: el harness trae el contexto persistente para que no dependas del chat.

### 2. Cada comando tiene su skill gemelo (doble entrada al mismo workflow)

Por cada slash command (`/opsx:propose`) existe un skill equivalente (`openspec-propose`). El comando lo invocas tú con `/`; el skill lo puede invocar el agente automáticamente cuando detecta intención ("quiero proponer un cambio"). Es la misma lógica duplicada en dos formatos: **interfaz humana** vs **interfaz del agente**. Me sorprendió que no sea solo configuración mínima, sino documentación rica repetida en ambos lados.

### 3. Separación clara entre "pensar", "planificar" e "implementar"

El workflow OPSX no mezcla todo en un solo prompt. `/opsx:explore` explícitamente dice **"NEVER write code"** — solo investigar. `/opsx:propose` genera artefactos (proposal, design, tasks). `/opsx:apply` implementa. `/opsx:archive` cierra el ciclo. Es como tener Plan Mode, Execute Mode y Archive como comandos separados — la evolución del patrón **plan-then-execute** que vimos en el Módulo 1, pero versionado en archivos markdown en lugar de quedar enterrado en el historial del chat.

