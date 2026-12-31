# Unfold development roadmap

Unfold is a digital museum of computer science. Visitors should remember both the experience of entering the museum and a mechanism they can now explain. The platform needs enough engineering depth for many authors to build original exhibitions independently. Its design deserves as much attention as its architecture.

**Start with the museum entrance and the architecture it needs.** Give the Living Sculpture, editorial composition and transition into a real exhibition a focused implementation pass. Then develop Database Indexing as the first flagship. A working route establishes access. A finished exhibition also needs original art direction, a meaningful experiment and a trustworthy explanation.

Work can overlap. Use the phases below to choose a coherent piece of work and pursue it in depth. Keep planning and repeated checks short so the time saved goes into building, viewing and refining the experience.

## Where the prototype stands

The initial `codex/unfold-first-pass` prototype established App Router routes, a common catalog, lazy lesson entries, three linked Journeys and access to all 15 topics. Database Indexing compares scans and tree lookups, including page reads, adjustable queries, table sizes and insertion. CPU and Sorting have working instructional models. The prototype reported passing production builds, model tests and desktop/mobile Chromium checks.

Since then the entrance has its first directed pass: 63 pieces move between a memory grid, a tree and a network, each form leading into an exhibition, and five works on the Exhibition Wall have their own covers. Database Indexing has a first flagship pass: a nine-shot film, path prediction, real page splits and sourced explanation.

Preserve useful work. The domain filters, the remaining repeated cover motifs and shared cell-based exhibition view are starting points. The spatial Atlas, the other ten covers and independent exhibitions remain open design work. Treat this as a record of the prototype branch, not a claim about what is installed on every branch.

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
