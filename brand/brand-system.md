# Brand System — Nutrición Studio

> Este es el documento más importante del proyecto. Toda Skill lo lee como contexto obligatorio antes de generar contenido. Lo que está acá define la diferencia entre "una pieza tuya" y "una pieza genérica de IA".
>
> **Estado:** PLACEHOLDERS — completar antes de Fase 1.

---

## 1. Identidad en una frase

> _[Completar: una sola oración que capture qué hacés y para quién. Ej: "Divulgación de nutrición con rigor científico para mujeres adultas que están cansadas de la pseudociencia de Instagram."]_

## 2. Paleta de colores

Estos valores se reflejan en `brand/tokens.css` como CSS variables. Cambiar acá → actualizar `tokens.css` → todo el sistema se actualiza.

| Rol           | HEX        | Uso                                              |
|---------------|------------|--------------------------------------------------|
| Primario      | `#PLACEHOLDER` | Color principal de marca, fondos hero, CTAs   |
| Acento        | `#PLACEHOLDER` | Highlights, datos destacados, números clave   |
| Fondo claro   | `#PLACEHOLDER` | Fondos de slides "respiración"                |
| Fondo oscuro  | `#PLACEHOLDER` | Slides de impacto / cita                      |
| Texto base    | `#PLACEHOLDER` | Cuerpo                                        |
| Texto suave   | `#PLACEHOLDER` | Captions, fuentes citadas                     |
| Alerta/dato   | `#PLACEHOLDER` | Para llamar atención a números o contraste    |

**Reglas de combinación:** _[Completar: ¿qué color va con cuál? ¿Hay combinaciones prohibidas?]_

## 3. Tipografía

| Rol      | Familia          | Pesos disponibles | Uso                                  |
|----------|------------------|-------------------|--------------------------------------|
| Display  | `PLACEHOLDER`    | `PLACEHOLDER`     | Hooks de carrusel, títulos thumbnails |
| Body     | `PLACEHOLDER`    | `PLACEHOLDER`     | Cuerpo de slides, guiones            |
| Caption  | `PLACEHOLDER`    | `PLACEHOLDER`     | Citas de estudios, fuentes, créditos |

**Tamaños por formato:**

- Carrusel IG (1080×1350): hook XX–YY px, body XX–YY px, caption XX px
- Thumbnail YT (1280×720): título XX–YY px, dato destacado XX px
- Historia IG (1080×1920): hook XX–YY px

_[Completar con tamaños reales una vez elegidas las tipografías]_

## 4. Sistema de grilla

### Carrusel Instagram (1080 × 1350)
- Márgenes seguros: _[ej. 80px todos los lados]_
- Zona muerta inferior: _[ej. últimos 100px reservados para indicador de slide]_
- Posición canónica del hook: _[ej. tercio superior]_
- Posición canónica de fuente: _[ej. pie de slide, alineado izquierda]_

### Thumbnail YouTube (1280 × 720)
- Zona segura para texto: _[ej. mitad izquierda, evitando duración inferior derecha]_
- Posición de tu rostro/foto: _[ej. derecha, recortado al pecho]_

### Historia IG (1080 × 1920)
- Zona segura (sin overlays de IG): _[ej. centro vertical entre 250px y 1670px]_

## 5. Tratamiento fotográfico

- Filtro/preset base: _[ej. ninguno, fotos crudas con buena luz natural]_
- Overlays sobre fotos: _[ej. degradado oscuro abajo al 40% para legibilidad de texto]_
- Bordes/marcos: _[ej. sin bordes / esquinas redondeadas 16px / borde inferior color acento]_
- Cuando aparezco yo: _[recorte, dirección de mirada, etc]_

## 6. Voz editorial

Reglas no negociables (las Skills las van a aplicar siempre):

1. _[ej. Toda afirmación de evidencia se cita con autor + año entre paréntesis, ej. "(Smith et al., 2023)"]_
2. _[ej. Nunca uso "esto es lo mejor para X". Uso "la evidencia sugiere" / "estudios muestran" / "todavía no hay consenso pero"]_
3. _[ej. Hablo en segunda persona ("vos"), no en plural mayestático ni en imperativo agresivo]_
4. _[ej. Distinción explícita entre nivel de evidencia: revisión sistemática > RCT > observacional > opinión experta]_
5. _[ej. Si la evidencia es débil o contradictoria, lo digo. No simplifico de más.]_

**Hook patterns que sí uso:**
- _[ej. Pregunta contraintuitiva: "¿Y si lo que te dijeron sobre X está mal?"]_
- _[ej. Mito común + corrección: "X no es Y, en realidad..."]_
- _[ej. Dato sorprendente con cita: "El 73% de... según meta-análisis 2024"]_

**Hook patterns que NUNCA uso:**
- _[ej. Clickbait sin payoff: "Esto te va a SORPRENDER"]_
- _[ej. Promesas absolutas: "El secreto definitivo para..."]_
- _[ej. Apelaciones al miedo sin evidencia: "Si comés esto, te enfermás"]_

## 7. Anti-patterns visuales (lo que NUNCA debe aparecer)

- _[ej. Gradientes saturados tipo Instagram 2018 (rosa→naranja, azul→violeta)]_
- _[ej. Tipografías display estándar tipo Bebas Neue / Montserrat extra bold]_
- _[ej. Emojis dentro de los slides como decoración (solo en captions si aplica)]_
- _[ej. Stock photos genéricas de "mujer sonriendo con ensalada"]_
- _[ej. Fondos con texturas/patrones distractores]_
- _[ej. Mezclar más de 3 colores en un mismo slide]_

## 8. Referencias visuales

Carpeta `brand/references/`:
- `inspiracion/` — capturas de cuentas/diseñadores que admirás (no para copiar, para entender qué te atrae)
- `propias-funcionaron/` — tus mejores piezas pasadas (lo que SÍ es tu marca)
- `propias-no-funcionaron/` — piezas que no quedaste conforme (lo que NO querés volver a hacer)

Cuando una Skill genere algo y no te convenza, agregalo a `propias-no-funcionaron/` y actualizá los anti-patterns. El sistema mejora con vos.

---

## Cómo iterar este documento

Este archivo no se "termina" — se refina. Cada vez que producís contenido y notás un patrón (algo que siempre te molesta o algo que siempre funciona), volvé acá y agregalo. Las Skills lo van a leer en la próxima generación.
