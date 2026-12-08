---
title: "Start on Stick Input, and Who Decides Where Movement Stops?"
subtitle: Separate stick input, lockstep commands, and the rendered position in a MOBA, then trace the handoff between ordinary movement and a dash.
kind: 章节研读
group: 腾讯游戏开发精粹 · 第三卷
categories:
- books
- engine
sourceAuthors:
- 腾讯游戏
keywords: MOBA, lockstep, immediate visual feedback, client prediction, simulation tick, render interpolation, ability movement
status: 授权电子版第一章选节研读
sources:
- label: WeRead · Chapter 1
  url: https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kc9f326d018c9f0f895fb5e4
- label: Copyright page and editorial board
  url: https://weread.qq.com/web/reader/04132db0813ab9574g0183d6
related:
- book-tencent-fixed-point
---

The moment a player tilts the stick, their intended path and stopping point are already clear in mind. Over a network, however, other clients only learn which simulation tick owns that input after the server assigns it to a tick. Under the lockstep model in Chapter 1, the server distributes the commands collected for each tick to every client, and each client advances the simulation from the same initial state under the same rules. Altering the local combat position just to gain an early start risks disagreeing with coordinates computed on other clients from that same tick’s inputs. [Chapter 1, Sections 1.1–1.2](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kc9f326d018c9f0f895fb5e4)

<span id="one-stick-movement-arrives-at-two-different-times" aria-hidden="true"></span>
<span id="start-the-dash-where-the-player-sees-it-and-finish-where-the-simulation-does" aria-hidden="true"></span>
## Separate Presentation from Simulation, Then Align Ability Transitions

To preserve responsiveness without sacrificing deterministic synchronization, the book gives presentation its own position, facing direction, and animation state. One copy of the stick input goes out to the server while another feeds straight into local presentation, allowing the character to start or stop on the next rendered frame. Networked simulation still advances on its assigned tick; presentation may read simulation state, yet only simulation state determines what is synchronized. In a top-down MOBA, characters occupy relatively little screen space, which helps make small positional discrepancies visually tolerable—a condition the authors note for this approximation. [Chapter 1, Sections 1.2.2–1.3.1](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kc9f326d018c9f0f895fb5e4)

Transitioning from local movement prediction into a movement ability requires matching the start and end of the dash carefully. In a hypothetical one-dimensional, constant-speed scenario where the rendered character is already at x = 12 while simulation is at 10, an ability might dash from simulation position 10 to 18. Simply playing an eight-unit displacement from the visible spot would send the character to 20 before snapping back to 18, turning a two-unit lead at launch into a clear bounce at the end. Illustrated by this numerical example for Section 1.3.2, the dash can keep the visible starting point at 12 and aim for the simulation endpoint, 18. Across the same ability duration, simulation covers 8 units while presentation covers 6—three quarters of the simulation speed in this example—so the two paths meet at completion. In general cases, facing direction must also be recalculated from the actual visual start, and local prediction applies to ordinary movement while the ability is driven by the simulation. [Chapter 1, Section 1.3.2](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kc9f326d018c9f0f895fb5e4)

Animation handoffs when movement stops also need more than a single stop event. If a stop signal from an ability immediately triggers an idle pose, a brief extra pose can flash between running and the skill. The book lets the ability take over the animation and separates stopping the current step from temporarily disallowing further movement, suppressing new stick-driven presentation until that restriction lifts rather than relying on a single stop event to span the entire window. [Chapter 1, Section 1.3.2.1](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kc9f326d018c9f0f895fb5e4)

<span id="what-to-measure-in-a-practice-project" aria-hidden="true"></span>
## Practice Measurements, Poor-Network Conditions, and Edition Notes

For debugging these trade-offs in a practice project, this archive proposes running a test character through a straight run, releasing the stick mid-turn, and transitioning from a run into a movement ability, recording three timestamps each time: stick change, first visible response, and the tick when the command takes effect. Plotting both trajectories lets you measure start-up latency separately from the position jump when the ability finishes, since a single jump at the end can stand out even when average positional error stays small.

The chapter also examines an experiment with 200 ms of artificial uplink delay, showing that handoffs between movement and abilities still introduce discrepancies and offering a concrete poor-network setup to test against your own hardware, frame rate, and network model. This study refers to the November 2024 edition published by the Publishing House of Electronics Industry (ISBN 9787121489402), reading Sections 1.1, 1.2, 1.3.1, and the stopping and displacement treatments in 1.3.2, while cross-checking Section 1.5 and the experimental discussion following Figure 1.12; the copyright page credits Tencent Games, and the editorial page lists contributors for the book without mapping individuals to this chapter. [Chapter and experiment discussion](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6kc9f326d018c9f0f895fb5e4) · [Edition and credits](https://weread.qq.com/web/reader/04132db0813ab9574g0183d6)
