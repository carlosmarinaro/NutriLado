# Instrucciones para Claude Code — Nutrición Studio

Este archivo se lee automáticamente al iniciar Claude Code en este repo. Define cómo trabajar acá.

## Filosofía del proyecto

El objetivo es producir contenido visual y editorial sobre nutrición con rigor científico, manteniendo identidad de marca consistente y diferenciada. **La consistencia y el criterio editorial son el producto, la velocidad de producción es la consecuencia.**

## Arquitectura en una frase

`brand/` define identidad → `skills/` define lógica de cada pieza → `app/` orquesta. **Toda generación pasa por una Skill, ninguna por prompts ad-hoc.**

## Lectura obligatoria antes de tocar nada

1. `brand/brand-system.md` — identidad
2. `skills/<la-que-corresponda>/SKILL.md` — lógica
3. `README.md` — contexto general

## Reglas no negociables

### 1. Nunca inventar evidencia científica
Si vas a citar un estudio, autor, DOI o dato numérico, tiene que existir. Si no estás seguro, usar PubMed via `app/lib/pubmed.ts` o marcar el campo como "needs_validation". **Cero alucinación de citas.**

### 2. Brand system es la fuente de verdad visual
No proponer colores, tipografías o tratamientos que no estén en `brand/brand-system.md` y `brand/tokens.css`. Si algo falta, agregarlo al brand system primero, después usarlo.

### 3. Skills son contratos
La estructura JSON de output de cada Skill está fijada en su `SKILL.md`. No improvisar campos. Si hace falta un campo nuevo, primero actualizar la Skill.

### 4. Templates respetan tokens
Todo template HTML usa `var(--brand-*)`. Cero hex hardcodeados. Esto permite que cambiar el brand actualice todo el sistema.

### 5. Anti-patterns son no negociables
Lo que el brand system marca como "NUNCA" no aparece, aunque parezca razonable en contexto.

## Flujos típicos

### Iterar una Skill existente
1. Editar `skills/<nombre>/SKILL.md`
2. Probar generando una pieza desde la UI
3. Si el output no convence, refinar la Skill (no el prompt ad-hoc)
4. Commit con mensaje describiendo qué cambió en la lógica editorial/visual

### Agregar template nuevo a una Skill
1. Crear `skills/<nombre>/templates/<template>.html`
2. Usar `var(--brand-*)` para colores y tipos
3. Variables Handlebars: `{{variable}}`
4. Agregar el nuevo template a la lista de "Templates disponibles" en la SKILL.md
5. Definir la forma de `data` esperada en la SKILL.md

### Refinar brand system
1. Editar `brand/brand-system.md` (reemplazar placeholders o agregar reglas)
2. Reflejar valores en `brand/tokens.css`
3. Si hay tipografías custom, agregar archivos a `brand/fonts/` y registrarlas en `tokens.css`
4. No necesario tocar Skills — leen el brand actualizado automáticamente

### Roadmap activo
- [x] Fase 0: scaffold
- [ ] Fase 0.5: completar brand system (USUARIO)
- [ ] Fase 1: carruseles IG (Skill ya armada, templates ya creados, falta probar)
- [ ] Fase 2: miniaturas YT
- [ ] Fase 3: banco de ideas + PubMed
- [ ] Fase 4: guiones YT
- [ ] Fase 5: historias IG

## Antipatterns que debe evitar Claude Code

- **NO** crear archivos en `brand/` o `skills/` sin que el usuario lo pida.
- **NO** mezclar lógica editorial dentro del código del sitio. La lógica vive en SKILL.md.
- **NO** sugerir "diseñar lindo" — sugerir refinar el brand system.
- **NO** modificar la estructura JSON de output de una Skill sin actualizar la SKILL.md primero.
- **NO** instalar dependencias sin justificación (el stack está elegido a propósito).

## Comandos útiles

```bash
npm run dev          # arrancar dev server
npm run db:init      # crear/recrear schema de la DB
```

## Cuando algo no funciona

- Si Claude devuelve JSON malo → revisar formato esperado en la SKILL.md
- Si el render se ve genérico → el brand system tiene placeholders, completar
- Si Puppeteer falla → en algunos OS hace falta `npx puppeteer browsers install chrome`
