---
title: "Should you update one character at a time or move all characters first?"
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

When two characters follow one another, A reads B's old position, but B reads A's new position. Even with identical movement formulas, update order can change the result. In Lecture 3, two timelines compare advancing object by object with updating all components of one type together. [GAMES104 Lecture 3 · Pages 21–24 of PDF](https://slides.games-cn.org/course/GAMES104_Lecture03.pdf#page=21)

## First, restore the actual loop used in the project.

Piccolo's Level iterates the objects in a level. Each GObject then iterates its own components and calls a component's tick only when the current execution conditions permit it. This is straightforward when examining one character. If a component reads another object's mutable data while executing, the point within the frame at which the read occurs matters. A class inheritance diagram cannot show that timing. [Learning Repository · Level Update Objects and Physics](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/level/level.cpp#L132-L162) · [Learning Repository · Single Object Update Component](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/framework/object/object.cpp#L41-L50)

## Observe sequential differences using two dots

Let the initial positions of A and B be 0 and 10, respectively. This exercise requires moving towards each other half of the current distance each time. By calculating at the same old positions, both should reach 5. If A is first updated to 5, then B will read the new position of A, resulting in B staying at 7.5. The difference between the two results comes from the sampling timing and has nothing to do with the frame rate.

If both actors should decide simultaneously, snapshot their positions at frame start and commit the new positions together. If a pursuer should respond immediately to whichever actor moved first, document that ordering constraint. Batching by component may improve locality and make parallel work easier. Define which data can be read and written concurrently before changing the loop, so the change preserves gameplay.
