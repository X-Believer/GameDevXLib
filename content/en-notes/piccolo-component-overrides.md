---
title: "Why Does This Instance Still Keep Its Own Component After Editing the Shared Template?"
subtitle: "Follow instance components as they override definition components to see how one shared definition produces different objects."
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses", "engine", "source"]
sourceAuthors: ["GAMES104 课程组", "BoomingTech"]
keywords: "GAMES104 Piccolo GObject Component Combination Instance Overlay Template Type"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label": "GAMES104 Lecture 3 · Pages 14–18 of PDF", "url": "https://slides.games-cn.org/course/GAMES104_Lecture03.pdf#page=14"}, {"label": "Learning Repository · Type Matching and Component Assembly", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L52-L101"}, {"label": "Formal Course Catalog and Video Access", "url": "https://games-cn.org/games104-slides/"}]
---

Picture a level with two machines of the same model where an artist wants a different outer body on the one by the door without changing how it moves. In a component-based setup, you can give that specific instance its own mesh component while leaving both machines on the shared movement configuration. Alongside covering how composition shapes game objects in Lecture 3, Piccolo’s loader also has to resolve a practical conflict at load time: which component wins when both the shared definition and the local instance supply the exact same type. [GAMES104 Lecture 3 · Pages 14–18 of PDF](https://slides.games-cn.org/course/GAMES104_Lecture03.pdf#page=14)

<span id="which-component-will-enter-the-object-first" aria-hidden="true"></span>

## How Load Order and Type Lookup Set Priority

Tracing `GObject::load` shows how the engine resolves that overlap. The loader first installs the instance's own components onto the object and calls `postLoadResource` on them, then loads the shared definition and inspects each component type in turn. Whenever the object already holds a component matching that type name, the definition's version is skipped; otherwise, the shared component is added. Because priority follows directly from this load sequence and type-name lookup, an instance can replace the shared mesh while still inheriting the movement component from the common definition. [Matching types and assembling components](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L52-L101)

<span id="what-is-the-difference-between-overlay-components-and-overlay-fields" aria-hidden="true"></span>

## Component-Level Replacement vs. Field-Level Overrides

Checking duplicates strictly by component type means the loader skips the entire definition component rather than merging individual properties. If the shared mesh component holds both a model and a material, and an instance only intends to swap the material, reading this load path does not imply that the common model will be populated into the instance field by field. To verify how your pipeline behaves, GameDevXLib recommends testing the final assembly with a distinct combination of model and material before deciding whether your editor should serialize a complete component overlay or provide separate field-level patches for designers.

Relying solely on type names also exposes a clear boundary when working with repeated types. If a product requires two independent slots of the same component type on a single object, the type name alone cannot express the intent to replace the left slot while keeping the right one. In that situation, you need to give each slot a distinct identity first before deciding how to migrate existing object definitions.
