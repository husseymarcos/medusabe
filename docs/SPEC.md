# Medusabe 🪼: SPEC

> Un tutor socrático para estudiar materias técnicas: te pregunta en vez de responderte, corrige tu hoja escrita a mano y recuerda en qué estás flojo.

Fecha: 09/12/2026 · Estado: borrador v1

## 1. Problema

Estudiar para un final técnico (por ejemplo, Investigación Operativa) con un chat de IA funciona, pero tiene fricción:

| Dolor | Qué pasó en la sesión real |
|---|---|
| Pasar la hoja escrita al chat | Foto con el celular → AirDrop → arrastrar al chat, en cada respuesta. |
| Texto plano | Fórmulas con subíndices a mano, mapa de habilidades en ASCII. |
| Perder el contexto entre sesiones | Copiar un bloque "save state" y pegarlo en otro chat. |
| Perder la consigna | "Pasame la consigna" (3 veces), "¿qué era I₂ⱼ?" (1 vez). |
| Ritmo rígido | Demasiadas preguntas de verificación seguidas ("come on brooo"). |

Lo que sí funcionó y hay que conservar: preguntas de a una, diagnóstico antes de enseñar, mapa de habilidades con niveles 0–5, ejercicios nuevos con la misma estructura, probar el modelo con un caso concreto y usar la notación de la cátedra.

## 2. Usuario

Estudiante universitario que prepara un final en 1 o 2 días. Escribe en papel o en iPad, tiene el material de la cátedra en PDF y finales viejos con resolución. Quiere saber **en qué está flojo** y practicar justo eso.

## 3. Principios

1. **La hoja es la interfaz.** Escribir a mano tiene que ser tan rápido como escribir en papel.
2. **Una pregunta por vez.** Nunca una pared de texto.
3. **El estudiante maneja el ritmo.** Siempre puede pedir pista, que le digan la respuesta o ir más rápido.
4. **La memoria es del estudiante, no del chat.** El progreso persiste sin copiar nada.
5. **Hablar como la cátedra.** Notación y ejercicios del material cargado.

## 4. MVP (v0.1)

### 4.1 Sesión de estudio
- Pantalla dividida (iPad): **consigna fija arriba** (colapsable) + **glosario de variables** ("I₂ⱼ = el depósito 2 abastece al cliente j"), **chat** a la izquierda y **lienzo** a la derecha.
- En iPhone: chat a pantalla completa, consigna como hoja deslizable desde arriba y botón de cámara.
- Matemática renderizada (subíndices, Σ, fracciones, ≤ ≥) en mensajes y consignas.

### 4.2 Entrada escrita a mano
- **iPad:** lienzo con Apple Pencil (PencilKit). "Enviar" manda la imagen del lienzo o de la región seleccionada.
- **iPhone:** escáner de documentos (VisionKit) con recorte y enderezado automáticos.
- Una hoja por ejercicio que se va acumulando: el tutor ve la versión nueva y la anterior.

### 4.3 Botones de ritmo (siempre visibles)
`No sé` · `Pista` · `Decime directo` · `Más rápido` · `Más difícil`

- `Más rápido`: el tutor cierra las verificaciones él mismo y avanza.
- `Decime directo`: rompe el modo socrático solo para esa pregunta.

### 4.4 Mapa de habilidades
- Panel lateral con barras 0–5 por subhabilidad, que se anima cuando sube o baja un nivel.
- Reglas del tutor (heredadas de socratic-tutor): un nivel se gana con 2 o más pruebas independientes, al menos una sin ayuda; repaso espaciado sin aviso; no regala niveles.
- Lista de **errores típicos** del estudiante ("copia mal la columna de datos", "olvida restricciones que listó").

### 4.5 Memoria persistente
- Perfil por materia: mapa, errores típicos, temas pendientes, ejercicios hechos.
- Al abrir la materia: "Ayer quedaste en lógica con binarias (3/5). ¿Seguimos o repasamos *vínculo* primero?"

### 4.6 Material de la cátedra
- Subir PDFs (guías, diapositivas, finales). Se indexan por tema.
- El tutor saca ejercicios de ahí (citando "Guía Cap 7, 7.14") y adopta la notación (por ejemplo, I para todas las binarias).

## 5. Después del MVP

| Versión | Funcionalidad |
|---|---|
| v0.2 | **Corrección sobre la hoja:** el tutor marca en tu imagen (círculo en el coeficiente 80: "esto es varones"). |
| v0.2 | **Modo examen:** final con tiempo y sin tutor; después, corrección y nota estimada por ejercicio. |
| v0.3 | **Diagnóstico de toda la materia:** 1 o 2 preguntas por tema → mapa global → plan para el día. |
| v0.3 | **Plan del día:** "Tenés de 16 a 20 h: 2 h de modelado + 2 finales". |
| v0.4 | Repaso espaciado con notificaciones ("hace 3 días que no ves *vínculo*: 2 preguntas"). |
| v0.4 | Exportar la sesión a PDF para repasar en papel. |

## 6. Flujo principal

```
Abrir materia → (primera vez) cargar PDFs → diagnóstico de 3 a 5 preguntas
     → mapa inicial → el tutor propone foco
     → loop: pregunta → escribís en el lienzo → enviar → feedback + siguiente pregunta
     → sube o baja un nivel → el mapa se actualiza
     → cerrar: resumen de la sesión + errores típicos nuevos (se guardan solos)
```

## 7. Arquitectura propuesta

| Capa | Elección | Por qué |
|---|---|---|
| App | **SwiftUI**, iPad primero, también iPhone | PencilKit y VisionKit nativos; la escritura a mano es el núcleo. |
| Datos locales | SwiftData | Perfil, sesiones e imágenes offline. |
| Backend + BD | **Laravel for Go** (SQLite; Postgres si hace falta) | Un único binario de Go, igual que Toro, Liquida y Bulto: ORM, migraciones, autenticación y API REST (`/api/*`). Guarda la API key fuera del dispositivo, sincroniza el perfil y almacena hojas y PDFs. |
| Trabajo asíncrono | Colas de Laravel for Go | Ingesta de PDFs (texto u OCR por página) sin bloquear la sesión. |
| Deploy (planificado) | Kamal en un VPS | Roles web y worker, SQLite en un volumen persistente (como Bulto). |
| Modelo | Claude (visión) vía Messages API, llamado desde el backend | Lee la escritura a mano y la matemática; prompt de tutor + herramientas. Las herramientas se ejecutan en Laravel for Go contra la BD. |
| Material | PDFs → texto por página → índice por tema en SQLite (FTS5) | Recuperar ejercicios y notación de la cátedra. |

**Herramientas que el modelo llama** (tool use), para que el estado no viva en el texto:

- `update_skill(subskill, level, evidence)`
- `log_mistake(pattern, example)`
- `set_exercise(statement, variables_glossary)`: actualiza la consigna fija y el glosario.
- `search_material(query)`: devuelve fragmentos de los PDFs con su cita.
- `annotate_sheet(image_id, regions[])` (v0.2)

## 8. Modelo de datos (mínimo)

```
Subject(id, name, materials[])
Skill(subject_id, name, level 0-5, evidence[], updated_at)
Mistake(subject_id, pattern, examples[], count)
Session(id, subject_id, started_at, focus_skill, summary)
Exercise(id, session_id, statement, glossary, source_citation)
Sheet(id, exercise_id, image, created_at)
Message(id, session_id, role, content, sheet_id?)
```

## 9. Fuera del alcance (v0.x)

- Colaboración o estudio en grupo.
- Materias no técnicas o ensayos largos.
- Web o Android.
- Resolver el examen por el estudiante: la app no da respuestas completas sin que el estudiante intente primero.

## 10. Preguntas abiertas

1. ¿Solo iPad al principio, o iPad + iPhone desde el día 1?
2. ¿Los PDFs se procesan en el dispositivo o en el servidor?
3. ¿Modelo de negocio? (Gratis con tu propia API key, suscripción o pago por materia.)
4. ¿Qué tan estricto es "Decime directo"? ¿Lo limitamos para que no se convierta en atajo?
5. ¿Nota estimada en modo examen? Requiere grilla por ejercicio; ¿la sacamos de los finales con resolución?

## 11. Marca

- **Nombre: Medusabe.** Medusa + "me lo sabe". Molde de las otras apps del autor (Liquida, Bulto, Toro): una palabra en castellano rioplatense, con doble sentido. Dominios libres al 09/12/2026: medusabe.app, medusabe.com y medusabe.com.ar (falta confirmar precio y App Store).
- **Ícono:** `brand/icon-master.png`, una medusa coral, inclinada y sonriente, sobre azul. Originales en `brand/logo*.svg` y exportes en `brand/export/`. Detalle en [`BRAND.md`](BRAND.md).
- **Paleta del ícono:** #0A33FF (azul), #0A1140 (noche), #FF5436 (coral), #FF2ACB (magenta), #FCCB9B (durazno).
- **Personalidad:** curiosa y paciente.
