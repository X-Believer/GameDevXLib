---
title: "Why did separating input, movement and rendering introduce a frame of lag?"
subtitle: "Observing component state sharing and update order using a conveyor belt role."
kind: "章节研读"
group: "Game Programming Patterns · 原作者公开书稿"
categories: ["books", "engine", "source"]
sourceAuthors: ["Robert Nystrom"]
keywords: "Component Communication Update Order State Dependency"
status: "公开章节选段与实例推演"
sources: [{"label": "Robert Nystrom · How do components communicate with each other?", "url": "https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/component.markdown#L510-L588"}]
---

## The image may be correct, but it comes from the previous frame.

Nystrom compared different communication methods when splitting roles, such as using shared state between hosts and direct component references. Sharing positions and speeds reduces the need for components to know each other, but it also hides the sequence of events in the update order: input becomes speed, movement becomes position, and rendering then reads the position. If rendering runs first, the recorded value is from the previous frame, even though each component operates according to its design.

## Writing three observations for the same frame

Let's take a character moving along a conveyor belt as an example. The starting point is 5, and the input for this frame sets the displacement to 2. First, update the movement, then collect the drawing values. The screen reads 7; after reversing, this frame displays 5, while the internal final position remains 7. If the test only compares the character coordinates at the end of each frame, both sequences will pass. You can add an independent observation point called "Position Submitted to Drawing in This Frame" to the test, or explicitly indicate that the system intends to display the previous snapshot.

## Only disclose the parts that truly need to be shared

Placing all fields from each domain into the host will allow intangible objects to carry only the data necessary for rendering. Conversely, allowing the rendering component to directly call the movement component is easy to understand, but it also introduces a dependency on that component. Select a statuette without a movement component and a character with a movement component, and assemble them both. Determine who needs whom, who will report issues if any item is missing, and decide whether to send a position snapshot, expose a small interface, or establish a fixed dependency.
