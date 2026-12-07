---
title: "Update One Character Completely, or Move All Characters First?"
subtitle: "Use Piccolo's nested Level and GObject loops to test the tradeoff between dependency order and batching in a two-character example."
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses", "engine", "source"]
sourceAuthors: ["GAMES104 课程组", "BoomingTech"]
keywords: "GAMES104 Piccolo Game Loop Components Update Tick Dependency Order Object Traversal"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label": "GAMES104 Lecture 3 · Pages 21–24 of PDF", "url": "https://slides.games-cn.org/course/GAMES104_Lecture03.pdf#page=21"}, {"label": "Learning Repository · Level Update Objects and Physics", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/level/level.cpp#L132-L162"}, {"label": "Learning Repository · Single Object Update Component", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L41-L50"}, {"label": "Formal Course Catalog and Video Access", "url": "https://games-cn.org/games104-slides/"}]
---

Picture two characters following each other in a scene: even when both run the exact same movement formula, changing the update order causes A to read B's old position while B reads A's new position, leading to different outcomes. Lecture 3 uses two timelines to contrast advancing object by object against updating all components of a single type together. [GAMES104 Lecture 3 · Pages 21–24 of PDF](https://slides.games-cn.org/course/GAMES104_Lecture03.pdf#page=21)

<span id="first-restore-the-actual-loop-used-in-the-project" aria-hidden="true"></span>

## Tracing Read Timing in Piccolo's Actual Loop

To see where this happens in practice, look at how the project currently steps through a frame: Piccolo's `Level` iterates over the objects in a level, and each `GObject` then iterates through its own components, invoking a component's `tick` only when current execution conditions permit. [Learning Repository · Level Update Objects and Physics](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/level/level.cpp#L132-L162) While this flow is straightforward when inspecting a single character in isolation, any component that reads another object's mutable data mid-execution depends heavily on the exact point in the frame when that read occurs—a timing detail that a class inheritance diagram cannot reveal. [Learning Repository · Single Object Update Component](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L41-L50)

<span id="observe-sequential-differences-using-two-dots" aria-hidden="true"></span>

## Observing Sampling Differences with Two Points

We can isolate this sequential effect with a simple two-point exercise: set the initial positions of A and B to 0 and 10, respectively, and have each move toward the other by half of their current distance on every step.

* **Evaluating against the same old state:** When both actors calculate their step using the positions from the start of the frame, both arrive at 5.
* **Updating sequentially:** When A updates to 5 first and B subsequently reads A's updated position, B stops at 7.5.

The discrepancy between 5 and 7.5 stems entirely from when the positions are sampled, and it has nothing to do with frame rate.

Handling this timing sensitivity comes down to matching the loop's data flow to gameplay intent. If both actors are meant to decide simultaneously, take a snapshot of their positions at the start of the frame and commit the new positions together afterward. Conversely, if a pursuer is supposed to react immediately to whichever actor moved first, document that ordering constraint explicitly. Batching updates by component type may improve data locality and make parallel execution easier, yet before refactoring the loop, you need to define which data can be read and written concurrently so that structural changes do not quietly alter gameplay.
