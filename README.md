<p align="center">
  <img src="brand/icon-rounded.png" alt="Ícono de la app Medusabe: medusa coral sonriente, inclinada, sobre fondo azul" width="160" />
</p>

<h1 align="center">Medusabe</h1>

<p align="center">
  <strong>Tutor socrático para preparar finales de materias técnicas: te pregunta en vez de responderte, corrige tu hoja escrita a mano y recuerda en qué estás flojo.</strong><br/>
  SwiftUI (iPad primero) · PencilKit + VisionKit · Laravel for Go (SQLite) · Claude con visión y tool use
</p>

---

## ¿Por qué Medusabe?

Estudiar para un final con un chat de IA funciona, pero tiene fricción: sacás una foto de la hoja, la pasás por AirDrop y la arrastrás al chat **en cada respuesta**. Las fórmulas llegan como texto plano. Perdés la consigna entre mensajes. Y al día siguiente tenés que pegar un bloque de "save state" para que el tutor se acuerde de vos. Los chats genéricos, además, te dan la respuesta: leés la solución, la entendés, y en el examen no se te ocurre.

**Medusabe** es un tutor que pregunta hasta que *te lo sabés*:
- **La hoja es la interfaz**: escribís con Apple Pencil en el iPad, o escaneás la hoja con el iPhone, y la mandás sin salir de la app.
- **Una pregunta por vez**: diagnóstico antes de enseñar, ejercicios nuevos con la misma estructura que tu error, y la prueba de "¿qué haría el solver si…?" para encontrar fallas en tu modelo.
- **Consigna y glosario siempre a la vista**: el enunciado queda fijo arriba, junto con lo que significa cada variable ("I₂ⱼ = el depósito 2 abastece al cliente j"). La matemática se ve renderizada, no en texto plano.
- **Vos manejás el ritmo**: `No sé` · `Pista` · `Decime directo` · `Más rápido` · `Más difícil`.
- **Mapa de habilidades que se gana**: niveles 0–5 por subtema que solo suben con evidencia, más una lista de tus errores típicos ("copia mal la columna de datos"). Todo persiste solo: abrís la app y seguís donde quedaste.
- **Habla como tu cátedra**: subís los PDFs de la materia (guías, diapositivas, finales) y el tutor usa su notación y te propone sus ejercicios, citando de dónde salen.

## Stack

| Capa | Tecnología | Rol |
|---|---|---|
| **App** | **SwiftUI** (iPad primero, también iPhone) | Sesión de estudio, lienzo con PencilKit, escáner con VisionKit, mapa de habilidades |
| **Datos locales** | SwiftData | Perfil, sesiones y hojas disponibles sin conexión |
| **Backend + BD** | [Laravel for Go](https://laravel.com/blog/introducing-laravel-for-go) (SQLite) | Un único binario de Go: ORM, migraciones, autenticación, API REST (`/api/*`) para la app, sincronización del perfil y almacenamiento de hojas y PDFs |
| **Trabajo asíncrono** | Colas de Laravel for Go | Ingesta de PDFs de la cátedra (texto u OCR por página, índice por tema) |
| **Tutor** | Claude (visión) vía Messages API, llamado desde el backend | Lee la escritura a mano; el estado vive en herramientas (`update_skill`, `log_mistake`, `set_exercise`, `search_material`), no en el texto del chat |

## Documentación

- [`docs/SPEC.md`](docs/SPEC.md): problema, principios, alcance del MVP, flujo principal, arquitectura, modelo de datos, hoja de ruta y preguntas abiertas.
- [`docs/BRAND.md`](docs/BRAND.md): marca, paleta y uso del logo. Originales en vector: `brand/logo*.svg`.
- [`design/`](design/): sistema de diseño, tokens para web y SwiftUI.
- [`brand/icon-master.png`](brand/icon-master.png): ícono elegido (1024 px, a sangre para iOS). Versión con bordes redondeados para mostrar: [`brand/icon-rounded.png`](brand/icon-rounded.png). Exportado para iOS, macOS y web en [`brand/export/`](brand/export/).
- [`brand/variants/`](brand/variants/): las rondas de exploración del ícono.
- **GitHub Issues**: el MVP desglosado (etiqueta `mvp`), la hoja de ruta posterior (`post-mvp`), la marca (`marca`) y las decisiones abiertas (`pregunta`).

## Estado

Especificación y marca listas; todavía no hay código.
