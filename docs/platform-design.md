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

Create a memorable introduction to Unfold. A strong visual centerpiece, meaningful typography and selected exhibitions invite the visitor to begin exploring. The purpose is to establish the institution's identity and make the collection accessible, rather than pitch a conventional learning subscription. A code-driven original visual can help establish the brand.

### Atlas — the permanent exhibition

Reveal computer science as a landscape of interconnected domains and concepts. The Atlas can be a spatial map, an editorial diagram or another expressive, intuitive representation. Let visitors investigate relationships and discover lessons. Start with a useful map of the available collection; it can grow alongside the content. Do not require a heavyweight universal graph engine.

### Journeys — curated exhibitions

Treat journeys as editorial experiences organized around compelling questions rather than courses with generic progress dashboards. Give each journey a distinct cover, evocative title, clear sequence of lessons and enough context to invite exploration. The shared platform provides a coherent frame for these collections.

### Library — the archive

Take inspiration from the presentation philosophy of Stripe Press: make each lesson feel like an individually designed publication or exhibit. Use original, distinctive artwork; balance gallery-like browsing with practical filters, titles, categories and direct access. Do not reproduce an existing bookshelf or interface; find a visual metaphor unique to computation and Unfold.

### Search and navigation — orientation

Provide a coherent navigation identity across the website. Search should be quick, legible and useful, with direct access to lessons, concepts and journeys. A visitor should be able to explore artistically presented collections or find a topic immediately. Keep paths back from exhibitions clear; avoid forcing full website chrome into independently designed lessons.

## References to study

These references demonstrate principles, not interfaces to reproduce:

- [Stripe Press](https://stripe.press/) — the artistic presentation of individual publications within a cohesive collection; particularly relevant to Library.
- [Mosby's Files](https://www.mosbyfiles.com/) ([design case study](https://tubikstudio.com/works/mosbyfiles)) — creative archival navigation and a meaningful metaphor for browsing.
- [Rijksmuseum](https://www.rijksmuseum.nl/en) — a museum's institutional identity and art-led presentation of exhibitions, collections and stories.
- [The Pudding](https://pudding.cool/) — content-first discovery with independently authored visual experiences.
- [The Museum of the World](https://artsandculture.google.com/experiment/the-museum-of-the-world/zgGAGPpSNAynjg?hl=en) — exploratory, spatially organized collections as an inspiration for Atlas.
- [The HTML Review](https://thehtml.review/) — an editorial identity that supports very different creative works.

## Implementation approach

Use this document to guide creative exploration, not as a rigid visual specification. Begin with the actual Home and discovery pages, experiment with a strong visual idea, and extract reusable typography, navigation, layout and useful controls as they become apparent. Work with real lesson covers and metadata. No final logo, typeface, palette, grid, animation library or component inventory is prescribed by this direction.

Make the experience responsive, accessible and usable without forcing every device to render sophisticated effects. Preserve coherent identity as content grows, while allowing each website surface its own composition. Do not let the work turn into an endless design-system project.

The website is the museum. The lessons are the exhibitions.
