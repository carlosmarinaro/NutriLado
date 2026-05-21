# Nutrición Studio

Sistema personal de producción de contenido visual y editorial para divulgación científica de nutrición. Genera carruseles de Instagram, miniaturas de YouTube, historias, guiones y banco de ideas validadas con evidencia.

## Arquitectura en una frase

El sitio (Next.js) es la interfaz; las **Skills** en `/skills` son el cerebro editorial y de diseño; el **brand system** en `/brand` es la identidad que todo respeta.

## Stack

- **Frontend:** Next.js 14 (App Router) + Tailwind + shadcn/ui
- **IA:** Claude API (Anthropic SDK) con Skills cargadas como contexto
- **PubMed:** vía API de NCBI E-utilities (sin auth para uso moderado)
- **Render HTML→PNG:** Puppeteer (Chrome headless, máxima fidelidad)
- **DB:** SQLite local (`db/studio.db`) con `better-sqlite3`
- **Assets:** `public/uploads/` (local, ignorado por git)

## Setup

```bash
npm install
cp .env.local.example .env.local
# Editar .env.local y poner ANTHROPIC_API_KEY
npm run db:init
npm run dev
```

Abrir http://localhost:3000

## Roadmap por fases

- [x] **Fase 0:** Scaffold + Brand System (placeholders)
- [ ] **Fase 1:** Carruseles IG con storytelling
- [ ] **Fase 2:** Miniaturas YouTube
- [ ] **Fase 3:** Banco de ideas validadas (PubMed)
- [ ] **Fase 4:** Generador de guiones
- [ ] **Fase 5:** Historias IG (reuso de assets)

## Cómo trabajar con Claude Code en este repo

Cuando abras este proyecto en Claude Code, lo primero que va a leer (y deberías pedirle que lea) son:

1. `brand/brand-system.md` — identidad visual y editorial
2. `skills/<la-skill-que-estés-iterando>/SKILL.md` — lógica de la pieza
3. `README.md` (este archivo) — contexto general

Regla de oro: **nunca le pidas a Claude que "diseñe lindo"**. Pedile que respete el brand-system y la Skill. Si el resultado es genérico, el problema está en el brand-system o en la Skill, no en el prompt.

## Estructura

```
brand/          → identidad (markdown + CSS tokens + refs visuales)
skills/         → lógica editorial y de diseño por tipo de pieza
app/            → Next.js (rutas, API, componentes)
db/             → SQLite schema y archivo de base
public/uploads/ → tus fotos
```
