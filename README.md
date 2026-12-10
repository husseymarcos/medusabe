<p align="center">
  <img src="brand/icon-rounded.png" alt="Medusabe app icon: a blue jellyfish swimming toward the sun in tropical water" width="160" />
</p>

<h1 align="center">Medusabe</h1>

<p align="center">
  <strong>A Socratic tutor for technical-course finals: it asks instead of answering, reviews your handwritten work, and remembers where you're weak.</strong><br/>
  SwiftUI (iPad first) · PencilKit + VisionKit · Laravel for Go (SQLite) · Claude with vision and tool use
</p>

---

## Why Medusabe?

Studying for a final with an AI chat works, but it's full of friction: you photograph your sheet, AirDrop it and drag it into the chat **on every single answer**. Formulas arrive as plain text. The problem statement gets lost between messages. And the next day you have to paste a "save state" block so the tutor remembers you. Generic chats also just hand you the answer: you read the solution, it makes sense, and on the exam you're stuck.

**Medusabe** is a tutor that keeps asking until *you know it* (the name blends *medusa*, Spanish for jellyfish, with *me lo sabe*, "knows it by heart"):
- **The sheet is the interface**: write with Apple Pencil on iPad, or scan your page with iPhone, and send it without leaving the app.
- **One question at a time**: a diagnostic before any teaching, fresh exercises with the same structure as your mistake, and "what would the solver do if…?" checks that expose holes in your model.
- **Problem and glossary always in view**: the statement stays pinned at the top, next to what every variable means ("I₂ⱼ = depot 2 supplies customer j"). Math is rendered, not plain text.
- **You set the pace**: `No sé` (I don't know) · `Pista` (hint) · `Decime directo` (just tell me) · `Más rápido` (faster) · `Más difícil` (harder).
- **A skill map you have to earn**: 0–5 levels per subtopic that only go up with evidence, plus a list of your recurring mistakes ("misreads the data column"). Everything persists: open the app and pick up where you left off.
- **Speaks your course's language**: upload the course PDFs (problem sets, slides, past finals) and the tutor adopts their notation and proposes their exercises, citing the source.

## Stack

| Layer | Technology | Role |
|---|---|---|
| **App** | **SwiftUI** (iPad first, iPhone too) | Study session, PencilKit canvas, VisionKit scanner, skill map |
| **Local data** | SwiftData | Profile, sessions and sheets available offline |
| **Backend + DB** | [Laravel for Go](https://laravel.com/blog/introducing-laravel-for-go) (SQLite) | Single Go binary: ORM, migrations, auth, REST API (`/api/*`) for the app, profile sync, sheet and PDF storage |
| **Async work** | Laravel for Go queues | Course PDF ingestion (per-page text or OCR, topic index) |
| **Tutor** | Claude (vision) via the Messages API, called from the backend | Reads handwriting; state lives in tools (`update_skill`, `log_mistake`, `set_exercise`, `search_material`), not in the chat text |

## Docs

- [`docs/SPEC.md`](docs/SPEC.md): problem, principles, MVP scope, main flow, architecture, data model, roadmap and open questions (in Spanish).
- [`brand/icon-master.png`](brand/icon-master.png): selected icon (1024 px, full-bleed for iOS). Rounded version for display: [`brand/icon-rounded.png`](brand/icon-rounded.png). Exported for iOS, macOS and web in [`brand/export/`](brand/export/).
- [`brand/variants/`](brand/variants/): icon exploration rounds.
- **GitHub Issues**: the MVP breakdown (label `mvp`), the later roadmap (`post-mvp`), branding (`marca`) and open decisions (`pregunta`).

## Status

Spec and branding done; no code yet.
