---
title: "If 38 ms Pass on Screen, How Many Steps Should the Simulation Take?"
subtitle: Three frame intervals let you trace a fixed step, the time left over, and a cap on catch-up updates.
kind: 章节研读
group: Game Programming Patterns · 原作者公开书稿
categories:
- books
- engine
- source
sourceAuthors:
- Robert Nystrom
keywords: game loop, fixed timestep, accumulator, remainder, catch-up steps
status: 公开章节选段与实例推演
sources:
- label: Robert Nystrom · Play Catch Up and Stuck in the Middle
  url: https://github.com/munificent/game-programming-patterns/blob/898b1f2e1818c80d7eed5eba98e9903ec13b7771/book/game-loop.markdown#L373-L464
---

Once a game loop is running, rendering intervals fluctuate with GPU load and display refresh, whereas physics and gameplay rules depend on a steady time step. Multiplying velocity directly by each frame's raw elapsed time causes jump arcs and collision outcomes to drift whenever the frame rate shifts.



## Keep the Fraction of a Step

In *Game Programming Patterns*, Nystrom separates fixed updates from drawing by accumulating real elapsed time, running one simulation update whenever enough time builds up for a whole step, and carrying any leftover fraction into the next frame. From there, he examines how many catch-up updates a single frame can afford and how the remaining fraction can make motion look uneven. This model provides a clear way to reason about loop timing, though a specific engine can still schedule its physics, networking, and display refresh independently.



## Check the Arithmetic Across Three Frames

To trace the exact numbers, let us use a 10 ms teaching step across three consecutive rendering intervals of 6 ms, 17 ms, and 15 ms:

* **Frame 1 (6 ms elapsed):** The accumulator reaches 6 ms, falls short of the 10 ms threshold, runs zero simulation steps, and carries all 6 ms forward.
* **Frame 2 (17 ms elapsed):** Adding the carried 6 ms brings the accumulator to 23 ms; the loop executes two steps (20 ms) and keeps 3 ms for the next frame.
* **Frame 3 (15 ms elapsed):** The total reaches 18 ms, which triggers one step (10 ms) and leaves 8 ms in the accumulator.

Across all three frames, real time has advanced by 38 ms while the simulation has moved forward by three steps, or 30 ms, with 8 ms waiting in reserve. Discarding the remainder after each division causes simulation time to fall steadily behind over repeated frames—an effect that becomes especially noticeable when rendering runs fast enough that individual frames frequently last less than a single step.



## What Should Survive a Hitch?

Leftover fractions are straightforward during smooth playback, but a sudden stall puts immediate pressure on the accumulator. A 500 ms hitch leaves fifty 10 ms updates due all at once. Allowing unbounded catch-up can delay the next draw call and trap the loop in a spiral, yet capping the maximum number of steps per frame forces you to decide what happens to the unpaid time left behind.

Alongside step caps, rendering code needs to keep the latest confirmed simulation position distinct from the position used to smooth out drawing. Putting the accumulated time, the steps actually executed, and the drawn position on the same debug display helps distinguish visual stutter caused by catch-up bursts, the leftover remainder, or the object's own movement logic.
