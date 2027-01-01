# Working on Unfold

Read [the vision](docs/vision.md), [platform design](docs/platform-design.md), [lesson creative direction](docs/creative-direction.md), [architecture](docs/architecture.md), [collection](docs/collection.md) and [roadmap](docs/roadmap.md) before beginning substantial development. **These documents are requirements, not background reading.**

The objective is to build a delightful product quickly, not to maximize architectural purity or paperwork.

- Prioritize working implementations and genuinely beautiful educational experiences.
- Use lightweight hybrid Feature-Sliced Design (FSD) for the platform. Keep each lesson in its own self-contained module; do not scatter lesson-specific code across FSD layers. Share infrastructure, not artistic identity.
- Design Unfold as an original digital museum of computer science: expressive editorial typography, architectural compositions, imaginative discovery, and intentional motion. Use [platform design](docs/platform-design.md) as artistic direction, not a component checklist.
- Treat platform design and lesson design as separate systems. The platform design direction applies to Home, Atlas, Journeys, Library, Search and shared navigation only. A lesson can own its entire experience: layout, typography, colors, theme, controls, navigation, rendering medium, interaction model and transitions. Shared components are optional, not a visual constraint. Preserve a clear route back to Unfold and keep the experience usable and accurate.
- Plan for English, Russian, Persian and Turkish. Start with English, keep translatable strings and computational models separate where practical, and support RTL for Persian without demanding a uniform lesson framework or full translation coverage before release.
- Keep dependency directions understandable and lesson entry points stable. Use segments, public APIs and shared abstractions where they help; avoid architectural ceremony, mandatory barrel files and strict lint gates.
- Follow what the documents ask for. Where they leave something open (typefaces, palettes, layouts, scene design, libraries and other implementation details), choose independently. Adapt the suggested architecture only where a simpler alternative meets the same requirement.
- Start with a working lesson and platform slice. Extract common components when real reuse appears; do not build a speculative engine first.
- Keep explanations and visual behavior technically accurate. Verify important logic with appropriate tests and inspect the implemented experience. Avoid repetitive audits, exhaustive review loops and artificial acceptance gates.
- Use original visual compositions and code-driven graphics. References are inspiration, not assets or interfaces to copy.
- Prefer small, coherent commits after meaningful work. Update documentation when decisions change; avoid duplicating progress notes and elaborate process tracking.
- Stay focused on the initial product. Do not introduce optional services, accounts, a CMS or a studio unless the product genuinely requires them.

## Rules for every change

1. **Read the section you are building.** Before working on a page, read its part of [platform design](docs/platform-design.md); before working on a lesson, read [creative direction](docs/creative-direction.md) and its row in [the collection](docs/collection.md).
2. **Check the result against it.** Look at the running page at desktop and phone sizes and compare it with that section. In your report, name what still falls short.
3. **Ask before departing.** If a requirement cannot or should not be met, ask the owner. Passing time or a smaller first pass does not change the requirement.
4. **Never edit a document to match what was built.** Requirements change only when the owner asks. Status notes ("Where things stand", "Current implementation") describe the code and say plainly where it falls short.
5. **Keep prototypes and finished exhibitions apart** when reporting or documenting.
6. **Run `npm test` before you push.** It checks the rules below that a machine can check. Fix the code or the lesson; do not loosen or skip a check without the owner's agreement.

| Rule | Where it comes from | Checked by |
| --- | --- | --- |
| Every lesson cites at least one credible source. | [vision](docs/vision.md) | `npm test` |
| A lesson does not depend on another lesson or on platform pages, widgets or the catalog. | [architecture](docs/architecture.md) | `npm test` |
| Significant modelling simplifications are stated. | [vision](docs/vision.md) | review |
| Understand connects intuition to real terms, with examples, diagrams, mathematics or working code where they help. | [vision](docs/vision.md) | review |
| 3D only where it really helps teach the concept. | [creative direction](docs/creative-direction.md) | review |
| Text is readable on a phone; reduced motion, keyboard and contrast are respected. | [architecture](docs/architecture.md) | review |

## Working together

Agents may work independently on different lesson folders. Coordinate shared changes and keep the public lesson contract stable. There is no requirement to use a prescribed number of agents, files, tests, scenes or programming languages.
