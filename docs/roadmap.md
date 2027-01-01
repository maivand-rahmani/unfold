# Unfold development roadmap

Unfold is a digital museum of computer science. Visitors should remember both the experience of entering the museum and a mechanism they can now explain. The platform needs enough engineering depth for many authors to build original exhibitions independently. Its design deserves as much attention as its architecture.

**Start with the museum entrance and the architecture it needs.** Give the Living Sculpture, editorial composition and transition into a real exhibition a focused implementation pass. Then develop Database Indexing as the first flagship. A working route establishes access. A finished exhibition also needs original art direction, a meaningful experiment and a trustworthy explanation.

The phases say what has to be built. Their order can change; what each one asks for cannot be dropped without the owner's agreement. Work can overlap. Use the phases below to choose a coherent piece of work and pursue it in depth. Keep planning and repeated checks short so the time saved goes into building, viewing and refining the experience.

## Where things stand

This section records what is built. It is a status report: it never changes what the sections below ask for. `main` holds only documentation until the work is merged.

The prototype from `codex/unfold-first-pass` supplies the App Router routes, a common catalog, lazy lesson entries, three Journeys and all 15 topics. On top of it:

- **Entrance (section 3).** The Living Sculpture is a spatial piece in Three.js: 128 records are scanned, sorted into a ring, indexed by a tree that hangs above them and searched in seven halvings, with light, shadow and camera movement. A flat drawing stands in without WebGL, and reduced motion gets a still version.
- **Exhibition Wall (section 3).** A selection of six works, each with its own drawn cover and Database Indexing featured, followed by Journeys and a preview of the Atlas.
- **Database Indexing (section 7).** A first flagship pass: a nine-shot film, path prediction, real page splits and a sourced explanation. On a phone the table folds into rows, and a view of the whole tree keeps keys only on the search path.
- **Inside a CPU (section 8).** Rebuilt after the owner rejected the earlier 3D version and how it taught, and awaiting their review. Watch is a story in nine chapters around 5 + 3: the visitor first does the processor's job by hand, then the camera goes from the board into the core, the adder, its gates and four transistors, and back out. Explore runs and edits the same machine, judges three programming problems, and has laboratories for the adder and clock, the transistors, and pipeline, cache and cores. Understand is a sourced article with self-checks. The teaching plan is in `src/lessons/cpu/PLAN.md`. Not done: no sound; no test with a real beginner; not tried on a physical phone or graphics card; without WebGL the scene is replaced by a text description; on wide screens the board keeps its tall arrangement.
- **Discovery pages (sections 4 and 5).** The Atlas is a 2D world of five territories that pans and zooms, going from territory to exhibition to idea, with connections that each say why and shared ideas that join several exhibitions. The Library lays the wall's covers out like a memory map, where filtering frees a block without moving the rest, with a symbol-table Index; filters stay in the address and survive a visit to an exhibition. Journeys has four questions, each with its own cover and a reason for every stop. Search lists ideas, exhibitions and Journeys, over an alphabetical index.

Still open: independent exhibitions for the other 13 lessons, which share one cell-based view; reusable authoring tools drawn from comparing the two independent ones (section 6); and other languages (section 9).

## 1. Build the foundation through a real visitor journey

Follow [architecture](architecture.md) and [the product vision](vision.md). Trace the path from Home to an exhibition and back. Keep the platform in lightweight hybrid FSD, with independently loaded modules under `src/lessons/`. Reuse existing routes, models and catalog entries where they help.

- Let one catalog supply stable lesson IDs, localized metadata, covers, relationships and Journey references. Browsing the Library should load previews without initializing every simulation.
- Give each lesson ownership of its layout, controls, rendering, narrative, examples and computational state. A new exhibit should fit in its own folder plus a small registration change. An author should be able to replace the entire interface without editing unrelated lessons.
- Make the handoff work in both directions. Preserve the visitor's place when returning to the Atlas or Library. Release animation loops, event listeners and GPU resources when leaving an exhibit.

## 2. Establish the museum's visual identity

Use the references in [platform design](platform-design.md) to study how institutions frame collections. Develop an original wordmark, typographic hierarchy, grid, navigation and motion language directly on the entrance and a discovery page. Assess the work with real titles and contrasting exhibit artwork. Give each space its own composition while keeping orientation familiar.

Look at the rendered pages on desktop and a phone. Check what draws the eye first, whether the artwork has room to breathe, and whether someone can find a subject quickly on a return visit. Refine what you see. Extract the UI patterns that genuinely recur.

## 3. Direct the entrance as a signature work

Build **The Living Sculpture** as a code-driven spatial artwork. One possible sequence follows a single set of elements as they form an ordered memory grid, branch into a tree, then become a network. Keep individual elements recognizable through the transformation. Compose the camera, light, materials, movement and pauses so each structure becomes legible. Three.js and React Three Fiber are natural starting points for this work.

Design the relationship between the sculpture, headline and entry into the Atlas. Continue into **The Exhibition Wall** with deliberately varied scale and original covers. Give touch users a direct path in, and compose a strong still frame for reduced motion or limited graphics support. A visitor can enter an exhibit immediately, even while the artwork loads.

## 4. Turn the Atlas into a landscape of knowledge

Give domains recognizable territories and make the connections explain something. For example, a visitor exploring Trees could follow “used in database indexes” into Database Indexing, see why that link matters, then return to the same part of the map.

Design the transition from overview to domain to concept to exhibition. Reveal nearby relationships progressively so labels remain legible. Keep direct browsing and keyboard access available. A carefully composed map of the current collection is enough to start.

## 5. Give each discovery space a purpose

- **Library** pairs a Gallery of independently designed covers with a compact Index. Let visitors switch views without losing filters. Use original artwork or a carefully selected frame from the exhibit.
- **Journeys** connect lessons around a question. Give each one a cover, an introduction and a visible route. Explain why the next stop follows from the last and allow visitors to enter anywhere.
- **Search** reaches concepts, titles, summaries, tags and Journeys through the same metadata. A search for “memory” should also help someone discover stack and heap. Add article indexing when it becomes useful.

## 6. Grow the authoring tools through real scenes

Start this work alongside the flagship. Separate simulation events from cinematic timing when the distinction helps. For example, a page visit can drive a camera move, a counter and a linked explanation. Replaying a shot should reproduce the same state. Explore can run the same model with different inputs.

Offer reusable timing, camera, label, selection and playback helpers where they save work. Keep them optional. A shared frame renderer can serve a small diagram without defining what every exhibition can display. Let a second, visually different lesson reveal which tools belong in shared code.

## 7. Make Database Indexing the flagship exhibition

Use [lesson creative direction](creative-direction.md). Begin with a question a learner can test. How does an index change the work required to find one record?

- **Watch** follows the query through an unsorted table, reveals a separate B+ tree, then follows the path from root to leaf to record. Hold on the decisive moment when a separator rules out a whole branch. Compare page visits on the same data.
- **Explore** lets the visitor predict a path, change the query, try a missing key or insert a record. Show the resulting path and any modeled maintenance work. Make it possible to inspect why a page was visited.
- **Understand** connects the observed events to a concrete SQL example, the model's assumptions, storage costs and cases where scanning can make sense. Verify examples and link authoritative sources. Distinguish modeled page visits from measured database latency.

These are learning opportunities. The author can weave them into one continuous experience. A useful test of the result is whether a learner can predict what the next query will do and explain the trade-off.

## 8. Develop Collection 01 exhibition by exhibition

Use [the 15 lesson briefs](collection.md). Prove the architecture's flexibility with contrasting work. Inside a CPU might trace an instruction through a spatial machine. Sorting Algorithms could choreograph two algorithms on identical inputs. History might use an interactive timeline of original artifacts and documented turning points.

Give each exhibit its own central question, visual idea, cover, interaction and depth. Reuse accurate models from the prototype. Let authors work independently once the integration points are clear. Keep a working prototype distinguishable from a finished publication when reporting progress. Future collection names and themes remain open.

## 9. Make the museum usable across devices and languages

Address these concerns throughout development. Begin in English and keep labels, captions, articles and metadata separable for Russian, Persian and Turkish. Check Persian right-to-left layouts alongside left-to-right code. Publish translations progressively.

Adapt graphics quality to the device, pause idle work and preserve accessible explanations. Add local bookmarks, recent lessons and Atlas visit history where helpful. Keep visits distinct from mastery. Hosting and the proposed address `unfold.maivand.dev` remain separate release decisions.

## Working rhythm

Use focused model checks for computational claims and inspect the actual rendered experience for layout, pacing, motion and interaction. Commit coherent improvements. When reporting progress, say what someone can experience today and what remains provisional. A passing build verifies the software compiles. The best evidence for the museum's design is the experience itself.

Video export, a richer visual SDK and dedicated authoring tools can follow demonstrated needs.
