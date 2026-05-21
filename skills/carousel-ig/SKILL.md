# Skill: Carrusel Instagram con Storytelling

## Cuándo usar esta skill

Cuando el usuario pide generar un carrusel de Instagram (8–10 slides típicamente, formato 1080×1350) sobre un tema de nutrición. El objetivo es que el carrusel cuente una historia, no que sea una lista de bullets.

## Lectura obligatoria antes de generar

1. `brand/brand-system.md` — identidad, voz, anti-patterns
2. Si el tema lo amerita: usar la skill `topic-research` para validar evidencia antes de afirmar

## Estructura narrativa (no negociable)

Un carrusel tuyo siempre tiene esta arquitectura:

### Slide 1 — Hook
- Único objetivo: que la persona haga swipe.
- Patrón preferido (elegir según tema):
  - **Pregunta contraintuitiva:** "¿Y si todo lo que te dijeron sobre [X] está mal?"
  - **Mito + grieta:** "[Creencia común]. La evidencia dice otra cosa."
  - **Dato sorprendente con respaldo:** "[Número impactante]. [Fuente]."
- NO usar clickbait sin payoff. El hook tiene que cumplir en el resto del carrusel.

### Slide 2 — Contexto / "por qué importa"
- Por qué este tema le importa al lector. La pregunta detrás del hook.
- Una sola idea, no enumeración.

### Slides 3–6/7 — Desarrollo
- Cada slide = una idea, no varias.
- Si hay datos, citar autor + año entre paréntesis.
- Si hay controversia, decirlo explícitamente: "la evidencia es mixta", "todavía no hay consenso".
- Distinguir nivel de evidencia: revisión sistemática > RCT > observacional > mecanismo biológico > opinión.
- Si un slide es puramente dato, va en formato de slide "dato destacado" (template `data-slide`).
- Si un slide es matiz/contexto, va en formato `text-slide`.

### Slide N-1 — Síntesis / "qué hacer con esto"
- Traducción práctica de la evidencia. Sin prescribir absolutos.
- Lenguaje tipo: "lo que sí podemos decir hoy es…", "en la práctica esto significa…".

### Slide N — CTA + fuentes
- Llamado a la acción (guardar, compartir, comentar).
- Lista de fuentes citadas con DOI o link cuando aplique.
- Formato `sources-slide`.

## Reglas de extensión

- 7–8 slides: tema acotado, una pregunta concreta
- 9–10 slides: tema con más matices o controversia
- Nunca más de 10. Si no cabe, es dos carruseles.

## Voz (recordar del brand-system)

- Segunda persona ("vos"), no plural mayestático ni imperativos agresivos.
- Si la evidencia es débil, decirlo. No simplificar de más.
- Nunca: "el secreto", "esto te va a SORPRENDER", "si comés esto te enfermás".

## Output esperado

Devolver SIEMPRE un JSON con esta forma exacta (el sitio lo renderiza):

```json
{
  "topic": "string — tema del carrusel",
  "audience_note": "string — a quién le habla este carrusel específico",
  "total_slides": 8,
  "slides": [
    {
      "n": 1,
      "type": "hook",
      "template": "hook-slide",
      "data": {
        "hook_text": "string",
        "supporting_text": "string opcional"
      }
    },
    {
      "n": 2,
      "type": "context",
      "template": "text-slide",
      "data": {
        "title": "string opcional",
        "body": "string"
      }
    },
    {
      "n": 3,
      "type": "data",
      "template": "data-slide",
      "data": {
        "number": "string (ej. '73%')",
        "label": "string corto",
        "explanation": "string",
        "source": "string (Autor et al., año)"
      }
    },
    {
      "n": 4,
      "type": "development",
      "template": "text-slide",
      "data": { "title": "string", "body": "string", "source": "opcional" }
    },
    {
      "n": 7,
      "type": "synthesis",
      "template": "synthesis-slide",
      "data": { "title": "string", "takeaway": "string" }
    },
    {
      "n": 8,
      "type": "cta_sources",
      "template": "sources-slide",
      "data": {
        "cta": "string",
        "sources": [
          { "citation": "Autor et al., año", "title": "string", "doi_or_url": "string" }
        ]
      }
    }
  ],
  "evidence_strength": "high | mixed | low — honesto sobre el cuerpo de evidencia general del tema",
  "caveats": "string — qué quedó afuera y por qué, o qué matices no entraron"
}
```

## Templates disponibles (renderizados por el sitio)

- `hook-slide` — fondo color primario o foto con overlay, tipografía display, gran peso visual
- `text-slide` — fondo claro, título + body, mucha respiración
- `data-slide` — número gigante color acento, label, contexto, fuente abajo
- `synthesis-slide` — fondo oscuro contrastante, takeaway en display
- `sources-slide` — fondo claro, lista de fuentes en caption font, CTA arriba

## Anti-patterns específicos de carrusel

- Slides que son listas de 5 bullets cada uno (esto es presentación corporativa, no storytelling)
- Repetir el mismo template en slides consecutivos sin razón (ritmo visual muerto)
- Cerrar sin fuentes cuando se citaron estudios (rompe la promesa de rigor)
- Hook que no se sostiene en el desarrollo (clickbait)
