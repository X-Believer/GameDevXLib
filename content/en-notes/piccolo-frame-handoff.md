---
title: "After gameplay updates a position, where does the renderer get this frame’s data?"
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

When debugging object movement, the coordinates in the logic window have changed, but the display does not reflect these changes promptly. If you try to acquire the rendering thread lock from the beginning, you might miss a more direct issue: has the change for that frame been passed to the rendering system?

This note follows the single-threaded main loop in the Piccolo sample. Pick a visible mesh and move it right during the logic update of frame N. For the mesh on screen to follow, the render update needs the data that describes the change. The swap area holds update records waiting to be read, while the logic object already has its new position. For frame N, record the logic position, the pending change on the logic side, and the record received on the render side. If logic moved right and rendering received no change, you have a concrete place to put breakpoints around the handoff.

## Follow a frame to the transition point

Lecture 2 first shows animation and rendering updates within one frame, then explores different thread arrangements. In this revision, Piccolo's tickOneFrame runs logic, exchanges logic and rendering data, then runs the rendering update. This entry point explicitly executes the steps sequentially on one thread. It lets us study the producer/consumer data contract before deciding whether the two systems need separate threads. [GAMES104 Lecture 2, PDF pp. 17–19](https://slides.games-cn.org/course/GAMES104_Lecture02.pdf#page=17) · [Learning repository: frame execution order](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/engine.cpp#L68-L79)

## Why is it still possible to temporarily not be able to swap even after updating the logic?

The swap area has independent logical indices and rendering indices. The isReadyToSwap function checks for objects, cameras, particles, and other optional data that have not yet been processed on the rendering side. Items that still need to be processed will not be swapped during this process. This provides a specific order of investigation: first, check whether requests have been generated on the logical side, then see if swapping occurs, and finally, check whether the rendering side has consumed the requests. Directly comparing two frames on the screen only reveals the final symptoms. [Learning Repository · Exchange Conditions](https://github.com/X-Believer/Learning_Piccolo/blob/f5053707fed4d3f94d270a436fb0d3a8ae54e3e5/engine/source/runtime/function/render/render_swap_context.cpp#L33-L54)

Move a single object you can track. Log the logic sequence number, the swap-buffer index and the consumption sequence number. If logic produces two updates while the renderer never releases the old entry, inspect consumption and cleanup. If logic never produces a change, the fault lies before the handoff. This debugging exercise was designed around the cited revision.
