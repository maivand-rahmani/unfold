# Product vision

Unfold is an interactive museum of computation: a place where people can enter the abstractions that computer scientists work with.

Its defining quality is that the visual experience is central to learning, rather than decoration around conventional educational content. We want someone to see how a program executes, follow a query through a database, inspect a tree, travel alongside a network packet or explore a transformer.

## Identity

- Name: **Unfold**
- Positioning: a visual, interactive encyclopedia of computer science.
- Working tagline: **See how computation works.**
- Audience: curious people, computer science students and developers who want more intuitive mental models.
- Direction: cinematic minimalism, visual curiosity, technical substance and independent artistic identities.
- Proposed address: `unfold.maivand.dev`, using the owner's existing domain. Branding and deployment remain separate decisions.

## Learning experience

Every lesson offers three connected perspectives. They can be tabs, context-aware transitions or sections of a continuous experience; the exact presentation should be discovered through implementation.

### Watch

A directed cinematic explanation. Introduce a compelling question, show the mechanism gradually and reveal why it matters. Motion, composition and typography do explanatory work. The learner can pause, replay, seek and adjust playback as appropriate. Watch should usually be rendered from code in the browser, not depend on a prerecorded video.

### Explore

An interactive version of the concept. Change meaningful inputs, manipulate objects, step through execution, compare approaches, inspect data or experiment with a failure. Where useful, carry the learner's position or state between Watch and Explore. Interactions should reveal a consequence, not merely allow users to spin an object.

### Understand

A clear technical explanation connecting intuition to real concepts, terminology, examples, diagrams, mathematical detail and working code in relevant languages. Use depth when it helps rather than padding every lesson to a fixed length. Cite credible sources and make significant modeling simplifications explicit.

For example, database indexing begins with the cost of finding one record, introduces a B+ tree access path, lets users change query and data conditions, and connects those observations to pages, comparisons, SQL indexes and trade-offs. Use an illustrative model without claiming that every database engine behaves identically.

## Information architecture

| Surface | Purpose |
| --- | --- |
| Home | Introduce Unfold through a memorable visual experience and selected lessons. |
| Atlas | Discover computer science as connected domains and ideas. Start with a readable, interactive concept map; expand it as the collection grows. |
| Journeys | Curated narratives connecting existing lessons around a larger question. Learners can follow a sequence without being locked into it. |
| Library | Browse every lesson, with useful topics, filters and discovery. |
| Search | Reach concepts and lessons directly; a global control or dedicated results view is sufficient. |
| Lesson | The focused Watch / Explore / Understand experience and related concepts. |

Atlas, Journeys, Library and Search use one content collection, not separate content systems. The lesson viewer is the centerpiece, not the dashboard.

Suggested domains: history, hardware and foundations, operating systems, algorithms, data structures, languages and execution, software engineering, databases, networking, distributed systems and AI. Math can appear organically through the explanations.

## Product philosophy

Start from the problem before introducing the invention that solves it. Show meaningful state changes and trade-offs rather than merely definitions. Encourage curiosity by linking concepts.

Every lesson should feel like a different exhibition in the same museum. The navigation, playback affordances, typography and general quality belong to Unfold; colors, composition, metaphors, camera direction and scene design can belong to the lesson.

Do not turn this into a traditional LMS. Accounts, achievements, subscriptions, authoring studios, elaborate progress dashboards and a backend are not necessary for the initial collection. Simple local preferences or progress are fine if useful.

## References

These are creative and educational references, not designs to reproduce:

- [Original cinematic coding inspiration](https://www.instagram.com/reel/DhRj4aaMAbQ/?jplx=MTh4ZGNvMHd6N3Awcg==) — user-provided reference for code-created, cinematic 3D; direct viewing was unavailable during planning.
- [3Blue1Brown](https://www.3blue1brown.com/) — visual intuition and explanatory storytelling.
- [VisuAlgo](https://visualgo.net/en/) — observable algorithm execution and configurable inputs.
- [Brilliant](https://brilliant.org/cs/) — meaningful interaction and understanding.
- [LLM Visualization](https://bbycroft.net/llm) — spatial inspection of computation.
- [Mechanical Watch](https://ciechanow.ski/mechanical-watch/) — precise illustrations intertwined with explanation.
- [Explorable Explanations](https://worrydream.com/ExplorableExplanations/) — learning through active inquiry.

