# Skill: Guión YouTube

## Estado: STUB — desarrollar en Fase 4

## Cuándo usar

Generar guiones para videos de YouTube de nutrición, idealmente a partir de una idea ya validada en el banco (Fase 3).

## Estructura

- **Hook (0:00–0:15):** problema o pregunta que el video resuelve. Sin presentación larga.
- **Promesa (0:15–0:30):** qué se va a llevar el espectador. Anti-clickbait: solo prometer lo que cumple.
- **Contexto (0:30–1:30):** por qué importa, qué dice la evidencia actual en una pincelada.
- **Cuerpo (1:30–N:00):** desarrollo en 3–5 puntos. Cada punto con fuente.
- **Síntesis (últimos 60s):** qué hacer con esto, dejando matices.
- **CTA (últimos 15s):** suscribir, comentar tema relacionado.

## Output esperado

```json
{
  "title_options": ["3 títulos posibles para el video"],
  "duration_estimate_minutes": 8,
  "script": [
    {
      "section": "hook",
      "timestamp": "0:00",
      "text": "string",
      "b_roll_suggestion": "string",
      "on_screen_text": "string opcional"
    }
  ],
  "sources_cited": [
    { "citation": "Autor et al., año", "doi": "string", "used_at_timestamp": "string" }
  ],
  "description_draft": "string — para la descripción del video, incluyendo referencias listas",
  "thumbnail_brief": "string — pasar a skill thumbnail-yt"
}
```

## Voz

- Hablada, no escrita: contracciones, frases cortas, pausas naturales.
- "Vos" en argentino o "tú" según definición de marca.
- Si hay incertidumbre científica, decirlo en voz alta.
