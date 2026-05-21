# Skill: Historia Instagram

## Estado: STUB — desarrollar en Fase 5

## Cuándo usar

Generar historias 1080×1920 para Instagram. Estrategia: reusar assets ya generados de carruseles y miniaturas, no generar de cero.

## Modos

1. **Teaser de carrusel:** 1–3 historias que apuntan al carrusel nuevo
2. **Mito-corrección rápida:** una historia con un mito + corrección + fuente
3. **Pregunta a la audiencia:** sticker de pregunta con prompt validado por evidencia
4. **Resultado/insight visual:** dato + visual rápido

## Zona segura

- Top: 250px reservados (header de IG)
- Bottom: 250px reservados (reacciones, link)
- Texto principal en franja central

## Output esperado

```json
{
  "story_mode": "teaser | myth | question | insight",
  "frames": [
    {
      "n": 1,
      "template": "story-text | story-mythbust | story-question | story-data",
      "data": { /* específico del template */ },
      "duration_hint": 5
    }
  ],
  "interactive_elements": ["sticker:question | sticker:poll | link:carousel-post"]
}
```
