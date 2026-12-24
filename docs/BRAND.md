# Medusabe: marca (v1, 23/12/2026)

Reemplaza al ícono anterior, la medusa azul en agua tropical, que queda en el historial de git.

## Decisiones

- **Mercado e idioma:** estudiantes universitarios de Argentina, en castellano rioplatense.
- **Nombre:** Medusabe, medusa + "me lo sabe". Falta confirmar los dominios, la App Store y el registro de marca.
- **Emoji:** 🪼.
- **Personalidad:** curiosa y paciente. La inclinación pone la curiosidad y la sonrisa, la paciencia.

## Paleta

Estos son los colores del logo. La interfaz usa otros: es una carpeta con hojas, en negro, papel, amarillo y lavanda. El degradé rosa aparece solo en la medusa. Están en `design/tokens.json`, con modo claro y oscuro.

| Token | Hex | Rol |
|---|---|---|
| Azul | `#0A33FF` | Fondo del ícono |
| Noche | `#0A1140` | Fondo del ícono en modo oscuro |
| Espuma | `#F4F6FF` | Fondos claros |
| Coral | `#FF5436` | Acento; arranque del degradé |
| Magenta | `#FF2ACB` | Solo dibujo; centro del degradé |
| Durazno | `#FCCB9B` | Fondos suaves; final del degradé |

El degradé completo tiene cinco paradas y está en `brand/logo.svg`.

| Par | Contraste | ¿Sirve para texto? |
|---|---|---|
| Blanco sobre Azul | 7,2:1 | Sí |
| Noche sobre Espuma | 16,7:1 | Sí |
| Blanco sobre Noche | 18,0:1 | Sí |
| Azul sobre Espuma | 6,6:1 | Sí |
| Noche sobre Durazno | 12,1:1 | Sí |
| Noche sobre Coral | 5,6:1 | Sí |
| Blanco sobre Coral | 3,2:1 | No, solo dibujo |
| Blanco sobre Magenta | 3,3:1 | No, solo dibujo |

## Logo

Una medusa inclinada, con cúpula lisa, tres tentáculos de distinto largo y una sola sonrisa blanca. No tiene ojos.

Adentro de la app, la medusa cambia de silueta según el estado (en calma, pregunta, piensa, festeja, descansa). "En calma" es el logo tal cual; las otras cuatro son solo para la app, nunca como logo.

| Archivo | Uso |
|---|---|
| `brand/logo-icon.svg` | Ícono sobre azul (original) |
| `brand/logo-icon-dark.svg` | Ícono para modo oscuro |
| `brand/logo.svg` | Medusa sin fondo |
| `brand/logo-mono.svg` | Un solo color, toma `currentColor` |
| `brand/icon-master.png` | Ícono en PNG, 1024 px |
| `brand/export/` | iOS, macOS y web |

No agregarle ojos, enderezarla, cambiar el degradé ni sumarle burbujas o agua. Si hay un solo color, usar `logo-mono.svg`.

## Pendiente

1. Elegir la dirección de la landing (`prototypes/landing/`) y pasarla al sistema de `design/`.
2. Revisar que no se parezca demasiado a otra marca registrada.
