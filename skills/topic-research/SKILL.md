# Skill: Topic Research (PubMed + fuentes confiables)

## Estado: STUB — desarrollar en Fase 3

## Cuándo usar

Cuando se necesita validar evidencia sobre un tema de nutrición antes de producir contenido, o cuando se quiere buscar ángulos editoriales nuevos basados en estado actual de la ciencia.

## Fuentes prioritarias (en orden)

1. **PubMed/PMC** — vía E-utilities API (sin auth para uso moderado)
2. **Cochrane Library** — revisiones sistemáticas de alta calidad
3. **Guías de organismos:** WHO, EFSA, OPS, sociedades científicas reconocidas
4. **Preprints (con cautela):** medRxiv, bioRxiv — marcar como "preprint, sin peer review"

NUNCA citar: blogs, sitios de wellness sin respaldo, "estudios" sin DOI verificable.

## Jerarquía de evidencia (aplicar siempre)

1. Revisiones sistemáticas con meta-análisis (Cochrane > otras)
2. Revisiones sistemáticas sin meta-análisis
3. RCTs (ensayos clínicos aleatorizados) grandes y bien diseñados
4. RCTs pequeños
5. Estudios observacionales prospectivos (cohortes)
6. Estudios observacionales retrospectivos / caso-control
7. Estudios mecanísticos en humanos
8. Estudios en animales (marcar explícitamente)
9. Opinión de experto

## Filtros estándar para PubMed

- Últimos 5–10 años salvo que se justifique más viejo
- Humanos cuando aplique (descartar estudios en ratones para conclusiones humanas)
- Idioma: inglés y español
- Flaggear conflicts of interest cuando aparezcan en el abstract

## Output esperado

```json
{
  "topic": "string",
  "evidence_state": {
    "summary": "string — estado actual en 2-3 oraciones",
    "strength": "strong | moderate | weak | conflicting",
    "consensus": "string — qué sí está claro y qué no"
  },
  "key_studies": [
    {
      "type": "systematic_review | rct | cohort | other",
      "citation": "Autor et al., año",
      "title": "string",
      "journal": "string",
      "doi": "string",
      "key_finding": "string",
      "limitations": "string",
      "evidence_level": "1-9 según jerarquía"
    }
  ],
  "controversies": [
    "string — debates abiertos relevantes"
  ],
  "content_angles": [
    {
      "angle": "string — ángulo editorial propuesto",
      "format_fit": "carrusel | guion-video | thumbnail-yt",
      "hook_suggestion": "string",
      "evidence_backing": ["citation refs"]
    }
  ],
  "myths_to_address": [
    {
      "myth": "string — creencia común",
      "reality": "string — qué dice la evidencia",
      "best_sources": ["citation refs"]
    }
  ]
}
```

## Integración con otras Skills

- Antes de `carousel-ig` o `script-yt`: validar afirmaciones
- Alimenta directamente el "Banco de ideas validadas" en `/app/(routes)/ideas`
