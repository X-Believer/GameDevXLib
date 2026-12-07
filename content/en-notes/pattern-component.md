---
title: "Why Does a Character Lag by One Frame After Splitting Input, Movement, and Rendering?"
subtitle: "Observing component state sharing and update order using a conveyor belt role."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Component Communication Update Order State Dependency"
status: "公开章节选段与实例推演"
sources: [{"label": "Robert Nystrom · How do components communicate with each other?", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/component.markdown#L510-L588"}]
---

When a monolithic game entity is refactored into separate input, movement, and rendering modules, developers sometimes run into a subtle synchronization bug: the character's logical coordinates calculate accurately, yet the visual position on screen consistently trails behind by a single frame. This lag does not come from faulty math inside any single module, but from an implicit shift in execution order after decoupling.

<span id="the-image-may-be-correct-but-it-comes-from-the-previous-frame" aria-hidden="true"></span>

## Shared State Hides Sequencing Dependencies Inside the Update Order

When breaking down a game character using the Component pattern, Nystrom compared several communication approaches, including sharing state through a host container and holding direct references between components.

Sharing position and velocity fields via the host reduces how much input, movement, and rendering components need to know about one another. However, this approach hides the causal sequence of events inside the frame's update order: input modifies velocity, movement updates position, and rendering finally reads that position to draw the frame.

If the update loop runs rendering before movement, the rendering step captures the position value left over from the previous frame. Even though every component operates strictly according to its own internal design without throwing errors, the resulting image on screen falls one frame behind the simulation.

<span id="writing-three-observations-for-the-same-frame" aria-hidden="true"></span>

## Tracking Three Observation Points Within the Same Frame

To see how this intra-frame lag slips past standard checks, GameDevXLib outlines a scenario featuring a character moving along a conveyor belt. Suppose the character starts the frame at position 5, and the input for this frame sets the displacement to 2:

* **Update movement first, then collect drawing values:** Movement advances the coordinate to 7 before rendering reads it, so the screen displays 7.
* **Reverse the order (render first, move second):** Rendering reads the state before movement runs, causing this frame to display 5 on screen, while movement subsequently updates the internal final position to 7.

If an automated test only asserts the character's internal coordinates at the end of the frame, both execution orders end at 7 and pass the check. To catch this discrepancy, GameDevXLib suggests adding an independent observation point to the test—"Position Submitted to Drawing in This Frame"—to verify what the renderer actually receives, or explicitly documenting that the system intentionally displays the previous frame's snapshot.

<span id="only-disclose-the-parts-that-truly-need-to-be-shared" aria-hidden="true"></span>

## Defining Clear Boundaries Between Decoupling and Direct Dependencies

While broad shared state introduces hidden ordering risks, stuffing every field from every domain into the host object creates a different issue: intangible objects that never render end up carrying data fields needed exclusively by the drawing layer.

Conversely, allowing the rendering component to call the movement component directly makes the data flow easy to trace, but it introduces a strict dependency requiring a movement component to exist on every rendered entity.

Before locking in a communication pattern, assemble two distinct test cases: a static statuette without a movement component and a character that includes one. Inspect which component depends on which, and determine which layer should report an error if a required piece is missing. Based on that check, decide whether to pass a position snapshot, expose a minimal interface, or enforce a fixed dependency between components.
