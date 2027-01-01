# Platform design — the digital museum of computer science

Unfold should feel like entering a contemporary institution dedicated to the beauty, ingenuity and history of computation. It is not a generic educational website dressed up with animation, nor a conventional SaaS dashboard. It is a cultural and intellectual space where computer science becomes something worth exhibiting, exploring and learning.

Call the direction computational editorialism if useful: the compositional confidence of a contemporary museum, the visual craft of an independent publication, and the curiosity of an interactive scientific exhibition.

This direction covers **Home, Atlas, Journeys, Library, Search and shared website navigation only**. Lessons are independently authored exhibitions. Inside a lesson, its author can create an entirely different identity, layout, interface, controls, theme and experience. See [lesson creative direction](creative-direction.md).

## Visual language

- **Expressive editorial typography:** confident, intentional type hierarchy, in which headings can act as part of the composition. Balance expressive display typography with excellent readability.
- **Architectural composition:** use grids, lines, scale, negative space, carefully placed artwork and rhythmic layouts. Think in terms of exhibition spaces and editorial spreads rather than repetitive rows of boxed components.
- **Original abstract graphics:** code-generated geometric forms, computational artifacts and scientific motifs can express the brand. Each lesson's original cover and art remain distinct within the collection.
- **Purposeful motion:** transitions, hover responses, spatial navigation and reveals can help visitors understand a relationship or feel continuity as they move through the museum. Motion should be refined, not gratuitous.
- **Considered color and materials:** a warm paper-like canvas, ink tones and a restrained accent are possible starting points, as are dark gallery spaces. Choose a coherent original identity through implementation; do not lock the whole platform into a predetermined palette.
- **Institutional character without bureaucracy:** the brand should feel curious, intelligent, ambitious and crafted. Avoid corporate marketing filler, generic course dashboards, gratuitous gradients and repetitive UI-kit decoration.

The platform need not be visually quiet everywhere. Its entrance, Atlas and curated exhibitions can be genuinely imaginative; its navigation and search should remain immediately understandable. Create expressive experiences that are still enjoyable to use repeatedly.

## Spaces of the museum

### Home — the entrance hall

Create a memorable introduction to Unfold: the homepage should be an experience before it becomes a directory. The preferred concept is **The Living Sculpture**, followed by **The Exhibition Wall**.

#### The Living Sculpture

An original, code-driven computational sculpture is the signature artwork of the entrance. Imagine carefully composed geometric forms, light, materials and space, transforming between a network of connected nodes, a tree, memory blocks, processor-inspired structures and a neural network. These are possible forms, not a required animation sequence. Each transformation can reference a different domain of computation. Make the movement purposeful, with deliberate timing and strong composition rather than a generic rotating object or decorative particle field. Keep it lightweight and readable.

Pair the artwork with a bold editorial headline, such as **Unfold the invisible**, a brief description of the digital museum of computer science, and a clear invitation to explore the Atlas. The first impression should provoke curiosity without unnecessary marketing copy. The sculpture may respond to interaction or link to relevant concepts when that improves discovery.

An alternative expression is an imagined computational machine containing different abstract layers and subsystems. Explore this if it creates a stronger original identity; there is no requirement to build both concepts.

#### The Exhibition Wall

Below the entrance, present selected lessons as individually designed artworks in a gallery. Compose featured exhibits with expressive scale, intentional asymmetry, original covers and restrained motion. Avoid an interchangeable grid of identical course cards; make lesson titles and navigation easy to recognize.

A natural homepage flow is entrance sculpture → featured exhibitions → curated Journeys → Atlas discovery → access to the Library. This is a suggested reading order, not a fixed layout. The homepage could evolve with new collections: future entrance artworks might reflect their themes without changing the museum's identity. Do not build a dedicated artwork-management system just for this possibility.

### Atlas — the permanent exhibition

Reveal computer science as an interactive scientific landscape. Each major domain can be a distinctive territory, with its own geometric motif, spatial relationships and connections to neighboring subjects. Avoid a generic, unreadable force-directed web of hundreds of nodes. The experience may use a spatial map, an editorial diagram, a 2D landscape or 3D where useful.

A useful discovery flow is universe → domain → concept → exhibition. Visitors can focus on a territory, inspect a concept, see prerequisites, related ideas and practical applications where known, then enter its lesson. Keep navigation between levels clear and make meaningful links discoverable without demanding a specific scene or camera behavior. Begin with a beautiful, readable map of the available collection; let it expand as actual content grows. A heavyweight universal graph engine is unnecessary.

### Journeys — curated exhibitions

Treat journeys as editorial experiences organized around compelling questions rather than courses with generic progress dashboards. Give each journey a distinct cover, evocative title, clear sequence of lessons and enough context to invite exploration. The shared platform provides a coherent frame for these curated sequences. Each journey can have an expressive cover, editorial introduction and visual pathway connecting its exhibitions. Visitors can follow the sequence or enter any lesson independently; do not lock chapters behind progress or mandatory quizzes.

### Library — the archive

Take inspiration from the presentation philosophy of Stripe Press: make each lesson feel like an individually designed publication or exhibit. Use original, distinctive artwork; balance gallery-like browsing with practical filters, titles, categories and direct access. Each lesson should have its own original cover or representative scene, like a designed publication or exhibition poster. Prefer two complementary ways to browse: an expressive Gallery and a compact Index with useful filters and metadata. They are two views of the same lesson collection, not separate content systems. Do not reproduce an existing bookshelf or interface; find a visual metaphor unique to computation and Unfold.

### Search and navigation — orientation

Provide a coherent navigation identity across the website. Search should be quick, legible and useful, with direct access to lessons, concepts and journeys. A visitor should be able to explore artistically presented collections or find a topic immediately. Start with search over titles, summaries, tags and concepts; richer results can surface related lessons, Journeys and relevant passages as content indexing becomes useful. Keep paths back from exhibitions clear; avoid forcing full website chrome into independently designed lessons.

## Brand identity

Aim for a recognizable typographic wordmark and an original geometric symbol that suggests unfolding, revealing layers or opening an abstraction. The symbol could transform in motion and work at favicon scale. Explore it alongside the living sculpture rather than commissioning a complicated logo system up front. Exact wordmark, typefaces, colors and symbols are creative decisions, not finalized assets.

## A personal museum

As a lightweight optional enhancement, the Atlas can reflect the visitor's exploration: indicate visited concepts and let readers return to recent lessons or bookmarks. Keep discovered/visited distinct from true mastery, and allow completion to be marked explicitly when useful. Initial history can live on the device; there is no need for accounts, XP, streaks or a dedicated dashboard. The museum remains fully explorable without tracking progress.

## References to study

These references demonstrate principles, not interfaces to reproduce:

- [Stripe Press](https://stripe.press/) — the artistic presentation of individual publications within a cohesive collection; particularly relevant to Library.
- [Mosby's Files](https://www.mosbyfiles.com/) ([design case study](https://tubikstudio.com/works/mosbyfiles)) — creative archival navigation and a meaningful metaphor for browsing.
- [Rijksmuseum](https://www.rijksmuseum.nl/en) — a museum's institutional identity and art-led presentation of exhibitions, collections and stories.
- [The Pudding](https://pudding.cool/) — content-first discovery with independently authored visual experiences.
- [The Museum of the World](https://artsandculture.google.com/experiment/the-museum-of-the-world/zgGAGPpSNAynjg?hl=en) — exploratory, spatially organized collections as an inspiration for Atlas.
- [The HTML Review](https://thehtml.review/) — an editorial identity that supports very different creative works.

## Implementation approach

The spaces, behaviours and qualities described here are required. The visual choices that express them are open to creative exploration. Begin with the actual Home and discovery pages, experiment with a strong visual idea, and extract reusable typography, navigation, layout and useful controls as they become apparent. Work with real lesson covers and metadata. No final logo, typeface, palette, grid, animation library or component inventory is prescribed by this direction.

Make the experience responsive, accessible and usable without forcing every device to render sophisticated effects. Preserve coherent identity as content grows, while allowing each website surface its own composition. Do not let the work turn into an endless design-system project.

The website is the museum. The lessons are the exhibitions.
