---
title: After 38 ms of rendering, how far should the simulation have advanced?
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

## Keep the fraction of a step

In *Game Programming Patterns*, Nystrom separates fixed updates from drawing. Accumulate elapsed real time. Whenever there is enough for a whole simulation step, run one update. Carry any time left over into the next frame. He then considers how many updates a frame can afford and how the remainder can make motion look uneven. This sequence is a way to reason about timing. A particular engine can schedule physics, networking, and display refresh independently.

## Check the arithmetic across three frames

Use a 10 ms teaching step and three consecutive rendering intervals of 6, 17, and 15 ms. The first frame runs no simulation step and carries 6 ms. On the second frame, the accumulator reaches 23 ms, runs two steps, and keeps 3 ms. The third frame takes the total to 18 ms, runs one step, and keeps 8 ms. Real time has advanced 38 ms and the simulation has advanced 30 ms. Discarding the remainder after each division makes simulation time fall behind over repeated frames. The effect is especially visible when rendering is fast enough that an individual frame often lasts less than one step.

## What should survive a hitch?

A 500 ms stall leaves fifty of these updates due. Unbounded catch-up can delay the next draw. Once you cap the number of steps, you also need to decide what happens to the unpaid time. Keep the latest confirmed simulation position distinct from the position used to smooth rendering. Put the accumulated time, the steps actually executed, and the position drawn on the same debug display. Together they help distinguish stutter caused by catch-up, the remainder, or the object’s own movement logic.
