# Skill: Miniatura YouTube

## Estado: STUB — desarrollar en Fase 2

## Cuándo usar

Generar miniaturas 1280×720 para videos de YouTube sobre nutrición. El objetivo es CTR alto sin clickbait.

## Lectura obligatoria

1. `brand/brand-system.md`
2. Idealmente, el guión del video (si existe) o al menos el título y el ángulo

## Regla central

Generar SIEMPRE 3 variantes por miniatura, cada una con un ángulo distinto:

1. **Pregunta** — formula la duda que el video resuelve
2. **Negación contraintuitiva** — desafía una creencia común
3. **Promesa de resultado/insight** — qué se lleva quien mira

El usuario elige cuál subir. Esto entrena criterio y multiplica CTR.

## Composición

- Máximo 3–5 palabras en el título visual
- Tu foto/rostro a la derecha o izquierda según peso visual del texto
- Si hay un número clave, va a tamaño dominante en color acento
- Zona segura: evitar esquina inferior derecha (duración de YT)

## Output esperado

```json
{
  "video_topic": "string",
  "variants": [
    {
      "angle": "pregunta | negacion | promesa",
      "template": "thumb-text-left | thumb-text-right | thumb-data-dominant",
      "data": {
        "headline": "string (max 5 palabras)",
        "subhead": "string opcional",
        "data_highlight": "string opcional (ej. '73%')",
        "photo_position": "left | right",
        "photo_treatment": "full | cutout"
      },
      "rationale": "string — por qué este ángulo puede funcionar"
    }
  ]
}
```

## Templates a crear

- `thumb-text-left.html`
- `thumb-text-right.html`
- `thumb-data-dominant.html`

## Anti-patterns

- Caras con expresión exagerada estilo clickbait gringo (no es tu marca)
- Flechas rojas, círculos rojos
- Más de 5 palabras
- Tipografías diferentes a las del brand system
