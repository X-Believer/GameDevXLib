---
title: "Logic Already Moved the Object—Where Does Rendering Get This Frame's Data?"
subtitle: "Trace Piccolo's frame entry point through the swap buffer to distinguish system responsibilities, data handoff and thread scheduling."
kind: "课程对读"
group: "GAMES104 · Piccolo 学习仓库"
categories: ["courses", "engine", "source"]
sourceAuthors: ["GAMES104 课程组", "BoomingTech"]
keywords: "GAMES104 Piccolo Engine Architecture: Game Loop, RenderSwapContext, Double-Buffer, Tick"
status: "公开讲义选页与源码对读"
related: []
sources: [{"label": "GAMES104 Lecture 2 · Pages 17–19 of PDF", "url": "https://slides.games-cn.org/course/GAMES104_Lecture02.pdf#page=17"}, {"label": "Learning Repository · Execution Order per Frame", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/engine.cpp#L68-L79"}, {"label": "Learning Repository · Exchange Conditions", "url": "https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/render_swap_context.cpp#L33-L54"}, {"label": "Formal Course Catalog and Video Access", "url": "https://games-cn.org/games104-slides/"}]
---

When you move a visible mesh to the right on frame N in Piccolo, the debug view may already display the new coordinate while the on-screen mesh stays put. Because logic and rendering run in a single-threaded sequence in this revision, you can trace the data flow across three checkpoints within that exact frame: verify that the logical object's position actually updated, check whether a pending change record was generated on the logic side, and inspect whether that record ever reached the rendering side.

<span id="follow-a-frame-to-the-transition-point" aria-hidden="true"></span>

## Following a Single Frame to the Handoff Point

Before deciding whether logic and rendering need separate threads, it helps to examine the data contract between the producer and consumer. Lecture 2 introduces this by mapping out animation and rendering updates within a single frame prior to exploring different thread arrangements. [GAMES104 Lecture 2, PDF pp. 17–19](https://slides.games-cn.org/course/GAMES104_Lecture02.pdf#page=17) In this Piccolo revision, the tickOneFrame entry point explicitly executes these steps sequentially on one thread: it runs logic first, exchanges logic and rendering data second, and executes the rendering update last. [Learning repository: frame execution order](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/engine.cpp#L68-L79) This deterministic order makes it straightforward to study how data crosses the boundary without multithreading noise.

<span id="why-is-it-still-possible-to-temporarily-not-be-able-to-swap-even-after-updating-the-logic" aria-hidden="true"></span>

## Swap-Buffer Stalls and a Structured Debugging Order

Updating a transform on the logic side does not guarantee an immediate handoff. Piccolo's swap area maintains independent logical indices and rendering indices, and before committing an exchange, the isReadyToSwap function checks for objects, cameras, particles, and other optional data that the rendering side has not finished processing; if any items still need processing, the swap will not occur during that cycle. [Learning Repository · Exchange Conditions](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/render_swap_context.cpp#L33-L54)

Because a stalled swap masks upstream progress, simply comparing two consecutive frames on screen only reveals the final symptom. A more effective order of investigation follows the pipeline directly:

1. Check whether change requests have actually been generated on the logical side;
2. Verify whether the swap operation occurs in the buffer;
3. Confirm whether the rendering side consumes and clears those requests.

For a debugging exercise based on this revision, move only a single trackable object while logging the logic sequence number, the swap-buffer index, and the consumption sequence number. If logic produces two updates while the renderer never releases the old entry, focus your inspection on rendering consumption and cleanup; if logic never produces a change record at all, the fault lies before the handoff.
