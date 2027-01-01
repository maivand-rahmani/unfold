# Architecture direction

Keep the initial codebase small, modular and easy to extend. The most important decision is that each lesson lives in its own self-contained folder. It should be possible for an agent to add or change a lesson without rewriting unrelated features.

## Current implementation

This section describes the code as it is. It is not direction: where it differs from the rest of this document or another one, the code is what has to change.

The app uses Next.js App Router, React, TypeScript and CSS modules, with Three.js for the entrance sculpture and React Three Fiber for the one lesson that is 3D. Explanations are typed content components.

```text
src/
  app/          routes; lesson-view.tsx opens a lesson through its lazy entry
  views/        Home, Atlas, Journeys, Library, Search
  widgets/      museum navigation, place tracker, Exhibition Wall, Living Sculpture
  features/     search, trace playback
  entities/     lesson, journey and concept contracts
  shared/       ui (mode tabs, return link), lib (trace frames, visit memory),
                visual (cover drawing, element size), animation (frame loop),
                config (locales, platform words)
  content/      catalog, Journeys, Atlas relationships, generated registration
  lessons/      one folder per exhibition, plus registry.json
```

Layers, slices and helpers are created when something needs them. Camera framing, labels and selection stay inside the lessons that use them until a second one needs the same thing. Leaving a lesson returns the visitor to the museum page and scroll position they came from.

**Languages.** English is the only one written. Platform words are in `src/shared/config/messages.ts`, catalog entries accept `translations`, both fall back to English, the page direction follows the locale, and styles use logical properties. Home, Atlas and lesson text is not yet lifted out, and nothing selects a locale until there is a translation to show.

**Adding a lesson** takes a folder in `src/lessons/<slug>` and one line in `src/lessons/registry.json`. The folder holds `metadata.ts` (the typed catalog entry, with difficulty, wall label and Atlas position), `cover.tsx` (cover, its proportion and its Atlas landmark) and `index.tsx` (the public entry), plus whatever else the lesson needs, normally `model.ts` and `understand.tsx`. `npm run register`, which runs before dev, build and test, writes the imports into `src/content/generated/`. Journeys, Atlas links and a place on the home page are curation and stay optional. Each lesson is downloaded only when it is opened.

The other 13 lessons are prototypes: they use one player from `src/features/trace-playback` and do not yet meet [lesson creative direction](creative-direction.md).

## Suggested technical base

- Next.js App Router, React and TypeScript for the web application and routing.
- Hybrid Feature-Sliced Design (FSD) for the platform, with self-contained lesson modules alongside it.
- Three.js with React Three Fiber for most 3D scenes; plain Three.js, Canvas, SVG and HTML are welcome when better suited.
- CSS/Tailwind or an equivalent lightweight styling approach for the platform.
- Markdown/MDX or typed content components for technical explanations.
- A simple typed registry and local content metadata. No CMS, database, auth or API is required to publish static lessons initially.

These are a starting point, not locked dependencies. Select versions and libraries when implementing.

## Hybrid FSD: platform layers and independent lessons

Use FSD to make the application predictable for developers and agents, while preserving freedom inside each lesson. This is intentionally a hybrid rather than a strict implementation of every FSD convention.

```text
src/
  app/                      # Next.js routes, app composition, providers
  views/                    # Home, Atlas, Journeys, Library, lesson viewer
  widgets/                  # Larger platform blocks: navigation, lesson player
  features/                 # Reusable user actions: search, playback, inspection
  entities/                 # Lesson, concept, journey contracts and domain logic
  shared/
    ui/                     # Platform controls, typography, design primitives
    lib/                    # Small reusable utilities
    visual/                 # Rendering, camera, label and scene helpers
    animation/              # Timeline and motion utilities
    config/
  content/                  # Metadata catalog, relationships, journey definitions
  lessons/
    cpu/
      index.ts              # Public lesson entry points
      metadata.ts           # Lightweight catalog metadata
      watch.tsx             # Directed explanation
      explore.tsx           # Interactive view
      understand.mdx        # Technical explanation
      model/                # Computational logic where useful
      scenes/               # Lesson-specific art and animation
      examples/
      assets/
    database-indexing/
      ...
```

The example is not a mandatory file template. Use `views` as the page-composition layer to distinguish it from Next.js route directories. Create a layer, slice or segment when there is a concrete need. Small lessons can consist of a handful of files; larger ones can organize their own models, scenes and helpers however makes sense.

### Practical boundaries

- Platform composition flows from app/routes through views and widgets toward features, entities and shared utilities. Lower-level modules should not import higher-level platform composition.
- Each lesson is an independent composition module, able to consume features, entities and shared utilities where appropriate. Platform composition loads lessons through their public entry points; lessons should not depend on other lessons or the platform's navigation.
- Put common behavior in the appropriate FSD layer once genuine reuse appears; keep cinematic art direction, scene choreography, examples, models and custom interactions inside the originating lesson.
- Keep the catalog metadata lightweight and separate from heavy lesson entry points. App/views can assemble the catalog and pass it to widgets as needed. Lessons should not depend on the catalog to register themselves; avoid cycles.
- Prefer clear names and stable interfaces over mandatory barrel files, rigid slice segments, architecture policing tools or large refactors solely to conform to FSD.

For example, the platform's playback controls may be a feature with reusable UI in shared and a larger player widget composing them. The database-indexing timeline, camera framing, custom node artwork and index simulation remain inside that lesson. Other lessons can reuse the controls without looking or behaving identically. They may also replace those controls completely. Lesson routes must allow an independent full-screen or custom layout, without forcing any global website navigation, platform theme, lettering or standard lesson player onto the experience. Scope lesson styles and state to avoid affecting the discovery platform or other lessons.

FSD is a tool for navigating and evolving the codebase, not another gate in the development process.

## One catalog

Each lesson exposes a small, typed metadata contract: stable ID or slug, title, summary, domain, optional tags, related concepts, difficulty and thumbnail/cover reference. Expose a stable lesson entry point and any optional mode entry points the lesson chooses. Watch, Explore and Understand describe the learning experience, not a technical requirement to render three uniform views; a lesson can compose them itself.

Use metadata to build Library, Atlas relationships, curated Journeys and Search. Keep content close to its lesson; store cross-lesson relationships and journey definitions in the simplest central or generated form that works. Begin with explicit registration if that is easier than automatic discovery.

Keep lesson IDs and relationships language-independent. The same catalog can drive the Atlas (universe, domain, concept, lesson), two Library presentations, Journeys and metadata search. Richer article indexing can come later without changing the catalog's purpose.

Load heavy lesson code only when needed. A metadata-only listing should not load every lesson's 3D runtime.

## Internationalization and local preferences

English is the initial content language; Russian, Persian and Turkish are planned. Choose a lightweight localization approach during implementation. Where practical keep translatable UI, metadata, articles, captions, labels and narration separate from geometry and computational models so localization does not require recreating scenes. Support Unicode and right-to-left text for Persian, allow text expansion and mixed technical notation, and preserve meaningful fallback behavior when a translation is missing. Do not require every independent scene to use one localization API or every lesson to ship all languages at once.

Local preferences, visited lesson IDs, recent history and bookmarks may be stored on the device using a small shared interface if needed. Keep this optional and independent of lesson runtime; no authentication or database is necessary for initial exploration history.

## Shared foundation without overengineering

Build the shell and a small set of useful helpers: accessible controls, scene layout and canvas sizing, playback and timeline state, camera framing, selection/highlighting, labels, loading/error handling and responsive behavior.

A lesson can use custom render logic, a custom camera, a different graphics medium or an entirely custom interface without asking the shared SDK to support every possible case. Extract reusable functionality after encountering real duplication. Do not build an elaborate custom engine, generic event system, plugin marketplace or authoring tool before the lessons exist.

## Computational behavior

Where the concept is executable, prefer real illustrative computation driving the visualization over an animation that only pretends to compute. For example, sorting can emit comparisons and swaps, while an index can emit node visits. Stable entity identities and events are useful for highlighting, code synchronization, replay and inspection.

Keep the computational model separate from expensive rendering or cinematic pacing when that offers value. Simple lessons may use ordinary state directly; complex simulations may merit trace events, snapshots, a seeded random generator or a worker. There is no universal simulation architecture requirement.

Watch may use a directed scenario; Explore may run other inputs through the same model. Understand can cite the same examples and expose code. Reuse models and scene pieces between perspectives when practical, but do not require all cinematics and interactive experiments to share identical scene implementations.

## Mobile and performance

Treat phones as real targets. Size scenes and labels responsively, provide touch controls and readable alternatives, defer heavy bundles, pause offscreen/inactive work where practical and choose suitable rendering quality. Avoid forcing 3D where a lightweight diagram is better. Preserve useful explanation or an illustrative fallback if graphics fail. Respect reduced motion, keyboard navigation and readable contrast.

Use focused checks of computational behavior and interactions, and inspect important scenes on representative desktop and mobile layouts. Fix obvious visual and runtime issues without turning development into repetitive mandatory review stages.

## Future opportunities

Deterministic frame rendering and the reuse of models/scenes could support YouTube videos, vertical clips and still images with format-specific camera framing. Preserve clear control over scene timelines where naturally useful. Dedicated exporting, authoring tooling, sophisticated knowledge graphs, cross-device progress and advanced simulations are potential extensions, not prerequisites.
