# Development roadmap

Build Unfold through working experiences. This is a recommended sequence, not a list of hard gates. Work may overlap, and agents are free to adjust details when a better implementation emerges.

## 1. Establish the visual product

Implemented. The App Router serves the museum and a common catalog powers the discovery routes.

Create the Next.js application with the lightweight hybrid FSD structure described in [architecture](architecture.md), and a light platform shell: Home, Atlas, Journeys, Library, Search and a lesson route. Introduce the core typography, controls and responsive layout, using the [vision](vision.md) and [platform design direction](platform-design.md) as guides. Make the first platform slice feel like the entrance to a digital museum rather than a standard learning dashboard.

Create a simple lesson metadata contract and registry. Start in English while keeping strings and models reasonably separable for Russian, Persian and Turkish; do not delay the first lessons waiting for every translation. Start with only the platform layers actually needed; keep lesson implementations together in their own modules. Start with actual lesson content, not a speculative catalog framework.

## 2. Create the first complete experience

Implemented. Database Indexing compares an unsorted table scan with a B+ tree lookup, with adjustable queries, table sizes, and insertion in Explore.

Start with **Database Indexing** as a flagship suggestion: it has a clear problem, strong spatial imagery, an interesting interactive experiment and technical depth.

Build Watch, Explore and Understand in its own folder. Focus on cinematic camera direction, meaningful movement, readable labels, useful interaction and a working computational model. Prototype the most memorable scene early rather than spending all the time on the shell.

Build the shared controls and visual helpers that this lesson genuinely needs.

## 3. Prove creative flexibility

Implemented. Inside a CPU uses an instruction-and-register diagram. Sorting Algorithms uses bars to compare step-by-step sorting traces on the same inputs.

Build one or two contrasting experiences: Inside a CPU for spatial systems and Sorting Algorithms for precise animated comparisons. These should look genuinely different from indexing. Extract only the things that clearly deserve reuse.

Adjust the lesson contract based on actual authoring experience. Add meaningful catalog navigation and initial links between the concepts.

## 4. Expand the first collection

Implemented. All 15 Collection 01 exhibitions are available through the Library, Atlas, and Search. The three curated journeys link to their published chapters.

Create the remaining lessons in [Collection 01](collection.md). Independent folders make parallel authoring possible if desired. Prioritize a memorable visual explanation, a useful experiment and a trustworthy technical article for each topic, rather than identical lesson length or identical scenes.

As content arrives, enrich the Atlas's territorial discovery, curated Journeys, Library Gallery/Index and Search from the same metadata. Give lessons distinct original covers, and add local exploration history and bookmarks if useful.

## 5. Polish and release

Collection 01 passes the production build, model tests, and Chromium checks at desktop and mobile sizes. Lesson concepts link to Search, and the flagship shows both B+ tree branches and table page reads. Production hosting and the proposed domain remain separate release decisions.

Integrate the experiences, improve friction in navigation/playback, check basic browser and phone behavior, correct important technical issues and refine the strongest visual moments. Deploy when the collection is ready for its intended audience; `unfold.maivand.dev` is a proposed destination.

Run practical checks alongside implementation: verify that important examples and simulations behave as intended, that an agent can register a new lesson easily, and that readers can actually use the experience. Do not introduce a mandatory series of review or testing cycles.

## Later, when useful

Video export, a richer visual SDK, improved authoring tools, more collections (themes and names to be decided later), additional translations and cross-lesson experiences can develop naturally. Do not let these delay the initial product.

The primary measure of progress is a growing collection of beautiful, usable, technically understandable lessons, not the number of framework abstractions or planning documents.
