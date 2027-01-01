# Lesson creative direction — cinematic computation

This document concerns the educational experiences inside lessons, not the visual design system of the discovery website. Its techniques are creative inspiration: no lesson has to use a particular one. The requirements below are not optional.

## What every lesson must do

- Make the graphics themselves explain the concept, with an original look of its own. A shared template with different data is a prototype, not a finished exhibition.
- Offer meaningful learning through watching, exploring and understanding, arranged however suits the concept.
- Cite credible sources and say where the model simplifies reality.
- Work on a phone with readable labels, respect reduced motion, and keep a clear way back to Unfold.

## 3D or 2D

The owner wants more lessons to use 3D, **but only where it really helps the learner understand the concept.** Use 3D when depth, space or a change of viewpoint carries part of the explanation. Otherwise use 2D. Before building, say in the lesson's plan what 3D would show that a flat diagram cannot; if there is no answer, build it flat.

Unfold should look like a collection of original, expertly directed short visual films that the audience can enter and manipulate. The scenes are made with code. They need not be photorealistic, expensive or technically extravagant.

"Cinematic 3D" does not mean a dark website with a rotating cube, neon particles, random floating cards, stock illustrations or an animated background behind an article. The graphics themselves explain the concept.

## What makes a scene cinematic

- **Composition:** design each shot around a clear subject. Establish foreground, background, scale, negative space and a deliberate point of attention.
- **Art direction:** choose a coherent scene-specific palette, materials, shapes, environment and lighting. Matte, glass, metal, luminous surfaces or simple linework can all communicate different ideas. Avoid default materials and gratuitous effects.
- **Camera:** use intentional establishing shots, close-ups, tracking, orbiting, orthographic views, cross-sections and exploded views. Move the camera to reveal a relationship or change perspective, not just to add motion. Hold on important moments long enough to read them.
- **Motion:** choreography has anticipation, emphasis, pacing and a resolution. Objects move because an operation takes place. Changes in position, color, shape or scale should carry consistent meaning within that lesson.
- **Transitions:** preserve visual continuity where possible. A scene might zoom from a computer into its processor, split a model into layers, transform an array into a tree or follow an information packet into a new subsystem.
- **Typography:** restrained, readable and integrated into the scene. When a term appears, connect it clearly to the object or action. Keep labels short and prevent overlap, especially on phones.
- **Sound:** optional, not needed to understand the scene. If introduced, use original or appropriately licensed sound design; avoid relying on music or narration alone.

Aim for the clarity of a technical diagram combined with the intentional framing of a film. A small scene with extraordinary timing and composition is better than a huge scene full of meaningless motion.

## Build a visual argument

A useful creative pattern is problem → mechanism → consequence → trade-off, but this is not a mandatory template. Historical stories, comparisons, spatial journeys, visual proofs and experiments may need different structures.

Example: database indexing.

1. Establish a landscape of records; highlight a query and let a linear search visibly inspect its data.
2. Reveal a separate tree index, with a composition that makes the index distinct from the physical records.
3. Track the query as it navigates relevant nodes. Show the difference in visited pages or comparisons using the same modeled dataset.
4. Let the learner alter a search value or insert a record. Reveal why maintenance has a cost.
5. Connect visual objects to the explanation of index nodes, leaf entries and record lookup.

The scenes convey the argument even without a paragraph of text. Metrics come from the actual illustrative model, not invented dramatic numbers.

## Different lessons, different films

| Lesson | Possible visual approach |
| --- | --- |
| History | Editorial timeline, silhouettes of original stylized machines, changing scales and eras. |
| CPU | Mechanical architecture, precisely separated layers and pulses through functional units. |
| Memory | Spatial grids and addressable blocks, transparent inspection and lifetime transitions. |
| Sorting | Crisp abstract objects, side-by-side choreography, direct visual comparisons. |
| Recursion | Nested spaces or stacked frames, a camera entering calls and returning through results. |
| Networking | Travelling signals, branching routes, changing scopes and protocol envelopes. |
| Git | Spatial commit graph, branch divergence, merge comparisons and time navigation. |
| Transformers | Structured matrix and vector transformations, attention relationships and readable dimensional explanations. |

These are creative suggestions, not presets. Build an original look for each lesson. Use 2D whenever it communicates better than 3D; a beautiful animated diagram can be just as cinematic.

## Two independent design systems

The **platform** (Home, Atlas, Journeys, Library, Search and website navigation) has its own coherent design direction. This is separate from lessons; see [platform design direction](platform-design.md) for the digital museum identity. Typography, palette and specific layouts remain open to creative exploration.

The **lesson** owns the whole environment after it is opened. Its author has creative freedom over page structure, user interface, typography, palette, lighting, controls, navigation, storytelling, motion, interaction, scene design and choice of rendering medium. It can hide the normal website chrome, adopt an entirely different theme, or combine Watch, Explore and Understand into a single seamless experience. Do not require common visual tokens, a shared lesson template, identical playback controls, a specific cinematic technique or a uniform presentation of learning modes.

Reuse animation helpers, camera focus, playback logic, labels, responsive framing and other shared tools if they accelerate the work. They are optional building blocks, not prescribed artwork or interfaces. The minimal platform integration is lesson discovery, opening and a clear way to return. Favor technical clarity and a usable experience, but do not constrain an author's artistic choices.

## Practical authoring

Before implementing a major lesson, briefly imagine its central question, visual metaphor, two or three memorable reveals and a meaningful experiment. This can be a short note inside the lesson folder or simply a clear implementation plan. Do not require elaborate storyboards or approval rounds.

Prototype a real shot early. Look at it at normal desktop and phone sizes; refine framing, readability, timing and visual hierarchy. Make important facts inspectable and avoid implying that a metaphor is physically literal.

Favor code-generated geometry and procedural materials. Use external assets only if they add educational value and their use is authorized. Exportable scenes are a useful long-term feature, not a requirement for every lesson.
