# Sistema de diseño: Carpeta

Medusabe es una carpeta de la facultad: hojas anilladas, cintas y trazo negro. Dos colores, dos letras y una medusa rosa.

`index.html` muestra cada componente sobre la carpeta y sobre la hoja, en claro y oscuro. Se abre directo en el navegador.

## Reglas

- Una sola pregunta y una sola acción amarilla por pantalla.
- Donde el estudiante escribe no hay adornos.
- La hoja no tiene herramientas ni modos. Arrastrar dibuja; un clic o un toque escribe con teclado en ese lugar, y lo tipeado se ve como matemática (`3/4`, `x^2`, `I2j`, `raiz`, `<=`). Shift + Enter repite el renglón para cambiar solo lo que cambia. El lápiz siempre dibuja. Tachar borra, dos dedos deshacen, crece al llegar abajo y los botones aparecen recién cuando hay algo escrito. En iPad, si se usa el lápiz, la mano no dibuja.
- El foco del teclado es el mismo borde, más grueso.
- La medusa festeja solo si sube un nivel.
- Amarillo es lo que te toca hacer ahora. Lavanda es el tutor y lo que ya ganaste. No hay más colores: el rosa es solo de la medusa.
- Gabarito para todo lo que se lee o se toca. Kalam para lo escrito a mano: cintas, círculos, fórmulas y la hoja.
- Cada estado de la medusa tiene su propia silueta. Ninguno lleva ojos.
- El nivel subraya el nombre del tema, una raya por nivel. No usar estrellas ni sellos.
- "Para revisar" va con borde cortado. Un error suma un halo amarillo y dice cómo seguir. Nunca una cruz ni fondo rojo.
- El texto sobre amarillo y lavanda siempre es negro.

## Superficies

| Clase | Colores que usa |
|---|---|
| `.carpeta` | Siempre los oscuros |
| `.hoja` | Los del tema elegido |
| `.color` con `.c-accion` o `.c-tutor` | Siempre los claros, con texto negro |

Un componente no necesita variantes por superficie: toma los colores del lugar donde está. En SwiftUI, la carpeta lleva `.environment(\.colorScheme, .dark)`.

## Archivos

- `tokens.json`: la única fuente de color, letra, espacio, esquinas, trazo, sombra y movimiento.
- `build.mjs`: genera `tokens.css`, `tokens.js` y `MedusabeTheme.swift`. Falla si un par de texto no llega a 4,5:1. Correr con `node design/build.mjs`.
- `componentes.css` y `componentes.js`: los componentes.
- `pagina.css` y `pagina.js`: el armado del catálogo. No van a la app.
- `fuentes/`: Gabarito y Kalam, de Google Fonts, con licencia OFL. Kalam trae ≤ ≥ ∑ ∫ √ π, pero no el resto de las letras griegas (λ, θ, α).
