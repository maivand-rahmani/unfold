# Architecture direction

Keep the initial codebase small, modular and easy to extend. The most important decision is that each lesson lives in its own self-contained folder. It should be possible for an agent to add or change a lesson without rewriting unrelated features.

## Suggested technical base

- Next.js App Router, React and TypeScript for the web application and routing.
- Three.js with React Three Fiber for most 3D scenes; plain Three.js, Canvas, SVG and HTML are welcome when better suited.
- CSS/Tailwind or an equivalent lightweight styling approach for the platform.
- Markdown/MDX or typed content components for technical explanations.
- A simple typed registry and local content metadata. No CMS, database, auth or API is required to publish static lessons initially.

These are a starting point, not locked dependencies. Select versions and libraries when implementing.

## Illustrative structure

```text
src/
  app/                      # Home, Atlas, Journeys, Library, lessons, search
  lessons/
    cpu/
      index.ts              # Metadata, entry points
      watch.tsx             # Directed explanation
      explore.tsx           # Interactive view
      understand.mdx        # Technical explanation
      model/                # Computational logic where useful
      scenes/               # Lesson-specific art and animation
      examples/
      assets/
    database-indexing/
      ...
  content/                  # Lesson registry, domains, relationships, journeys
  shared/
    ui/                     # Platform layout, controls, typography
    visual/                 # Small reusable scene/camera/motion helpers
    playback/               # Shared timeline/player controls
    interaction/            # Reusable selection and inspection affordances
```

This tree is a sketch. A small lesson might need just an entry module, a scene and an article. A large lesson might have its own scene graph, models, helpers and code examples. Organize by responsibility where helpful; do not create empty folders or layers to obey the example.

## One catalog

Each lesson exposes a small, typed metadata contract: stable ID or slug, title, summary, domain, optional tags, related concepts, difficulty and thumbnail/cover reference. Expose the lesson's Watch, Explore and Understand content through stable entry points.

Use metadata to build Library, Atlas relationships, curated Journeys and Search. Keep content close to its lesson; store cross-lesson relationships and journey definitions in the simplest central or generated form that works. Begin with explicit registration if that is easier than automatic discovery.

Load heavy lesson code only when needed. A metadata-only listing should not load every lesson's 3D runtime.

## Shared foundation without overengineering

Build the shell and a small set of useful helpers: accessible controls, scene layout and canvas sizing, playback and timeline state, camera framing, selection/highlighting, labels, loading/error handling and responsive behavior.

A lesson can use custom render logic, a custom camera or a different graphics medium without asking the shared SDK to support every possible case. Extract reusable functionality after encountering real duplication. Do not build an elaborate custom engine, generic event system, plugin marketplace or authoring tool before the lessons exist.

## Computational behavior

Where the concept is executable, prefer real illustrative computation driving the visualization over an animation that only pretends to compute. For example, sorting can emit comparisons and swaps, while an index can emit node visits. Stable entity identities and events are useful for highlighting, code synchronization, replay and inspection.

Keep the computational model separate from expensive rendering or cinematic pacing when that offers value. Simple lessons may use ordinary state directly; complex simulations may merit trace events, snapshots, a seeded random generator or a worker. There is no universal simulation architecture requirement.

Watch may use a directed scenario; Explore may run other inputs through the same model. Understand can cite the same examples and expose code. Reuse models and scene pieces between perspectives when practical, but do not require all cinematics and interactive experiments to share identical scene implementations.

## Mobile and performance

Treat phones as real targets. Size scenes and labels responsively, provide touch controls and readable alternatives, defer heavy bundles, pause offscreen/inactive work where practical and choose suitable rendering quality. Avoid forcing 3D where a lightweight diagram is better. Preserve useful explanation or an illustrative fallback if graphics fail. Respect reduced motion, keyboard navigation and readable contrast.

Use focused checks of computational behavior and interactions, and inspect important scenes on representative desktop and mobile layouts. Fix obvious visual and runtime issues without turning development into repetitive mandatory review stages.

## Future opportunities

Deterministic frame rendering and the reuse of models/scenes could support YouTube videos, vertical clips and still images with format-specific camera framing. Preserve clear control over scene timelines where naturally useful. Dedicated exporting, authoring tooling, sophisticated knowledge graphs, local progress and advanced simulations are potential extensions, not prerequisites.
