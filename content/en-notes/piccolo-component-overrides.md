---
title: "Why does an instance keep its own component when the shared template changes?"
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

There are two devices of the same model placed in the level. It is hoped that one of them will have a different appearance, while still inheriting the common capabilities defined in the public definitions. In Lecture 3, we use component combinations to explain object differences. The implementation of Piccolo can also answer a more specific question: when both the definition and the instance provide the same component, who will remain? [GAMES104 Lecture 3 · Pages 14–18 of PDF](https://slides.games-cn.org/course/GAMES104_Lecture03.pdf#page=14)

## Which component will enter the object first?

GObject::load first installs the instance's own components and calls postLoadResource on them. It then loads the shared definition and checks each component type. A definition component is skipped if the object already has a component of that type name. Otherwise, it is added. An instance can therefore replace the shared mesh while retaining the movement component from the shared definition. The priority follows from the load order and type lookup. [Matching types and assembling components](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L52-L101)

## What is the difference between "overlay components" and "overlay fields"?

Assuming the common grid component contains both the model and the material, and the instance only wants to modify the material. The basis for this check is the type of component; what is skipped is the entire definition of the component. Reading this process does not imply that the common model will be populated into the instance field by field. It is recommended to use a unique combination of model and material to check the final assembly result, and then decide whether the editor should save a complete overlay, or provide separate field patches for the designer.

Repeated types expose a limitation. If the product needs two independent slots of the same type, the type name alone cannot express “replace the left slot and keep the right one.” Give the slots distinct identities before deciding how to migrate existing object definitions.
