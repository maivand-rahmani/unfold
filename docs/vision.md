# Product vision

Unfold is an interactive museum of computation: a place where people can enter the abstractions that computer scientists work with.

Its defining quality is that the visual experience is central to learning, rather than decoration around conventional educational content. We want someone to see how a program executes, follow a query through a database, inspect a tree, travel alongside a network packet or explore a transformer.

## Identity

- Name: **Unfold**
- Positioning: a visual, interactive encyclopedia of computer science.
- Working tagline: **See how computation works.**
- Audience: curious people, computer science students and developers who want more intuitive mental models.
- Platform identity: a contemporary digital museum of computer science, with expressive editorial design and distinct spaces for discovery. See [platform design direction](platform-design.md).
- Lesson identity: independent, cinematic and expressive where appropriate, with complete creative freedom in presentation.
- Proposed address: `unfold.maivand.dev`, using the owner's existing domain. Branding and deployment remain separate decisions.

## Learning experience

Watch, Explore and Understand describe the learning opportunities of a lesson, not three mandatory screens or a fixed UI. A lesson author can combine, arrange, or present them in whatever way serves the concept. A continuous experience, a full-screen interactive world, a custom article, or a more conventional player are all valid.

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
| Atlas | Discover computer science as connected domains and ideas. An interactive scientific landscape of domains, concepts and exhibitions; expand it as the collection grows. |
| Journeys | Curated narratives connecting existing lessons around a larger question. Learners can follow a sequence without being locked into it. |
| Library | Browse original lesson covers in a Gallery or use a compact Index with filters. |
| Search | Reach concepts and lessons directly; a global control or dedicated results view is sufficient. |
| Lesson | The focused Watch / Explore / Understand experience and related concepts. |

Atlas, Journeys, Library and Search use one content collection, not separate content systems. The lesson viewer is the centerpiece, not the dashboard.

Suggested domains: history, hardware and foundations, operating systems, algorithms, data structures, languages and execution, software engineering, databases, networking, distributed systems and AI. Math can appear organically through the explanations.

## Product philosophy

Every concept deserves the best medium through which it can be understood. Lesson length, format and depth can vary substantially. Start from the problem before introducing the invention that solves it. Show meaningful state changes and trade-offs rather than merely definitions. Encourage curiosity by linking concepts.

Unfold is the museum; each lesson is an independently authored exhibition. The shared website design covers the discovery platform (Home, Atlas, Journeys, Library, Search and its navigation), not the experience inside a lesson. A lesson may use its own interface, typography, palette, composition, controls, navigation, narrative and interaction patterns, including replacing the platform chrome with a custom full-screen experience. Use shared components if they are useful, not because they are required. The platform needs only enough integration to discover/open the lesson and provide an understandable way back. Technical accuracy, meaningful learning and basic usability still matter.

Do not turn this into a traditional LMS. Accounts, achievements, subscriptions, authoring studios, elaborate progress dashboards and a backend are not necessary for the initial collection. Simple local preferences, recent lessons, bookmarks and optional completion status are useful when they help the visitor return. The Atlas can reflect exploration history without claiming mastery from a visit.

## Languages

Unfold is intended for an international audience. English is the starting language; Russian, Persian and Turkish are additional target languages. Plan for multilingual platform UI, lesson metadata, articles, scene labels and captions where relevant. Translate lessons progressively rather than making four complete translations a release gate. Support Persian's right-to-left script in applicable UI and lesson content. The choice of creative presentation remains with each lesson.

## References

These are creative and educational references, not designs to reproduce:

- [Original cinematic coding inspiration](https://www.instagram.com/reel/DhRj4aaMAbQ/?jplx=MTh4ZGNvMHd6N3Awcg==) — user-provided reference for code-created, cinematic 3D; direct viewing was unavailable during planning.
- [3Blue1Brown](https://www.3blue1brown.com/) — visual intuition and explanatory storytelling.
- [VisuAlgo](https://visualgo.net/en/) — observable algorithm execution and configurable inputs.
- [Brilliant](https://brilliant.org/cs/) — meaningful interaction and understanding.
- [LLM Visualization](https://bbycroft.net/llm) — spatial inspection of computation.
- [Mechanical Watch](https://ciechanow.ski/mechanical-watch/) — precise illustrations intertwined with explanation.
- [Explorable Explanations](https://worrydream.com/ExplorableExplanations/) — learning through active inquiry.

